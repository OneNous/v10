import re
from pathlib import Path

# Fix case study pages that have only TOC/share button content
case_study_files = [
    'airtel', 'carrefour-mobile', 'daily-telecom', 'equitel', 'melita', 
    'neibo', 'optima', 'orange', 'telenet', 'undo', 'unomobile', 'voo'
]

for slug in case_study_files:
    file_path = Path(f'src/pages/clients/{slug}.astro')
    if file_path.exists():
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if content starts with </div> or toc__contents (bad content)
        if 'const content = `</div>' in content or 'const content = `<div class="toc__contents">' in content:
            # Replace with empty content
            content = re.sub(
                r'const content = `.*?`;',
                "const content = ``;",
                content,
                flags=re.DOTALL
            )
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Fixed {slug}.astro")
        else:
            print(f"Skipped {slug}.astro (already clean or has content)")

print("\nDone!")

