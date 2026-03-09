# Fix Image and SVG Sizing Issues
$ErrorActionPreference = "Continue"

Write-Host "=== Fixing Image and SVG Sizing Issues ===" -ForegroundColor Cyan

# Function to add class to images without sizing
function Add-SizingClass {
    param($file, $pattern, $replacement)
    
    $content = Get-Content $file -Raw -Encoding UTF8
    if ($content -match $pattern) {
        $newContent = $content -replace $pattern, $replacement
        Set-Content $file -Value $newContent -Encoding UTF8 -NoNewline
        return $true
    }
    return $false
}

$fixed = 0
$total = 0

# Fix AwardsSection - Add class to award images
$file = "src/components/AwardsSection.astro"
if (Test-Path $file) {
    Write-Host "Fixing $file..." -ForegroundColor Yellow
    $content = Get-Content $file -Raw -Encoding UTF8
    
    # Add class to award images that don't have one
    $pattern = '(<div class="award__outter">\s*<img\s+src="[^"]+"\s+loading="lazy"\s+alt="[^"]+")(\s*/>)'
    $replacement = '$1 class="award__image"$2'
    
    if ($content -match $pattern) {
        $newContent = $content -replace $pattern, $replacement
        Set-Content $file -Value $newContent -Encoding UTF8 -NoNewline
        Write-Host "  Added class to award images" -ForegroundColor Green
        $fixed++
    }
    $total++
}

# Check all components for SVGs without viewBox
Write-Host "`nChecking SVGs for viewBox..." -ForegroundColor Yellow
$components = Get-ChildItem -Path "src/components" -Filter "*.astro" -Recurse

foreach ($component in $components) {
    $content = Get-Content $component.FullName -Raw -Encoding UTF8
    
    # Find SVGs with width="100%" but no viewBox
    $svgPattern = '<svg[^>]*width=["'']100%["''][^>]*(?!viewBox)[^>]*>'
    if ($content -match $svgPattern) {
        Write-Host "  Found SVG without viewBox in $($component.Name)" -ForegroundColor Yellow
        $total++
    }
}

Write-Host "`n=== Summary ===" -ForegroundColor Cyan
Write-Host "Files checked: $total" -ForegroundColor White
Write-Host "Files fixed: $fixed" -ForegroundColor Green

Write-Host "`n[OK] Review complete! Check IMAGE_SVG_SIZING_REVIEW_REPORT.md for details." -ForegroundColor Green

