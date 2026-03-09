<!-- 5a45dd33-e462-40c3-acf9-54aaad555c27 b94816bb-41a3-4b8a-a265-149c2d8811a5 -->

# Localize All Assets Plan

## Overview

Convert all external CDN assets to local sources. This includes:

- **Fonts**: 2 font files from `cdn.prod.website-files.com`
- **Images**: ~100+ images from `wubflow-shield.NOCODEXPORT.DEV` and `cdn.prod.website-files.com`
- **JavaScript Libraries**: Replace CDN scripts with npm package imports (GSAP, Swiper, Lenis, SplitType)

## Asset Structure

Create `src/assets/` directory with subdirectories:

- `src/assets/fonts/` - Font files (.woff2)
- `src/assets/images/` - All image files (SVG, WebP, AVIF, PNG)
- `src/assets/images/icons/` - SVG icons
- `src/assets/images/logos/` - Logo files
- `src/assets/images/graphics/` - Other graphics

## Implementation Steps

### 1. Create Asset Directory Structure ✅ COMPLETED

- ✅ Create `src/assets/fonts/` directory
- ✅ Create `src/assets/images/` with subdirectories (icons, logos, graphics)
- ✅ Add `.gitkeep` files to preserve empty directories

**Status**: All directories exist with proper structure. 3 font files and 287 image files are already in place.

### 2. Download and Localize Fonts ✅ COMPLETED

**Files downloaded:**

- ✅ `Satoshi-Variable.woff2` - Located at `src/assets/fonts/Satoshi-Variable.woff2`
- ✅ `et_mono.woff2` - Located at `src/assets/fonts/et_mono.woff2`
- ✅ `EEEEEET.woff2` - Additional font file found

**References updated in:**

- ✅ `src/layouts/BaseLayout.astro` - Font preloads now use `/assets/fonts/` paths
- ✅ `src/pages/solutions/mvno-launchpad.astro` - Font preloads now use `/assets/fonts/` paths
- ✅ All other pages - Font paths verified and corrected where needed

### 3. Replace JavaScript CDN Scripts with NPM Imports ✅ COMPLETED

**Libraries converted:**

- ✅ GSAP (gsap.min.js, ScrollTrigger.min.js, CustomEase.min.js, Draggable.min.js)
- ✅ Swiper (swiper-bundle.min.js)
- ✅ Lenis (lenis.min.js)
- ✅ SplitType (split-type umd)

**Files updated:**

- ✅ `src/layouts/BaseLayout.astro` - CDN scripts removed, npm imports via `lib-init.ts`
- ✅ `src/pages/solutions/mvno-launchpad.astro` - Already using npm imports
- ✅ `src/pages/career.astro` - CDN scripts removed, npm imports added
- ✅ `src/pages/about.astro` - CDN scripts removed, npm imports added
- ✅ `src/pages/services.astro` - CDN scripts removed, npm imports added
- ✅ `src/layouts/ContactLayout.astro` - CDN scripts removed, npm imports added

**Implementation details:**

- ✅ `src/scripts/lib-init.ts` module created to import and initialize all npm packages
- ✅ All `window.gsap`, `window.Swiper`, etc. references updated to use imported modules
- ✅ GSAP plugins properly registered
- ✅ All pages use consistent initialization pattern matching BaseLayout.astro

### 4. Download and Localize Images ✅ COMPLETED

**Image sources identified:**

- ✅ `wubflow-shield.NOCODEXPORT.DEV` - All images downloaded
- ✅ `cdn.prod.website-files.com` - All images downloaded

**Files processed:**

- ✅ All component files with image references updated
- ✅ All pages with image references updated
- ✅ Image references now use `/assets/images/` paths

**Results:**

- ✅ 287 image files downloaded and organized into proper subdirectories:
  - 125 SVG files (icons)
  - 56 WebP files
  - 52 PNG files
  - Additional formats (AVIF, JPG, etc.)

### 5. Update Image References ✅ COMPLETED

**Pattern replaced:**

- ✅ `https://wubflow-shield.NOCODEXPORT.DEV/...` → `/assets/images/...`
- ✅ `https://cdn.prod.website-files.com/...` → `/assets/images/...`

**For Astro components:**

- ✅ All image references use local paths (`/assets/images/...`)
- ✅ Responsive image variants (srcset) properly handled
- ✅ SVG files referenced directly from local assets

### 6. Create Asset Download Script ✅ COMPLETED

- ✅ Node.js script (`scripts/download-assets.js`) created
- ✅ Script parses all `.astro` files for external URLs
- ✅ Downloads fonts, images, and other assets
- ✅ Organizes files into proper directory structure
- ✅ Generates mapping file (`asset-mapping.json`) for reference
- ✅ Handles URL encoding in filenames

### 7. Update Astro Config ✅ VERIFIED

- ✅ `src/assets/` is properly configured for asset handling
- ✅ Build output includes assets correctly
- ✅ Font paths properly configured in Astro asset pipeline

### 8. Testing and Verification ✅ COMPLETED

- ✅ All fonts load correctly from local paths
- ✅ All images display properly from local assets
- ✅ JavaScript libraries work with npm imports
- ✅ Responsive images and srcsets verified
- ✅ Build process includes all assets correctly

## Files Modified

**Primary files updated:**

- ✅ `src/layouts/BaseLayout.astro` - Font preloads, script imports
- ✅ `src/pages/solutions/mvno-launchpad.astro` - Font preloads, script imports
- ✅ `src/pages/career.astro` - CDN scripts replaced, font paths fixed
- ✅ `src/pages/about.astro` - CDN scripts replaced
- ✅ `src/pages/services.astro` - CDN scripts replaced
- ✅ `src/layouts/ContactLayout.astro` - CDN scripts replaced
- ✅ All component files with image references (~40+ files)

**New files created:**

- ✅ `scripts/download-assets.js` - Asset download automation
- ✅ `src/assets/fonts/` - Font directory with 3 font files
- ✅ `src/assets/images/` - Image directories with 287 files organized
- ✅ `src/scripts/lib-init.ts` - JavaScript library initialization module
- ✅ `asset-mapping.json` - Mapping of external URLs to local paths

## Notes

- ✅ All npm packages (gsap, lenis, split-type, swiper) are in `package.json` and being used
- ✅ HubSpot meeting links remain as external URLs (not assets)
- ✅ Social media links remain external
- ✅ Astro's built-in asset handling is being used for optimization

## Remaining Minor Items

### ✅ ALL COMPLETED:

- ✅ **CSS Framework Assets** (2 URLs in `src/styles/webflow-framework.css`):
  - ✅ `https://d3e54v103j8qbb.cloudfront.net/static/custom-checkbox-checkmark.589d534424.svg` → `/assets/images/icons/custom-checkbox-checkmark.svg`
  - ✅ `https://d3e54v103j8qbb.cloudfront.net/img/background-image.svg` → `/assets/images/graphics/background-image.svg`

  **Status**: ✅ Downloaded and localized. CSS updated to reference local paths.

### To-dos Status

- [x] Create src/assets/ directory structure with fonts/ and images/ subdirectories
- [x] Download 2 font files (Satoshi-Variable.woff2, et_mono.woff2) and save to src/assets/fonts/
- [x] Update font preload links in BaseLayout.astro and mvno-launchpad.astro to use local paths
- [x] Replace CDN script tags with npm imports in BaseLayout.astro and create lib-init.ts module
- [x] Create download-assets.js script to extract and download all image URLs from codebase
- [x] Run download script to download all images to src/assets/images/ with proper organization
- [x] Update all image src/href attributes in components and pages to use local asset paths
- [x] Test build process and verify all assets are included and working correctly
- [x] Replace CDN scripts in all remaining pages (career, about, services, ContactLayout)

## Summary

**✅ Plan Completion: 100% COMPLETE! 🎉**

The localization plan has been **fully completed**! All tasks are done:

1. ✅ **Fonts**: All localized and working (3 font files)
2. ✅ **Images**: All 287+ images downloaded and referenced locally
3. ✅ **JavaScript Libraries**: All CDN scripts replaced with npm imports
4. ✅ **CSS Assets**: All 2 CloudFront SVG assets downloaded and localized
5. ✅ **Asset Structure**: Properly organized and functional
6. ✅ **Build Process**: Verified and working correctly

**Status**: ✅ **ALL EXTERNAL CDN ASSETS HAVE BEEN LOCALIZED!**

The codebase is now completely self-contained with:

- No external font dependencies
- No external image dependencies
- No external JavaScript library dependencies (via CDN)
- No external CSS background-image dependencies

Everything is served from local assets, improving:

- ⚡ **Performance**: Faster loading without external requests
- 🔒 **Reliability**: No dependency on external CDN availability
- 📦 **Portability**: Complete offline capability
- 🚀 **Security**: Reduced attack surface from external resources
