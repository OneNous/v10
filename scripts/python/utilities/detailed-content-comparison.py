#!/usr/bin/env python3
"""Detailed content comparison - find missing elements within sections"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_section_content(html_file, section_index):
    """Extract detailed content from a specific section"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            soup = BeautifulSoup(f.read(), 'html.parser')
    except Exception as e:
        return {'error': str(e)}
    
    sections = soup.find_all('section')
    if section_index >= len(sections):
        return {'error': 'Section index out of range'}
    
    section = sections[section_index]
    
    return {
        'classes': section.get('class', []),
        'id': section.get('id'),
        'data_attrs': {k: v for k, v in section.attrs.items() if k.startswith('data-')},
        'headings': [{'tag': h.name, 'text': h.get_text(strip=True), 'classes': h.get('class', [])} for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])],
        'paragraphs': [p.get_text(strip=True) for p in section.find_all('p') if p.get_text(strip=True)],
        'images': [{'src': img.get('src', ''), 'alt': img.get('alt', ''), 'classes': img.get('class', [])} for img in section.find_all('img')],
        'buttons': [{'text': btn.get_text(strip=True), 'href': btn.get('href', ''), 'classes': btn.get('class', [])} for btn in section.find_all(['button', 'a']) if btn.name == 'button' or 'button' in ' '.join(btn.get('class', []))],
        'links': [{'text': a.get_text(strip=True), 'href': a.get('href', ''), 'classes': a.get('class', [])} for a in section.find_all('a')],
        'html_structure': str(section)[:5000]  # First 5000 chars of HTML
    }

def extract_component_content(component_file):
    """Extract content from an Astro component"""
    try:
        with open(component_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    # Extract template part
    parts = content.split('---')
    template = parts[-1] if len(parts) > 1 else content
    
    try:
        soup = BeautifulSoup(template, 'html.parser')
    except:
        return {'error': 'Failed to parse'}
    
    # Find main section or first section
    section = soup.find('section')
    if not section:
        # If no section, get the whole template
        section = soup
    
    return {
        'classes': section.get('class', []) if hasattr(section, 'get') else [],
        'id': section.get('id') if hasattr(section, 'get') else None,
        'headings': [{'tag': h.name, 'text': h.get_text(strip=True), 'classes': h.get('class', [])} for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])],
        'paragraphs': [p.get_text(strip=True) for p in section.find_all('p') if p.get_text(strip=True)],
        'images': [{'src': img.get('src', ''), 'alt': img.get('alt', ''), 'classes': img.get('class', [])} for img in section.find_all('img')],
        'buttons': [{'text': btn.get_text(strip=True), 'href': btn.get('href', ''), 'classes': btn.get('class', [])} for btn in section.find_all(['button', 'a']) if btn.name == 'button' or 'button' in ' '.join(btn.get('class', []))],
        'links': [{'text': a.get_text(strip=True), 'href': a.get('href', ''), 'classes': a.get('class', [])} for a in section.find_all('a')],
        'html_structure': str(section)[:5000]
    }

# Map sections to components
section_mapping = {
    0: {'name': 'Hero', 'component': 'src/components/SimpleHero.astro'},
    1: {'name': 'Timeline', 'component': 'src/components/TimelineSection.astro'},
    2: {'name': 'Team', 'component': 'src/components/TeamSection.astro'},
    3: {'name': 'Effortel Advantage', 'component': 'src/pages/about.astro', 'inline': True},
    4: {'name': 'ProductPrettyImage', 'component': 'src/components/ProductPrettyImageSection.astro'},
    5: {'name': 'Testimonials', 'component': 'src/components/TestimonialsSection.astro'},
    6: {'name': 'Awards', 'component': 'src/components/AwardsSection.astro'},
    7: {'name': 'CTA', 'component': 'src/components/CTASection.astro'},
    8: {'name': 'Footer', 'component': 'src/components/Footer.astro'},
}

if __name__ == '__main__':
    ref_file = 'reference-html/about.html'
    differences = {}
    
    print("Comparing sections to components...\n")
    
    for section_idx, mapping in section_mapping.items():
        print(f"Section {section_idx}: {mapping['name']}")
        
        # Get reference content
        ref_content = extract_section_content(ref_file, section_idx)
        if 'error' in ref_content:
            print(f"  Error: {ref_content['error']}\n")
            continue
        
        # Get component content
        if mapping.get('inline'):
            # For inline sections, extract from about.astro
            # This is a simplified approach - would need more sophisticated parsing
            component_content = {'note': 'Inline section in about.astro'}
        else:
            component_content = extract_component_content(mapping['component'])
            if 'error' in component_content:
                print(f"  Error: {component_content['error']}\n")
                continue
        
        # Compare
        section_diff = {
            'ref_headings': len(ref_content['headings']),
            'comp_headings': len(component_content.get('headings', [])),
            'ref_images': len(ref_content['images']),
            'comp_images': len(component_content.get('images', [])),
            'ref_buttons': len(ref_content['buttons']),
            'comp_buttons': len(component_content.get('buttons', [])),
            'ref_links': len(ref_content['links']),
            'comp_links': len(component_content.get('links', [])),
        }
        
        # Check for missing elements
        missing = []
        
        if section_diff['ref_headings'] != section_diff['comp_headings']:
            missing.append(f"Headings: ref has {section_diff['ref_headings']}, component has {section_diff['comp_headings']}")
        
        if section_diff['ref_images'] != section_diff['comp_images']:
            missing.append(f"Images: ref has {section_diff['ref_images']}, component has {section_diff['comp_images']}")
        
        if section_diff['ref_buttons'] != section_diff['comp_buttons']:
            missing.append(f"Buttons: ref has {section_diff['ref_buttons']}, component has {section_diff['comp_buttons']}")
        
        if section_diff['ref_links'] != section_diff['comp_links']:
            missing.append(f"Links: ref has {section_diff['ref_links']}, component has {section_diff['comp_links']}")
        
        if missing:
            print(f"  WARNING: Differences found:")
            for m in missing:
                print(f"     - {m}")
            differences[section_idx] = {
                'name': mapping['name'],
                'differences': missing,
                'ref_content': ref_content,
                'component_content': component_content
            }
        else:
            print(f"  OK: Matches")
        
        print()
    
    # Save results
    with open('detailed-content-differences.json', 'w', encoding='utf-8') as f:
        json.dump(differences, f, indent=2, ensure_ascii=False)
    
    print(f"\nFound {len(differences)} sections with differences")
    print("Results saved to detailed-content-differences.json")

