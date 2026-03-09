import re
import sys
from pathlib import Path

# Set UTF-8 encoding for output
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

def update_astro_file(astro_file, new_content):
    """Update the content variable in an Astro file"""
    try:
        with open(astro_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Find the content variable - it's between const content = ` and `;
        # We need to match the opening backtick and closing backtick with semicolon
        pattern = r'(const content\s*=\s*`)(.*?)(`;)'
        
        def escape_backticks(text):
            """Escape backticks in the content"""
            return text.replace('`', '\\`')
        
        # Escape backticks in new_content
        escaped_content = escape_backticks(new_content)
        
        # Replace the content
        new_file_content = re.sub(
            pattern,
            r'\1' + escaped_content + r'\3',
            content,
            flags=re.DOTALL
        )
        
        # Write back
        with open(astro_file, 'w', encoding='utf-8') as f:
            f.write(new_file_content)
        
        return True
    except Exception as e:
        print(f"Error updating {astro_file}: {str(e)}")
        return False

# Process resource files
extracted_dir = Path('extracted-content')
resources_dir = Path('src/pages/resources')
clients_dir = Path('src/pages/clients')

updated_count = 0
failed_count = 0

print("Updating resource/blog pages...")
for extracted_file in extracted_dir.glob('*.html'):
    # Skip case study files
    if extracted_file.name.startswith('case-study-'):
        continue
    
    # Read extracted content
    try:
        with open(extracted_file, 'r', encoding='utf-8') as f:
            extracted_content = f.read().strip()
    except Exception as e:
        print(f"Error reading {extracted_file}: {str(e)}")
        failed_count += 1
        continue
    
    # Find corresponding Astro file
    slug = extracted_file.stem
    astro_file = resources_dir / f"{slug}.astro"
    
    if astro_file.exists():
        if update_astro_file(astro_file, extracted_content):
            print(f"✓ Updated {slug}.astro")
            updated_count += 1
        else:
            print(f"✗ Failed to update {slug}.astro")
            failed_count += 1
    else:
        print(f"✗ Astro file not found: {slug}.astro")
        failed_count += 1

print(f"\nUpdating case study pages...")
for extracted_file in extracted_dir.glob('case-study-*.html'):
    # Read extracted content
    try:
        with open(extracted_file, 'r', encoding='utf-8') as f:
            extracted_content = f.read().strip()
    except Exception as e:
        print(f"Error reading {extracted_file}: {str(e)}")
        failed_count += 1
        continue
    
    # Find corresponding Astro file
    slug = extracted_file.stem.replace('case-study-', '')
    astro_file = clients_dir / f"{slug}.astro"
    
    if astro_file.exists():
        if update_astro_file(astro_file, extracted_content):
            print(f"✓ Updated {slug}.astro")
            updated_count += 1
        else:
            print(f"✗ Failed to update {slug}.astro")
            failed_count += 1
    else:
        print(f"✗ Astro file not found: {slug}.astro")
        failed_count += 1

print(f"\n{'='*50}")
print(f"Total updated: {updated_count}")
print(f"Total failed: {failed_count}")
print(f"{'='*50}")

