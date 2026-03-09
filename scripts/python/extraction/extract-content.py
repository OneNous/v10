import re
import sys
from pathlib import Path

def extract_blog_content(html_file):
    """Extract blog content from HTML file"""
    try:
        with open(html_file, 'r', encoding='utf-8') as f:
            html = f.read()
        
        # Try multiple patterns to find blog content
        patterns = [
            r'<div[^>]*class=["\'][^"\']*blog-rich[^"\']*w-richtext[^"\']*["\'][^>]*>(.*?)</div>',
            r'<div[^>]*id=["\']blogcontent["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>',
            r'<div[^>]*data-target=["\']blog-content["\'][^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>',
            r'class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>(.*?)</div>\s*</div>\s*</div>\s*</aside>',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, html, re.DOTALL | re.IGNORECASE)
            if match:
                content = match.group(1)
                # Clean up the content
                content = re.sub(r'\s+', ' ', content)  # Normalize whitespace
                content = re.sub(r'<script[^>]*>.*?</script>', '', content, flags=re.DOTALL | re.IGNORECASE)
                return content.strip()
        
        return None
    except Exception as e:
        return f"Error: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract-content.py <html_file>")
        sys.exit(1)
    
    html_file = sys.argv[1]
    content = extract_blog_content(html_file)
    
    if content:
        try:
            print(content[:10000].encode('utf-8', errors='ignore').decode('utf-8'))  # Print first 10000 chars
        except:
            print(content[:10000])  # Fallback
    else:
        print("Content not found")

