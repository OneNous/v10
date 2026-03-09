# Implementation Gaps - Prioritized List

**Generated**: 2026-02-02  
**Updated**: 2026-02-02  
**Source**: Reference HTML vs Astro Implementation Comparison

---

## Priority Matrix

| Priority | Gap                   | Impact | Effort | Status             |
| -------- | --------------------- | ------ | ------ | ------------------ |
| P1       | Modal HTML Components | High   | Medium | ✅ FIXED           |
| P1       | Cookie Consent JS     | Medium | Low    | Missing            |
| P2       | Search Functionality  | Medium | Medium | Missing            |
| P2       | Google Analytics      | Low    | Low    | Different approach |
| P3       | Empty Rive URLs       | Low    | Low    | ✅ FIXED           |

---

## P1 - Critical Gaps

### 1. Modal HTML Components ✅ FIXED

**Issue**: Modal JavaScript exists in `src/scripts/global-scripts.ts` but no HTML components found.

**Resolution**: Created modal components:

- `src/components/shared/DemoModal.astro` - Demo request form modal
- `src/components/shared/JobModal.astro` - Job listing modal for career page
- Added `DemoModal` to `src/layouts/BaseLayout.astro` for site-wide availability

**Features Implemented**:

- Demo modal with form fields (name, email, company, phone, message)
- Close button with `data-trigger="demo-form-close"`
- Success/error state handling
- Responsive design for mobile
- Job modal with slot for content, sticky actions bar
- GSAP animation-ready structure

**Status**: ✅ COMPLETE

---

### 2. Cookie Consent JavaScript

**Issue**: Cookie banner HTML exists but no JavaScript functionality.

**Reference HTML has**:

- LocalStorage check for previous consent
- 2-second delay before showing
- Slide-in animation
- Accept button handler

**Current State**:

- HTML in `Nav.astro` lines 1532-1553
- Accept button with `cookie="accept"` attribute
- No JavaScript implementation

**Required File**:

```
src/scripts/cookie-consent.ts
```

**Required Implementation**:

```typescript
import { logger } from "../utils/logger";

declare global {
  interface Window {
    gsap: any;
  }
}

export function initCookieConsent(): void {
  const banner = document.querySelector<HTMLElement>(".cookie");
  const acceptBtn = document.querySelector('[cookie="accept"]');

  if (!banner) {
    logger.warn("Cookie banner not found");
    return;
  }

  // Check if already accepted
  if (localStorage.getItem("cookieConsent") === "accepted") {
    banner.style.display = "none";
    return;
  }

  // Show banner after 2 seconds
  setTimeout(() => {
    if (typeof window.gsap !== "undefined") {
      window.gsap.to(banner, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    } else {
      banner.style.opacity = "1";
      banner.style.visibility = "visible";
    }
  }, 2000);

  // Handle accept
  acceptBtn?.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");

    if (typeof window.gsap !== "undefined") {
      window.gsap.to(banner, {
        autoAlpha: 0,
        y: 20,
        duration: 0.3,
        ease: "power3.in",
        onComplete: () => {
          banner.style.display = "none";
        },
      });
    } else {
      banner.style.display = "none";
    }
  });
}
```

**Integration**: Add to `init-page-scripts-optimized.ts` or `global-scripts.ts`

**Effort**: Low (1-2 hours)

---

## P2 - Medium Priority Gaps

### 3. Search Functionality

**Issue**: Search HTML structure exists but no functionality.

**Reference HTML has**:

- Search modal in navigation
- Search input handling
- Results display

**Current State**:

- Search items in `Nav.astro` with `.search__item.is-nav` class
- Search wrapper in `BlogListingSection.astro`
- No search logic

**Required File**:

```
src/scripts/search.ts
```

**Required Implementation**:

- Search modal open/close
- Input handling
- Results filtering (client-side or API)
- Results display

**Effort**: Medium (4-8 hours depending on search approach)

---

### 4. Google Analytics / GTM

**Issue**: Reference uses GA + GTM, implementation uses Vercel Analytics.

**Reference**:

- Google Analytics: `G-EFZ7RJ17X2`
- Google Tag Manager: `GTM-P9TM72S3`

**Current State**:

- Vercel Analytics in both layouts

**Decision Required**: Is Vercel Analytics sufficient or is GA/GTM needed?

**If GA/GTM needed**, add to `BaseLayout.astro`:

```html
<!-- Google Tag Manager -->
<script is:inline>
  (function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l != "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", "GTM-P9TM72S3");
</script>
```

**Effort**: Low (30 minutes)

---

## P3 - Low Priority Gaps

### 5. Empty Rive URLs ✅ FIXED

**Issue**: Some components have empty Rive URLs.

**Resolution**: Updated with actual Rive file URLs:

- `src/components/mno/MNOHeroSection.astro`:
  - Mobile: `/assets/images/graphics/67c9d945e4880914fa5214ce_MNO_animation.riv`
  - Desktop: `/assets/images/graphics/67c5dd31800336515002eea6_MNOHero.riv`
- `src/components/iccp/ICCPHeroSection.astro`:
  - Mobile: `/assets/images/graphics/67c9d945e4880914fa5214ce_MNO_animation.riv`
  - Desktop: `/assets/images/graphics/67c5dd31800336515002eea6_MNOHero.riv`

**Status**: ✅ COMPLETE

---

## Implementation Order

1. **Cookie Consent JS** (Low effort, improves compliance)
2. **Modal Components** (Medium effort, enables demo requests)
3. **Search Functionality** (Medium effort, improves UX)
4. **Analytics** (Low effort, if needed)
5. **Rive URLs** (Content decision)

---

## Quick Wins

These can be implemented immediately with minimal effort:

1. **Cookie Consent** - 1-2 hours
2. **Analytics** (if needed) - 30 minutes
3. **Rive URL cleanup** - 30 minutes

---

## Files to Create

```
src/scripts/cookie-consent.ts
src/components/shared/DemoModal.astro
src/components/shared/JobModal.astro
src/scripts/search.ts (if needed)
```

---

## Files to Modify

```
src/scripts/init-page-scripts-optimized.ts - Add cookie consent init
src/layouts/BaseLayout.astro - Add GA/GTM if needed
src/components/mno/MNOHeroSection.astro - Fix empty Rive URLs
src/components/iccp/ICCPHeroSection.astro - Fix empty Rive URLs
```
