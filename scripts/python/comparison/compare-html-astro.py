#!/usr/bin/env python3
"""
Compare reference HTML files with Astro implementation.
Extracts and compares: HTML structure, CSS classes, component patterns, meta tags, and more.
"""

import os
import re
import json
from pathlib import Path
from html.parser import HTMLParser
from typing import Dict, List, Set, Tuple
from collections import defaultdict
import difflib

class HTMLStructureParser(HTMLParser):
    """Parse HTML structure for comparison."""
    
    def __init__(self):
        super().__init__()
        self.structure = []
        self.css_classes = set()
        self.ids = set()
        self.data_attributes = defaultdict(set)
        self.meta_tags = {}
        self.scripts = []
        self.images = []
        self.links = []
        self.current_path = []
        
    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        self.current_path.append(tag)
        
        # Extract classes
        if 'class' in attrs_dict:
            classes = attrs_dict['class'].split()
            self.css_classes.update(classes)
        
        # Extract IDs
        if 'id' in attrs_dict:
            self.ids.add(attrs_dict['id'])
        
        # Extract data attributes
        for key, value in attrs_dict.items():
            if key.startswith('data-'):
                self.data_attributes[key].add(value)
        
        # Extract meta tags
        if tag == 'meta':
            name = attrs_dict.get('name') or attrs_dict.get('property') or attrs_dict.get('itemprop')
            content = attrs_dict.get('content', '')
            if name:
                self.meta_tags[name] = content
        
        # Extract scripts
        if tag == 'script':
            src = attrs_dict.get('src', '')
            script_type = attrs_dict.get('type', 'text/javascript')
            self.scripts.append({
                'src': src,
                'type': script_type,
                'inline': not bool(src)
            })
        
        # Extract images
        if tag == 'img':
            self.images.append({
                'src': attrs_dict.get('src', ''),
                'alt': attrs_dict.get('alt', ''),
                'class': attrs_dict.get('class', '')
            })
        
        # Extract links
        if tag == 'a':
            self.links.append({
                'href': attrs_dict.get('href', ''),
                'class': attrs_dict.get('class', ''),
                'text': ''  # Will be filled by handle_data
            })
        
        # Store structure
        depth = len(self.current_path)
        self.structure.append({
            'tag': tag,
            'depth': depth,
            'classes': attrs_dict.get('class', '').split() if 'class' in attrs_dict else [],
            'id': attrs_dict.get('id', ''),
            'path': '/'.join(self.current_path)
        })
    
    def handle_endtag(self, tag):
        if self.current_path and self.current_path[-1] == tag:
            self.current_path.pop()
    
    def handle_data(self, data):
        # Store text content for links
        if self.links:
            self.links[-1]['text'] = data.strip()

def parse_html_file(file_path: Path) -> Dict:
    """Parse an HTML file and extract structure."""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        parser = HTMLStructureParser()
        parser.feed(content)
        
        return {
            'file': file_path.name,
            'path': str(file_path),
            'css_classes': sorted(list(parser.css_classes)),
            'ids': sorted(list(parser.ids)),
            'data_attributes': {k: sorted(list(v)) for k, v in parser.data_attributes.items()},
            'meta_tags': parser.meta_tags,
            'scripts': parser.scripts,
            'images': parser.images,
            'links': parser.links,
            'structure': parser.structure,
            'total_elements': len(parser.structure),
            'total_classes': len(parser.css_classes),
            'total_ids': len(parser.ids)
        }
    except Exception as e:
        return {
            'file': file_path.name,
            'path': str(file_path),
            'error': str(e)
        }

def parse_astro_file(file_path: Path) -> Dict:
    """Parse an Astro file and extract structure."""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        # Extract HTML from Astro file (after --- frontmatter)
        parts = content.split('---', 2)
        if len(parts) >= 3:
            html_content = parts[2]
        else:
            html_content = content
        
        parser = HTMLStructureParser()
        parser.feed(html_content)
        
        return {
            'file': file_path.name,
            'path': str(file_path),
            'css_classes': sorted(list(parser.css_classes)),
            'ids': sorted(list(parser.ids)),
            'data_attributes': {k: sorted(list(v)) for k, v in parser.data_attributes.items()},
            'meta_tags': parser.meta_tags,
            'scripts': parser.scripts,
            'images': parser.images,
            'links': parser.links,
            'structure': parser.structure,
            'total_elements': len(parser.structure),
            'total_classes': len(parser.css_classes),
            'total_ids': len(parser.ids)
        }
    except Exception as e:
        return {
            'file': file_path.name,
            'path': str(file_path),
            'error': str(e)
        }

def compare_files(ref_data: Dict, astro_data: Dict) -> Dict:
    """Compare reference HTML and Astro file data."""
    comparison = {
        'reference_file': ref_data['file'],
        'astro_file': astro_data['file'],
        'differences': {
            'css_classes': {
                'missing_in_astro': [],
                'extra_in_astro': [],
                'match': True
            },
            'ids': {
                'missing_in_astro': [],
                'extra_in_astro': [],
                'match': True
            },
            'meta_tags': {
                'missing_in_astro': {},
                'extra_in_astro': {},
                'different_values': {},
                'match': True
            },
            'structure': {
                'element_count_diff': 0,
                'match': True
            }
        },
        'summary': {
            'has_differences': False,
            'total_differences': 0
        }
    }
    
    if 'error' in ref_data or 'error' in astro_data:
        comparison['error'] = ref_data.get('error') or astro_data.get('error')
        return comparison
    
    # Compare CSS classes
    ref_classes = set(ref_data.get('css_classes', []))
    astro_classes = set(astro_data.get('css_classes', []))
    missing = ref_classes - astro_classes
    extra = astro_classes - ref_classes
    
    comparison['differences']['css_classes']['missing_in_astro'] = sorted(list(missing))
    comparison['differences']['css_classes']['extra_in_astro'] = sorted(list(extra))
    comparison['differences']['css_classes']['match'] = len(missing) == 0 and len(extra) == 0
    
    # Compare IDs
    ref_ids = set(ref_data.get('ids', []))
    astro_ids = set(astro_data.get('ids', []))
    missing_ids = ref_ids - astro_ids
    extra_ids = astro_ids - ref_ids
    
    comparison['differences']['ids']['missing_in_astro'] = sorted(list(missing_ids))
    comparison['differences']['ids']['extra_in_astro'] = sorted(list(extra_ids))
    comparison['differences']['ids']['match'] = len(missing_ids) == 0 and len(extra_ids) == 0
    
    # Compare meta tags
    ref_meta = ref_data.get('meta_tags', {})
    astro_meta = astro_data.get('meta_tags', {})
    
    missing_meta = {k: v for k, v in ref_meta.items() if k not in astro_meta}
    extra_meta = {k: v for k, v in astro_meta.items() if k not in ref_meta}
    different_meta = {k: {'ref': ref_meta[k], 'astro': astro_meta[k]} 
                     for k in ref_meta if k in astro_meta and ref_meta[k] != astro_meta[k]}
    
    comparison['differences']['meta_tags']['missing_in_astro'] = missing_meta
    comparison['differences']['meta_tags']['extra_in_astro'] = extra_meta
    comparison['differences']['meta_tags']['different_values'] = different_meta
    comparison['differences']['meta_tags']['match'] = (
        len(missing_meta) == 0 and len(extra_meta) == 0 and len(different_meta) == 0
    )
    
    # Compare structure element count
    ref_count = ref_data.get('total_elements', 0)
    astro_count = astro_data.get('total_elements', 0)
    comparison['differences']['structure']['element_count_diff'] = ref_count - astro_count
    comparison['differences']['structure']['match'] = ref_count == astro_count
    
    # Calculate summary
    total_diffs = (
        len(comparison['differences']['css_classes']['missing_in_astro']) +
        len(comparison['differences']['css_classes']['extra_in_astro']) +
        len(comparison['differences']['ids']['missing_in_astro']) +
        len(comparison['differences']['ids']['extra_in_astro']) +
        len(comparison['differences']['meta_tags']['missing_in_astro']) +
        len(comparison['differences']['meta_tags']['extra_in_astro']) +
        len(comparison['differences']['meta_tags']['different_values']) +
        abs(comparison['differences']['structure']['element_count_diff'])
    )
    
    comparison['summary']['total_differences'] = total_diffs
    comparison['summary']['has_differences'] = total_diffs > 0
    
    return comparison

def get_page_mapping() -> Dict[str, str]:
    """Get mapping from reference HTML to Astro pages."""
    mapping = {
        'home.html': 'src/pages/index.astro',
        'about.html': 'src/pages/about.astro',
        'services.html': 'src/pages/services.astro',
        'contact.html': 'src/pages/contact.astro',
        'career.html': 'src/pages/career.astro',
        'case-studies.html': 'src/pages/case-studies.astro',
        'events.html': 'src/pages/events.astro',
        'book-a-meeting.html': 'src/pages/book-a-meeting.astro',
        'categories-blog.html': 'src/pages/categories/blog.astro',
        'categories-news.html': 'src/pages/categories/news.astro',
        'products-ems.html': 'src/pages/products/ems.astro',
        'products-ems-customer-management.html': 'src/pages/products/ems/customer-management.astro',
        'products-ems-product-resource-management.html': 'src/pages/products/ems/product-resource-management.astro',
        'products-ems-real-time-service-management-control.html': 'src/pages/products/ems/real-time-service-management-control.astro',
        'products-ems-third-party-integration.html': 'src/pages/products/ems/third-party-integration.astro',
        'solutions-mvno-launchpad.html': 'src/pages/solutions/mvno-launchpad.astro',
        'solutions-mno-mobile-network-operator.html': 'src/pages/solutions/mno-mobile-network-operator.astro',
    }
    
    # Add client pages
    clients = ['airtel', 'carrefour-mobile', 'daily-telecom', 'equitel', 'melita', 
               'neibo', 'optima', 'orange', 'tele2', 'telenet', 'undo', 'unomobile', 
               'vodafone', 'voo']
    for client in clients:
        mapping[f'clients-{client}.html'] = f'src/pages/clients/{client}.astro'
    
    # Add resource pages
    resources = [
        'accelerating-5g-rollouts-with-cutting-edge-oss-bss-systems',
        'empowering-seamless-connectivity-the-future-of-oss-bss',
        'esim-and-5g-a-game-changer-for-mvnos-mnos',
        'esim-as-a-business-enabler-for-enterprises',
        'esim-in-connected-vehicles-and-automotive-innovation',
        'how-mnos-and-mvnos-are-teaming-up-to-drive-growth-innovation-in-telecom',
        'how-to-choose-the-right-mvne-partner-essential-services-technologies-to-look-for',
        'lowering-mvno-customer-acquisition-cost-cac-with-madgicx-in-meta-ads',
        'mvne-vs-mvna-vs-mvno-whats-the-difference-and-which-one-do-you-need',
        'mvno-customer-acquisition-strategies-growth-hacking-mobile-users',
        'mvno-mobile-virtual-network-operator-the-ultimate-guide-for-businesses',
        'regulatory-developments-reshaping-mvnes-mvnos-mnos-key-trends-impacts',
        'revolutionizing-telecom-with-next-gen-oss-bss-solutions',
        'streamlining-esim-adoption-effortels-oss-bss-solutions-for-efficient-deployment',
        'the-mvno-surge-a-decade-of-disrupting-telecoms-globally',
        'the-rise-of-iot-focused-mvnos-how-smart-connectivity-is-reshaping-industries',
        'the-role-of-ai-and-automation-in-modernizing-oss-bss',
        'top-10-countries-to-launch-an-mvno-in-2025'
    ]
    for resource in resources:
        mapping[f'resources-{resource}.html'] = f'src/pages/resources/{resource}.astro'
    
    return mapping

def generate_comparison_report(comparisons: List[Dict], output_dir: Path):
    """Generate comparison reports."""
    output_dir.mkdir(exist_ok=True)
    
    # 1. Full JSON export
    json_path = output_dir / 'comparison-full.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(comparisons, f, indent=2, ensure_ascii=False)
    print(f"\n[OK] Full JSON export: {json_path}")
    
    # 2. Summary report
    summary_path = output_dir / 'comparison-summary.md'
    total_files = len(comparisons)
    files_with_diffs = sum(1 for c in comparisons if c['summary']['has_differences'])
    total_diffs = sum(c['summary']['total_differences'] for c in comparisons)
    
    with open(summary_path, 'w', encoding='utf-8') as f:
        f.write("# HTML to Astro Comparison Summary\n\n")
        f.write(f"## Overview\n\n")
        f.write(f"- **Total Files Compared**: {total_files}\n")
        f.write(f"- **Files with Differences**: {files_with_diffs}\n")
        f.write(f"- **Files Matching**: {total_files - files_with_diffs}\n")
        f.write(f"- **Total Differences Found**: {total_diffs}\n\n")
        
        f.write("## Files with Differences\n\n")
        for comp in sorted(comparisons, key=lambda x: x['summary']['total_differences'], reverse=True):
            if comp['summary']['has_differences']:
                f.write(f"### {comp['reference_file']} → {comp['astro_file']}\n\n")
                f.write(f"- **Total Differences**: {comp['summary']['total_differences']}\n")
                f.write(f"- **Missing CSS Classes**: {len(comp['differences']['css_classes']['missing_in_astro'])}\n")
                f.write(f"- **Extra CSS Classes**: {len(comp['differences']['css_classes']['extra_in_astro'])}\n")
                f.write(f"- **Missing IDs**: {len(comp['differences']['ids']['missing_in_astro'])}\n")
                f.write(f"- **Meta Tag Issues**: {len(comp['differences']['meta_tags']['missing_in_astro']) + len(comp['differences']['meta_tags']['different_values'])}\n")
                f.write(f"- **Structure Element Diff**: {comp['differences']['structure']['element_count_diff']}\n\n")
    print(f"[OK] Summary report: {summary_path}")
    
    # 3. Detailed differences report
    details_path = output_dir / 'comparison-details.md'
    with open(details_path, 'w', encoding='utf-8') as f:
        f.write("# Detailed Comparison Report\n\n")
        for comp in sorted(comparisons, key=lambda x: x['summary']['total_differences'], reverse=True):
            if comp['summary']['has_differences']:
                f.write(f"## {comp['reference_file']} → {comp['astro_file']}\n\n")
                
                # CSS Classes
                if comp['differences']['css_classes']['missing_in_astro']:
                    f.write("### Missing CSS Classes in Astro\n\n")
                    for cls in comp['differences']['css_classes']['missing_in_astro']:
                        f.write(f"- `{cls}`\n")
                    f.write("\n")
                
                if comp['differences']['css_classes']['extra_in_astro']:
                    f.write("### Extra CSS Classes in Astro\n\n")
                    for cls in comp['differences']['css_classes']['extra_in_astro']:
                        f.write(f"- `{cls}`\n")
                    f.write("\n")
                
                # IDs
                if comp['differences']['ids']['missing_in_astro']:
                    f.write("### Missing IDs in Astro\n\n")
                    for id_val in comp['differences']['ids']['missing_in_astro']:
                        f.write(f"- `{id_val}`\n")
                    f.write("\n")
                
                # Meta Tags
                if comp['differences']['meta_tags']['missing_in_astro']:
                    f.write("### Missing Meta Tags in Astro\n\n")
                    for name, content in comp['differences']['meta_tags']['missing_in_astro'].items():
                        f.write(f"- `{name}`: `{content}`\n")
                    f.write("\n")
                
                if comp['differences']['meta_tags']['different_values']:
                    f.write("### Meta Tags with Different Values\n\n")
                    for name, values in comp['differences']['meta_tags']['different_values'].items():
                        f.write(f"- `{name}`:\n")
                        f.write(f"  - Reference: `{values['ref']}`\n")
                        f.write(f"  - Astro: `{values['astro']}`\n")
                    f.write("\n")
                
                f.write("---\n\n")
    print(f"[OK] Detailed report: {details_path}")

def main():
    """Main execution function."""
    reference_dir = Path('reference-html')
    output_dir = Path('comparison-reports')
    mapping = get_page_mapping()
    
    if not reference_dir.exists():
        print(f"Error: Reference directory '{reference_dir}' not found!")
        return
    
    print("=" * 60)
    print("HTML to Astro Comparison")
    print("=" * 60)
    print(f"\nComparing reference HTML files with Astro implementation...\n")
    
    comparisons = []
    
    for ref_file, astro_file in mapping.items():
        ref_path = reference_dir / ref_file
        astro_path = Path(astro_file)
        
        if not ref_path.exists():
            print(f"[SKIP] Reference file not found: {ref_file}")
            continue
        
        if not astro_path.exists():
            print(f"[SKIP] Astro file not found: {astro_file}")
            continue
        
        print(f"Comparing: {ref_file} <-> {astro_file}")
        
        ref_data = parse_html_file(ref_path)
        astro_data = parse_astro_file(astro_path)
        comparison = compare_files(ref_data, astro_data)
        comparisons.append(comparison)
        
        if comparison['summary']['has_differences']:
            print(f"  [DIFF] Found {comparison['summary']['total_differences']} differences")
        else:
            print(f"  [OK] Files match")
    
    print("\n" + "=" * 60)
    print("Comparison Complete!")
    print("=" * 60)
    
    generate_comparison_report(comparisons, output_dir)
    
    print("\n" + "=" * 60)
    print("All reports generated successfully!")
    print("=" * 60)

if __name__ == '__main__':
    main()

