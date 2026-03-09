#!/usr/bin/env python3
"""
Extract all CSS from reference HTML files for comparison.
Extracts: inline styles, CSS classes, external stylesheet links, and style attributes.
"""

import os
import re
import json
from pathlib import Path
from collections import defaultdict
from html.parser import HTMLParser
from typing import Dict, List, Set

class CSSExtractor(HTMLParser):
    """Extract CSS information from HTML files."""
    
    def __init__(self):
        super().__init__()
        self.inline_styles = []
        self.style_attributes = []
        self.css_classes = set()
        self.external_stylesheets = []
        self.current_tag = None
        self.current_attrs = {}
        
    def handle_starttag(self, tag, attrs):
        self.current_tag = tag
        self.current_attrs = dict(attrs)
        
        # Extract external stylesheet links
        if tag == 'link' and self.current_attrs.get('rel') == 'stylesheet':
            href = self.current_attrs.get('href', '')
            if href:
                self.external_stylesheets.append({
                    'href': href,
                    'media': self.current_attrs.get('media', 'all'),
                    'type': self.current_attrs.get('type', 'text/css')
                })
        
        # Extract style attributes
        if 'style' in self.current_attrs:
            self.style_attributes.append({
                'tag': tag,
                'classes': self.current_attrs.get('class', '').split(),
                'style': self.current_attrs['style']
            })
        
        # Extract CSS classes
        if 'class' in self.current_attrs:
            classes = self.current_attrs['class'].split()
            self.css_classes.update(classes)
    
    def handle_data(self, data):
        # Extract inline <style> blocks
        if self.current_tag == 'style':
            self.inline_styles.append(data.strip())

def extract_css_from_file(file_path: Path) -> Dict:
    """Extract all CSS information from a single HTML file."""
    try:
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        parser = CSSExtractor()
        parser.feed(content)
        
        return {
            'file': str(file_path.name),
            'path': str(file_path),
            'inline_styles': parser.inline_styles,
            'style_attributes': parser.style_attributes,
            'css_classes': sorted(list(parser.css_classes)),
            'external_stylesheets': parser.external_stylesheets,
            'total_inline_styles': len(parser.inline_styles),
            'total_style_attributes': len(parser.style_attributes),
            'total_classes': len(parser.css_classes),
            'total_external_stylesheets': len(parser.external_stylesheets)
        }
    except Exception as e:
        return {
            'file': str(file_path.name),
            'path': str(file_path),
            'error': str(e)
        }

def extract_all_css(reference_dir: Path) -> Dict:
    """Extract CSS from all HTML files in the reference directory."""
    results = {
        'files': [],
        'summary': {
            'total_files': 0,
            'total_classes': 0,
            'total_inline_styles': 0,
            'total_style_attributes': 0,
            'unique_classes': set(),
            'unique_external_stylesheets': set(),
            'all_inline_styles': []
        }
    }
    
    html_files = sorted(reference_dir.glob('*.html'))
    
    # Exclude non-page files
    exclude_files = {
        'cdn-cgi-l-email-protection.html',
        'product-template.html'
    }
    
    for html_file in html_files:
        if html_file.name in exclude_files:
            continue
            
        print(f"Extracting CSS from: {html_file.name}")
        file_data = extract_css_from_file(html_file)
        
        if 'error' not in file_data:
            results['files'].append(file_data)
            results['summary']['total_files'] += 1
            results['summary']['total_classes'] += file_data['total_classes']
            results['summary']['total_inline_styles'] += file_data['total_inline_styles']
            results['summary']['total_style_attributes'] += file_data['total_style_attributes']
            results['summary']['unique_classes'].update(file_data['css_classes'])
            
            for stylesheet in file_data['external_stylesheets']:
                results['summary']['unique_external_stylesheets'].add(stylesheet['href'])
            
            results['summary']['all_inline_styles'].extend(file_data['inline_styles'])
        else:
            print(f"  Error: {file_data['error']}")
            results['files'].append(file_data)
    
    # Convert sets to lists for JSON serialization
    results['summary']['unique_classes'] = sorted(list(results['summary']['unique_classes']))
    results['summary']['unique_external_stylesheets'] = sorted(list(results['summary']['unique_external_stylesheets']))
    
    return results

def generate_reports(results: Dict, output_dir: Path):
    """Generate various CSS extraction reports."""
    output_dir.mkdir(exist_ok=True)
    
    # 1. Full JSON export
    json_path = output_dir / 'css-extraction-full.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    print(f"\n[OK] Full JSON export: {json_path}")
    
    # 2. Summary report
    summary_path = output_dir / 'css-extraction-summary.md'
    with open(summary_path, 'w', encoding='utf-8') as f:
        f.write("# CSS Extraction Summary\n\n")
        f.write(f"## Overview\n\n")
        f.write(f"- **Total HTML Files Processed**: {results['summary']['total_files']}\n")
        f.write(f"- **Total CSS Classes Found**: {results['summary']['total_classes']}\n")
        f.write(f"- **Unique CSS Classes**: {len(results['summary']['unique_classes'])}\n")
        f.write(f"- **Total Inline Style Blocks**: {results['summary']['total_inline_styles']}\n")
        f.write(f"- **Total Style Attributes**: {results['summary']['total_style_attributes']}\n")
        f.write(f"- **Unique External Stylesheets**: {len(results['summary']['unique_external_stylesheets'])}\n\n")
        
        f.write("## Unique External Stylesheets\n\n")
        for stylesheet in results['summary']['unique_external_stylesheets']:
            f.write(f"- `{stylesheet}`\n")
        f.write("\n")
        
        f.write("## All Unique CSS Classes\n\n")
        f.write(f"Total: {len(results['summary']['unique_classes'])} classes\n\n")
        f.write("```\n")
        for cls in results['summary']['unique_classes']:
            f.write(f"{cls}\n")
        f.write("```\n")
    print(f"[OK] Summary report: {summary_path}")
    
    # 3. Per-file class list
    classes_by_file_path = output_dir / 'css-classes-by-file.md'
    with open(classes_by_file_path, 'w', encoding='utf-8') as f:
        f.write("# CSS Classes by File\n\n")
        for file_data in results['files']:
            if 'error' not in file_data:
                f.write(f"## {file_data['file']}\n\n")
                f.write(f"- **Total Classes**: {file_data['total_classes']}\n")
                f.write(f"- **Inline Style Blocks**: {file_data['total_inline_styles']}\n")
                f.write(f"- **Style Attributes**: {file_data['total_style_attributes']}\n\n")
                f.write("### Classes:\n\n")
                for cls in file_data['css_classes']:
                    f.write(f"- `{cls}`\n")
                f.write("\n")
    print(f"[OK] Classes by file: {classes_by_file_path}")
    
    # 4. Inline styles report
    inline_styles_path = output_dir / 'inline-styles-report.md'
    with open(inline_styles_path, 'w', encoding='utf-8') as f:
        f.write("# Inline Styles Report\n\n")
        for file_data in results['files']:
            if 'error' not in file_data and file_data['inline_styles']:
                f.write(f"## {file_data['file']}\n\n")
                f.write(f"**Total Inline Style Blocks**: {file_data['total_inline_styles']}\n\n")
                for i, style in enumerate(file_data['inline_styles'], 1):
                    f.write(f"### Style Block {i}\n\n")
                    f.write("```css\n")
                    f.write(style[:2000])  # Limit to first 2000 chars per block
                    if len(style) > 2000:
                        f.write("\n... (truncated)")
                    f.write("\n```\n\n")
    print(f"[OK] Inline styles report: {inline_styles_path}")
    
    # 5. Style attributes report
    style_attrs_path = output_dir / 'style-attributes-report.md'
    with open(style_attrs_path, 'w', encoding='utf-8') as f:
        f.write("# Style Attributes Report\n\n")
        for file_data in results['files']:
            if 'error' not in file_data and file_data['style_attributes']:
                f.write(f"## {file_data['file']}\n\n")
                f.write(f"**Total Style Attributes**: {file_data['total_style_attributes']}\n\n")
                for i, attr in enumerate(file_data['style_attributes'][:50], 1):  # Limit to 50 per file
                    f.write(f"### Style Attribute {i}\n\n")
                    f.write(f"- **Tag**: `{attr['tag']}`\n")
                    f.write(f"- **Classes**: `{' '.join(attr['classes'])}`\n")
                    f.write(f"- **Style**: `{attr['style']}`\n\n")
    print(f"[OK] Style attributes report: {style_attrs_path}")

def main():
    """Main execution function."""
    reference_dir = Path('reference-html')
    output_dir = Path('css-extraction-reports')
    
    if not reference_dir.exists():
        print(f"Error: Reference directory '{reference_dir}' not found!")
        return
    
    print("=" * 60)
    print("CSS Extraction from Reference HTML Files")
    print("=" * 60)
    print(f"\nScanning: {reference_dir}")
    print(f"Output: {output_dir}\n")
    
    results = extract_all_css(reference_dir)
    
    print("\n" + "=" * 60)
    print("Extraction Complete!")
    print("=" * 60)
    print(f"\nProcessed {results['summary']['total_files']} files")
    print(f"Found {len(results['summary']['unique_classes'])} unique CSS classes")
    print(f"Found {results['summary']['total_inline_styles']} inline style blocks")
    print(f"Found {results['summary']['total_style_attributes']} style attributes")
    
    generate_reports(results, output_dir)
    
    print("\n" + "=" * 60)
    print("All reports generated successfully!")
    print("=" * 60)

if __name__ == '__main__':
    main()

