#!/usr/bin/env python3
"""Find real structural differences between reference HTML and Astro components"""
import re
from pathlib import Path
from bs4 import BeautifulSoup

def extract_section_structure(html_content, section_name):
    """Extract structure of a specific section"""
    soup = BeautifulSoup(html_content, 'html.parser')
    sections = soup.find_all('section', class_='section')
    
    # Find the section we want (by position or content)
    if section_name == 'Hero':
        # First section is usually hero
        if sections:
            return sections[0]
    elif section_name == 'Timeline':
        # Find section with timeline classes
        for section in sections:
            if section.find('div', class_='timeline__parent'):
                return section
    elif section_name == 'Team':
        # Find section with team slider
        for section in sections:
            swiper = section.find('div', class_='swiper')
            if swiper and 'is-team' in swiper.get('class', []):
                return section
    
    return None

def get_element_signature(element):
    """Get a signature of an element for comparison"""
    if not element or not hasattr(element, 'name'):
        return None
    
    sig = {
        'tag': element.name,
        'classes': sorted(element.get('class', [])),
        'id': element.get('id', ''),
        'attrs': {k: v for k, v in element.attrs.items() if k not in ['class', 'id']},
        'children_count': len([c for c in element.children if hasattr(c, 'name') and c.name]),
    }
    return sig

def compare_structures(ref_section, astro_file):
    """Compare reference section with Astro component"""
    if not ref_section:
        return []
    
    # Read Astro file
    astro_content = Path(astro_file).read_text(encoding='utf-8')
    
    differences = []
    
    # Compare main structure
    ref_sig = get_element_signature(ref_section)
    
    # Check for specific differences
    ref_classes = set(ref_section.get('class', []))
    
    # Check children structure
    ref_children = [c for c in ref_section.children if hasattr(c, 'name') and c.name]
    
    # Look for missing classes in key elements
    key_elements = {
        'flex-gap-0-25': ref_section.find('div', class_=lambda x: x and 'flex-gap-0-25' in x),
        'flex-section': ref_section.find('div', class_=lambda x: x and 'flex-section' in x),
    }
    
    for name, element in key_elements.items():
        if element:
            classes = set(element.get('class', []))
            if 'is-hero' in classes and 'is-hero' not in astro_content:
                differences.append(f"Missing 'is-hero' class on {name}")
    
    return differences

# Main comparison
ref_html = Path('reference-html/about.html').read_text(encoding='utf-8')
ref_soup = BeautifulSoup(ref_html, 'html.parser')

# Get hero section
hero_section = ref_soup.find('section', class_='section')
if hero_section:
    flex_gap = hero_section.find('div', class_=lambda x: x and 'flex-gap-0-25' in (x or []))
    if flex_gap:
        classes = flex_gap.get('class', [])
        print(f"Reference flex-gap-0-25 classes: {classes}")
        print(f"Has is-hero: {'is-hero' in classes}")

# Check SimpleHero component
simple_hero = Path('src/components/SimpleHero.astro').read_text(encoding='utf-8')
if 'flex-gap-0-25 is-hero' in simple_hero:
    print("OK: SimpleHero has is-hero class")
else:
    print("ERROR: SimpleHero missing is-hero class")

# Check spacer order
spacer_pattern = r'spacer-4 hide-on-tablet.*?spacer-8'
if re.search(spacer_pattern, ref_html, re.DOTALL):
    print("OK: Reference has spacer-4 then spacer-8")
else:
    print("ERROR: Reference spacer order different")

if re.search(spacer_pattern, simple_hero, re.DOTALL):
    print("OK: SimpleHero has correct spacer order")
else:
    print("ERROR: SimpleHero has wrong spacer order")

