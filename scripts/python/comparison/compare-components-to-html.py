#!/usr/bin/env python3
"""Compare Astro components to reference HTML sections"""

import os
import re
from pathlib import Path
from collections import defaultdict

def extract_component_name(file_path):
    """Extract component name from file path"""
    return Path(file_path).stem

def find_html_sections(html_file):
    """Extract section structures from HTML"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    sections = {
        'sections': [],
        'classes': set(),
        'ids': set(),
        'headings': [],
        'images': [],
    }
    
    # Find all sections
    section_matches = re.findall(r'<section[^>]*>(.*?)</section>', content, re.DOTALL)
    sections['sections'] = [len(match) for match in section_matches]
    
    # Find all class names
    class_matches = re.findall(r'class=["\']([^"\']+)["\']', content)
    for match in class_matches:
        sections['classes'].update(match.split())
    
    # Find all IDs
    id_matches = re.findall(r'id=["\']([^"\']+)["\']', content)
    sections['ids'].update(id_matches)
    
    # Find headings
    h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', content, re.DOTALL)
    h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.DOTALL)
    for h in h1_matches + h2_matches:
        text = re.sub(r'<[^>]+>', '', h).strip()
        if text:
            sections['headings'].append(text[:100])  # First 100 chars
    
    # Find images
    img_matches = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    sections['images'] = img_matches[:20]  # First 20 images
    
    return sections

def extract_astro_component_info(astro_file):
    """Extract information from Astro component"""
    try:
        with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    info = {
        'classes': set(),
        'ids': set(),
        'headings': [],
        'images': [],
        'props': [],
        'imports': [],
    }
    
    # Find imports
    import_matches = re.findall(r'import\s+(\w+)\s+from\s+["\']([^"\']+)["\']', content)
    info['imports'] = [f"{name} from {path}" for name, path in import_matches[:10]]
    
    # Find props interface
    props_match = re.search(r'interface\s+Props\s*\{([^}]+)\}', content, re.DOTALL)
    if props_match:
        prop_lines = props_match.group(1).strip().split('\n')
        info['props'] = [line.strip() for line in prop_lines if line.strip() and not line.strip().startswith('//')]
    
    # Find class names in template
    class_matches = re.findall(r'class=["\']([^"\']+)["\']', content)
    for match in class_matches:
        info['classes'].update(match.split())
    
    # Find IDs
    id_matches = re.findall(r'id=["\']([^"\']+)["\']', content)
    info['ids'].update(id_matches)
    
    # Find headings
    h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', content, re.DOTALL)
    h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.DOTALL)
    for h in h1_matches + h2_matches:
        text = re.sub(r'<[^>]+>', '', h).strip()
        if text and '{' not in text:  # Skip template variables
            info['headings'].append(text[:100])
    
    # Find images
    img_matches = re.findall(r'src=["\']([^"\']+)["\']|imageUrl=["\']([^"\']+)["\']|desktopImage=["\']([^"\']+)["\']', content)
    for match in img_matches:
        for img in match:
            if img:
                info['images'].append(img)
    
    return info

def find_component_in_html(component_name, html_files):
    """Find where a component might be used in HTML files"""
    matches = []
    
    # Common mappings
    name_variations = {
        'Hero': ['hero', 'Hero'],
        'Nav': ['nav', 'navigation', 'Nav'],
        'Footer': ['footer', 'Footer'],
        'SimpleHero': ['hero', 'Hero'],
        'SplitHero': ['hero', 'Hero'],
        'ProductHero': ['hero', 'Hero'],
        'CTASection': ['cta', 'CTA', 'call-to-action'],
        'AwardsSection': ['awards', 'Awards', 'recognition'],
        'TestimonialsSection': ['testimonials', 'Testimonials', 'partners'],
        'TeamSection': ['team', 'Team'],
        'TimelineSection': ['timeline', 'Timeline'],
        'LogosSection': ['logos', 'Logos', 'clients'],
        'BSSOSSSection': ['bss', 'oss', 'BSS', 'OSS'],
        'InterfaceSection': ['interface', 'Interface'],
        'MVNOLaunchpadSection': ['mvno', 'launchpad', 'MVNO'],
    }
    
    search_terms = name_variations.get(component_name, [component_name.lower()])
    
    for html_file in html_files:
        try:
            with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read().lower()
            
            for term in search_terms:
                if term.lower() in content:
                    matches.append({
                        'file': html_file,
                        'term': term,
                    })
                    break
        except:
            pass
    
    return matches

def main():
    """Main comparison function"""
    components_dir = Path('src/components')
    reference_dir = Path('reference-html')
    
    # Get all components
    components = list(components_dir.glob('*.astro'))
    html_files = list(reference_dir.glob('*.html'))
    
    print(f"Found {len(components)} components")
    print(f"Found {len(html_files)} HTML files\n")
    
    results = {}
    
    for component_file in sorted(components):
        component_name = extract_component_name(component_file)
        print(f"Analyzing {component_name}...")
        
        astro_info = extract_astro_component_info(component_file)
        html_matches = find_component_in_html(component_name, html_files)
        
        results[component_name] = {
            'astro': astro_info,
            'html_matches': html_matches,
            'file': str(component_file),
        }
    
    # Save results
    import json
    with open('component-html-comparison.json', 'w', encoding='utf-8') as f:
        # Convert sets to lists for JSON
        json_results = {}
        for name, data in results.items():
        json_results[name] = {
            'file': data['file'],
            'html_matches': [{'file': str(m['file']), 'term': m['term']} for m in data['html_matches']],
                'astro': {
                    'classes': list(data['astro'].get('classes', []))[:50],
                    'ids': list(data['astro'].get('ids', []))[:20],
                    'headings': data['astro'].get('headings', [])[:10],
                    'images': data['astro'].get('images', [])[:10],
                    'props': data['astro'].get('props', [])[:20],
                    'imports': data['astro'].get('imports', [])[:10],
                }
            }
        json.dump(json_results, f, indent=2, ensure_ascii=False)
    
    print(f"\nResults saved to component-html-comparison.json")
    print(f"\nSummary:")
    for name, data in results.items():
        print(f"  {name}: {len(data['html_matches'])} HTML file(s) matched")

if __name__ == '__main__':
    main()

