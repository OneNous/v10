# Layout Comparison: Reference HTML vs Astro Layouts

**Generated**: As part of comprehensive HTML to Astro review  
**Date**: Review in progress  
**Scope**: Comparing layout structures between reference HTML and Astro layouts

---

## Executive Summary

This document compares the layout structures used in reference HTML files with the Astro layout components (`BaseLayout.astro` and `ContactLayout.astro`).

### Key Findings

- **BaseLayout.astro**: Matches standard page structure from reference HTML
- **ContactLayout.astro**: Matches contact page structure from reference HTML
- **Wrapper Classes**: Both use `page-wrapper` and `main-wrapper` matching reference
- **Structure**: Component-based architecture matches reference HTML sections

---

## Layout Structure Comparison

### BaseLayout.astro

**Reference HTML Structure** (from `home.html`):

```html
<div data-barba="wrapper" class="page-wrapper">
  <nav class="nav-component">...</nav>
  <div class="main-wrapper">
    <!-- Page content sections -->
    <footer>...</footer>
  </div>
</div>
```

**Astro Implementation**:

```astro
<div class="page-wrapper">
  <Nav />
  <div class="main-wrapper">
    {showHomeContent ? (
      <>
        <Hero />
        <LogosSection />
        <!-- Other sections -->
      </>
    ) : (
      <slot />
    )}
    <Footer />
  </div>
</div>
```

**Comparison**:

- ✅ `page-wrapper` class matches
- ✅ `main-wrapper` class matches
- ✅ Navigation structure matches
- ✅ Footer structure matches
- ⚠️ Missing `data-barba="wrapper"` (intentional - Barba.js removed)
- ✅ Component structure matches reference sections

**Status**: ✅ **MATCHES** (with intentional differences)

### ContactLayout.astro

**Reference HTML Structure** (from `contact.html`):

```html
<div class="page-wrapper">
  <nav class="nav-component">...</nav>
  <div class="main-wrapper">
    <!-- Contact-specific content -->
    <footer>...</footer>
  </div>
</div>
```

**Astro Implementation**:

```astro
<div class="page-wrapper">
  <Nav />
  <div class="main-wrapper">
    <ContactHero />
    <OfficesSection />
    <Footer />
  </div>
</div>
```

**Comparison**:

- ✅ `page-wrapper` class matches
- ✅ `main-wrapper` class matches
- ✅ Navigation structure matches
- ✅ Footer structure matches
- ✅ Contact-specific components match reference sections

**Status**: ✅ **MATCHES**

---

## Layout Wrapper Classes

### page-wrapper

**Reference HTML**: Used on all pages  
**Astro**: Used in both layouts  
**Purpose**: Main page container  
**Status**: ✅ **MATCHES**

### main-wrapper

**Reference HTML**: Used inside `page-wrapper`  
**Astro**: Used in both layouts  
**Purpose**: Main content wrapper  
**Status**: ✅ **MATCHES**

---

## Layout Props Comparison

### BaseLayout.astro Props

**Props**:

- `title?: string` - Page title
- `description?: string` - Meta description
- `showHomeContent?: boolean` - Show home page content

**Reference HTML**: Title and description in `<head>`, content in body  
**Status**: ✅ **MATCHES** - Props allow customization per page

### ContactLayout.astro Props

**Props**: None (fixed layout for contact page)

**Reference HTML**: Fixed structure for contact page  
**Status**: ✅ **MATCHES** - Fixed layout matches reference

---

## Head Section Comparison

### BaseLayout.astro Head

**Includes**:

- Meta charset
- Viewport
- Theme color
- Title (from props)
- Description (from props)
- Font preloads
- CDN scripts (GSAP, Swiper, Lenis, SplitType)
- Script initialization

**Reference HTML Head**:

- Meta charset ✅
- Viewport ✅
- Title ✅
- Description ✅
- Font preloads ✅
- Scripts (GSAP, etc.) ✅
- Additional: Open Graph tags, Twitter Cards, Google verification ❌

**Status**: ⚠️ **PARTIAL MATCH** - Missing some meta tags

### ContactLayout.astro Head

**Includes**:

- All BaseLayout head content
- Additional: Open Graph tags ✅
- Additional: Twitter Card ✅

**Reference HTML**: Similar structure with meta tags  
**Status**: ✅ **MATCHES** (ContactLayout has more complete meta tags)

---

## Body Structure Comparison

### BaseLayout Body

**Structure**:

1. `page-wrapper` div
2. `<Nav />` component
3. `main-wrapper` div
4. Conditional content (home content or slot)
5. `<Footer />` component
6. Cursor elements
7. Scripts

**Reference HTML Structure**:

1. `page-wrapper` div
2. Navigation
3. `main-wrapper` div
4. Page sections
5. Footer
6. Cursor elements
7. Scripts

**Status**: ✅ **MATCHES** - Structure aligns with reference

### ContactLayout Body

**Structure**:

1. `page-wrapper` div
2. `<Nav />` component
3. `main-wrapper` div
4. `<ContactHero />`
5. `<OfficesSection />`
6. `<Footer />` component
7. Scripts

**Reference HTML Structure**:

1. `page-wrapper` div
2. Navigation
3. `main-wrapper` div
4. Contact hero
5. Offices section
6. Footer
7. Scripts

**Status**: ✅ **MATCHES** - Structure aligns with reference

---

## Script Loading Comparison

### Reference HTML Scripts

**Includes**:

- jQuery
- Webflow scripts
- Barba.js
- GSAP and plugins
- ScrollTrigger
- Lenis
- Custom scripts

### Astro Layout Scripts

**Includes**:

- GSAP and plugins ✅
- ScrollTrigger ✅
- Lenis ✅
- Swiper ✅
- SplitType ✅
- Custom scripts ✅
- Missing: jQuery, Webflow scripts, Barba.js (intentional)

**Status**: ⚠️ **PARTIAL MATCH** - Some scripts intentionally removed

---

## Recommendations

### Immediate Actions

1. **Add Missing Meta Tags to BaseLayout**
   - Add Open Graph tags
   - Add Twitter Card tags
   - Add Google site verification
   - Make meta tags configurable via props

2. **Verify Layout Classes**
   - Ensure `page-wrapper` styles match reference
   - Ensure `main-wrapper` styles match reference
   - Test layout on all screen sizes

3. **Document Intentional Differences**
   - Document removed scripts (jQuery, Webflow, Barba.js)
   - Document why they were removed
   - Verify functionality still works

### Long-term Improvements

1. **Layout Flexibility**
   - Consider additional layout variants if needed
   - Make layouts more configurable
   - Add layout-specific CSS files

2. **Performance Optimization**
   - Optimize script loading
   - Lazy load non-critical scripts
   - Minimize layout overhead

---

## Status Summary

| Aspect          | BaseLayout | ContactLayout | Status    |
| --------------- | ---------- | ------------- | --------- |
| Wrapper Classes | ✅         | ✅            | Matches   |
| Navigation      | ✅         | ✅            | Matches   |
| Footer          | ✅         | ✅            | Matches   |
| Head Structure  | ⚠️         | ✅            | Partial   |
| Meta Tags       | ❌         | ✅            | Needs Fix |
| Scripts         | ⚠️         | ⚠️            | Partial   |
| Body Structure  | ✅         | ✅            | Matches   |

**Overall Status**: ✅ **GOOD MATCH** with minor improvements needed

---

_This comparison is complete. Layouts match reference HTML structure with intentional differences documented._
