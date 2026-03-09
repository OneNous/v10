#!/usr/bin/env python3
"""Extract key content from reference HTML files for comparison"""

import os
import re
from pathlib import Path
import json

def extract_page_content(html_file):
    """Extract key content elements from HTML"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    result = {
        'file': os.path.basename(html_file),
        'title': None,
        'meta_description': None,
        'og_image': None,
        'h1_headings': [],
        'h2_headings': [],
        'sections': [],
        'images': [],
        'buttons': [],
        'key_text': []
    }
    
    # Title
    title_match = re.search(r'<title[^>]*>(.*?)</title>', content, re.DOTALL)
    if title_match:
        result['title'] = re.sub(r'\s+', ' ', title_match.group(1).strip())
    
    # Meta description
    desc_match = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']+)["\']', content)
    if desc_match:
        result['meta_description'] = desc_match.group(1)
    
    # OG image
    og_match = re.search(r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']', content)
    if og_match:
        result['og_image'] = og_match.group(1)
    
    # H1 headings
    h1_matches = re.findall(r'<h1[^>]*>(.*?)</h1>', content, re.DOTALL)
    for h1 in h1_matches:
        text = re.sub(r'<[^>]+>', '', h1).strip()
        if text:
            result['h1_headings'].append(text)
    
    # H2 headings
    h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.DOTALL)
    for h2 in h2_matches[:10]:  # Limit to first 10
        text = re.sub(r'<[^>]+>', '', h2).strip()
        if text:
            result['h2_headings'].append(text)
    
    # Sections
    section_matches = re.findall(r'<section[^>]*>', content)
    result['sections'] = len(section_matches)
    
    # Images (limit to first 20)
    img_matches = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content)
    for img in img_matches[:20]:
        if img.startswith('http') or img.startswith('/'):
            result['images'].append(img)
    
    # Buttons (text content)
    button_matches = re.findall(r'<a[^>]*class=["\'][^"\']*button[^"\']*["\'][^>]*>(.*?)</a>', content, re.DOTALL)
    for btn in button_matches[:10]:
        text = re.sub(r'<[^>]+>', '', btn).strip()
        if text:
            result['buttons'].append(text)
    
    # Key phrases
    key_phrases = [
        r'Pioneering the Future',
        r'15\+ years',
        r'empowering CSPs',
        r'Your Growth is Our Priority',
        r'Effortel Advantage',
        r'Voices of Success',
        r'Ready to transform'
    ]
    for phrase in key_phrases:
        if re.search(phrase, content, re.IGNORECASE):
            result['key_text'].append(phrase)
    
    return result

def main():
    """Extract content from all reference HTML files"""
    ref_dir = Path('reference-html')
    
    # Core pages to review
    pages = [
        'home.html',
        'about.html',
        'services.html',
        'contact.html',
        'career.html',
        'case-studies.html',
        'events.html',
        'book-a-meeting.html',
        'categories-blog.html',
        'categories-news.html',
        'products-ems.html',
        'solutions-mvno-launchpad.html',
        'solutions-mno-mobile-network-operator.html',
    ]
    
    results = {}
    
    print("Extracting content from reference HTML files...")
    for page in pages:
        file_path = ref_dir / page
        if file_path.exists():
            print(f"  Processing {page}...")
            results[page] = extract_page_content(file_path)
        else:
            print(f"  ⚠️  {page} not found")
    
    # Save results
    output_file = 'reference-content-extract.json'
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    print(f"\n✅ Extracted content from {len(results)} pages")
    print(f"Results saved to {output_file}")
    
    # Print summary
    print("\n=== Summary ===")
    for page, data in results.items():
        if 'error' not in data:
            print(f"\n{page}:")
            print(f"  Title: {data.get('title', 'N/A')}")
            print(f"  Sections: {data.get('sections', 0)}")
            print(f"  H1: {len(data.get('h1_headings', []))}")
            print(f"  H2: {len(data.get('h2_headings', []))}")
            print(f"  Images: {len(data.get('images', []))}")

if __name__ == '__main__':
    main()

