#!/usr/bin/env python3
"""
Generate review templates for all pages based on the page mapping.
"""

import json
from pathlib import Path

def get_page_mapping():
    """Get all page mappings."""
    mapping = {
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
        'products-ems-customer-management.html': 'src/pages/products/ems/customer-management.astro',
        'products-ems-product-resource-management.html': 'src/pages/products/ems/product-resource-management.astro',
        'products-ems-real-time-service-management-control.html': 'src/pages/products/ems/real-time-service-management-control.astro',
        'products-ems-third-party-integration.html': 'src/pages/products/ems/third-party-integration.astro',
        'solutions-mvno-launchpad.html': 'src/pages/solutions/mvno-launchpad.astro',
        'solutions-mno-mobile-network-operator.html': 'src/pages/solutions/mno-mobile-network-operator.astro',
    }
    
    # Add client pages
    clients = ['airtel', 'carrefour-mobile', 'daily-telecom', 'equitel', 'melita', 
               'neibo', 'optima', 'orange', 'tele2', 'telenet', 'undo', 'unomobile', 
               'vodafone', 'voo']
    for client in clients:
        mapping[f'clients-{client}.html'] = f'src/pages/clients/{client}.astro'
    
    # Add resource pages
    resources = [
        'accelerating-5g-rollouts-with-cutting-edge-oss-bss-systems',
        'empowering-seamless-connectivity-the-future-of-oss-bss',
        'esim-and-5g-a-game-changer-for-mvnos-mnos',
        'esim-as-a-business-enabler-for-enterprises',
        'esim-in-connected-vehicles-and-automotive-innovation',
        'how-mnos-and-mvnos-are-teaming-up-to-drive-growth-innovation-in-telecom',
        'how-to-choose-the-right-mvne-partner-essential-services-technologies-to-look-for',
        'lowering-mvno-customer-acquisition-cost-cac-with-madgicx-in-meta-ads',
        'mvne-vs-mvna-vs-mvno-whats-the-difference-and-which-one-do-you-need',
        'mvno-customer-acquisition-strategies-growth-hacking-mobile-users',
        'mvno-mobile-virtual-network-operator-the-ultimate-guide-for-businesses',
        'regulatory-developments-reshaping-mvnes-mvnos-mnos-key-trends-impacts',
        'revolutionizing-telecom-with-next-gen-oss-bss-solutions',
        'streamlining-esim-adoption-effortels-oss-bss-solutions-for-efficient-deployment',
        'the-mvno-surge-a-decade-of-disrupting-telecoms-globally',
        'the-rise-of-iot-focused-mvnos-how-smart-connectivity-is-reshaping-industries',
        'the-role-of-ai-and-automation-in-modernizing-oss-bss',
        'top-10-countries-to-launch-an-mvno-in-2025'
    ]
    for resource in resources:
        mapping[f'resources-{resource}.html'] = f'src/pages/resources/{resource}.astro'
    
    return mapping

def generate_review_template(ref_file, astro_file, category):
    """Generate a review template for a page."""
    page_name = ref_file.replace('.html', '').replace('-', ' ').title()
    
    template = f"""# {page_name} Review

**Reference HTML**: `reference-html/{ref_file}`  
**Astro Implementation**: `{astro_file}`  
**Category**: {category}

## Review Status
- [ ] HTML Structure
- [ ] Meta Tags & SEO
- [ ] CSS Classes & Styles
- [ ] Component Structure
- [ ] JavaScript Functionality
- [ ] Assets & Media
- [ ] Accessibility

## 1. HTML Structure

### Document Structure
- [ ] DOCTYPE matches
- [ ] HTML lang attribute matches
- [ ] data-wf-* attributes (if applicable)
- [ ] Head section structure

### Body Structure
- [ ] Main container/wrapper classes
- [ ] Section order
- [ ] Section IDs and classes
- [ ] Data attributes

## 2. Meta Tags & SEO

- [ ] Title tag
- [ ] Meta description
- [ ] Open Graph tags (og:title, og:description, og:image, og:type)
- [ ] Twitter Card tags
- [ ] Viewport meta tag
- [ ] Theme color meta tag
- [ ] Google site verification
- [ ] Other meta tags

## 3. CSS Classes & Styles

### CSS Classes
- [ ] All classes from reference present in Astro
- [ ] No extra classes in Astro
- [ ] Class combinations match

### Inline Styles
- [ ] Inline style blocks extracted/compared
- [ ] Style attributes on elements

### External CSS
- [ ] CSS file imports match
- [ ] All styles from reference in CSS files

## 4. Component Structure

- [ ] Component mapping verified
- [ ] Component props match reference data
- [ ] Component order matches
- [ ] Component nesting matches

## 5. JavaScript Functionality

- [ ] Script tags match
- [ ] Animation functions
- [ ] Navigation functionality
- [ ] Form handling (if applicable)
- [ ] Slider/carousel functionality
- [ ] Scroll animations

## 6. Assets & Media

- [ ] Image sources match
- [ ] Image alt text matches
- [ ] Font preloads match
- [ ] Other assets match

## 7. Accessibility

- [ ] ARIA attributes match
- [ ] Semantic HTML structure
- [ ] Heading hierarchy
- [ ] Form labels (if applicable)

## Findings

### Differences Found
1. 
2. 
3. 

### Missing Elements
1. 
2. 
3. 

### Extra Elements
1. 
2. 
3. 

## Status
- [ ] Complete Match
- [ ] Partial Match (differences documented)
- [ ] Major Differences (needs fixes)

---
*Review generated automatically - to be completed manually*

"""
    return template

def main():
    """Generate review templates for all pages."""
    output_dir = Path('PAGE_REVIEWS')
    output_dir.mkdir(exist_ok=True)
    
    mapping = get_page_mapping()
    
    # Categorize pages
    categories = {
        'core': ['home.html', 'about.html', 'services.html', 'contact.html', 'career.html', 
                 'case-studies.html', 'events.html', 'book-a-meeting.html'],
        'category': ['categories-blog.html', 'categories-news.html'],
        'product': [k for k in mapping.keys() if k.startswith('products-')],
        'solution': [k for k in mapping.keys() if k.startswith('solutions-')],
        'client': [k for k in mapping.keys() if k.startswith('clients-')],
        'resource': [k for k in mapping.keys() if k.startswith('resources-')],
    }
    
    for category, files in categories.items():
        category_dir = output_dir / category
        category_dir.mkdir(exist_ok=True)
        
        for ref_file in files:
            if ref_file in mapping:
                astro_file = mapping[ref_file]
                template = generate_review_template(ref_file, astro_file, category)
                
                # Create filename from ref_file
                filename = ref_file.replace('.html', '.md')
                output_path = category_dir / filename
                
                with open(output_path, 'w', encoding='utf-8') as f:
                    f.write(template)
                
                print(f"Generated: {output_path}")
    
    print(f"\n[OK] Generated review templates in {output_dir}")

if __name__ == '__main__':
    main()

