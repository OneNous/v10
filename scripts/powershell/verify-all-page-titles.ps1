# Verify all page titles match reference HTML
$ErrorActionPreference = "Continue"

Write-Host "=== Verifying All Page Titles ===" -ForegroundColor Cyan

$pageMapping = @{
    'home.html' = 'src/pages/index.astro'
    'about.html' = 'src/pages/about.astro'
    'services.html' = 'src/pages/services.astro'
    'contact.html' = 'src/pages/contact.astro'
    'career.html' = 'src/pages/career.astro'
    'case-studies.html' = 'src/pages/case-studies.astro'
    'events.html' = 'src/pages/events.astro'
    'book-a-meeting.html' = 'src/pages/book-a-meeting.astro'
    'categories-blog.html' = 'src/pages/categories/blog.astro'
    'categories-news.html' = 'src/pages/categories/news.astro'
    'products-ems.html' = 'src/pages/products/ems.astro'
    'solutions-mvno-launchpad.html' = 'src/pages/solutions/mvno-launchpad.astro'
    'solutions-mno-mobile-network-operator.html' = 'src/pages/solutions/mno-mobile-network-operator.astro'
}

$issues = @()

foreach ($refFile in $pageMapping.Keys) {
    $refPath = "reference-html\$refFile"
    $astroPath = $pageMapping[$refFile]
    
    if (-not (Test-Path $refPath)) {
        Write-Host "  WARNING: $refFile not found" -ForegroundColor Yellow
        continue
    }
    
    if (-not (Test-Path $astroPath)) {
        Write-Host "  ERROR: $astroPath not found" -ForegroundColor Red
        $issues += [PSCustomObject]@{ Page = $refFile; Issue = "Astro file missing" }
        continue
    }
    
    # Extract title from reference HTML
    $refContent = Get-Content $refPath -Raw -Encoding UTF8
    $refTitle = if ($refContent -match '<title[^>]*>(.*?)</title>') { 
        $matches[1].Trim() -replace '&amp;', '&' -replace '\s+', ' '
    } else { $null }
    
    # Extract title from Astro
    $astroContent = Get-Content $astroPath -Raw -Encoding UTF8
    $astroTitle = $null
    
    # Check frontmatter first
    if ($astroContent -match 'title\s*[:=]\s*["'']([^"'']+)["'']') {
        $astroTitle = $matches[1]
    } elseif ($astroContent -match '<title[^>]*>(.*?)</title>') {
        $astroTitle = $matches[1].Trim() -replace '\s+', ' '
    }
    
    if ($refTitle -and $astroTitle) {
        if ($refTitle -ne $astroTitle) {
            Write-Host "  MISMATCH: $refFile" -ForegroundColor Yellow
            Write-Host "    Reference: $refTitle" -ForegroundColor Gray
            Write-Host "    Astro:     $astroTitle" -ForegroundColor Gray
            $issues += [PSCustomObject]@{
                Page = $refFile
                Issue = "Title mismatch"
                Reference = $refTitle
                Astro = $astroTitle
            }
        } else {
            Write-Host "  OK: $refFile" -ForegroundColor Green
        }
    } elseif (-not $refTitle) {
        Write-Host "  WARNING: No title found in $refFile" -ForegroundColor Yellow
    } elseif (-not $astroTitle) {
        Write-Host "  ERROR: No title found in $astroPath" -ForegroundColor Red
        $issues += [PSCustomObject]@{ Page = $refFile; Issue = "No title in Astro" }
    }
}

Write-Host "`n=== Summary ===" -ForegroundColor Cyan
Write-Host "Found $($issues.Count) issues" -ForegroundColor $(if ($issues.Count -eq 0) { "Green" } else { "Yellow" })

if ($issues.Count -gt 0) {
    $issues | Format-Table -AutoSize
    $issues | Export-Csv -Path "title-issues.csv" -NoTypeInformation -Encoding UTF8
    Write-Host "Issues saved to title-issues.csv" -ForegroundColor Green
}

