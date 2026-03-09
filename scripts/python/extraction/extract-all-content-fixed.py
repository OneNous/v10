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
        
        # Find the blog-rich w-richtext div and extract only its inner content
        # We want to match: <div ... class="...blog-rich...w-richtext..." ...>CONTENT</div>
        # But stop before any toc__contents or share buttons
        
        # Pattern 1: Find the opening tag with blog-rich w-richtext
        pattern = r'<div[^>]*(?:class=["\'][^"\']*blog-rich[^"\']*w-richtext[^"\']*["\']|class=["\'][^"\']*w-richtext[^"\']*blog-rich[^"\']*["\'])[^>]*>(.*?)(?=</div>\s*(?:</div>\s*)*<div[^>]*class=["\'][^"\']*toc__contents|</div>\s*(?:</div>\s*)*</aside>|$)'
        
        match = re.search(pattern, html, re.DOTALL | re.IGNORECASE)
        if match:
            content = match.group(1)
            # Clean up the content - remove scripts
            content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
            # Remove any remaining TOC or share button HTML that might have been captured
            content = re.sub(r'<div[^>]*class=["\'][^"\']*toc__contents.*?</div>.*?</div>.*?</div>', '', content, flags=re.DOTALL | re.IGNORECASE)
            content = re.sub(r'<div[^>]*class=["\'][^"\']*share__buttos-outter.*?</div>.*?</div>.*?</div>', '', content, flags=re.DOTALL | re.IGNORECASE)
            # Normalize whitespace but preserve structure
            content = re.sub(r'\s+', ' ', content)
            content = re.sub(r'>\s+<', '><', content)
            return content.strip()
        
        # Fallback: Try to find just the inner HTML of blog-rich div
        pattern2 = r'<div[^>]*id=["\']blogcontent["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>'
        match2 = re.search(pattern2, html, re.DOTALL | re.IGNORECASE)
        if match2:
            content = match2.group(1)
            # Clean up
            content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
            content = re.sub(r'<div[^>]*class=["\'][^"\']*toc__contents.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
            content = re.sub(r'\s+', ' ', content)
            content = re.sub(r'>\s+<', '><', content)
            return content.strip()
        
        return None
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

