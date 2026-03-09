# PowerShell script to verify all asset references
$ErrorActionPreference = "Continue"

Write-Host "=== Asset Reference Verification ===" -ForegroundColor Cyan

# Get all asset references from source files
Write-Host "`nExtracting asset references..." -ForegroundColor Yellow
$refs = @()
$files = Get-ChildItem -Path "src" -Recurse -Include "*.astro","*.css","*.ts","*.tsx","*.js","*.jsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -ErrorAction SilentlyContinue
    if ($content) {
        # Match /assets/images/... and /assets/fonts/...
        $matches = [regex]::Matches($content, '/assets/(images|fonts)/[^\s"''`\)]+')
        foreach ($match in $matches) {
            $ref = $match.Value
            # Clean up the reference
            $ref = $ref -replace '\?.*$',''  # Remove query params
            $ref = $ref -replace '#.*$',''   # Remove fragments
            $ref = $ref -replace '["''`\)].*$',''  # Remove trailing quotes/parens
            $ref = $ref.Trim()
            if ($ref -match '^/assets/') {
                $refs += $ref
            }
        }
    }
}

$uniqueRefs = $refs | Sort-Object -Unique
Write-Host "Found $($uniqueRefs.Count) unique asset references" -ForegroundColor Green

# Check which ones exist
Write-Host "`nChecking which files exist..." -ForegroundColor Yellow
$missing = @()
$found = @()

foreach ($ref in $uniqueRefs) {
    $filePath = "public$ref"
    if (Test-Path $filePath) {
        $found += $ref
    } else {
        $missing += $ref
    }
}

Write-Host "`nResults:" -ForegroundColor Cyan
Write-Host "  Found: $($found.Count)" -ForegroundColor Green
Write-Host "  Missing: $($missing.Count)" -ForegroundColor Red

if ($missing.Count -gt 0) {
    Write-Host "`nMissing assets:" -ForegroundColor Red
    foreach ($ref in $missing | Sort-Object) {
        Write-Host "  $ref" -ForegroundColor Red
    }
    
    # Save to file
    $missing | Out-File "missing-assets.txt" -Encoding UTF8
    Write-Host "`nMissing assets list saved to missing-assets.txt" -ForegroundColor Yellow
} else {
    Write-Host "`nAll referenced assets exist!" -ForegroundColor Green
}

# Also check for files that exist but aren't referenced
Write-Host "`nChecking for unreferenced files..." -ForegroundColor Yellow
$allFiles = Get-ChildItem -Path "public\assets" -Recurse -File | ForEach-Object {
    $relPath = $_.FullName -replace [regex]::Escape((Get-Location).Path + "\public"), ""
    "/$($relPath -replace '\\','/')"
}

$unreferenced = $allFiles | Where-Object { $_ -notin $uniqueRefs }
if ($unreferenced.Count -gt 0) {
    Write-Host "  $($unreferenced.Count) files exist but aren't referenced" -ForegroundColor Yellow
}

Write-Host "`n=== Verification Complete ===" -ForegroundColor Cyan

