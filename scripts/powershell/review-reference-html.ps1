# PowerShell script to systematically review reference HTML files
$ErrorActionPreference = "Continue"

Write-Host "=== Systematic Reference HTML Review ===" -ForegroundColor Cyan
Write-Host ""

# Page mapping
$pageMapping = @{
    'home.html' = 'index.astro'
    'about.html' = 'about.astro'
    'services.html' = 'services.astro'
    'contact.html' = 'contact.astro'
    'career.html' = 'career.astro'
    'case-studies.html' = 'case-studies.astro'
    'events.html' = 'events.astro'
    'book-a-meeting.html' = 'book-a-meeting.astro'
    'categories-blog.html' = 'categories/blog.astro'
    'categories-news.html' = 'categories/news.astro'
    'products-ems.html' = 'products/ems.astro'
    'solutions-mvno-launchpad.html' = 'solutions/mvno-launchpad.astro'
    'solutions-mno-mobile-network-operator.html' = 'solutions/mno-mobile-network-operator.astro'
}

$results = @()

foreach ($refFile in $pageMapping.Keys) {
    $refPath = "reference-html\$refFile"
    $astroFile = $pageMapping[$refFile]
    $astroPath = "src\pages\$astroFile"
    
    Write-Host "Reviewing: $refFile" -ForegroundColor Yellow
    
    if (-not (Test-Path $refPath)) {
        Write-Host "  ❌ Reference file not found" -ForegroundColor Red
        continue
    }
    
    if (-not (Test-Path $astroPath)) {
        Write-Host "  ❌ Astro file not found: $astroFile" -ForegroundColor Red
        $results += [PSCustomObject]@{
            Page = $refFile
            Status = "MISSING_ASTRO"
        }
        continue
    }
    
    # Extract title from reference HTML
    $refContent = Get-Content $refPath -Raw -Encoding UTF8
    $refTitle = if ($refContent -match '<title[^>]*>(.*?)</title>') { $matches[1].Trim() } else { $null }
    
    # Extract meta description
    $refMetaDesc = if ($refContent -match '<meta\s+name=["'']description["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    
    # Extract OG tags
    $refOGImage = if ($refContent -match '<meta\s+property=["'']og:image["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    $refOGTitle = if ($refContent -match '<meta\s+property=["'']og:title["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    $refOGDesc = if ($refContent -match '<meta\s+property=["'']og:description["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    
    # Extract Twitter tags
    $refTwitterCard = if ($refContent -match '<meta\s+name=["'']twitter:card["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    $refTwitterImage = if ($refContent -match '<meta\s+name=["'']twitter:image["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    
    # Count sections
    $refSections = ([regex]::Matches($refContent, '<section[^>]*>')).Count
    
    # Extract from Astro
    $astroContent = Get-Content $astroPath -Raw -Encoding UTF8
    
    # Check if title matches (check frontmatter or HTML)
    $astroTitle = $null
    if ($astroContent -match 'title\s*[:=]\s*["'']([^"'']+)["'']') {
        $astroTitle = $matches[1]
    } elseif ($astroContent -match '<title[^>]*>(.*?)</title>') {
        $astroTitle = $matches[1].Trim()
    }
    
    $astroMetaDesc = if ($astroContent -match '<meta\s+name=["'']description["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    $astroOGImage = if ($astroContent -match '<meta\s+property=["'']og:image["'']\s+content=["'']([^"'']+)["'']') { $matches[1] } else { $null }
    
    $astroSections = ([regex]::Matches($astroContent, '<section[^>]*>')).Count
    
    # Compare
    $issues = @()
    
    if ($refTitle -and $astroTitle -and $refTitle -ne $astroTitle) {
        $issues += "Title mismatch"
    }
    
    if ($refMetaDesc -and $astroMetaDesc -and $refMetaDesc -ne $astroMetaDesc) {
        $issues += "Meta description mismatch"
    }
    
    if ($refOGImage -and $astroOGImage -and $refOGImage -ne $astroOGImage) {
        $issues += "OG image mismatch"
    }
    
    if ($refSections -gt 0 -and $astroSections -eq 0) {
        $issues += "No sections found in Astro"
    } elseif ($refSections -gt $astroSections) {
        $issues += "Fewer sections in Astro ($astroSections vs $refSections)"
    }
    
    if ($issues.Count -eq 0) {
        Write-Host "  ✅ No issues found" -ForegroundColor Green
        $results += [PSCustomObject]@{
            Page = $refFile
            Status = "OK"
            Issues = ""
        }
    } else {
        Write-Host "  ⚠️  Found $($issues.Count) issue(s): $($issues -join ', ')" -ForegroundColor Yellow
        $results += [PSCustomObject]@{
            Page = $refFile
            Status = "ISSUES"
            Issues = $issues -join '; '
            RefSections = $refSections
            AstroSections = $astroSections
        }
    }
}

Write-Host ""
Write-Host "=== Review Summary ===" -ForegroundColor Cyan
$results | Format-Table -AutoSize

# Save results
$results | Export-Csv -Path "html-review-results.csv" -NoTypeInformation -Encoding UTF8
Write-Host "Results saved to html-review-results.csv" -ForegroundColor Green

