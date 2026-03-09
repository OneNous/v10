#!/usr/bin/env python3
"""
Script to systematically compare Astro pages with reference HTML files
and identify missing content, sections, and structural differences.
"""

import os
import re
from pathlib import Path

# Mapping of Astro pages to reference HTML files
PAGE_MAPPINGS = {
    # Main pages
    "src/pages/index.astro": "reference-html/home.html",
    "src/pages/about.astro": "reference-html/about.html",
    "src/pages/services.astro": "reference-html/services.html",
    "src/pages/case-studies.astro": "reference-html/case-studies.html",
    "src/pages/career.astro": "reference-html/career.html",
    "src/pages/events.astro": "reference-html/events.html",
    "src/pages/contact.astro": "reference-html/contact.html",
    "src/pages/book-a-meeting.astro": "reference-html/book-a-meeting.html",
    
    # Product pages
    "src/pages/products/ems.astro": "reference-html/products-ems.html",
    "src/pages/products/ems/customer-management.astro": "reference-html/products-ems-customer-management.html",
    "src/pages/products/ems/product-resource-management.astro": "reference-html/products-ems-product-resource-management.html",
    "src/pages/products/ems/real-time-service-management-control.astro": "reference-html/products-ems-real-time-service-management-control.html",
    "src/pages/products/ems/third-party-integration.astro": "reference-html/products-ems-third-party-integration.html",
    
    # Solution pages
    "src/pages/solutions/mvno-launchpad.astro": "reference-html/solutions-mvno-launchpad.html",
    "src/pages/solutions/mno-mobile-network-operator.astro": "reference-html/solutions-mno-mobile-network-operator.html",
    
    # Category pages
    "src/pages/categories/blog.astro": "reference-html/categories-blog.html",
    "src/pages/categories/news.astro": "reference-html/categories-news.html",
}

def extract_sections(html_content):
    """Extract main sections from HTML content."""
    sections = []
    # Find all section tags
    section_pattern = r'<section[^>]*class="section[^"]*"[^>]*>'
    matches = re.finditer(section_pattern, html_content)
    for match in matches:
        start = match.start()
        # Find the closing tag
        depth = 1
        pos = match.end()
        while pos < len(html_content) and depth > 0:
            if html_content[pos:pos+8] == '<section':
                depth += 1
            elif html_content[pos:pos+9] == '</section':
                depth -= 1
            pos += 1
        if depth == 0:
            sections.append(html_content[start:pos])
    return sections

def count_components(astro_content):
    """Count component imports and usage in Astro file."""
    imports = re.findall(r'import\s+(\w+)\s+from', astro_content)
    usages = re.findall(r'<(\w+)[\s/>]', astro_content)
    return {
        'imports': len(set(imports)),
        'components_used': len(set([c for c in usages if c[0].isupper()])),
        'import_names': set(imports),
        'used_components': set([c for c in usages if c[0].isupper()])
    }

def analyze_page(astro_path, ref_html_path):
    """Analyze a single page against its reference."""
    results = {
        'astro_path': astro_path,
        'ref_path': ref_html_path,
        'exists': False,
        'ref_exists': False,
        'sections_in_ref': 0,
        'components_in_astro': 0,
        'issues': []
    }
    
    # Check if files exist
    if os.path.exists(astro_path):
        results['exists'] = True
        with open(astro_path, 'r', encoding='utf-8') as f:
            astro_content = f.read()
            comp_info = count_components(astro_content)
            results['components_in_astro'] = comp_info['components_used']
            results['component_names'] = list(comp_info['used_components'])
            
            # Check if it's a skeleton (very few components)
            if comp_info['components_used'] < 3:
                results['issues'].append('Skeleton page - very few components')
    
    if os.path.exists(ref_html_path):
        results['ref_exists'] = True
        with open(ref_html_path, 'r', encoding='utf-8') as f:
            ref_content = f.read()
            sections = extract_sections(ref_content)
            results['sections_in_ref'] = len(sections)
            
            # Count headings
            headings = re.findall(r'<h[1-6][^>]*>', ref_content)
            results['headings_in_ref'] = len(headings)
    
    return results

def main():
    """Main analysis function."""
    print("=" * 80)
    print("PIXEL-PERFECT REVIEW: Astro Pages vs Reference HTML")
    print("=" * 80)
    print()
    
    all_results = []
    for astro_path, ref_path in PAGE_MAPPINGS.items():
        result = analyze_page(astro_path, ref_path)
        all_results.append(result)
        
        print(f"Page: {os.path.basename(astro_path)}")
        print(f"   Reference: {os.path.basename(ref_path)}")
        if result['exists']:
            print(f"   [OK] Astro page exists")
            print(f"   Components: {result['components_in_astro']}")
            if result['component_names']:
                print(f"   Component list: {', '.join(result['component_names'][:5])}")
        else:
            print(f"   [MISSING] Astro page MISSING")
        
        if result['ref_exists']:
            print(f"   [OK] Reference HTML exists")
            print(f"   Sections in ref: {result['sections_in_ref']}")
            print(f"   Headings in ref: {result['headings_in_ref']}")
        else:
            print(f"   [MISSING] Reference HTML MISSING")
        
        if result['issues']:
            for issue in result['issues']:
                print(f"   [WARNING] {issue}")
        
        print()
    
    # Summary
    print("=" * 80)
    print("SUMMARY")
    print("=" * 80)
    existing = sum(1 for r in all_results if r['exists'])
    skeletons = sum(1 for r in all_results if 'Skeleton' in str(r['issues']))
    print(f"Total pages mapped: {len(PAGE_MAPPINGS)}")
    print(f"Astro pages existing: {existing}/{len(PAGE_MAPPINGS)}")
    print(f"Skeleton pages: {skeletons}")
    print(f"Pages needing work: {len(PAGE_MAPPINGS) - existing + skeletons}")

if __name__ == "__main__":
    main()

