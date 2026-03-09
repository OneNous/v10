#!/usr/bin/env python3
"""Find ALL missing sections and elements by comparing reference HTML to Astro"""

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
            'text_content': section.get_text(strip=True)[:300],
        }
        
        # Extract all headings
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            text = h.get_text(strip=True)
            if text:
                section_data['headings'].append({
                    'level': h.name,
                    'text': text,
                    'classes': h.get('class', []),
                })
        
        # Extract all paragraphs
        for p in section.find_all('p'):
            text = p.get_text(strip=True)
            if text and len(text) > 10:
                section_data['paragraphs'].append(text[:200])
        
        # Extract all images
        for img in section.find_all('img'):
            section_data['images'].append({
                'src': img.get('src', ''),
                'alt': img.get('alt', ''),
                'classes': img.get('class', []),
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
    
    # Extract template part
    parts = content.split('---')
    template = parts[-1] if len(parts) > 1 else content
    
    try:
        soup = BeautifulSoup(template, 'html.parser')
    except:
        return {'error': 'Could not parse'}
    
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
            'text_content': section.get_text(strip=True)[:300],
        }
        
        # Extract headings (skip template vars)
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            text = h.get_text(strip=True)
            if text and '{' not in str(h):
                section_data['headings'].append({
                    'level': h.name,
                    'text': text,
                    'classes': h.get('class', []),
                })
        
        # Extract paragraphs
        for p in section.find_all('p'):
            text = p.get_text(strip=True)
            if text and len(text) > 10 and '{' not in str(p):
                section_data['paragraphs'].append(text[:200])
        
        # Extract images
        for img in section.find_all('img'):
            src = img.get('src', '')
            if src and not src.startswith('{'):
                section_data['images'].append({
                    'src': src,
                    'alt': img.get('alt', ''),
                    'classes': img.get('class', []),
                })
        
        sections.append(section_data)
    
    return sections

def main():
    """Compare about.html to about.astro"""
    html_file = Path('reference-html/about.html')
    astro_file = Path('src/pages/about.astro')
    
    if not html_file.exists() or not astro_file.exists():
        print("Files not found")
        return
    
    html_sections = extract_all_sections(html_file)
    astro_sections = extract_astro_sections(astro_file)
    
    print(f"Reference HTML has {len(html_sections)} sections")
    print(f"Astro has {len(astro_sections)} sections")
    print("\n" + "="*80)
    
    # Compare section by section
    max_sections = max(len(html_sections), len(astro_sections))
    differences = []
    
    for i in range(max_sections):
        html_sec = html_sections[i] if i < len(html_sections) else None
        astro_sec = astro_sections[i] if i < len(astro_sections) else None
        
        print(f"\nSection {i}:")
        
        if not html_sec:
            print(f"  MISSING IN REFERENCE: Astro has extra section")
            differences.append({'section': i, 'type': 'extra_in_astro'})
            continue
        
        if not astro_sec:
            print(f"  MISSING IN ASTRO: Reference has section with:")
            print(f"    Classes: {html_sec.get('classes', [])}")
            print(f"    Headings: {[h['text'][:50] for h in html_sec.get('headings', [])[:3]]}")
            differences.append({
                'section': i,
                'type': 'missing_in_astro',
                'html_classes': html_sec.get('classes', []),
                'html_headings': [h['text'] for h in html_sec.get('headings', [])],
            })
            continue
        
        # Compare headings
        html_headings = [h['text'] for h in html_sec.get('headings', [])]
        astro_headings = [h['text'] for h in astro_sec.get('headings', [])]
        
        if html_headings != astro_headings:
            print(f"  HEADING MISMATCH:")
            print(f"    HTML: {html_headings[:3]}")
            print(f"    Astro: {astro_headings[:3]}")
            differences.append({
                'section': i,
                'type': 'heading_mismatch',
                'html': html_headings,
                'astro': astro_headings,
            })
        
        # Compare images
        html_images = len(html_sec.get('images', []))
        astro_images = len(astro_sec.get('images', []))
        
        if html_images != astro_images:
            print(f"  IMAGE COUNT MISMATCH: HTML has {html_images}, Astro has {astro_images}")
            differences.append({
                'section': i,
                'type': 'image_count_mismatch',
                'html_count': html_images,
                'astro_count': astro_images,
            })
    
    # Save differences
    with open('missing-sections-about.json', 'w', encoding='utf-8') as f:
        json.dump(differences, f, indent=2, ensure_ascii=False)
    
    print(f"\n\nTotal differences found: {len(differences)}")
    print("Saved to missing-sections-about.json")

if __name__ == '__main__':
    main()

