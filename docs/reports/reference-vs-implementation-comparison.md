# Reference HTML vs Current Astro Implementation Comparison

**Generated**: 2026-02-02  
**Purpose**: Compare reference HTML reports with current Astro implementation to identify gaps and differences

---

## Executive Summary

| Category              | Reference                | Implementation         | Status                      |
| --------------------- | ------------------------ | ---------------------- | --------------------------- |
| Script Initialization | `data-js` attributes     | Optimized lazy loading | ✅ Different but functional |
| Rive Animations       | 118 instances, 24 files  | Implemented            | ✅ Implemented              |
| GSAP Scroll Triggers  | 7 trigger types          | All implemented        | ✅ Complete                 |
| Page Transitions      | Barba.js                 | Astro View Transitions | ⚠️ Architectural change     |
| Navigation Modules    | `data-module-btn` system | Full implementation    | ✅ Complete                 |
| Forms                 | Webflow forms            | Webflow-compatible     | ✅ Complete                 |
| Modals                | Demo + Job modals        | Full implementation    | ✅ Complete                 |
| Sliders               | 4 types                  | 5 types (added ICCP)   | ✅ Complete                 |
| Cookie Banner         | Full implementation      | HTML exists, no JS     | ⚠️ Missing functionality    |
| Analytics             | GA + GTM                 | Vercel Analytics only  | ⚠️ Different approach       |
| Search                | Modal search             | HTML exists            | ⚠️ Missing functionality    |
| Progress Indicators   | Draggable thumb          | Implemented            | ✅ Complete                 |

---

## 1. Script Initialization System

### Reference HTML

Uses `data-js` attributes for script initialization:

- `data-js="barba"` - Page transitions
- `data-js="smooth-scroll"` - Lenis initialization
- `data-js="init"` - Main initialization
- `data-js="nav"` - Navigation
- `data-js="anm"` / `data-js="anm2"` - Animation scripts
- `data-js="globe"` - Contact map

### Current Implementation

Uses optimized lazy loading in `src/scripts/init-page-scripts-optimized.ts`:

- Phase 1: Load GSAP + Lenis (critical)
- Phase 2: Initialize smooth scroll
- Phase 3: Initialize critical scripts (Nav)
- Phase 4: Defer non-critical scripts (animations, sliders, Rive)
- Phase 5: Nav animations

**Difference**: No `data-js` attributes used. Instead, uses feature detection:

- `document.querySelector('[data-trigger]')` - Check for animations
- `document.querySelector('.swiper')` - Check for sliders
- `document.querySelector('canvas[data-rive]')` - Check for Rive

**Status**: ✅ Functionally equivalent, more optimized approach

---

## 2. Animation Systems

### 2.1 Rive Animations

**Reference**: 118 Rive instances across 24 unique files

**Implementation**: Found in multiple components:

- `src/components/hero/Hero.astro` - Home hero Rive
- `src/components/layout/Footer.astro` - Footer Rive
- `src/components/mvno/MVNOHeroSection.astro` - MVNO hero cards
- `src/components/mvno/MVNOBentoSection.astro` - MVNO bento cards
- `src/components/mno/MNOHeroSection.astro` - MNO hero (empty URLs)
- `src/components/mno/MNOBentoSection.astro` - MNO bento cards
- `src/components/iccp/ICCPHeroSection.astro` - ICCP hero (empty URLs)
- `src/components/iccp/ICCPBentoSection.astro` - ICCP bento cards
- `src/components/sacrificial-anode/SacrificialAnodeHeroSection.astro`
- `src/components/sacrificial-anode/SacrificialAnodeBentoSection.astro`
- `src/components/sections/InterfaceSection.astro`
- `src/components/sections/CorrosionTypesSection.astro`
- `src/components/sections/CathodicProtectionSection.astro`
- `src/components/hero/SplitHero.astro`

**Initialization**: `src/scripts/rive-init.ts` handles lazy loading

**Status**: ✅ Implemented (all Rive URLs populated)

### 2.2 GSAP Scroll Animations

**Reference Trigger Types**:

1. `data-trigger="stagger-smaller"` - Stagger children animation
2. `data-trigger="stagger-subtitle"` - Subtitle animation
3. `data-trigger="fade-in-small"` - Fade in with scale
4. `data-trigger="clip-in"` - Clip path reveal with blur
5. `data-trigger="clip-in-nb"` - Clip path reveal without blur
6. `data-trigger="parallax-pure"` - Parallax scrolling
7. `parallax-hero` attribute - Hero parallax

**Implementation** (`src/scripts/scroll-animations.ts`):

- ✅ `smallerStagger()` - `[data-trigger='stagger-smaller']`
- ✅ `staggerSubtitle()` - `[data-trigger='stagger-subtitle']`
- ✅ `fadeSmall()` - `[data-trigger='fade-in-small']`
- ✅ `clipIn()` - `[data-trigger='clip-in']`
- ✅ `clipInNb()` - `[data-trigger='clip-in-nb']`
- ✅ `imageParalaxPure()` - `[parallax-pure]`
- ✅ `imageParalaxHero()` - `[parallax-hero]`
- ✅ `speedOneTwo()` - `[speed-one]`, `[speed-two]`, `[speed-three]`

**Status**: ✅ All trigger types implemented

### 2.3 Page Transitions

**Reference**: Barba.js with:

- `data-barba="wrapper"` on body
- `data-barba="container"` on main content
- `data-barba-namespace` for page identification

**Implementation**: Astro View Transitions

- `<ClientRouter />` in BaseLayout
- `transition:persist` for Nav, cursor elements
- `astro:page-load` event for script reinitialization

**Status**: ⚠️ Architectural difference - Astro View Transitions used instead of Barba.js

- **Reason**: Better integration with Astro's SSG approach
- **Impact**: Same user experience, different underlying technology

---

## 3. Navigation Module System

**Reference**:

- `data-module-btn` on nav buttons
- `data-module` on dropdown content
- `data-trigger="close-nav"` for close triggers

**Implementation** (`src/scripts/nav-modules.ts`):

- ✅ Full `NavModules` class implementation
- ✅ `data-module-btn` hover handlers
- ✅ `data-module` content panels
- ✅ `data-trigger="close-nav"` close triggers
- ✅ Floating nav animation
- ✅ ScrollTrigger for nav visibility
- ✅ Lenis integration for scroll stop/start

**Component** (`src/components/layout/Nav.astro`):

- ✅ All `data-module-btn` attributes present
- ✅ Module content panels with `data-module`
- ✅ Close triggers implemented

**Status**: ✅ Complete implementation

---

## 4. Forms System

**Reference**: Webflow forms with:

- `.w-form` wrapper
- `.w-input` inputs
- `.w-select` selects
- `.w-form-done` success state
- `.w-form-fail` error state

**Implementation**:

- `src/components/shared/ContactForm.astro` - Full Webflow form structure
- `src/components/hero/ContactHero.astro` - Contact page form

**Status**: ✅ Complete - Webflow form classes preserved

---

## 5. Modal System

**Reference**:

1. Demo form modal (`data-trigger="demo-form"`, `data-trigger="demo-form-close"`)
2. Job opening modal (`data-trigger="job-opening"`, `data-trigger="job-close"`)

**Implementation**:

- `src/scripts/global-scripts.ts` has `modal()` and `modalJobs()` functions
- Functions look for `.modal`, `.modal__overlay`, `.modal-wrapper` classes
- Trigger selectors: `[data-trigger="demo-form"]`, `[data-trigger="demo-form-close"]`

**Implementation**:

- ✅ `src/components/shared/DemoModal.astro` - Demo request form modal
- ✅ `src/components/shared/JobModal.astro` - Job listing modal for career page
- ✅ `DemoModal` added to `BaseLayout.astro` for site-wide availability

**Status**: ✅ Complete - Modal components created and integrated

---

## 6. Slider System (Swiper)

**Reference**: 4 slider types

1. Awards slider (`.slider-awards_component`)
2. Timeline slider (`.timeline__slider`)
3. Team slider
4. Main component slider (`.slider-main_component`)

**Implementation** (`src/scripts/sliders.ts`):

- ✅ `setupMainComponentSlider()` - Main component
- ✅ `setupAwardsComponentSlider()` - Awards
- ✅ `setupSimpleSlider()` - Simple slider
- ✅ `setupTimelineSlider()` - Timeline
- ✅ `setupICCPTimelineSlider()` - ICCP Timeline (additional)

**Components using sliders**:

- `src/components/sections/AwardsSection.astro` - Awards slider
- `src/components/iccp/ICCPTimelineSection.astro` - ICCP timeline
- `src/components/blog/BlogHeroSlider.astro` - Blog slider
- `src/components/mvno/MVNOHeroSection.astro` - Hero slider
- `src/components/sacrificial-anode/SacrificialAnodeHeroSection.astro`
- `src/components/sacrificial-anode/SacrificialAnodeHeroTimelineSection.astro`

**Status**: ✅ Complete (5 types implemented, exceeds reference)

---

## 7. Cookie Banner

**Reference**:

- Cookie banner with localStorage check
- 2-second delay before showing
- Slide-in animation
- Accept button with `cookie="accept"` attribute

**Implementation**:

- `src/components/layout/Nav.astro` lines 1532-1553 - HTML structure exists
- Cookie banner HTML with `.cookie` class
- Accept button with `cookie="accept"` attribute

**Gap**:

- ⚠️ No JavaScript found to:
  - Check localStorage for previous consent
  - Show banner after 2-second delay
  - Handle accept button click
  - Store consent in localStorage

**Status**: ⚠️ HTML exists, functionality missing

**Recommendation**: Create `src/scripts/cookie-consent.ts`:

```typescript
export function initCookieConsent() {
  const banner = document.querySelector(".cookie");
  const acceptBtn = document.querySelector('[cookie="accept"]');

  if (!banner || localStorage.getItem("cookieConsent")) return;

  setTimeout(() => {
    // Show banner with animation
  }, 2000);

  acceptBtn?.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "true");
    // Hide banner with animation
  });
}
```

---

## 8. Analytics & Tracking

**Reference**:

- Google Analytics: `G-EFZ7RJ17X2`
- Google Tag Manager: `GTM-P9TM72S3`

**Implementation**:

- `src/layouts/BaseLayout.astro` - Vercel Analytics only
- `src/layouts/ContactLayout.astro` - Vercel Analytics only

**Gap**:

- ⚠️ No Google Analytics implementation
- ⚠️ No Google Tag Manager implementation

**Status**: ⚠️ Different approach - Vercel Analytics used instead

**Recommendation**: If Google Analytics needed, add to BaseLayout:

```astro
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

---

## 9. Third-Party Integrations

### HubSpot

**Reference**: Meeting links, form integration
**Implementation**:

- `src/scripts/utils.ts` has `resetHubSpot()` function
- HubSpot form field attributes in contact forms

**Status**: ✅ Implemented

### Calendly

**Reference**: Meeting scheduling
**Implementation**:

- `src/scripts/calendly.ts` exists
- Imported in `global-scripts.ts`

**Status**: ✅ Implemented

---

## 10. Search Functionality

**Reference**: Search modal in navigation

**Implementation**:

- `src/components/layout/Nav.astro` - Search items with `.search__item.is-nav` class
- `src/components/blog/BlogListingSection.astro` - Search wrapper

**Gap**:

- ⚠️ No search modal functionality
- ⚠️ No search input handling
- ⚠️ No search results display

**Status**: ⚠️ HTML structure exists, functionality missing

---

## 11. Progress Indicators

**Reference**: Scroll progress with draggable thumb (GSAP Draggable)

**Implementation** (`src/scripts/utils.ts`):

- ✅ `dragable()` function (lines 1641-1693)
- ✅ Uses GSAP Draggable plugin
- ✅ Progress thumb at `.progress-thumb`
- ✅ Progress display at `.draggable__progress`
- ✅ ScrollTrigger integration

**Status**: ✅ Complete

---

## 12. Text Animations

**Reference**: Split Type attributes

- `split-words`
- `split-lines`
- `split-chars`

**Implementation**:

- `src/scripts/text-animations.ts` - `headingAnimation()` function
- Uses SplitType library

**Status**: ✅ Implemented

---

## 13. Custom Cursor

**Reference**: Motion cursor with hover states and text scrambling

**Implementation**:

- `src/scripts/motion-cursor.ts` - Modern Motion Plus implementation
- `src/scripts/utils.ts` - Legacy GSAP `tooltip()` function
- `src/scripts/scramble-text.ts` - Text scrambling

**Status**: ✅ Complete (dual implementation)

---

## Summary of Gaps

### Critical (Missing Functionality)

1. ~~**Modal HTML Components**~~ - ✅ FIXED - Components created
2. **Cookie Consent JavaScript** - HTML exists but no functionality
3. **Search Functionality** - HTML exists but no functionality

### Medium (Different Approach)

4. **Analytics** - Vercel Analytics instead of GA/GTM
5. **Page Transitions** - Astro View Transitions instead of Barba.js

### Low (Minor Differences)

6. **Script Initialization** - Different but functionally equivalent
7. ~~**Empty Rive URLs**~~ - ✅ FIXED - URLs populated

---

## Recommendations

### ~~Priority 1: Create Missing Components~~ ✅ DONE

Created:

- `src/components/shared/DemoModal.astro`
- `src/components/shared/JobModal.astro`

### Priority 2: Implement Cookie Consent

```
src/scripts/cookie-consent.ts
```

### Priority 3: Implement Search (if needed)

```
src/scripts/search.ts
```

### Priority 4: Add Google Analytics (if needed)

Add GTM/GA scripts to BaseLayout.astro

---

## Files Referenced

### Reports Compared

- `docs/reports/comprehensive-reference-review.md`
- `docs/reports/page-animation-mapping.md`
- `docs/reports/rive-gsap-barba-complete-mapping.md`

### Implementation Files Analyzed

- `src/scripts/init-page-scripts-optimized.ts`
- `src/scripts/scroll-animations.ts`
- `src/scripts/nav-modules.ts`
- `src/scripts/global-scripts.ts`
- `src/scripts/sliders.ts`
- `src/scripts/rive-init.ts`
- `src/scripts/motion-cursor.ts`
- `src/scripts/utils.ts`
- `src/layouts/BaseLayout.astro`
- `src/components/layout/Nav.astro`
- `src/components/layout/Footer.astro`
- `src/components/shared/ContactForm.astro`
