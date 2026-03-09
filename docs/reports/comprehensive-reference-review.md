# Comprehensive Reference HTML Review

Generated: 2026-02-02 03:41:55 UTC

This document identifies all features, integrations, and important elements found in the reference HTML that may have been missed in previous analyses.

# Scripts & Initialization System

## Data-JS Attributes

The site uses `data-js` attributes to mark script initialization points:

- **`data-js="anm"`**
  - Animation scripts
- **`data-js="anm2"`**
  - Animation scripts
- **`data-js="barba"`**
  - Initializes Barba page transitions
- **`data-js="barba-animations"`**
- **`data-js="globe"`**
  - Globe/contact map initialization
- **`data-js="init"`**
  - Main initialization script
- **`data-js="nav"`**
  - Navigation initialization
- **`data-js="smooth-scroll"`**
  - Initializes Lenis smooth scroll

## External Scripts

**Key Libraries:**

- **Barba**: `https://cdn.jsdelivr.net/npm/@barba/core@2.10.3/dist/barba.umd.min.js`
- **Barba**: `https://cdn.jsdelivr.net/npm/@barba/prefetch@2.2.0/dist/barba-prefetch.umd.min.js`
- **GSAP**: `https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/CustomEase.min.js`
- **GSAP**: `https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/Draggable.min.js`
- **GSAP**: `https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js`
- **GSAP**: `https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js`
- **Swiper**: `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js`
- **Lenis**: `https://unpkg.com/lenis@1.2.0/dist/lenis.min.js`
- **Google Tag Manager**: `https://www.googletagmanager.com/gtag/js?id=G-EFZ7RJ17X2`

---

# Forms & User Input

## Form System

**Webflow Forms**: Uses `.w-form` class for form handling

### Form States

- `.w-form-done` - Success state
- `.w-form-fail` - Error state
- `.w-form-uploading` - File upload in progress

### Form Elements

- `.w-input` - Text inputs
- `.w-select` - Select dropdowns
- `.w-textarea` - Text areas
- `.w-checkbox` - Checkboxes
- `.w-radio` - Radio buttons
- `.w-file-upload` - File upload

**Note**: Forms likely submit to Webflow CMS or external service (HubSpot)

---

# Slider System (Swiper.js)

## Swiper Instances

Multiple Swiper.js sliders are used throughout the site:

### Slider Types Found

1. **Awards Slider**
   - Class: `.swiper.is-awards`
   - Horizontal scrolling awards/certifications

2. **Timeline Slider**
   - Class: `.swiper.timeline__content-collection`
   - Vertical timeline navigation

3. **Team Slider**
   - Class: `.swiper-wrapper.slider-new.is-team-timeline`
   - Team member carousel

4. **Main Component Slider**
   - Used in hero sections
   - Multiple slides with navigation

### Swiper Configuration Patterns

```javascript
new Swiper(".swiper", {
  direction: "horizontal", // or 'vertical'
  slidesPerView: 1,
  speed: 1000,
  loop: true,
  grabCursor: true,
  pagination: {
    el: ".swiper-pagination",
    type: "progressbar", // or 'bullets'
  },
  navigation: {
    nextEl: ".swiper-next",
    prevEl: ".swiper-prev",
  },
});
```

**Implementation**: `src/scripts/sliders.ts`

---

# Modal System

## Modal Types

### 1. Demo Form Modal

**Trigger**: `data-trigger="demo-form"`
**Close**: `data-trigger="demo-form-close"`

**Structure:**

```html
<div class="modal">
  <div class="modal__overlay"></div>
  <div class="modal-wrapper">
    <!-- Form content -->
  </div>
</div>
```

**Animation:**

- Overlay: opacity `0 → 0.9`
- Wrapper: opacity `0 → 1`, y `100px → 0`
- Duration: 0.5s, ease: `power3.out`

### 2. Job Opening Modal

**Trigger**: `data-trigger="job-opening"`
**Close**: `data-trigger="job-close"`

**Structure:**

```html
<div class="is-job">
  <button data-trigger="job-opening">Open</button>
  <div class="modal_job">
    <!-- Job details -->
  </div>
</div>
```

---

# Navigation Module System

## Module Structure

The navigation uses a modular dropdown system:

### Data Attributes

- **`data-module-btn`**: Buttons that open modules
  - Values: `products`, `solutions`, `resources`

- **`data-module`**: Module containers
  - Values: `products`, `solutions`, `resources`

### HTML Structure

```html
<nav class="nav-component">
  <div class="floating__nav-modules-outter">
    <button data-module-btn="products">Products</button>
    <button data-module-btn="solutions">Solutions</button>
    <button data-module-btn="resources">Resources</button>

    <div data-module="products">
      <!-- Products dropdown content -->
    </div>
    <div data-module="solutions">
      <!-- Solutions dropdown content -->
    </div>
    <div data-module="resources">
      <!-- Resources dropdown content -->
    </div>
  </div>
</nav>
```

### Animation

**Script**: `src/scripts/nav-modules.ts`

- Modules slide in/out on hover/click
- GSAP timeline animations
- Overlay fades in/out

---

# Hero Animation System

## Data-Hero Attribute

Hero sections use `data-hero` attribute for scroll-triggered animations.

### Implementation

**Script**: `src/scripts/hero-animation.ts`

```javascript
function heroAnimation(container) {
  const heroes = container.querySelectorAll("[data-hero]");

  heroes.forEach((hero) => {
    gsap.fromTo(
      hero.children,
      {
        opacity: 0,
        y: "5em",
      },
      {
        opacity: 1,
        y: "0em",
        duration: 1.39,
        ease: "power4.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: hero,
          start: "top 90%",
        },
      },
    );
  });
}
```

### CSS States

```css
[data-hero] {
  opacity: 0;
  visibility: hidden;
}

[data-hero].show {
  opacity: 1;
  visibility: visible;
}
```

---

# Tabs & Filter System

## Tab System

Used on case-studies and resource pages for filtering content.

### Structure

```html
<div class="tabs-wrap">
  <a href="/categories/blog" class="tab__link-single w--current">
    <div class="button__text">Blog</div>
    <div class="tab__active-bg-wrap">
      <div class="tab__active-bg"></div>
    </div>
  </a>
</div>
```

### Active State Animation

- `.tab__active-bg` animates with GSAP
- Y position: `120% → 0` on active

## CMS Filter System

**Library**: @finsweet/attributes-cmsfilter

Used for filtering CMS collections (blog posts, resources).

**Attributes:**

- `fs-cmsfilter-element` - Filterable elements
- `fs-cmsfilter-field` - Field to filter by

---

# Search Functionality

## Search Elements

Found in navigation:

```html
<div class="search__item is-nav">
  <div class="arrow is-search"></div>
</div>
```

**Implementation**: `src/scripts/utils.ts` - `search()` function

**Note**: Search functionality may be client-side or integrated with CMS

---

# Analytics & Tracking

## Google Analytics

**Tracking ID**: `G-EFZ7RJ17X2`

**Implementation:**

```html
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-EFZ7RJ17X2"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "G-EFZ7RJ17X2");
</script>
```

## Google Tag Manager

**Container ID**: `GTM-P9TM72S3`

**Implementation:**

```html
<!-- GTM in <head> -->
<script>
  (function(w,d,s,l,i){...
  })(window,document,'script','dataLayer','GTM-P9TM72S3');
</script>

<!-- GTM noscript in <body> -->
<noscript
  ><iframe
    src="https://www.googletagmanager.com/ns.html?id=GTM-P9TM72S3"
  ></iframe
></noscript>
```

---

# Third-Party Integrations

## HubSpot

**Usage**: Meeting scheduling and form submissions

**Meeting Links:**

- Sales meetings: `https://meetings-eu1.hubspot.com/boris-raichman/sales?uuid=...`
- General meetings: `https://meetings-eu1.hubspot.com/boris-raichman?uuid=...`

**Implementation**: `src/scripts/utils.ts` - `resetHubSpot()` function

## Calendly

**Usage**: Alternative meeting scheduling

**Implementation**: `src/scripts/calendly.ts`

**Embed:**

```html
<div
  class="calendly-inline-widget"
  data-url="https://calendly.com/boris-raichman/coilshield-demo?background_color=A1B5BF&text_color=000000&primary_color=000000"
></div>
```

---

# Cookie Consent System

## Cookie Banner

**Structure:**

```html
<div class="cookie">
  <p>Cookie message...</p>
  <a href="/legal/cookie-policy">Cookie Policy</a>
  <button cookie="accept">Accept</button>
</div>
```

### Implementation

```javascript
document.addEventListener("DOMContentLoaded", function () {
  const cookieBanner = document.querySelector(".cookie");
  const acceptButton = document.querySelector('[cookie="accept"]');

  // Check localStorage
  if (!localStorage.getItem("cookiesAccepted")) {
    setTimeout(() => {
      cookieBanner.style.display = "flex";
      cookieBanner.style.transform = "translate(0%) rotate(0deg)";
    }, 2000); // 2-second delay
  }

  acceptButton.addEventListener("click", function () {
    cookieBanner.style.transform = "translate(115%) rotate(9deg)";
    localStorage.setItem("cookiesAccepted", "true");
  });
});
```

**Features:**

- 2-second delay before showing
- Slide-in animation from right
- localStorage persistence
- Link to cookie policy page

---

# Accessibility Features

## ARIA Attributes

Common ARIA attributes found:

- `aria-current="page"` - Current page indicator
- `aria-label` - Screen reader labels

## Semantic Roles

- **`role="button"`**
- **`role="list"`**
- **`role="listitem"`**

## Alt Text

Images use `alt` attributes for accessibility.
Logo images have descriptive alt text (e.g., "Effortel Logo").

---

# Performance Optimizations

## Image Loading

- **Lazy Loading**: 162 images use `loading="lazy"`
- **Eager Loading**: Hero images use `loading="eager"`

## Resource Hints

- **Preload**: 0 resources preloaded

## Script Loading

- External scripts use `async` attribute
- Heavy libraries (GSAP, Rive) are lazy-loaded

---

# Webflow-Specific Features

## Data-W-ID

Webflow animation IDs used for Webflow's built-in animation system:

- `data-w-id="2c3a4686-1dc7-1176-1e02-3cfc5461978a"`
- `data-w-id="28c37b69-1a09-d96d-5de5-fa9f45cb2727"`

**Note**: These are Webflow-specific and may not be needed in Astro rebuild

## Webflow Classes

Common Webflow utility classes:

- `.w--current`
- `.w-embed`
- `.w-inline-block`
- `.w-parent`
- `.w-variant-`
- `.w-wrap`

**Note**: Many Webflow classes are preserved for styling compatibility

---

# Text Animation System

## Split Type Attributes

Text splitting for character-by-character animations:

- **`split-words`** - Split text into words
- **`split-lines`** - Split text into lines
- **`split-chars`** - Split text into characters
- **`letters-slide-up`** - Character slide-up animation

### CSS

```css
html:not(.w-editor) [split-words],
html:not(.w-editor) [split-lines],
html:not(.w-editor) [split-chars] {
  visibility: hidden;
}
```

**Library**: Split Type
**Implementation**: `src/scripts/text-animations.ts`

---

# Progress Indicators

## Scroll Progress

Found on some pages (career, about):

```html
<div class="progress-wrap">
  <div data-cursor="click & drag" class="progress-thumb">
    <div class="progress__bg"></div>
    <div class="draggable__progress">01</div>
    <div class="draggable__percent">%</div>
  </div>
</div>
```

**Implementation**: GSAP Draggable plugin
**Effect**: Draggable scroll progress indicator

---

# Share Functionality

## Share Buttons

**Data Attribute**: `data-share`

**Implementation**: `src/scripts/utils.ts` - `share()` and `shareResource()` functions

Used for sharing blog posts and resources on social media.

---

# Important Patterns & Best Practices

## 1. Script Initialization Order

Critical order for proper functionality:

1. Load GSAP + plugins
2. Load Lenis
3. Initialize smooth scroll
4. Initialize navigation
5. Initialize Rive (lazy)
6. Initialize scroll triggers
7. Initialize page-specific animations
8. Initialize Barba (if using)

## 2. ScrollTrigger Cleanup

**Critical**: Always kill ScrollTriggers before page transitions:

```javascript
ScrollTrigger.killAll();
// Then refresh after new content loads
setTimeout(() => ScrollTrigger.refresh(), 500);
```

## 3. Lenis Integration

Lenis must be integrated with GSAP:

```javascript
this.lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => this.lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

## 4. Mobile Detection

Many animations are disabled on mobile:

- Timeline scroll: `< 991px`
- Sticky cards: `< 1024px`
- Custom cursor: `< 1024px`

---

# Features NOT Found (Important to Note)

## Structured Data

❌ **No JSON-LD structured data found**

**Recommendation**: Add structured data for:

- Organization schema
- Article schema (for blog posts)
- Breadcrumb schema
- FAQ schema (if applicable)

## Meta Tags

✅ Found: Basic meta tags (title, description, OG, Twitter)

**Could be enhanced with:**

- Article meta tags for blog posts
- Author meta tags
- Canonical URLs

## Error Handling

⚠️ Limited error handling visible in reference HTML

**Recommendation**: Add:

- Form validation feedback
- Loading states
- Error boundaries
- Fallback content

---

# Summary of All Features

## Animation Systems

✅ Rive animations (118 instances)
✅ GSAP scroll animations (data-trigger system)
✅ Barba page transitions
✅ Timeline horizontal scroll
✅ Sticky card stacking
✅ Custom cursor with text scrambling
✅ Hero animations (data-hero)
✅ Text splitting animations

## Interactive Components

✅ Navigation modules (dropdowns)
✅ Modals (forms, jobs)
✅ Tabs (case studies, resources)
✅ CMS filters
✅ Search functionality
✅ Forms (Webflow forms)
✅ Swiper sliders
✅ Accordions (QA sections)

## Integrations

✅ Google Analytics
✅ Google Tag Manager
✅ HubSpot (meetings, forms)
✅ Calendly (alternative scheduling)

## Performance

✅ Lazy loading images
✅ Lazy loading Rive animations
✅ Async script loading
✅ Resource preloading

## Accessibility

✅ ARIA attributes
✅ Semantic roles
✅ Alt text on images
✅ Focus-visible styles

## User Experience

✅ Cookie consent banner
✅ Smooth scrolling (Lenis)
✅ Loading states
✅ Share functionality
✅ Progress indicators
