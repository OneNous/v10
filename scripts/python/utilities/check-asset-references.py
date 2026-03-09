#!/usr/bin/env python3
"""Check if all asset references in code match actual files in public/assets"""

import os
import re
from pathlib import Path
from collections import defaultdict

# Get all asset references from source files
def extract_asset_references():
    """Extract all asset paths from src files"""
    src_dir = Path("src")
    references = set()
    
    # Patterns to match asset references
    patterns = [
        r'/assets/images/(graphics|icons|logos)/[^\s"\'\)]+',
        r'/assets/fonts/[^\s"\'\)]+',
        r'url\(/assets/images/[^\s\)]+',
        r'url\("/assets/images/[^"]+',
        r"url\('/assets/images/[^']+",
    ]
    
    extensions = ['*.astro', '*.css', '*.ts', '*.tsx', '*.js', '*.jsx']
    for ext in extensions:
        for file_path in src_dir.rglob(ext):
            if not file_path.exists():
                continue
            try:
                content = file_path.read_text(encoding='utf-8', errors='ignore')
                for pattern in patterns:
                    matches = re.findall(pattern, content)
                    for match in matches:
                        if isinstance(match, tuple):
                            # Pattern with groups
                            if match[0] in ['graphics', 'icons', 'logos']:
                                # Find the full path
                                full_match = re.search(r'/assets/images/' + match[0] + r'/[^\s"\'\)]+', content)
                                if full_match:
                                    ref = full_match.group(0).split("'")[0].split('"')[0].split(')')[0].split(' ')[0]
                                    references.add(ref)
                        else:
                            # Simple match
                            ref = match.split("'")[0].split('"')[0].split(')')[0].split(' ')[0]
                            if '/assets/' in ref:
                                references.add(ref)
            except Exception as e:
                print(f"Error reading {file_path}: {e}")
    
    return references

# Get all actual files in public/assets
def get_actual_assets():
    """Get all actual asset files in public/assets"""
    public_dir = Path("public/assets")
    actual_files = set()
    
    if not public_dir.exists():
        return actual_files
    
    for file_path in public_dir.rglob("*"):
        if file_path.is_file():
            # Convert to web path (relative to public/)
            rel_path = file_path.relative_to(public_dir.parent)
            web_path = "/" + str(rel_path).replace("\\", "/")
            actual_files.add(web_path)
    
    return actual_files

# Check references against actual files
def check_references():
    """Check if all references exist"""
    print("Extracting asset references from source files...")
    references = extract_asset_references()
    print(f"   Found {len(references)} unique asset references")
    
    print("\nGetting actual asset files from public/assets...")
    actual_files = get_actual_assets()
    print(f"   Found {len(actual_files)} actual asset files")
    
    print("\nChecking references...")
    missing = []
    found = []
    
    for ref in sorted(references):
        # Clean up the reference
        clean_ref = ref.split('?')[0].split('#')[0]  # Remove query params and fragments
        
        # Check if file exists
        if clean_ref in actual_files:
            found.append(clean_ref)
        else:
            missing.append(clean_ref)
    
    print(f"\nResults:")
    print(f"   Found: {len(found)}")
    print(f"   Missing: {len(missing)}")
    
    if missing:
        print(f"\nMissing assets ({len(missing)}):")
        for ref in sorted(missing)[:50]:  # Show first 50
            print(f"   {ref}")
        if len(missing) > 50:
            print(f"   ... and {len(missing) - 50} more")
    
    # Also check for files that exist but aren't referenced
    print(f"\nChecking for unreferenced files...")
    referenced_paths = {ref.split('?')[0].split('#')[0] for ref in references}
    unreferenced = actual_files - referenced_paths
    
    if unreferenced:
        print(f"   {len(unreferenced)} files exist but aren't referenced")
        # Only show a few examples
        for ref in sorted(list(unreferenced))[:10]:
            print(f"   {ref}")
        if len(unreferenced) > 10:
            print(f"   ... and {len(unreferenced) - 10} more")
    
    return missing, found, unreferenced

if __name__ == "__main__":
    import sys
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    
    missing, found, unreferenced = check_references()
    
    if missing:
        print(f"\nWARNING: {len(missing)} referenced assets are missing!")
        exit(1)
    else:
        print(f"\nAll referenced assets exist!")
        exit(0)

