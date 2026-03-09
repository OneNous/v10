#!/usr/bin/env python3
"""Systematic comparison of Astro components to reference HTML sections"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_section_from_html(html_file, section_class=None, section_id=None):
    """Extract a specific section from HTML file"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            soup = BeautifulSoup(f.read(), 'html.parser')
    except Exception as e:
        return {'error': str(e)}
    
    sections = []
    
    # Find sections by class
    if section_class:
        found = soup.find_all('section', class_=re.compile(section_class))
        sections.extend(found)
    
    # Find sections by ID
    if section_id:
        found = soup.find_all('section', id=section_id)
        sections.extend(found)
    
    # If no specific search, get all sections
    if not sections:
        sections = soup.find_all('section')[:10]  # Limit to first 10
    
    result = {
        'sections': [],
        'classes': set(),
        'ids': set(),
        'headings': [],
        'images': [],
        'buttons': [],
    }
    
    for section in sections:
        section_info = {
            'classes': section.get('class', []),
            'id': section.get('id'),
            'headings': [],
            'images': [],
            'buttons': [],
        }
        
        # Extract headings
        for h in section.find_all(['h1', 'h2', 'h3']):
            text = h.get_text(strip=True)
            if text:
                section_info['headings'].append(text[:100])
        
        # Extract images
        for img in section.find_all('img'):
            src = img.get('src', '')
            if src:
                section_info['images'].append(src)
        
        # Extract buttons/links
        for btn in section.find_all(['a', 'button']):
            text = btn.get_text(strip=True)
            href = btn.get('href', '')
            if text or href:
                section_info['buttons'].append({'text': text[:50], 'href': href[:100]})
        
        result['sections'].append(section_info)
        
        # Aggregate data
        if section.get('class'):
            result['classes'].update(section.get('class', []))
        if section.get('id'):
            result['ids'].add(section.get('id'))
        result['headings'].extend(section_info['headings'])
        result['images'].extend(section_info['images'])
        result['buttons'].extend(section_info['buttons'])
    
    # Convert sets to lists for JSON
    result['classes'] = list(result['classes'])[:50]
    result['ids'] = list(result['ids'])[:20]
    result['headings'] = result['headings'][:20]
    result['images'] = result['images'][:20]
    result['buttons'] = result['buttons'][:20]
    
    return result

def extract_astro_component(astro_file):
    """Extract information from Astro component"""
    try:
        with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    # Parse with BeautifulSoup for template part
    try:
        # Extract template part (after ---)
        parts = content.split('---')
        template = parts[-1] if len(parts) > 1 else content
        soup = BeautifulSoup(template, 'html.parser')
    except:
        soup = BeautifulSoup(content, 'html.parser')
    
    result = {
        'classes': set(),
        'ids': set(),
        'headings': [],
        'images': [],
        'buttons': [],
        'props': [],
        'sections': [],
    }
    
    # Find all sections
    sections = soup.find_all('section')
    
    for section in sections:
        section_info = {
            'classes': section.get('class', []),
            'id': section.get('id'),
            'headings': [],
            'images': [],
            'buttons': [],
        }
        
        # Extract headings
        for h in section.find_all(['h1', 'h2', 'h3']):
            text = h.get_text(strip=True)
            # Skip template variables
            if text and '{' not in text and 'Astro.props' not in str(h):
                section_info['headings'].append(text[:100])
        
        # Extract images
        for img in section.find_all('img'):
            src = img.get('src', '')
            if src and not src.startswith('{'):
                section_info['images'].append(src)
        
        # Extract buttons/links
        for btn in section.find_all(['a', 'button']):
            text = btn.get_text(strip=True)
            href = btn.get('href', '')
            if (text or href) and '{' not in str(btn):
                section_info['buttons'].append({'text': text[:50], 'href': href[:100]})
        
        result['sections'].append(section_info)
        
        # Aggregate
        if section.get('class'):
            result['classes'].update(section.get('class', []))
        if section.get('id'):
            result['ids'].add(section.get('id'))
        result['headings'].extend(section_info['headings'])
        result['images'].extend(section_info['images'])
        result['buttons'].extend(section_info['buttons'])
    
    # Extract props from frontmatter
    props_match = re.search(r'interface\s+Props\s*\{([^}]+)\}', content, re.DOTALL)
    if props_match:
        prop_lines = props_match.group(1).strip().split('\n')
        result['props'] = [line.strip() for line in prop_lines if line.strip() and not line.strip().startswith('//')][:20]
    
    # Convert sets to lists
    result['classes'] = list(result['classes'])[:50]
    result['ids'] = list(result['ids'])[:20]
    result['headings'] = result['headings'][:20]
    result['images'] = result['images'][:20]
    result['buttons'] = result['buttons'][:20]
    
    return result

def find_matching_html_sections(component_name, html_files):
    """Find HTML sections that might match a component"""
    matches = []
    
    # Component to HTML section mapping
    mappings = {
        'Hero': ['is-home-hero', 'hero', 'Hero'],
        'SimpleHero': ['hero', 'Hero'],
        'SplitHero': ['hero', 'Hero'],
        'ProductHero': ['hero', 'Hero'],
        'Nav': ['nav', 'navigation'],
        'Footer': ['footer'],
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
    
    search_terms = mappings.get(component_name, [component_name.lower()])
    
    for html_file in html_files:
        try:
            with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read().lower()
            
            for term in search_terms:
                if term.lower() in content:
                    matches.append(str(html_file))
                    break
        except:
            pass
    
    return matches

def main():
    """Main comparison function"""
    components_dir = Path('src/components')
    reference_dir = Path('reference-html')
    
    components = list(components_dir.glob('*.astro'))
    html_files = list(reference_dir.glob('*.html'))
    
    print(f"Comparing {len(components)} components to {len(html_files)} HTML files...\n")
    
    results = {}
    
    for component_file in sorted(components):
        component_name = component_file.stem
        print(f"Processing {component_name}...")
        
        # Extract component info
        astro_info = extract_astro_component(component_file)
        
        # Find matching HTML files
        matching_html = find_matching_html_sections(component_name, html_files)
        
        # Extract HTML sections from matching files
        html_sections = {}
        for html_file in matching_html[:3]:  # Limit to first 3 matches
            html_path = Path(html_file)
            html_info = extract_section_from_html(html_path)
            html_sections[str(html_path.name)] = html_info
        
        results[component_name] = {
            'astro': astro_info,
            'matching_html_files': matching_html[:5],
            'html_sections': html_sections,
        }
    
    # Save results
    with open('component-html-comparison.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    print(f"\n[OK] Comparison complete!")
    print(f"Results saved to component-html-comparison.json")
    
    # Generate summary report
    print("\n=== Summary ===")
    for name, data in results.items():
        html_count = len(data['matching_html_files'])
        sections_count = len(data['html_sections'])
        print(f"{name}: {html_count} HTML file(s), {sections_count} section(s) extracted")

if __name__ == '__main__':
    main()

