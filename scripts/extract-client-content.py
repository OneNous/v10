#!/usr/bin/env python3
"""Extract content from client reference HTML files."""

import re
import json
from pathlib import Path

def extract_content_from_html(html_file):
    """Extract the main content section from a client HTML file."""
    with open(html_file, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Try to find content in various possible containers
    patterns = [
        r'<div[^>]*class="[^"]*blog-content[^"]*"[^>]*>(.*?)</div>',
        r'<div[^>]*class="[^"]*rich-text[^"]*"[^>]*>(.*?)</div>',
        r'<div[^>]*class="[^"]*w-richtext[^"]*"[^>]*>(.*?)</div>',
        r'<article[^>]*>(.*?)</article>',
    ]
    
    content = None
    for pattern in patterns:
        match = re.search(pattern, html, re.DOTALL | re.IGNORECASE)
        if match:
            content = match.group(1)
            break
    
    # If no specific container found, try to extract between h2 tags
    if not content:
        h2_matches = re.findall(r'<h2[^>]*>(.*?)</h2>', html, re.DOTALL)
        p_matches = re.findall(r'<p[^>]*>(.*?)</p>', html, re.DOTALL)
        if h2_matches or p_matches:
            # Reconstruct content
            content_parts = []
            # Find all content between hero and subscribe sections
            # Fix: Check for -1 (not found) explicitly, not truthiness (0 is valid position)
            case_study_pos = html.find('CaseStudyHero')
            hero_pos = html.find('hero')
            hero_start = case_study_pos if case_study_pos != -1 else (hero_pos if hero_pos != -1 else -1)
            hero_end = html.find('</section>', hero_start) if hero_start != -1 else -1
            subscribe_start = html.find('Subscribe', hero_end) if hero_end > 0 else -1
            
            if hero_end > 0 and subscribe_start > 0:
                content_section = html[hero_end:subscribe_start]
                # Extract all h2, p, ul, li tags
                content_parts = re.findall(r'<(h2|p|ul|li)[^>]*>(.*?)</\1>', content_section, re.DOTALL)
                if content_parts:
                    content = '\n'.join([f'<{tag}>{text}</{tag}>' for tag, text in content_parts])
    
    return content

def main():
    """Extract content from all client HTML files."""
    reference_dir = Path('temp/reference-html')
    clients = [
        'airtel', 'carrefour-mobile', 'daily-telecom', 'equitel', 
        'melita', 'neibo', 'optima', 'orange', 'telenet', 
        'undo', 'unomobile', 'voo'
    ]
    
    results = {}
    for client in clients:
        html_file = reference_dir / f'clients-{client}.html'
        if html_file.exists():
            print(f"Processing {client}...")
            content = extract_content_from_html(html_file)
            results[client] = content if content else None
        else:
            print(f"File not found: {html_file}")
            results[client] = None
    
    # Save results
    with open('temp/extracted-client-content.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    print(f"\nExtracted content for {sum(1 for v in results.values() if v)} clients")
    return results

if __name__ == '__main__':
    main()

