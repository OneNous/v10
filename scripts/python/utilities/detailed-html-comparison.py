#!/usr/bin/env python3
"""Detailed line-by-line comparison of reference HTML vs Astro pages"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_sections_from_html(html_file):
    """Extract all sections with their full content"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            soup = BeautifulSoup(f.read(), 'html.parser')
    except Exception as e:
        return {'error': str(e)}
    
    sections = []
    
    # Find all sections
    for section in soup.find_all('section'):
        section_data = {
            'classes': section.get('class', []),
            'id': section.get('id'),
            'html': str(section),
            'headings': [],
            'paragraphs': [],
            'images': [],
            'buttons': [],
            'links': [],
            'text_content': section.get_text(strip=True)[:500],  # First 500 chars
        }
        
        # Extract headings
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            text = h.get_text(strip=True)
            if text:
                section_data['headings'].append({
                    'level': h.name,
                    'text': text,
                    'classes': h.get('class', []),
                })
        
        # Extract paragraphs
        for p in section.find_all('p'):
            text = p.get_text(strip=True)
            if text and len(text) > 10:  # Only meaningful paragraphs
                section_data['paragraphs'].append(text[:200])
        
        # Extract images
        for img in section.find_all('img'):
            section_data['images'].append({
                'src': img.get('src', ''),
                'alt': img.get('alt', ''),
                'classes': img.get('class', []),
            })
        
        # Extract buttons
        for btn in section.find_all(['button', 'a']):
            if btn.name == 'button' or (btn.name == 'a' and 'button' in ' '.join(btn.get('class', []))):
                text = btn.get_text(strip=True)
                href = btn.get('href', '')
                section_data['buttons'].append({
                    'text': text[:100],
                    'href': href,
                    'classes': btn.get('class', []),
                })
        
        sections.append(section_data)
    
    return {
        'file': str(html_file),
        'sections': sections,
        'total_sections': len(sections),
    }

def extract_sections_from_astro(astro_file):
    """Extract all sections from Astro file"""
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
        return {'error': 'Could not parse Astro template'}
    
    sections = []
    
    # Find all sections
    for section in soup.find_all('section'):
        section_data = {
            'classes': section.get('class', []),
            'id': section.get('id'),
            'html': str(section)[:2000],  # First 2000 chars
            'headings': [],
            'paragraphs': [],
            'images': [],
            'buttons': [],
            'links': [],
            'text_content': section.get_text(strip=True)[:500],
        }
        
        # Extract headings (skip template variables)
        for h in section.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']):
            text = h.get_text(strip=True)
            # Skip if contains template syntax
            if text and '{' not in str(h) and 'Astro.props' not in str(h):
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
        
        # Extract buttons
        for btn in section.find_all(['button', 'a']):
            if btn.name == 'button' or (btn.name == 'a' and 'button' in ' '.join(btn.get('class', []))):
                text = btn.get_text(strip=True)
                href = btn.get('href', '')
                if '{' not in str(btn):
                    section_data['buttons'].append({
                        'text': text[:100],
                        'href': href,
                        'classes': btn.get('class', []),
                    })
        
        sections.append(section_data)
    
    return {
        'file': str(astro_file),
        'sections': sections,
        'total_sections': len(sections),
    }

def compare_sections(html_sections, astro_sections):
    """Compare HTML sections with Astro sections"""
    differences = []
    
    # Compare section count
    if len(html_sections) != len(astro_sections):
        differences.append({
            'type': 'section_count',
            'html_count': len(html_sections),
            'astro_count': len(astro_sections),
            'message': f'Section count mismatch: HTML has {len(html_sections)}, Astro has {len(astro_sections)}',
        })
    
    # Compare each section
    max_sections = max(len(html_sections), len(astro_sections))
    for i in range(max_sections):
        html_sec = html_sections[i] if i < len(html_sections) else None
        astro_sec = astro_sections[i] if i < len(astro_sections) else None
        
        if not html_sec:
            differences.append({
                'type': 'missing_section',
                'index': i,
                'message': f'Astro has extra section at index {i}',
            })
            continue
        
        if not astro_sec:
            differences.append({
                'type': 'missing_section',
                'index': i,
                'message': f'Missing section at index {i}',
                'html_classes': html_sec.get('classes', []),
                'html_headings': [h['text'] for h in html_sec.get('headings', [])[:3]],
            })
            continue
        
        # Compare headings
        html_headings = [h['text'] for h in html_sec.get('headings', [])]
        astro_headings = [h['text'] for h in astro_sec.get('headings', [])]
        
        if html_headings != astro_headings:
            differences.append({
                'type': 'heading_mismatch',
                'section_index': i,
                'html_headings': html_headings,
                'astro_headings': astro_headings,
            })
        
        # Compare images
        html_images = [img['src'] for img in html_sec.get('images', [])]
        astro_images = [img['src'] for img in astro_sec.get('images', [])]
        
        missing_images = set(html_images) - set(astro_images)
        if missing_images:
            differences.append({
                'type': 'missing_images',
                'section_index': i,
                'missing': list(missing_images)[:5],
            })
        
        # Compare buttons
        html_buttons = [btn['text'] for btn in html_sec.get('buttons', [])]
        astro_buttons = [btn['text'] for btn in astro_sec.get('buttons', [])]
        
        if len(html_buttons) != len(astro_buttons):
            differences.append({
                'type': 'button_count_mismatch',
                'section_index': i,
                'html_count': len(html_buttons),
                'astro_count': len(astro_buttons),
                'html_buttons': html_buttons[:5],
                'astro_buttons': astro_buttons[:5],
            })
    
    return differences

def main():
    """Main comparison function"""
    reference_dir = Path('reference-html')
    pages_dir = Path('src/pages')
    
    # Page mapping
    page_mapping = {
        'home.html': 'index.astro',
        'about.html': 'about.astro',
        'services.html': 'services.astro',
        'contact.html': 'contact.astro',
        'career.html': 'career.astro',
        'case-studies.html': 'case-studies.astro',
        'events.html': 'events.astro',
        'book-a-meeting.html': 'book-a-meeting.astro',
        'categories-blog.html': 'categories/blog.astro',
        'categories-news.html': 'categories/news.astro',
        'products-ems.html': 'products/ems.astro',
        'solutions-mvno-launchpad.html': 'solutions/mvno-launchpad.astro',
        'solutions-mno-mobile-network-operator.html': 'solutions/mno-mobile-network-operator.astro',
    }
    
    print("Starting detailed HTML comparison...\n")
    
    all_differences = {}
    
    for html_file_name, astro_file_name in page_mapping.items():
        html_file = reference_dir / html_file_name
        astro_file = pages_dir / astro_file_name
        
        if not html_file.exists():
            print(f"⚠️  Reference HTML not found: {html_file_name}")
            continue
        
        if not astro_file.exists():
            print(f"⚠️  Astro file not found: {astro_file_name}")
            continue
        
        print(f"Comparing {html_file_name} ↔ {astro_file_name}...")
        
        # Extract sections
        html_data = extract_sections_from_html(html_file)
        astro_data = extract_sections_from_astro(astro_file)
        
        if 'error' in html_data or 'error' in astro_data:
            print(f"  ❌ Error extracting sections")
            continue
        
        # Compare
        differences = compare_sections(
            html_data.get('sections', []),
            astro_data.get('sections', [])
        )
        
        if differences:
            all_differences[html_file_name] = {
                'html_sections': html_data.get('total_sections', 0),
                'astro_sections': astro_data.get('total_sections', 0),
                'differences': differences,
            }
            print(f"  ❌ Found {len(differences)} difference(s)")
        else:
            print(f"  ✅ Sections match")
    
    # Save results
    with open('detailed-html-differences.json', 'w', encoding='utf-8') as f:
        json.dump(all_differences, f, indent=2, ensure_ascii=False)
    
    # Print summary
    print(f"\n=== Summary ===")
    print(f"Pages with differences: {len(all_differences)}")
    
    for page, data in all_differences.items():
        print(f"\n{page}:")
        print(f"  HTML sections: {data['html_sections']}")
        print(f"  Astro sections: {data['astro_sections']}")
        print(f"  Differences: {len(data['differences'])}")
        
        # Show first few differences
        for diff in data['differences'][:5]:
            print(f"    - {diff.get('type', 'unknown')}: {diff.get('message', '')}")

if __name__ == '__main__':
    main()

