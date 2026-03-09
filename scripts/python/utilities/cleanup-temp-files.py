"""
Script to clean up temporary extraction files.
Run this to remove files that aren't needed for production.
"""
import os
import shutil
from pathlib import Path

# Files and directories to remove
temp_files = [
    'extracted-content',
    'extract-all-content.py',
    'extract-all-content-fixed.py',
    'extract-content-clean.py',
    'extract-content-final.py',
    'extract-content-nested.py',
    'extract-content.py',
    'update-astro-pages.py',
    'fix-empty-case-studies.py',
    'check-structure.py',
    'review-and-fix-pages.py',
    'vodafone-content.txt',
]

# Optional: Markdown documentation files (uncomment if you want to remove them)
# temp_files.extend([
#     'COMPREHENSIVE_FIX_PLAN.md',
#     'COMPREHENSIVE_REVIEW.md',
#     'CSS_INVESTIGATION_REPORT.md',
#     'DEPENDENCY_CHECK.md',
#     'EXTRACTION_COMPLETE.md',
#     'EXTRACTION_SUMMARY.md',
#     'IMPLEMENTATION_REVIEW.md',
#     'PAGE_COMPARISON.md',
#     'PIXEL_PERFECT_REVIEW.md',
#     'SITE_FIX_PLAN.md',
#     'OPTIMIZATION_REPORT.md',
# ])

print("Cleaning up temporary files...")
removed_count = 0

for item in temp_files:
    path = Path(item)
    if path.exists():
        try:
            if path.is_dir():
                shutil.rmtree(path)
                print(f"✓ Removed directory: {item}")
            else:
                path.unlink()
                print(f"✓ Removed file: {item}")
            removed_count += 1
        except Exception as e:
            print(f"✗ Error removing {item}: {e}")

print(f"\nCleanup complete! Removed {removed_count} items.")
print("\nNote: This script can be deleted after running it.")

