#!/usr/bin/env python3
"""Comprehensive content review - check headings, images, buttons"""

import os
import re
import json
from pathlib import Path

def extract_h1_headings(html_file):
    """Extract H1 headings from HTML"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return []
    
    h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', content, re.DOTALL)
    headings = []
    for h1 in h1_matches:
        text = re.sub(r'<[^>]+>', '', h1).strip()
        text = re.sub(r'\s+', ' ', text)
        if text:
            headings.append(text)
    return headings

def extract_h2_headings(html_file, limit=10):
    """Extract H2 headings from HTML"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return []
    
    h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.DOTALL)
    headings = []
    for h2 in h2_matches[:limit]:
        text = re.sub(r'<[^>]+>', '', h2).strip()
        text = re.sub(r'\s+', ' ', text)
        if text:
            headings.append(text)
    return headings

def extract_image_sources(html_file, limit=30):
    """Extract image sources from HTML"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return []
    
    # Match img src attributes
    img_matches = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    images = []
    for img in img_matches[:limit]:
        if img.startswith('http') or img.startswith('/'):
            images.append(img)
    return images

def extract_astro_content(astro_file):
    """Extract content from Astro file"""
    try:
        with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    result = {
        'h1_headings': [],
        'h2_headings': [],
        'images': []
    }
    
    # H1 headings
    h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', content, re.DOTALL)
    for h1 in h1_matches:
        text = re.sub(r'<[^>]+>', '', h1).strip()
        text = re.sub(r'\s+', ' ', text)
        if text and '{' not in text:  # Skip template variables
            result['h1_headings'].append(text)
    
    # H2 headings
    h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.DOTALL)
    for h2 in h2_matches[:10]:
        text = re.sub(r'<[^>]+>', '', h2).strip()
        text = re.sub(r'\s+', ' ', text)
        if text and '{' not in text:  # Skip template variables
            result['h2_headings'].append(text)
    
    # Images
    img_matches = re.findall(r'src=["\']([^"\']+)["\']|imageUrl=["\']([^"\']+)["\']|desktopImage=["\']([^"\']+)["\']|mobileImage=["\']([^"\']+)["\']', content)
    for match in img_matches[:30]:
        for img in match:
            if img and (img.startswith('/assets') or img.startswith('http')):
                result['images'].append(img)
    
    return result

def main():
    """Compare content between reference and Astro"""
    page_mapping = {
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
        'solutions-mvno-launchpad.html': 'src/pages/solutions/mvno-launchpad.astro',
        'solutions-mno-mobile-network-operator.html': 'src/pages/solutions/mno-mobile-network-operator.astro',
    }
    
    results = {}
    
    print("Extracting content from all pages...")
    for ref_file, astro_file in page_mapping.items():
        ref_path = Path('reference-html') / ref_file
        astro_path = Path(astro_file)
        
        if not ref_path.exists() or not astro_path.exists():
            continue
        
        print(f"  Processing {ref_file}...")
        
        ref_h1 = extract_h1_headings(ref_path)
        ref_h2 = extract_h2_headings(ref_path)
        ref_images = extract_image_sources(ref_path)
        
        astro_content = extract_astro_content(astro_path)
        
        results[ref_file] = {
            'reference': {
                'h1_count': len(ref_h1),
                'h2_count': len(ref_h2),
                'image_count': len(ref_images),
                'h1_headings': ref_h1,
                'h2_headings': ref_h2[:5],  # First 5
            },
            'astro': {
                'h1_count': len(astro_content.get('h1_headings', [])),
                'h2_count': len(astro_content.get('h2_headings', [])),
                'image_count': len(astro_content.get('images', [])),
                'h1_headings': astro_content.get('h1_headings', [])[:5],
                'h2_headings': astro_content.get('h2_headings', [])[:5],
            }
        }
    
    # Save results
    with open('content-comparison.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    print(f"\nContent comparison saved to content-comparison.json")
    
    # Print summary
    print("\n=== Summary ===")
    for page, data in results.items():
        ref = data['reference']
        astro = data['astro']
        print(f"\n{page}:")
        print(f"  H1: Ref={ref['h1_count']}, Astro={astro['h1_count']}")
        print(f"  H2: Ref={ref['h2_count']}, Astro={astro['h2_count']}")
        print(f"  Images: Ref={ref['image_count']}, Astro={astro['image_count']}")

if __name__ == '__main__':
    main()

