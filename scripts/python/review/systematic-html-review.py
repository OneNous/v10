#!/usr/bin/env python3
"""Systematic review of reference HTML files against Astro implementation"""

import os
from pathlib import Path
from bs4 import BeautifulSoup
import json

def extract_html_structure(html_file):
    """Extract key structure elements from HTML file"""
    with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    soup = BeautifulSoup(content, 'html.parser')
    
    structure = {
        'title': soup.find('title').text if soup.find('title') else None,
        'meta_description': None,
        'og_tags': {},
        'twitter_tags': {},
        'sections': [],
        'scripts': [],
        'styles': [],
        'images': [],
        'fonts': []
    }
    
    # Meta description
    meta_desc = soup.find('meta', attrs={'name': 'description'})
    if meta_desc:
        structure['meta_description'] = meta_desc.get('content', '')
    
    # Open Graph tags
    for og_tag in soup.find_all('meta', attrs={'property': lambda x: x and x.startswith('og:')}):
        prop = og_tag.get('property', '')
        structure['og_tags'][prop] = og_tag.get('content', '')
    
    # Twitter tags
    for tw_tag in soup.find_all('meta', attrs={'name': lambda x: x and x.startswith('twitter:')}):
        name = tw_tag.get('name', '')
        structure['twitter_tags'][name] = tw_tag.get('content', '')
    
    # Sections
    for section in soup.find_all('section'):
        section_info = {
            'id': section.get('id', ''),
            'class': ' '.join(section.get('class', [])),
            'data_attrs': {k: v for k, v in section.attrs.items() if k.startswith('data-')}
        }
        structure['sections'].append(section_info)
    
    # Scripts
    for script in soup.find_all('script'):
        src = script.get('src', '')
        if src:
            structure['scripts'].append(src)
        elif script.string:
            # Inline script - just note it exists
            structure['scripts'].append('inline')
    
    # Styles
    for style in soup.find_all('style'):
        if style.string:
            structure['styles'].append('inline')
    
    # Images
    for img in soup.find_all('img'):
        src = img.get('src', '')
        if src:
            structure['images'].append(src)
    
    # Fonts
    for link in soup.find_all('link', attrs={'rel': 'preload', 'as': 'font'}):
        href = link.get('href', '')
        if href:
            structure['fonts'].append(href)
    
    return structure

def extract_astro_structure(astro_file):
    """Extract key structure from Astro file"""
    with open(astro_file, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    structure = {
        'title': None,
        'meta_description': None,
        'og_tags': {},
        'twitter_tags': {},
        'sections': [],
        'scripts': [],
        'images': [],
        'fonts': []
    }
    
    # Try to parse as HTML-like
    soup = BeautifulSoup(content, 'html.parser')
    
    # Title
    title_tag = soup.find('title')
    if title_tag:
        structure['title'] = title_tag.text
    else:
        # Check frontmatter
        if content.startswith('---'):
            lines = content.split('\n')
            for i, line in enumerate(lines[1:], 1):
                if line.strip() == '---':
                    break
                if 'title' in line.lower():
                    structure['title'] = line.split(':')[1].strip().strip('"\'')
    
    # Meta description
    meta_desc = soup.find('meta', attrs={'name': 'description'})
    if meta_desc:
        structure['meta_description'] = meta_desc.get('content', '')
    
    # Open Graph tags
    for og_tag in soup.find_all('meta', attrs={'property': lambda x: x and x.startswith('og:')}):
        prop = og_tag.get('property', '')
        structure['og_tags'][prop] = og_tag.get('content', '')
    
    # Twitter tags
    for tw_tag in soup.find_all('meta', attrs={'name': lambda x: x and x.startswith('twitter:')}):
        name = tw_tag.get('name', '')
        structure['twitter_tags'][name] = tw_tag.get('content', '')
    
    # Sections
    for section in soup.find_all('section'):
        section_info = {
            'id': section.get('id', ''),
            'class': ' '.join(section.get('class', [])),
        }
        structure['sections'].append(section_info)
    
    # Images
    for img in soup.find_all('img'):
        src = img.get('src', '')
        if src:
            structure['images'].append(src)
    
    # Fonts
    for link in soup.find_all('link', attrs={'rel': 'preload', 'as': 'font'}):
        href = link.get('href', '')
        if href:
            structure['fonts'].append(href)
    
    return structure

def compare_structures(ref_structure, astro_structure, page_name):
    """Compare reference and Astro structures"""
    differences = {
        'page': page_name,
        'missing': [],
        'different': [],
        'extra': []
    }
    
    # Compare title
    if ref_structure.get('title') and astro_structure.get('title'):
        if ref_structure['title'] != astro_structure['title']:
            differences['different'].append({
                'type': 'title',
                'reference': ref_structure['title'],
                'astro': astro_structure['title']
            })
    
    # Compare meta description
    if ref_structure.get('meta_description') and astro_structure.get('meta_description'):
        if ref_structure['meta_description'] != astro_structure['meta_description']:
            differences['different'].append({
                'type': 'meta_description',
                'reference': ref_structure['meta_description'],
                'astro': astro_structure['meta_description']
            })
    
    # Compare OG tags
    for og_key, og_value in ref_structure.get('og_tags', {}).items():
        if og_key not in astro_structure.get('og_tags', {}):
            differences['missing'].append(f'OG tag: {og_key}')
        elif astro_structure['og_tags'][og_key] != og_value:
            differences['different'].append({
                'type': f'OG tag: {og_key}',
                'reference': og_value,
                'astro': astro_structure['og_tags'][og_key]
            })
    
    # Compare Twitter tags
    for tw_key, tw_value in ref_structure.get('twitter_tags', {}).items():
        if tw_key not in astro_structure.get('twitter_tags', {}):
            differences['missing'].append(f'Twitter tag: {tw_key}')
        elif astro_structure['twitter_tags'][tw_key] != tw_value:
            differences['different'].append({
                'type': f'Twitter tag: {tw_key}',
                'reference': tw_value,
                'astro': astro_structure['twitter_tags'][tw_key]
            })
    
    return differences

def main():
    """Main review function"""
    ref_dir = Path('reference-html')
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
    
    all_differences = []
    
    print("Starting systematic HTML review...")
    print(f"Reviewing {len(page_mapping)} pages\n")
    
    for ref_file, astro_file in page_mapping.items():
        ref_path = ref_dir / ref_file
        astro_path = pages_dir / astro_file
        
        if not ref_path.exists():
            print(f"⚠️  Reference file not found: {ref_file}")
            continue
        
        if not astro_path.exists():
            print(f"❌ Astro file not found: {astro_file}")
            all_differences.append({
                'page': ref_file,
                'status': 'MISSING_ASTRO_FILE'
            })
            continue
        
        print(f"Reviewing: {ref_file} → {astro_file}")
        
        try:
            ref_structure = extract_html_structure(ref_path)
            astro_structure = extract_astro_structure(astro_path)
            differences = compare_structures(ref_structure, astro_structure, ref_file)
            
            if differences['missing'] or differences['different']:
                all_differences.append(differences)
                print(f"  ⚠️  Found {len(differences['missing'])} missing, {len(differences['different'])} different")
            else:
                print(f"  ✅ No differences found")
        except Exception as e:
            print(f"  ❌ Error: {e}")
            all_differences.append({
                'page': ref_file,
                'status': 'ERROR',
                'error': str(e)
            })
    
    # Save results
    with open('html-review-results.json', 'w', encoding='utf-8') as f:
        json.dump(all_differences, f, indent=2, ensure_ascii=False)
    
    print(f"\n✅ Review complete!")
    print(f"Found differences in {len(all_differences)} pages")
    print(f"Results saved to html-review-results.json")

if __name__ == '__main__':
    main()

