#!/usr/bin/env python3
"""
Extract all text content from all Astro pages and components.
Compile into a single markdown file with detailed location information.
"""

import os
import re
from pathlib import Path
from html.parser import HTMLParser
from typing import List, Dict, Tuple
import json

class TextExtractor(HTMLParser):
    """HTML parser to extract text content with location context."""
    
    def __init__(self, file_path: str):
        super().__init__()
        self.file_path = file_path
        self.text_entries: List[Dict] = []
        self.current_path: List[Dict] = []  # Stack of elements
        self.current_text = ""
        self.in_script = False
        self.in_style = False
        
    def handle_starttag(self, tag, attrs):
        if tag.lower() in ['script', 'style']:
            if tag.lower() == 'script':
                self.in_script = True
            else:
                self.in_style = True
            return
            
        attrs_dict = dict(attrs)
        element_info = {
            'tag': tag,
            'attrs': attrs_dict,
            'classes': attrs_dict.get('class', '').split() if 'class' in attrs_dict else [],
            'id': attrs_dict.get('id', ''),
            'data_attrs': {k: v for k, v in attrs_dict.items() if k.startswith('data-')}
        }
        self.current_path.append(element_info)
        
    def handle_endtag(self, tag):
        if tag.lower() in ['script', 'style']:
            if tag.lower() == 'script':
                self.in_script = False
            else:
                self.in_style = False
            return
            
        if self.current_text.strip() and not self.in_script and not self.in_style:
            # Save the text with its location
            location = self._build_location_string()
            self.text_entries.append({
                'text': self.current_text.strip(),
                'location': location,
                'element_path': self._get_element_path(),
                'file': self.file_path
            })
            self.current_text = ""
            
        if self.current_path and self.current_path[-1]['tag'] == tag:
            self.current_path.pop()
            
    def handle_data(self, data):
        if not self.in_script and not self.in_style:
            # Clean up whitespace but preserve structure
            cleaned = re.sub(r'\s+', ' ', data)
            if cleaned.strip():
                self.current_text += cleaned
                
    def _build_location_string(self) -> str:
        """Build a human-readable location string."""
        if not self.current_path:
            return "Root level"
            
        parts = []
        for elem in self.current_path:
            tag = elem['tag']
            classes = ' '.join(elem['classes']) if elem['classes'] else ''
            elem_id = elem['id']
            
            desc = tag
            if elem_id:
                desc += f"#{elem_id}"
            if classes:
                desc += f".{'.'.join(elem['classes'][:3])}"  # Limit classes shown
            if elem['data_attrs']:
                data_keys = list(elem['data_attrs'].keys())[:2]
                desc += f" [{', '.join(data_keys)}]"
                
            parts.append(desc)
            
        return " > ".join(parts)
    
    def _get_element_path(self) -> List[Dict]:
        """Get the full element path as structured data."""
        return [
            {
                'tag': e['tag'],
                'classes': e['classes'],
                'id': e['id'],
                'data_attrs': list(e['data_attrs'].keys())
            }
            for e in self.current_path
        ]

def extract_text_from_astro_file(file_path: str) -> List[Dict]:
    """Extract all text content from an Astro file."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
        # Remove frontmatter (between --- markers)
        content = re.sub(r'^---.*?---\s*', '', content, flags=re.DOTALL | re.MULTILINE)
        
        # Remove Astro-specific syntax like {...} and {variable}
        content = re.sub(r'\{[^}]*\}', '', content)
        
        # Create parser and extract text
        parser = TextExtractor(file_path)
        parser.feed(content)
        
        return parser.text_entries
        
    except Exception as e:
        print(f"Error processing {file_path}: {e}")
        return []

def find_all_astro_files(root_dir: str) -> List[str]:
    """Find all .astro files in the src directory."""
    astro_files = []
    src_path = Path(root_dir) / 'src'
    
    if not src_path.exists():
        return []
    
    # Find all .astro files
    for astro_file in src_path.rglob('*.astro'):
        astro_files.append(str(astro_file))
    
    return sorted(astro_files)

def categorize_file(file_path: str) -> str:
    """Categorize the file type."""
    rel_path = Path(file_path)
    
    if 'pages' in rel_path.parts:
        return 'Page'
    elif 'components' in rel_path.parts:
        return 'Component'
    elif 'layouts' in rel_path.parts:
        return 'Layout'
    elif 'templates' in rel_path.parts:
        return 'Template'
    else:
        return 'Other'

def format_markdown_output(all_entries: List[Dict]) -> str:
    """Format all extracted text into a markdown document."""
    md_lines = []
    md_lines.append("# Complete Text Content Extraction")
    md_lines.append("")
    md_lines.append("This document contains all text content from all pages and components across the website.")
    md_lines.append("Each entry includes the exact location where the text appears in the code structure.")
    md_lines.append("")
    md_lines.append("---")
    md_lines.append("")
    
    # Group by file
    files_dict = {}
    for entry in all_entries:
        file_path = entry['file']
        if file_path not in files_dict:
            files_dict[file_path] = []
        files_dict[file_path].append(entry)
    
    # Sort files by category and path
    sorted_files = sorted(files_dict.items(), key=lambda x: (
        categorize_file(x[0]),
        x[0]
    ))
    
    current_category = None
    for file_path, entries in sorted_files:
        category = categorize_file(file_path)
        
        if category != current_category:
            if current_category is not None:
                md_lines.append("")
            md_lines.append(f"## {category}s")
            md_lines.append("")
            current_category = category
        
        # File header
        rel_path = Path(file_path).relative_to(Path(file_path).parent.parent.parent)
        md_lines.append(f"### File: `{rel_path}`")
        md_lines.append("")
        
        if not entries:
            md_lines.append("*No text content found in this file.*")
            md_lines.append("")
            continue
        
        # Group entries by location path for better readability
        for i, entry in enumerate(entries, 1):
            md_lines.append(f"#### Text Entry {i}")
            md_lines.append("")
            md_lines.append(f"**Text:**")
            md_lines.append(f"```")
            md_lines.append(entry['text'])
            md_lines.append(f"```")
            md_lines.append("")
            md_lines.append(f"**Location in Code:**")
            md_lines.append(f"- Element Path: `{entry['location']}`")
            md_lines.append(f"- File: `{entry['file']}`")
            md_lines.append("")
            
            # Show element hierarchy
            if entry['element_path']:
                md_lines.append("**Element Hierarchy:**")
                for level, elem in enumerate(entry['element_path'], 1):
                    indent = "  " * (level - 1)
                    elem_desc = f"{indent}{level}. `<{elem['tag']}`"
                    if elem['id']:
                        elem_desc += f" id=\"{elem['id']}\""
                    if elem['classes']:
                        classes_str = ' '.join(elem['classes'][:5])  # Limit to 5 classes
                        if len(elem['classes']) > 5:
                            classes_str += f" (+{len(elem['classes']) - 5} more)"
                        elem_desc += f" class=\"{classes_str}\""
                    if elem['data_attrs']:
                        elem_desc += f" data-*={len(elem['data_attrs'])} attributes"
                    elem_desc += ">`"
                    md_lines.append(elem_desc)
                md_lines.append("")
            
            md_lines.append("---")
            md_lines.append("")
    
    return "\n".join(md_lines)

def main():
    """Main execution function."""
    root_dir = os.getcwd()
    print(f"Scanning for Astro files in: {root_dir}")
    
    # Find all Astro files
    astro_files = find_all_astro_files(root_dir)
    print(f"Found {len(astro_files)} Astro files")
    
    # Extract text from all files
    all_entries = []
    for file_path in astro_files:
        print(f"Processing: {file_path}")
        entries = extract_text_from_astro_file(file_path)
        all_entries.extend(entries)
    
    print(f"\nTotal text entries extracted: {len(all_entries)}")
    
    # Generate markdown output
    markdown_content = format_markdown_output(all_entries)
    
    # Write to file
    output_file = "all-text-content.md"
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(markdown_content)
    
    print(f"\nComplete! All text content compiled to: {output_file}")
    print(f"   Total entries: {len(all_entries)}")
    print(f"   Total files processed: {len(astro_files)}")

if __name__ == "__main__":
    main()

