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
        
        # Find the div with id="blogcontent" or data-target="blog-content" and class containing blog-rich
        # Extract only the inner HTML content
        
        # Pattern 1: Find div with id="blogcontent" and extract inner content
        pattern1 = r'<div[^>]*id=["\']blogcontent["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>'
        match1 = re.search(pattern1, html, re.DOTALL | re.IGNORECASE)
        
        if match1:
            content = match1.group(1)
        else:
            # Pattern 2: Find div with data-target="blog-content"
            pattern2 = r'<div[^>]*data-target=["\']blog-content["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>'
            match2 = re.search(pattern2, html, re.DOTALL | re.IGNORECASE)
            
            if match2:
                content = match2.group(1)
            else:
                # Pattern 3: Find div with class containing both blog-rich and w-richtext
                pattern3 = r'<div[^>]*class=["\'][^"\']*blog-rich[^"\']*w-richtext[^"\']*["\'][^>]*>(.*?)</div>'
                match3 = re.search(pattern3, html, re.DOTALL | re.IGNORECASE)
                
                if match3:
                    content = match3.group(1)
                else:
                    return None
        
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
        
        # Remove any trailing wrapper divs that might be part of the structure
        # Remove closing divs that are followed by toc or share
        content = re.sub(r'</div>\s*</div>\s*</div>\s*<div[^>]*class=["\'][^"\']*toc__contents.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
        content = re.sub(r'</div>\s*</div>\s*</div>\s*<div[^>]*class=["\'][^"\']*share__buttos-outter.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
        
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

