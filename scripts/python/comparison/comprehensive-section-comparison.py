#!/usr/bin/env python3
"""Comprehensive section-by-section comparison of reference HTML vs Astro pages"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_all_sections(html_file):
    """Extract ALL sections with complete structure"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            soup = BeautifulSoup(f.read(), 'html.parser')
    except Exception as e:
        return {'error': str(e)}
    
    sections = []
    for i, section in enumerate(soup.find_all('section')):
        section_data = {
            'index': i,
            'classes': section.get('class', []),
            'id': section.get('id'),
            'data_attrs': {k: v for k, v in section.attrs.items() if k.startswith('data-')},
            'headings': [],
            'paragraphs': [],
            'images': [],
            'buttons': [],
            'links': [],
            'text_content': section.get_text(strip=True)[:200] if section.get_text(strip=True) else '',
        }
        
        # Extract headings
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            section_data['headings'].append({
                'tag': h.name,
                'text': h.get_text(strip=True),
                'classes': h.get('class', [])
            })
        
        # Extract paragraphs
        for p in section.find_all('p'):
            text = p.get_text(strip=True)
            if text:
                section_data['paragraphs'].append(text[:100])
        
        # Extract images
        for img in section.find_all('img'):
            section_data['images'].append({
                'src': img.get('src', ''),
                'alt': img.get('alt', ''),
                'classes': img.get('class', [])
            })
        
        # Extract buttons
        for btn in section.find_all(['button', 'a']):
            if btn.name == 'button' or (btn.name == 'a' and 'button' in ' '.join(btn.get('class', []))):
                section_data['buttons'].append({
                    'text': btn.get_text(strip=True),
                    'href': btn.get('href', ''),
                    'classes': btn.get('class', [])
                })
        
        sections.append(section_data)
    
    return sections

def extract_astro_sections(astro_file):
    """Extract sections from Astro file"""
    try:
        with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    # Extract template part (after ---)
    parts = content.split('---')
    template = parts[-1] if len(parts) > 1 else content
    
    try:
        soup = BeautifulSoup(template, 'html.parser')
    except:
        return {'error': 'Failed to parse Astro template'}
    
    sections = []
    for i, section in enumerate(soup.find_all('section')):
        section_data = {
            'index': i,
            'classes': section.get('class', []),
            'id': section.get('id'),
            'data_attrs': {k: v for k, v in section.attrs.items() if k.startswith('data-')},
            'headings': [],
            'paragraphs': [],
            'images': [],
            'buttons': [],
            'links': [],
            'text_content': section.get_text(strip=True)[:200] if section.get_text(strip=True) else '',
        }
        
        # Extract headings
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            section_data['headings'].append({
                'tag': h.name,
                'text': h.get_text(strip=True),
                'classes': h.get('class', [])
            })
        
        # Extract paragraphs
        for p in section.find_all('p'):
            text = p.get_text(strip=True)
            if text:
                section_data['paragraphs'].append(text[:100])
        
        # Extract images
        for img in section.find_all('img'):
            section_data['images'].append({
                'src': img.get('src', ''),
                'alt': img.get('alt', ''),
                'classes': img.get('class', [])
            })
        
        # Extract buttons
        for btn in section.find_all(['button', 'a']):
            if btn.name == 'button' or (btn.name == 'a' and 'button' in ' '.join(btn.get('class', []))):
                section_data['buttons'].append({
                    'text': btn.get_text(strip=True),
                    'href': btn.get('href', ''),
                    'classes': btn.get('class', [])
                })
        
        sections.append(section_data)
    
    return sections

def compare_sections(ref_sections, astro_sections):
    """Compare sections and find differences"""
    differences = {
        'missing_sections': [],
        'extra_sections': [],
        'section_differences': []
    }
    
    # Check for missing sections
    for i, ref_sec in enumerate(ref_sections):
        if i >= len(astro_sections):
            differences['missing_sections'].append({
                'index': i,
                'ref_heading': ref_sec['headings'][0]['text'] if ref_sec['headings'] else 'No heading',
                'ref_classes': ref_sec['classes']
            })
            continue
        
        astro_sec = astro_sections[i]
        
        # Compare headings
        ref_headings = [h['text'] for h in ref_sec['headings']]
        astro_headings = [h['text'] for h in astro_sec['headings']]
        
        if ref_headings != astro_headings:
            differences['section_differences'].append({
                'index': i,
                'type': 'headings',
                'ref': ref_headings,
                'astro': astro_headings
            })
        
        # Compare images
        ref_images = [img['src'] for img in ref_sec['images']]
        astro_images = [img['src'] for img in astro_sec['images']]
        
        if len(ref_images) != len(astro_images):
            differences['section_differences'].append({
                'index': i,
                'type': 'image_count',
                'ref_count': len(ref_images),
                'astro_count': len(astro_images)
            })
    
    # Check for extra sections
    if len(astro_sections) > len(ref_sections):
        for i in range(len(ref_sections), len(astro_sections)):
            astro_sec = astro_sections[i]
            differences['extra_sections'].append({
                'index': i,
                'heading': astro_sec['headings'][0]['text'] if astro_sec['headings'] else 'No heading',
                'classes': astro_sec['classes']
            })
    
    return differences

# Main execution
if __name__ == '__main__':
    page_mapping = {
        'about': {
            'ref': 'reference-html/about.html',
            'astro': 'src/pages/about.astro'
        }
    }
    
    all_differences = {}
    
    for page_name, paths in page_mapping.items():
        print(f"Comparing {page_name}...")
        
        ref_sections = extract_all_sections(paths['ref'])
        astro_sections = extract_astro_sections(paths['astro'])
        
        if 'error' in ref_sections:
            print(f"Error extracting reference: {ref_sections['error']}")
            continue
        
        if 'error' in astro_sections:
            print(f"Error extracting Astro: {astro_sections['error']}")
            continue
        
        print(f"Reference sections: {len(ref_sections)}")
        print(f"Astro sections: {len(astro_sections)}")
        
        differences = compare_sections(ref_sections, astro_sections)
        all_differences[page_name] = {
            'ref_count': len(ref_sections),
            'astro_count': len(astro_sections),
            'differences': differences
        }
    
    # Save results
    with open('section-comparison-results.json', 'w', encoding='utf-8') as f:
        json.dump(all_differences, f, indent=2, ensure_ascii=False)
    
    print("\n=== SUMMARY ===")
    for page_name, data in all_differences.items():
        print(f"\n{page_name}:")
        print(f"  Reference sections: {data['ref_count']}")
        print(f"  Astro sections: {data['astro_count']}")
        print(f"  Missing sections: {len(data['differences']['missing_sections'])}")
        print(f"  Extra sections: {len(data['differences']['extra_sections'])}")
        print(f"  Section differences: {len(data['differences']['section_differences'])}")
    
    print("\nResults saved to section-comparison-results.json")

