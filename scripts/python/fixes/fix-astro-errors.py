#!/usr/bin/env python3
"""Fix common Astro/TypeScript errors in .astro files"""
import os
import re
from pathlib import Path

def fix_file(filepath):
    """Fix common errors in an Astro file"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # Fix STYLE to style
    content = re.sub(r'\bSTYLE=', 'style=', content)
    
    # Fix invalid HTML attributes to data-* attributes
    content = re.sub(r'\s+section="', ' data-section="', content)
    content = re.sub(r'\s+padding="', ' data-padding="', content)
    content = re.sub(r'\s+view="', ' data-view="', content)
    content = re.sub(r'\s+scramble="', ' data-scramble="', content)
    content = re.sub(r'\s+redirect="', ' data-redirect="', content)
    content = re.sub(r'\s+link="', ' data-link="', content)
    
    # Fix 'for' attribute on span elements (should be data-for or removed)
    # Only fix if it's on a span element
    content = re.sub(r'(<span[^>]*)\s+for="([^"]*)"', r'\1 data-for="\2"', content)
    
    # Fix split-words and letters-slide-up attributes
    content = re.sub(r'\s+split-words="', ' data-split-words="', content)
    content = re.sub(r'\s+letters-slide-up="', ' data-letters-slide-up="', content)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    return False

def main():
    """Process all .astro files in src directory"""
    src_dir = Path('src')
    fixed_count = 0
    
    for astro_file in src_dir.rglob('*.astro'):
        if fix_file(astro_file):
            print(f"Fixed: {astro_file}")
            fixed_count += 1
    
    print(f"\nFixed {fixed_count} files")

if __name__ == '__main__':
    main()

