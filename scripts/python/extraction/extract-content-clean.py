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
        # We need to find the opening tag and extract until the closing </div> tag
        # But we need to be careful about nested divs
        
        # Pattern: Find div with blog-rich and w-richtext classes, extract inner content
        # Stop when we hit toc__contents or share buttons
        
        # First, try to find the exact div with id="blogcontent" or data-target="blog-content"
        patterns = [
            # Pattern 1: div with id="blogcontent" and class containing blog-rich
            r'<div[^>]*id=["\']blogcontent["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>',
            # Pattern 2: div with data-target="blog-content" and class containing blog-rich
            r'<div[^>]*data-target=["\']blog-content["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>',
            # Pattern 3: div with class containing both blog-rich and w-richtext
            r'<div[^>]*class=["\'][^"\']*blog-rich[^"\']*w-richtext[^"\']*["\'][^>]*>(.*?)</div>',
            # Pattern 4: div with class containing w-richtext and blog-rich (reversed order)
            r'<div[^>]*class=["\'][^"\']*w-richtext[^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>',
        ]
        
        for pattern in patterns:
            # Use non-greedy match and stop before toc__contents
            match = re.search(pattern, html, re.DOTALL | re.IGNORECASE)
            if match:
                content = match.group(1)
                
                # Remove any TOC or share button HTML that might have been captured
                content = re.sub(r'<div[^>]*class=["\'][^"\']*toc__contents.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
                content = re.sub(r'<div[^>]*class=["\'][^"\']*share__buttos-outter.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
                
                # Clean up the content - remove scripts
                content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
                
                # Remove any closing divs that are part of wrapper structure
                # Count opening and closing divs to find the actual end
                # But for now, just remove any trailing wrapper divs
                content = re.sub(r'</div>\s*</div>\s*</div>\s*<div[^>]*class=["\'][^"\']*toc__contents.*?$', '', content, flags=re.DOTALL | re.IGNORECASE)
                
                # Normalize whitespace but preserve structure
                content = re.sub(r'\s+', ' ', content)
                content = re.sub(r'>\s+<', '><', content)
                
                # Final cleanup - remove any remaining TOC/share references
                if 'toc__contents' in content.lower() or 'share__buttos-outter' in content.lower():
                    # Split on toc__contents and take only the first part
                    parts = re.split(r'<div[^>]*class=["\'][^"\']*toc__contents', content, flags=re.IGNORECASE)
                    if len(parts) > 1:
                        content = parts[0]
                    parts = re.split(r'<div[^>]*class=["\'][^"\']*share__buttos-outter', content, flags=re.IGNORECASE)
                    if len(parts) > 1:
                        content = parts[0]
                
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

