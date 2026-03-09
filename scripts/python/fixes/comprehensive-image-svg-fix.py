#!/usr/bin/env python3
"""Comprehensive fix for image and SVG sizing issues"""

import os
import re
from pathlib import Path
from bs4 import BeautifulSoup

def fix_svg_viewbox(file_path):
    """Add viewBox to SVGs that have width="100%" but no viewBox"""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e), 'fixed': 0}
    
    original_content = content
    fixed_count = 0
    
    # Find SVGs with width="100%" but no viewBox
    # Pattern: <svg ... width="100%" ... (no viewBox) ...>
    svg_pattern = r'<svg([^>]*width=["\']100%["\'])([^>]*)(?!viewBox)([^>]*)>'
    
    def add_viewbox(match):
        nonlocal fixed_count
        attrs_before = match.group(1)
        attrs_middle = match.group(2)
        attrs_after = match.group(3)
        
        # Check if viewBox already exists (shouldn't happen with this pattern, but safety check)
        if 'viewBox' in (attrs_before + attrs_middle + attrs_after):
            return match.group(0)
        
        # Try to extract width and height if they exist
        width_match = re.search(r'width=["\'](\d+)["\']', attrs_before + attrs_middle + attrs_after)
        height_match = re.search(r'height=["\'](\d+)["\']', attrs_before + attrs_middle + attrs_after)
        
        if width_match and height_match:
            viewbox = f' viewBox="0 0 {width_match.group(1)} {height_match.group(1)}"'
        else:
            # Default viewBox for common icon sizes
            viewbox = ' viewBox="0 0 24 24"'
        
        fixed_count += 1
        return f'<svg{attrs_before}{attrs_middle}{attrs_after}{viewbox}>'
    
    content = re.sub(svg_pattern, add_viewbox, content, flags=re.IGNORECASE | re.DOTALL)
    
    if content != original_content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return {'fixed': fixed_count, 'file': str(file_path)}
    
    return {'fixed': 0, 'file': str(file_path)}

def add_image_sizing_class(file_path):
    """Add sizing classes to images that need them"""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return {'error': str(e), 'fixed': 0}
    
    original_content = content
    fixed_count = 0
    
    # Find images in award__outter without a class
    pattern = r'(<div class="award__outter">\s*<img\s+src="[^"]+"\s+loading="[^"]+"\s+alt="[^"]+")(\s*/>)'
    
    def add_class(match):
        nonlocal fixed_count
        img_tag = match.group(1)
        closing = match.group(2)
        
        # Check if class already exists
        if 'class=' in img_tag:
            return match.group(0)
        
        fixed_count += 1
        return f'{img_tag} class="award__image"{closing}'
    
    content = re.sub(pattern, add_class, content)
    
    if content != original_content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return {'fixed': fixed_count, 'file': str(file_path)}
    
    return {'fixed': 0, 'file': str(file_path)}

def main():
    """Main fix function"""
    components_dir = Path('src/components')
    pages_dir = Path('src/pages')
    
    print("Fixing image and SVG sizing issues...\n")
    
    results = {
        'svg_fixes': [],
        'image_fixes': [],
        'total_svg_fixed': 0,
        'total_image_fixed': 0,
    }
    
    # Fix components
    print("Fixing components...")
    for component_file in sorted(components_dir.glob('*.astro')):
        # Fix SVGs
        svg_result = fix_svg_viewbox(component_file)
        if svg_result.get('fixed', 0) > 0:
            results['svg_fixes'].append(svg_result)
            results['total_svg_fixed'] += svg_result['fixed']
            print(f"  Fixed {svg_result['fixed']} SVG(s) in {component_file.name}")
        
        # Fix images
        img_result = add_image_sizing_class(component_file)
        if img_result.get('fixed', 0) > 0:
            results['image_fixes'].append(img_result)
            results['total_image_fixed'] += img_result['fixed']
            print(f"  Fixed {img_result['fixed']} image(s) in {component_file.name}")
    
    # Fix pages
    print("\nFixing pages...")
    for page_file in sorted(pages_dir.rglob('*.astro')):
        # Fix SVGs
        svg_result = fix_svg_viewbox(page_file)
        if svg_result.get('fixed', 0) > 0:
            results['svg_fixes'].append(svg_result)
            results['total_svg_fixed'] += svg_result['fixed']
            print(f"  Fixed {svg_result['fixed']} SVG(s) in {page_file.name}")
        
        # Fix images
        img_result = add_image_sizing_class(page_file)
        if img_result.get('fixed', 0) > 0:
            results['image_fixes'].append(img_result)
            results['total_image_fixed'] += img_result['fixed']
            print(f"  Fixed {img_result['fixed']} image(s) in {page_file.name}")
    
    # Print summary
    print(f"\n=== Summary ===")
    print(f"SVGs fixed: {results['total_svg_fixed']}")
    print(f"Images fixed: {results['total_image_fixed']}")
    print(f"\n[OK] Fixes complete!")

if __name__ == '__main__':
    main()

