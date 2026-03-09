#!/usr/bin/env python3
"""Review all SVGs and images for proper container sizing"""

import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_image_info(file_path):
    """Extract all image and SVG information from a file"""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e)}
    
    # Parse with BeautifulSoup
    try:
        # Extract template part (after ---)
        parts = content.split('---')
        template = parts[-1] if len(parts) > 1 else content
        soup = BeautifulSoup(template, 'html.parser')
    except:
        soup = BeautifulSoup(content, 'html.parser')
    
    images = []
    
    # Find all img tags
    for img in soup.find_all('img'):
        img_info = {
            'tag': 'img',
            'src': img.get('src', ''),
            'alt': img.get('alt', ''),
            'width': img.get('width'),
            'height': img.get('height'),
            'class': img.get('class', []),
            'style': img.get('style', ''),
            'loading': img.get('loading', ''),
            'sizes': img.get('sizes', ''),
            'srcset': img.get('srcset', ''),
            'container': None,
            'container_class': None,
            'issues': [],
        }
        
        # Find parent container
        parent = img.find_parent(['div', 'section', 'aside', 'a', 'figure'])
        if parent:
            img_info['container'] = parent.name
            img_info['container_class'] = ' '.join(parent.get('class', []))
            container_style = parent.get('style', '')
            if container_style:
                img_info['container_style'] = container_style
        
        # Check for sizing issues
        if not img_info['width'] and not img_info['height']:
            # Check if class has sizing
            classes = ' '.join(img_info['class'])
            if not any(c in classes for c in ['width', 'height', 'full', '100%', 'w-full', 'h-full']):
                if 'image' not in classes.lower() and 'img' not in classes.lower():
                    img_info['issues'].append('No explicit width/height or sizing class')
        
        # Check for responsive attributes
        if not img_info['sizes'] and not img_info['srcset']:
            if img_info['src'] and not img_info['src'].endswith('.svg'):
                img_info['issues'].append('Missing responsive attributes (sizes/srcset)')
        
        images.append(img_info)
    
    # Find all SVG tags
    for svg in soup.find_all('svg'):
        svg_info = {
            'tag': 'svg',
            'width': svg.get('width'),
            'height': svg.get('height'),
            'viewBox': svg.get('viewBox'),
            'class': svg.get('class', []),
            'style': svg.get('style', ''),
            'container': None,
            'container_class': None,
            'issues': [],
        }
        
        # Find parent container
        parent = svg.find_parent(['div', 'section', 'aside', 'a', 'button'])
        if parent:
            svg_info['container'] = parent.name
            svg_info['container_class'] = ' '.join(parent.get('class', []))
        
        # Check for sizing issues
        if not svg_info['width'] and not svg_info['height'] and not svg_info['viewBox']:
            svg_info['issues'].append('No width, height, or viewBox attribute')
        elif svg_info['width'] == '100%' and not svg_info['viewBox']:
            svg_info['issues'].append('Width 100% without viewBox may cause aspect ratio issues')
        
        images.append(svg_info)
    
    # Find background images in style attributes
    for element in soup.find_all(True):
        style = element.get('style', '')
        if style and 'background-image' in style:
            bg_match = re.search(r'background-image:\s*url\(["\']?([^"\']+)["\']?\)', style)
            if bg_match:
                bg_info = {
                    'tag': 'background-image',
                    'src': bg_match.group(1),
                    'element': element.name,
                    'class': ' '.join(element.get('class', [])),
                    'style': style,
                    'issues': [],
                }
                images.append(bg_info)
    
    return {
        'file': str(file_path),
        'images': images,
        'total_images': len(images),
    }

def check_css_sizing(file_path):
    """Check CSS files for image sizing rules"""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except:
        return []
    
    sizing_rules = []
    
    # Find image-related CSS rules
    img_patterns = [
        r'\.(image|img|svg|icon)[^\{]*\{[^\}]*\}',
        r'img\s*\{[^\}]*\}',
        r'svg\s*\{[^\}]*\}',
    ]
    
    for pattern in img_patterns:
        matches = re.finditer(pattern, content, re.MULTILINE | re.DOTALL)
        for match in matches:
            rule = match.group(0)
            if any(prop in rule for prop in ['width', 'height', 'max-width', 'max-height', 'object-fit']):
                sizing_rules.append({
                    'rule': rule[:200],  # First 200 chars
                    'file': str(file_path),
                })
    
    return sizing_rules

def main():
    """Main review function"""
    components_dir = Path('src/components')
    pages_dir = Path('src/pages')
    styles_dir = Path('src/styles')
    
    print("Reviewing all images and SVGs for proper sizing...\n")
    
    results = {
        'components': {},
        'pages': {},
        'css_rules': [],
        'issues': [],
        'summary': {
            'total_images': 0,
            'total_svgs': 0,
            'total_background_images': 0,
            'images_with_issues': 0,
        }
    }
    
    # Review components
    print("Reviewing components...")
    for component_file in sorted(components_dir.glob('*.astro')):
        component_name = component_file.stem
        img_info = extract_image_info(component_file)
        results['components'][component_name] = img_info
        
        # Count issues
        for img in img_info.get('images', []):
            if img.get('tag') == 'img':
                results['summary']['total_images'] += 1
            elif img.get('tag') == 'svg':
                results['summary']['total_svgs'] += 1
            elif img.get('tag') == 'background-image':
                results['summary']['total_background_images'] += 1
            
            if img.get('issues'):
                results['summary']['images_with_issues'] += 1
                results['issues'].append({
                    'file': component_name,
                    'type': img.get('tag'),
                    'src': img.get('src', 'N/A'),
                    'issues': img.get('issues'),
                })
    
    # Review pages
    print("Reviewing pages...")
    for page_file in sorted(pages_dir.rglob('*.astro')):
        page_name = str(page_file.relative_to(pages_dir))
        img_info = extract_image_info(page_file)
        results['pages'][page_name] = img_info
        
        # Count issues
        for img in img_info.get('images', []):
            if img.get('tag') == 'img':
                results['summary']['total_images'] += 1
            elif img.get('tag') == 'svg':
                results['summary']['total_svgs'] += 1
            elif img.get('tag') == 'background-image':
                results['summary']['total_background_images'] += 1
            
            if img.get('issues'):
                results['summary']['images_with_issues'] += 1
                results['issues'].append({
                    'file': page_name,
                    'type': img.get('tag'),
                    'src': img.get('src', 'N/A'),
                    'issues': img.get('issues'),
                })
    
    # Review CSS files
    print("Reviewing CSS files...")
    for css_file in sorted(styles_dir.glob('*.css')):
        css_rules = check_css_sizing(css_file)
        results['css_rules'].extend(css_rules)
    
    # Save results
    with open('image-svg-sizing-review.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    # Print summary
    print(f"\n[OK] Review complete!")
    print(f"\n=== Summary ===")
    print(f"Total Images: {results['summary']['total_images']}")
    print(f"Total SVGs: {results['summary']['total_svgs']}")
    print(f"Total Background Images: {results['summary']['total_background_images']}")
    print(f"Images with Issues: {results['summary']['images_with_issues']}")
    print(f"\nResults saved to image-svg-sizing-review.json")
    
    if results['issues']:
        print(f"\n=== Issues Found ===")
        for issue in results['issues'][:20]:  # Show first 20
            print(f"\nFile: {issue['file']}")
            print(f"  Type: {issue['type']}")
            print(f"  Source: {issue['src']}")
            print(f"  Issues: {', '.join(issue['issues'])}")

if __name__ == '__main__':
    main()

