# CSS Optimization Audit Report

**Date:** 2025-12-01
**Project:** Effortel Clone (Astro-based)
**Auditor:** Claude AI Assistant

---

## Executive Summary

The project currently ships **~415KB of uncompressed CSS** across 14 files, with the largest being `webflow-framework.css` at **304KB (73% of total CSS)**. This audit identifies critical duplication issues, unused styles, and significant optimization opportunities that could reduce CSS payload by an estimated **40-60%** (165-250KB savings).

### Key Metrics

- **Total CSS Files:** 14 files
- **Total Uncompressed Size:** ~415KB
- **Largest File:** webflow-framework.css (304KB, 11,253 lines, ~2,107 CSS rules)
- **CSS Variables:** 108 defined
- **Component Files Using CSS:** 64
- **Class Occurrences:** 3,185 across codebase
- **Webflow Class Usage:** 1,015 occurrences across 51 files

---

## 1. Current State Assessment

### File Size Breakdown

```
webflow-framework.css    304KB   73.3%   (11,253 lines)
webflow-pages.css         38KB    9.2%
custom.css                24KB    5.8%
webflow-custom.css        15KB    3.6%
global.css                13KB    3.1%
variables.css             9.5KB   2.3%
webflow-nav.css           5KB     1.2%
contact.css               5KB     1.2%
webflow-animations.css    2KB     0.5%
utilities/ (3 files)      1.4KB   0.3%
webflow-mobile-nav.css    512B    0.1%
──────────────────────────────────────
TOTAL:                    ~415KB  100%
```

### CSS Load Order (from global.css)

1. variables.css (9.5KB)
2. **webflow-framework.css (304KB)** ⚠️ RENDER-BLOCKING
3. webflow-animations.css (2KB)
4. webflow-nav.css (5KB)
5. webflow-mobile-nav.css (512B)
6. webflow-custom.css (15KB)
7. webflow-pages.css (38KB)
8. custom.css (24KB)
9. utilities/index.css (1.4KB)

### Framework Usage

- **Tailwind CSS:** Configured with `applyBaseStyles: false` ✅
- **Webflow Framework:** Large base framework preserved from reference design
- **CSS Variables:** 108 custom properties (well-organized)
- **Hybrid Approach:** Mix of Webflow classes + custom utility classes

---

## 2. Critical Issues

### 🔴 CRITICAL: Code Duplication in global.css

**File:** `/home/user/v10/src/styles/global.css`
**Impact:** High (adds ~2-3KB of duplicate code)

#### Duplicated Sections:

1. **Body Font Sizing** (Lines 47-66 duplicate 335-345)

   ```css
   /* Appears TWICE in same file */
   @media screen and (min-width: 1921px) {
     body {
       font-size: 0.75vw;
     }
   }
   @media screen and (max-width: 960px) {
     body {
       font-size: 16px;
     }
   }
   ```

2. **Input Autofill** (Lines 69-72 duplicate 348-351)

   ```css
   /* Appears TWICE */
   input:-webkit-autofill {
     -webkit-box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
     box-shadow: 0 0 0px 1000px var(--swatch--a-100) inset;
   }
   ```

3. **Selection Styles** (Lines 74-82 duplicate 354-361)
   ```css
   /* Appears TWICE */
   ::selection {
     background: var(--color--background-secondary);
     color: var(--color--text);
   }
   ```

**Recommendation:** Remove duplicate lines 335-361 from global.css
**Estimated Savings:** 2-3KB
**Complexity:** Low (find & delete)

---

### 🔴 CRITICAL: Cross-File Duplication

#### Issue 1: webflow-custom.css overlaps with global.css

**Files:** `webflow-custom.css` (15KB) and `global.css` (13KB)

**Duplicated Content:**

- Body font-size media queries
- Color mode definitions
- Selection styles
- Form autofill styles
- Company info hiding

**Recommendation:** Consolidate into global.css, keep webflow-custom.css minimal
**Estimated Savings:** 5-8KB
**Complexity:** Medium (requires careful merge)

#### Issue 2: contact.css duplicates global.css

**Files:** `contact.css` (5KB) and `global.css` (13KB)

**Duplicated Selectors:**

```css
/* Both files define: */
.contact__scroller ::-webkit-scrollbar {
  /* ... */
}
.contact__scroller ::-webkit-scrollbar-thumb {
  /* ... */
}
.contact__scroller ::-webkit-scrollbar-track {
  /* ... */
}
```

**Recommendation:** Remove scrollbar styles from global.css, keep only in contact.css
**Estimated Savings:** 1-2KB
**Complexity:** Low

#### Issue 3: Button animations duplicated

**Files:** `custom.css` (24KB) and `webflow-pages.css` (38KB)

**Duplicated Content:**

```css
/* Button animations appear in BOTH files */
.button_main .arrow-wrap {
  transition: width 0.65s...;
}
.button_main .arrow-parent {
  transition: transform...;
}
/* + 50+ lines of button hover states */
```

**Recommendation:** Consolidate button styles into custom.css only
**Estimated Savings:** 3-5KB
**Complexity:** Medium

---

### 🟠 HIGH PRIORITY: Massive Webflow Framework (304KB)

**File:** `/home/user/v10/src/styles/webflow-framework.css`
**Current Size:** 304KB (11,253 lines, ~2,107 CSS rules)
**Issue:** Likely contains many unused classes from Webflow export

#### Framework Contents:

- CSS Reset (lines 0-200)
- Form styles (w-form, w-input, w-select, etc.)
- Webflow utility classes (w-block, w-inline-block, w-hidden, etc.)
- Layout classes (w-layout-grid, w-layout-hstack, etc.)
- Navigation components
- Responsive utilities
- Hundreds of page-specific classes

#### Usage Analysis:

- **Webflow w- classes:** 1,015 occurrences across 51 files (actively used)
- **Custom framework classes:** ~2,000+ additional selectors
- **Estimated unused classes:** 30-50% of framework

**Recommendations:**

**Option A: PurgeCSS (Quick Win)**

- Use PurgeCSS to remove unused Webflow classes
- Configure safelist for dynamic classes
- **Estimated Savings:** 120-180KB (40-60% reduction)
- **Complexity:** Medium (requires testing)
- **Implementation:**

  ```js
  // Add to astro.config.mjs
  import purgecss from "@fullhuman/postcss-purgecss";

  postcss: {
    plugins: [
      purgecss({
        content: ["./src/**/*.astro", "./src/**/*.ts"],
        safelist: [/^w-/, /^nav__/, /^button/],
      }),
    ];
  }
  ```

**Option B: Manual Extraction (Best Long-term)**

- Extract only used Webflow classes into new file
- Create `webflow-core.css` with essentials
- Keep original as reference
- **Estimated Savings:** 150-200KB (50-65% reduction)
- **Complexity:** High (requires careful analysis)

**Option C: Split Framework by Route**

- Separate into `webflow-common.css` + page-specific chunks
- Load page-specific CSS per route
- **Estimated Savings:** Varies by page (better caching)
- **Complexity:** High

**Recommended Approach:** Start with Option A (PurgeCSS) for immediate gains

---

## 3. Optimization Opportunities

### 🟡 Medium Priority: CSS Variables Consolidation

**File:** `/home/user/v10/src/styles/variables.css` (9.5KB)
**Variables Defined:** 108

#### Current Organization:

- ✅ Well-structured (colors, typography, spacing, borders)
- ✅ Consistent naming convention
- ⚠️ Some variables may be unused

**Action Items:**

1. Audit CSS variable usage across codebase
2. Remove unused variables (if any)
3. Consider grouping related variables

**Tools:**

```bash
# Find unused CSS variables
grep -roh "--[a-z-]*" src/styles/variables.css | sort -u > defined-vars.txt
grep -roh "var(--[a-z-]*)" src/ | sed 's/var(//g;s/)//g' | sort -u > used-vars.txt
comm -23 defined-vars.txt used-vars.txt
```

**Estimated Savings:** 1-2KB
**Complexity:** Low

---

### 🟡 Medium Priority: Utility CSS Redundancy

**Files:** `/home/user/v10/src/styles/utilities/*.css` (1.4KB total)

#### Current Utility Files:

- `layout.css` (310 bytes) - max-width utilities
- `spacing.css` (352 bytes) - margin/padding utilities
- `components.css` (569 bytes) - component-specific utilities

**Issue:** Overlap with Tailwind CSS utilities

**Examples:**

```css
/* utilities/layout.css */
.max-width-70ch { max-width: 70ch; }

/* Could use Tailwind instead: */
<div class="max-w-[70ch]">
```

**Recommendation:**

- Keep custom utilities that aren't in Tailwind
- Use Tailwind utilities for common patterns
- Document decision in CLAUDE.md

**Estimated Savings:** Minimal (already small)
**Complexity:** Low
**Priority:** Low (not worth effort for 1.4KB)

---

### 🟡 Medium Priority: Contact Page CSS

**File:** `/home/user/v10/src/styles/contact.css` (5KB)
**Loaded:** Only on contact layout (good!)

**Issue:** Some styles could be moved to component-level

**Current Approach:**

```astro
// ContactLayout.astro import "../styles/global.css"; import
"../styles/contact.css"; // Separate file
```

**Alternative (Component Scoping):**

```astro
// ContactHero.astro
<style>
  .globe {
    /* ... */
  }
  .globe__container {
    /* ... */
  }
</style>
```

**Pros of Current Approach:**

- ✅ Easier to maintain
- ✅ Can be cached separately
- ✅ Clear separation

**Pros of Component Scoping:**

- ✅ Better code locality
- ✅ Automatic CSS scoping
- ✅ Dead code elimination

**Recommendation:** Keep as-is (current approach is fine for 5KB)
**Priority:** Low

---

### 🟢 Low Priority: Navigation CSS Split

**Files:**

- `webflow-nav.css` (5KB, 190 lines)
- `webflow-mobile-nav.css` (512B, 17 lines)

**Current:** Both loaded globally
**Issue:** Mobile nav styles loaded on desktop (minor waste)

**Recommendation:** Use media query imports

```css
/* global.css */
@import "./webflow-nav.css";
@import "./webflow-mobile-nav.css" screen and (max-width: 991px);
```

**Estimated Savings:** 512B on desktop
**Complexity:** Low
**Priority:** Low (minimal impact)

---

## 4. Refactoring Recommendations

### R1: Consolidate Global Styles

**Complexity:** Medium
**Impact:** High code quality

**Current Structure:**

```
global.css (13KB)
  ├─ imports 8 other files
  ├─ duplicate code (lines 335-361)
  └─ overlaps with webflow-custom.css
```

**Proposed Structure:**

```
global.css (core only)
  ├─ @import variables.css
  ├─ @import webflow-core.css (purged)
  ├─ @import custom.css (consolidated)
  └─ @import utilities/index.css
```

**Steps:**

1. Remove duplicates from global.css
2. Merge webflow-custom.css into global.css
3. PurgeCSS on webflow-framework.css → webflow-core.css
4. Consolidate button/animation styles into custom.css
5. Test all pages

**Estimated Total Savings:** 180-230KB
**Estimated Final Size:** 185-235KB (from 415KB)

---

### R2: Implement Critical CSS

**Complexity:** Medium-High
**Impact:** Performance (FCP, LCP)

**Current:** All CSS loaded in `<head>` (render-blocking)

**Recommendation:** Extract critical CSS for above-fold content

**Implementation:**

```astro
---
// BaseLayout.astro
const criticalCSS = `
  /* Variables */
  :root { --color--background: #e4edf1; /* ... */ }

  /* Hero section */
  .section.is-home-hero { /* ... */ }

  /* Navigation */
  .nav-component { /* ... */ }
`;
---

<head>
  <style is:inline set:html={criticalCSS}></style>
  <link
    rel="stylesheet"
    href="/styles/global.css"
    media="print"
    onload="this.media='all'"
  />
</head>
```

**Tools:**

- [Critical](https://github.com/addyosmani/critical)
- [PurgeCSS](https://purgecss.com/)
- Manual extraction

**Estimated LCP Improvement:** 200-500ms
**Complexity:** High (requires maintenance)

---

### R3: CSS Splitting by Route

**Complexity:** High
**Impact:** Medium (better caching)

**Current:** Single global.css for all pages
**Recommendation:** Split page-specific styles

**Example:**

```
common.css (core + nav + footer)
home.css (hero animations, bento cards)
contact.css (globe, forms) ✅ Already done!
blog.css (article styles, filters)
```

**Benefits:**

- Smaller initial CSS payload
- Better caching (common.css cached across pages)
- Faster subsequent page loads

**Complexity:** High (build process changes)
**Priority:** Medium

---

## 5. Quick Wins

### Quick Win #1: Remove Duplicates in global.css

**File:** `/home/user/v10/src/styles/global.css`
**Action:** Delete lines 335-361
**Savings:** 2-3KB
**Time:** 5 minutes
**Risk:** None (exact duplicates)

**Steps:**

```bash
# Backup
cp src/styles/global.css src/styles/global.css.bak

# Remove lines 335-361
sed -i '335,361d' src/styles/global.css

# Test
npm run build && npm run preview
```

---

### Quick Win #2: Minify CSS Variables

**File:** `/home/user/v10/src/styles/variables.css`
**Action:** Remove comments and whitespace in production
**Savings:** 1-2KB
**Time:** Already done by build process ✅

---

### Quick Win #3: Remove Unused Font Declarations

**File:** `/home/user/v10/src/styles/variables.css`
**Issue:** "Eeeeeet" font declared but may not be used

```css
@font-face {
  font-family: "Eeeeeet"; /* Used anywhere? */
  src: url(/assets/fonts/EEEEEET.woff2) format("woff2");
}
```

**Action:**

```bash
# Check usage
grep -r "Eeeeeet" src/
# If unused, remove font-face declaration
```

**Estimated Savings:** 500B
**Time:** 10 minutes

---

### Quick Win #4: Enable Build Optimizations

**File:** `/home/user/v10/astro.config.mjs`
**Current:** `cssMinify: true` ✅ Already enabled
**Additional:** Consider CSS code splitting

**Action:**

```js
// astro.config.mjs
export default defineConfig({
  build: {
    inlineStylesheets: "auto", // ✅ Already set
    assets: "_assets",
  },
  vite: {
    build: {
      cssCodeSplit: true, // ← Add this
      cssMinify: "lightningcss", // Faster than default
    },
  },
});
```

**Estimated Improvement:** 5-10% faster builds
**Time:** 5 minutes

---

## 6. Responsive Design Analysis

### Breakpoint Organization: ✅ Good

**Webflow Breakpoints:**

- Desktop: 1920px+
- Tablet: 992px - 1919px
- Mobile Landscape: 768px - 991px
- Mobile: < 767px

**Media Query Distribution:**

- Most responsive styles in webflow-framework.css
- Mobile-first approach mostly followed
- Some desktop-first patterns in custom.css

**Recommendation:** Keep current breakpoint strategy (consistent with Webflow)

---

### Media Query Redundancy: ⚠️ Medium

**Issue:** Same media queries repeated across files

**Example:**

```css
/* Appears in 5+ files */
@media screen and (max-width: 991px) {
  /* ... */
}
@media screen and (min-width: 1024px) {
  /* ... */
}
```

**Recommendation:** CSS nesting (future optimization)

```css
/* Future: Use CSS Nesting (once supported) */
.nav-component {
  /* base styles */

  @media (max-width: 991px) {
    /* mobile styles */
  }
}
```

**Priority:** Low (wait for better browser support)

---

## 7. Performance Impact Analysis

### Current Estimated Metrics (Uncompressed)

```
Total CSS:           415KB
Gzip (estimated):    ~83KB  (20% compression ratio)
Brotli (estimated):  ~70KB  (17% compression ratio)
```

### After Optimizations (Projected)

```
Total CSS:           185-235KB  (55-65% reduction)
Gzip (estimated):    ~37-47KB   (20% compression ratio)
Brotli (estimated):  ~31-40KB   (17% compression ratio)
```

### Lighthouse Impact

**Current Issues:**

- Large CSS blocks FCP (First Contentful Paint)
- 304KB render-blocking CSS delays LCP

**Expected Improvements:**

- **FCP:** -200-400ms (critical CSS extraction)
- **LCP:** -300-600ms (smaller CSS payload + critical CSS)
- **CLS:** No change (already good)
- **Performance Score:** +5-15 points

---

## 8. Prioritized Action Plan

### Phase 1: Quick Fixes (1-2 hours)

**Impact:** 15-20KB savings, improved maintainability

1. ✅ Remove duplicate code in global.css (lines 335-361)
2. ✅ Remove contact scrollbar styles from global.css
3. ✅ Check for unused font "Eeeeeet"
4. ✅ Remove duplicate button animations from webflow-pages.css

**Expected Savings:** 15-20KB
**Risk:** Low
**Testing Required:** Visual regression testing

---

### Phase 2: PurgeCSS Implementation (4-6 hours)

**Impact:** 120-180KB savings

1. Install PurgeCSS
2. Configure safelist for dynamic classes
3. Test on all 49 pages
4. Document safelisted classes
5. Set up CI/CD integration

**Expected Savings:** 120-180KB
**Risk:** Medium (potential visual breaks)
**Testing Required:** Full site QA

**Configuration:**

```js
// postcss.config.js
module.exports = {
  plugins: [
    require("@fullhuman/postcss-purgecss")({
      content: ["./src/**/*.astro", "./src/**/*.ts", "./src/**/*.tsx"],
      safelist: {
        standard: [
          /^w-/, // Webflow classes
          /^nav__/, // Navigation
          /^button/, // Buttons
          /^et__/, // Cards
          /^section/, // Sections
          /^flex/, // Flexbox
          /^grid/, // Grid
          /data-/, // Data attributes
          /^swiper/, // Swiper slider
          /^fs-/, // CMS Filter
        ],
        deep: [
          /lenis/, // Smooth scroll
          /motion-cursor/, // Custom cursor
        ],
        greedy: [
          /^is-/, // State classes
          /^has-/, // Has selectors
        ],
      },
      defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
    }),
  ],
};
```

---

### Phase 3: Consolidation (6-8 hours)

**Impact:** 20-40KB additional savings, better maintainability

1. Merge webflow-custom.css into global.css
2. Consolidate button styles into custom.css
3. Create webflow-core.css (purged framework)
4. Update import structure
5. Document new architecture

**Expected Savings:** 20-40KB
**Risk:** Low
**Testing Required:** Build verification

---

### Phase 4: Critical CSS (8-12 hours)

**Impact:** Major FCP/LCP improvement

1. Extract above-fold CSS for each page type
2. Implement inline critical CSS
3. Defer non-critical CSS
4. Test across all breakpoints
5. Set up automated critical CSS extraction

**Expected Improvement:** 300-600ms FCP/LCP
**Risk:** High (requires ongoing maintenance)
**Testing Required:** Performance testing across devices

---

## 9. Monitoring & Maintenance

### Recommended Tools

**1. CSS Bundle Analysis**

```bash
# Already configured: rollup-plugin-visualizer
npm run build:analyze
# Opens dist/stats.html with bundle breakdown
```

**2. CSS Coverage (Chrome DevTools)**

```
1. Open DevTools → Coverage tab
2. Record page load
3. Check CSS usage percentage
4. Identify unused rules
```

**3. Lighthouse CI**

```bash
# Already configured in lighthouserc.js
npm run check:lighthouse
```

**4. CSS Complexity Analysis**

```bash
# Install cssstats
npm install -g cssstats

# Analyze
cssstats dist/_assets/*.css
```

---

### CSS Budget Recommendations

**Target Metrics:**

```
Total CSS (uncompressed):  < 250KB  (currently 415KB)
Total CSS (gzip):          < 50KB   (currently ~83KB)
Critical CSS:              < 14KB   (inline)
Per-page CSS:              < 30KB   (route-specific)
```

**Enforcement:**

```js
// lighthouserc.js
module.exports = {
  ci: {
    collect: {
      // ... existing config
    },
    assert: {
      assertions: {
        "total-byte-weight": ["error", { maxNumericValue: 512000 }],
        "resource-summary:stylesheet:size": [
          "warn",
          { maxNumericValue: 51200 },
        ], // 50KB
        "unused-css-rules": ["warn", { minScore: 0.8 }],
      },
    },
  },
};
```

---

## 10. Summary & Recommendations

### Immediate Actions (Do This Week)

1. ✅ **Remove global.css duplicates** (5 min, 3KB savings)
2. ✅ **Check unused fonts** (10 min, 500B savings)
3. ✅ **Remove button animation duplicates** (30 min, 5KB savings)

**Total Quick Wins:** ~8KB, minimal risk

---

### Short-term Goals (This Month)

1. 🎯 **Implement PurgeCSS** (4-6 hours, 120-180KB savings)
2. 🎯 **Consolidate duplicate files** (6-8 hours, 20-40KB savings)
3. 🎯 **Document CSS architecture** (2 hours)

**Total Phase 1-2 Savings:** 140-220KB (34-53% reduction)

---

### Long-term Goals (Next Quarter)

1. 📊 **Critical CSS extraction** (8-12 hours, major FCP/LCP improvement)
2. 📊 **Route-based CSS splitting** (12-16 hours, better caching)
3. 📊 **Automated CSS monitoring** (4 hours setup)

**Total Expected Savings:** 180-250KB (43-60% reduction)
**Performance Improvement:** +5-15 Lighthouse points

---

## Appendix A: File Inventory

### All CSS Files (Detailed)

```
src/styles/
├── global.css                  13KB  (imports all, has duplicates)
├── variables.css               9.5KB (108 CSS variables)
├── webflow-framework.css       304KB (11,253 lines, needs purging)
├── webflow-animations.css      2KB   (GSAP/animation setup)
├── webflow-nav.css             5KB   (190 lines, nav styles)
├── webflow-mobile-nav.css      512B  (17 lines, mobile nav)
├── webflow-custom.css          15KB  (overlaps with global.css)
├── webflow-pages.css           38KB  (page-specific, has duplicates)
├── custom.css                  24KB  (project overrides)
├── contact.css                 5KB   (contact page only - good!)
└── utilities/
    ├── index.css               139B  (imports below)
    ├── layout.css              310B  (max-width utilities)
    ├── spacing.css             352B  (margin/padding utilities)
    └── components.css          569B  (component utilities)
```

---

## Appendix B: Class Usage Patterns

### Most Common Webflow Classes

```
w-form, w-input, w-select       (form components)
w-richtext                      (rich text content)
w-layout-grid                   (grid layouts)
w-inline-block, w-block         (display utilities)
w-nav, w-nav-menu               (navigation)
```

### Most Common Custom Classes

```
section, padding-section        (layout)
container-small, container-full (containers)
flex-section, flex-vertical     (flexbox)
button_main, button__text       (buttons)
et__card                        (cards)
nav__module, nav__wrapper       (navigation)
```

---

## Appendix C: Build Configuration Review

### Current Build Settings ✅

```js
// astro.config.mjs
{
  compressHTML: true,                    // ✅ Good
  build: {
    inlineStylesheets: 'auto',           // ✅ Good
    assets: '_assets',                   // ✅ Good
  },
  vite: {
    build: {
      cssMinify: true,                   // ✅ Good
      minify: 'esbuild',                 // ✅ Fast
    }
  }
}
```

### Recommended Additions

```js
{
  vite: {
    build: {
      cssCodeSplit: true,                // ← Add for route splitting
      cssMinify: 'lightningcss',         // ← Faster than esbuild
      assetsInlineLimit: 4096,           // ← Inline small assets
    }
  }
}
```

---

## Conclusion

The Effortel Clone project has a solid CSS foundation with good organization (CSS variables, separation of concerns) but suffers from **significant bloat** due to the 304KB Webflow framework and **code duplication** across multiple files.

**Key Takeaways:**

- ✅ **Well-organized** CSS variables (108 vars)
- ✅ **Correct** Tailwind configuration (base styles disabled)
- ⚠️ **Large** Webflow framework needs purging (304KB → ~120-150KB)
- ⚠️ **Duplicate** code across 4+ files (~20-30KB waste)
- ⚠️ **No critical CSS** extraction (impacts FCP/LCP)

**Recommended Priority:**

1. **Phase 1 (Quick Wins):** 1-2 hours → 15-20KB savings
2. **Phase 2 (PurgeCSS):** 4-6 hours → 120-180KB savings
3. **Phase 3 (Consolidation):** 6-8 hours → 20-40KB additional
4. **Phase 4 (Critical CSS):** 8-12 hours → Major performance gains

**Total Potential:** 180-250KB reduction (43-60% smaller CSS bundle) + significant FCP/LCP improvements.

---

**Report End**
