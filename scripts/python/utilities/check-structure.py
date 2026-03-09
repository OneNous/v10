import re
from pathlib import Path

html_file = 'reference-html/clients-vodafone.html'
with open(html_file, 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

# Find all divs with w-richtext
matches = list(re.finditer(r'<div[^>]*class=["\'][^"\']*w-richtext[^"\']*["\'][^>]*>', html, re.IGNORECASE))
print(f'Found {len(matches)} w-richtext divs')

for i, match in enumerate(matches[:3]):
    start = match.start()
    print(f'\nMatch {i+1} at position {start}:')
    print(html[start:start+300])

# Find divs with blog-rich
matches2 = list(re.finditer(r'<div[^>]*class=["\'][^"\']*blog-rich[^"\']*["\'][^>]*>', html, re.IGNORECASE))
print(f'\n\nFound {len(matches2)} blog-rich divs')

for i, match in enumerate(matches2[:3]):
    start = match.start()
    print(f'\nMatch {i+1} at position {start}:')
    print(html[start:start+300])

