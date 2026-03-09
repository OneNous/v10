#!/usr/bin/env python3
"""Comprehensive review of all pages - extract and compare"""

import os
import re
import json
from pathlib import Path

def extract_meta_tags(html_file):
    """Extract meta tags from HTML file"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    result = {
        'title': None,
        'meta_description': None,
        'og_title': None,
        'og_description': None,
        'og_image': None,
        'og_type': None,
        'twitter_card': None,
        'twitter_title': None,
        'twitter_description': None,
        'twitter_image': None,
    }
    
    # Title
    title_match = re.search(r'<title[^>]*>(.*?)</title>', content, re.DOTALL)
    if title_match:
        result['title'] = re.sub(r'\s+', ' ', title_match.group(1).strip()).replace('&amp;', '&')
    
    # Meta description
    desc_match = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']+)["\']', content)
    if desc_match:
        result['meta_description'] = desc_match.group(1)
    
    # OG tags
    og_title_match = re.search(r'<meta\s+property=["\']og:title["\']\s+content=["\']([^"\']+)["\']', content)
    if og_title_match:
        result['og_title'] = og_title_match.group(1)
    
    og_desc_match = re.search(r'<meta\s+property=["\']og:description["\']\s+content=["\']([^"\']+)["\']', content)
    if og_desc_match:
        result['og_description'] = og_desc_match.group(1)
    
    og_image_match = re.search(r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']', content)
    if og_image_match:
        result['og_image'] = og_image_match.group(1)
    
    og_type_match = re.search(r'<meta\s+property=["\']og:type["\']\s+content=["\']([^"\']+)["\']', content)
    if og_type_match:
        result['og_type'] = og_type_match.group(1)
    
    # Twitter tags
    tw_card_match = re.search(r'<meta\s+name=["\']twitter:card["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_card_match:
        result['twitter_card'] = tw_card_match.group(1)
    
    tw_title_match = re.search(r'<meta\s+name=["\']twitter:title["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_title_match:
        result['twitter_title'] = tw_title_match.group(1)
    
    tw_desc_match = re.search(r'<meta\s+name=["\']twitter:description["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_desc_match:
        result['twitter_description'] = tw_desc_match.group(1)
    
    tw_image_match = re.search(r'<meta\s+name=["\']twitter:image["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_image_match:
        result['twitter_image'] = tw_image_match.group(1)
    
    return result

def extract_astro_meta_tags(astro_file):
    """Extract meta tags from Astro file"""
    try:
        with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    result = {
        'title': None,
        'meta_description': None,
        'og_title': None,
        'og_description': None,
        'og_image': None,
        'og_type': None,
        'twitter_card': None,
        'twitter_title': None,
        'twitter_description': None,
        'twitter_image': None,
    }
    
    # Title - check frontmatter first, then HTML
    title_match = re.search(r'title\s*[:=]\s*["\']([^"\']+)["\']', content)
    if title_match:
        result['title'] = title_match.group(1)
    else:
        title_match = re.search(r'<title[^>]*>(.*?)</title>', content, re.DOTALL)
        if title_match:
            result['title'] = re.sub(r'\s+', ' ', title_match.group(1).strip())
    
    # Meta description
    desc_match = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']+)["\']', content)
    if desc_match:
        result['meta_description'] = desc_match.group(1)
    
    # OG tags
    og_title_match = re.search(r'<meta\s+property=["\']og:title["\']\s+content=["\']([^"\']+)["\']', content)
    if og_title_match:
        result['og_title'] = og_title_match.group(1)
    
    og_desc_match = re.search(r'<meta\s+property=["\']og:description["\']\s+content=["\']([^"\']+)["\']', content)
    if og_desc_match:
        result['og_description'] = og_desc_match.group(1)
    
    og_image_match = re.search(r'<meta\s+property=["\']og:image["\']\s+content=["\']([^"\']+)["\']', content)
    if og_image_match:
        result['og_image'] = og_image_match.group(1)
    
    og_type_match = re.search(r'<meta\s+property=["\']og:type["\']\s+content=["\']([^"\']+)["\']', content)
    if og_type_match:
        result['og_type'] = og_type_match.group(1)
    
    # Twitter tags
    tw_card_match = re.search(r'<meta\s+name=["\']twitter:card["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_card_match:
        result['twitter_card'] = tw_card_match.group(1)
    
    tw_title_match = re.search(r'<meta\s+name=["\']twitter:title["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_title_match:
        result['twitter_title'] = tw_title_match.group(1)
    
    tw_desc_match = re.search(r'<meta\s+name=["\']twitter:description["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_desc_match:
        result['twitter_description'] = tw_desc_match.group(1)
    
    tw_image_match = re.search(r'<meta\s+name=["\']twitter:image["\']\s+content=["\']([^"\']+)["\']', content)
    if tw_image_match:
        result['twitter_image'] = tw_image_match.group(1)
    
    return result

def main():
    """Compare all pages"""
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
    
    issues = []
    
    print("Comparing all pages...")
    for ref_file, astro_file in page_mapping.items():
        ref_path = Path('reference-html') / ref_file
        astro_path = Path(astro_file)
        
        if not ref_path.exists():
            print(f"  WARNING: {ref_file} not found")
            continue
        
        if not astro_path.exists():
            issues.append({
                'page': ref_file,
                'issue': 'Astro file not found',
                'file': astro_file
            })
            continue
        
        print(f"  Checking {ref_file}...")
        ref_meta = extract_meta_tags(ref_path)
        astro_meta = extract_astro_meta_tags(astro_path)
        
        # Compare
        if ref_meta.get('title') and astro_meta.get('title'):
            if ref_meta['title'] != astro_meta['title']:
                issues.append({
                    'page': ref_file,
                    'issue': 'Title mismatch',
                    'reference': ref_meta['title'],
                    'astro': astro_meta['title']
                })
        
        if ref_meta.get('meta_description') and astro_meta.get('meta_description'):
            if ref_meta['meta_description'] != astro_meta['meta_description']:
                issues.append({
                    'page': ref_file,
                    'issue': 'Meta description mismatch',
                    'reference': ref_meta['meta_description'],
                    'astro': astro_meta['meta_description']
                })
        
        if ref_meta.get('og_title') and astro_meta.get('og_title'):
            if ref_meta['og_title'] != astro_meta['og_title']:
                issues.append({
                    'page': ref_file,
                    'issue': 'OG title mismatch',
                    'reference': ref_meta['og_title'],
                    'astro': astro_meta['og_title']
                })
    
    # Save issues
    with open('meta-tag-issues.json', 'w', encoding='utf-8') as f:
        json.dump(issues, f, indent=2, ensure_ascii=False)
    
    print(f"\nFound {len(issues)} issues")
    print("Issues saved to meta-tag-issues.json")
    
    if issues:
        print("\nIssues found:")
        for issue in issues:
            print(f"  {issue['page']}: {issue['issue']}")

if __name__ == '__main__':
    main()

