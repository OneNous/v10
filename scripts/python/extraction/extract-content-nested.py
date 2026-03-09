import re
import sys
from pathlib import Path

# Set UTF-8 encoding for output
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

def extract_blog_content(html_file):
    """Extract blog content from HTML file - only the actual content, not TOC/share buttons"""
    try:
        with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
            html = f.read()
        
        # Find the opening tag of the blog-rich div
        patterns = [
            r'<div[^>]*id=["\']blogcontent["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>',
            r'<div[^>]*data-target=["\']blog-content["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>',
            r'<div[^>]*class=["\'][^"\']*blog-rich[^"\']*w-richtext[^"\']*["\'][^>]*>',
            r'<div[^>]*class=["\'][^"\']*w-richtext[^"\']*blog-rich[^"\']*["\'][^>]*>',
        ]
        
        start_pos = None
        for pattern in patterns:
            match = re.search(pattern, html, re.IGNORECASE)
            if match:
                start_pos = match.end()  # Position after the opening tag
                break
        
        if start_pos is None:
            return None
        
        # Now find the matching closing </div> tag by counting nested divs
        pos = start_pos
        depth = 1  # We're inside one div
        content_start = start_pos
        
        while pos < len(html) and depth > 0:
            # Look for opening or closing div tags
            next_open = html.find('<div', pos)
            next_close = html.find('</div>', pos)
            
            # Also check for self-closing divs (though unlikely)
            next_self_close = html.find('/>', pos)
            
            # Find the earliest tag
            positions = []
            if next_open != -1:
                positions.append(('open', next_open))
            if next_close != -1:
                positions.append(('close', next_close))
            
            if not positions:
                break
            
            # Sort by position
            positions.sort(key=lambda x: x[1])
            tag_type, tag_pos = positions[0]
            
            # Check if we hit toc__contents or share buttons before finding the closing tag
            toc_pos = html.find('toc__contents', pos)
            share_pos = html.find('share__buttos-outter', pos)
            
            if toc_pos != -1 and toc_pos < tag_pos:
                # Stop before TOC
                content = html[content_start:toc_pos]
                break
            if share_pos != -1 and share_pos < tag_pos:
                # Stop before share buttons
                content = html[content_start:share_pos]
                break
            
            if tag_type == 'open':
                depth += 1
                pos = tag_pos + 4
            elif tag_type == 'close':
                depth -= 1
                if depth == 0:
                    # Found the matching closing tag
                    content = html[content_start:tag_pos]
                    break
                pos = tag_pos + 6
            else:
                pos = tag_pos + 2
        else:
            # If we exit the loop without finding the closing tag, take everything up to toc/share
            content = html[content_start:]
            toc_pos = content.find('toc__contents')
            share_pos = content.find('share__buttos-outter')
            if toc_pos != -1:
                content = content[:toc_pos]
            elif share_pos != -1:
                content = content[:share_pos]
        
        # Clean up the content
        # Remove any TOC or share button HTML that might have been captured
        content = re.sub(r'<div[^>]*class=["\'][^"\']*toc__contents.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
        content = re.sub(r'<div[^>]*class=["\'][^"\']*share__buttos-outter.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
        
        # Remove scripts
        content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
        
        # Split on toc__contents if it appears and take only the first part
        if 'toc__contents' in content.lower():
            parts = re.split(r'<div[^>]*class=["\'][^"\']*toc__contents', content, flags=re.IGNORECASE)
            content = parts[0]
        
        # Split on share buttons if they appear
        if 'share__buttos-outter' in content.lower():
            parts = re.split(r'<div[^>]*class=["\'][^"\']*share__buttos-outter', content, flags=re.IGNORECASE)
            content = parts[0]
        
        # Normalize whitespace but preserve structure
        content = re.sub(r'\s+', ' ', content)
        content = re.sub(r'>\s+<', '><', content)
        
        return content.strip()
        
    except Exception as e:
        return f"Error: {str(e)}"

# Extract from all resource files
resource_files = list(Path('reference-html').glob('resources-*.html'))
case_study_files = list(Path('reference-html').glob('clients-*.html'))

results = {}
output_dir = Path('extracted-content')
output_dir.mkdir(exist_ok=True)

print("Extracting resource/blog content...")
for file in resource_files:
    slug = file.stem.replace('resources-', '')
    content = extract_blog_content(str(file))
    if content and not content.startswith('Error'):
        # Save to file
        output_file = output_dir / f"{slug}.html"
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(content)
        results[slug] = len(content)
        print(f"OK {slug}: {len(content)} chars extracted")
    else:
        print(f"FAIL {slug}: Content not found or error")

print(f"\nExtracting case study content...")
for file in case_study_files:
    slug = file.stem.replace('clients-', '')
    content = extract_blog_content(str(file))
    if content and not content.startswith('Error'):
        # Save to file
        output_file = output_dir / f"case-study-{slug}.html"
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(content)
        results[f"case-study-{slug}"] = len(content)
        print(f"OK {slug}: {len(content)} chars extracted")
    else:
        print(f"FAIL {slug}: Content not found or error")

print(f"\nTotal files processed: {len(resource_files) + len(case_study_files)}")
print(f"Successfully extracted: {len([k for k in results.keys() if not k.startswith('case-study-')])} resources, {len([k for k in results.keys() if k.startswith('case-study-')])} case studies")

