# Reference home.html — 10-Stage Teardown & Comparison

This document tears apart `docs/reference-html/home.html` (Effortel reference) line-by-line in **10 stages**, capturing **only** structure, CSS, layout, wrappers, sections, scripts, animations, SVGs, spacing, and design patterns. **No CoilShield content changes** — the goal is to align our **design system and implementation** with the reference so all issues can be solved by matching it.

---

## Stage 1: `<head>` — CSS, meta, fonts, and pre-`</head>` scripts

### 1.1 Document and meta (reference)

- **Root:** `<html data-wf-domain="..." data-wf-page="..." data-wf-site="..." lang="en">`
- **Title / description / OG / Twitter:** Standard meta; theme-color `#92A6B0`.
- **Viewport:** `width=device-width, initial-scale=1`.

### 1.2 Inline CSS in `<head>` (reference)

- **Normalize:** `html`, `body`, `article`, `aside`, … `table`, `td`, `th` (reset).
- **Webflow base:** `* { box-sizing: border-box }`, `html { height: 100% }`, `body { color: #333; background: #fff; min-height: 100%; font-family: Arial, sans-serif; 14px/20px }`, `img { max-width: 100%; display: inline-block }`.
- **Webflow utility:** `.w-block`, `.w-inline-block`, `.w-clearfix`, `.w-hidden`, `.w-button`, `.w-container`, `.w-row`, `.w-col`, `.w-col-1`…`.w-col-12`, breakpoints (991px, 767px, 479px), `.w-form`, `.w-input`, headings `h1`–`h6`, `p`, lists, etc.
- **Layout/design system (critical):**
  - **`.section`** — `position: relative`, `display: flex`, `flex-flow: column`, `justify-content: center`, `align-items: stretch`, padding `0.35em`, `z-index: 1`.
  - **`.section.is-home-hero`** — `min-height: 120vh`.
  - **`.section.is-logos`** — `margin-top: -20vh`.
  - **`.padding-section`** — `position: absolute`, `inset: 0`, `display: flex`, `flex-flow: column`, `justify-content: center`, `align-items: center`, `width/height: 100%`, `margin: auto`, `border-radius: var(--border-radius--1)`, `background-color: var(--color--background)`. Variants: `.is-enter`, `.is-preetier`, `.is-cta`, `.is-slider`, `.is-blog-gallery`, `.no-bg` (transparent), `.is-404`, `.is-home-hero`.
  - **`.section-spacer`** — `padding-bottom: var(--spacing-container--spacer-8)`, `width: 100%`.
  - **`.container-small`** — `max-width: 100em`, `margin: auto`, `padding-left/right: var(--container--small)`.
  - **`.flex-section`** — `display: flex`, `position: relative`, `width: 100%`, `flex-flow: column`, `justify-content: flex-start`, `align-items: flex-start`, `grid-column-gap` / `grid-row-gap: var(--common-used--size-3)`. Modifiers: `.left-align`, `.centered`, `.is-hero` (gap `--common-used--size-2`, `margin: auto`).
  - **`.nav__wrapper`** — `position: fixed`, `inset: 0 auto auto 0`, `z-index: 12`, `backdrop-filter: blur(30px)`, `background-color: #22282a`, `width: 100%`, `height: 4em`, padding, flex.
  - **`.rive__hero`** — `position: absolute`, `inset: 0`, `width/height: 100%`.
  - **`.rive-home-hero`** — `position: absolute`, `inset: 0`.
  - **Swiper:** `.swiper`, `.swiper-wrapper`, `.swiper-wrapper.slider-new`, `.swiper-wrapper.slider-new.is-awards`, `.swiper-slide`, `.swiper-pagination`, etc.
  - **Rive:** `.rive_wrapper`, `.rive_wrapper.is-slider`, `.rive_wrapper.is-stack`, `.rive_wrapper.is-bigger`, `.rive__bento`, `.rive__file`, `.hidden_rive`, etc.
  - **Lenis:** `html.lenis`, `.lenis.lenis-smooth`, `.lenis.lenis-stopped`, etc.
  - **Text animation:** `.line` (overflow hidden, perspective, transform for split-type).
- **End of `<style>`:** Lenis + “flex-section.centered” media query.

### 1.3 Scripts before `</head>` (reference)

- Small script: add `w-mod-js` / `w-mod-touch` to `<html>`.
- Favicon + Apple Web Clip links.
- Google Analytics (gtag) async.
- GTM snippet (optional).
- Theme-color meta.

### 1.4 Our implementation vs reference (Stage 1)

| Item                    | Reference                                                                                           | Our site                                                | Action                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Inline critical CSS     | Large block (normalize + design tokens)                                                             | Small critical block (background, opacity, visibility)  | Consider moving more layout tokens into critical or ensuring same vars in global              |
| Design tokens           | Full `.section`, `.padding-section`, `.section-spacer`, `.flex-section`, `.container-small` in head | In `webflow-framework.css` / `custom.css`               | ✅ Already in framework; ensure no overrides break absolute positioning of `.padding-section` |
| `data-wf-*` on `<html>` | Present                                                                                             | We use `data-wf-domain`, `data-wf-site`, `data-wf-page` | ✅ Aligned                                                                                    |
| Pre-</head> scripts     | w-mod-js, favicon, GA, GTM                                                                          | No w-mod-js; we have favicon, analytics, Vercel         | Optional: add w-mod-js if any script relies on it                                             |

---

## Stage 2: Body wrapper hierarchy

### 2.1 Reference structure

```text
<body>
  <div data-barba="wrapper" class="page-wrapper">
    <nav class="nav-component">...</nav>
    <div data-barba-namespace="global" data-barba="container" class="main-wrapper">
      <div>  <!-- GTM noscript + global-css w-embed -->
        <style>/* color-mode, body font-size, container vars, selection, tap highlight */</style>
      </div>
      <!-- ALL PAGE SECTIONS LIVE HERE -->
    </div>
  </div>
  <!-- cursor, cookie, etc. outside main-wrapper but inside page-wrapper -->
</body>
```

- **page-wrapper:** Wraps entire viewport content; Barba wrapper.
- **main-wrapper:** Barba container; scrollable content; holds all sections.

### 2.2 Our implementation vs reference (Stage 2)

| Item             | Reference                                                   | Our site                                     | Action                                                        |
| ---------------- | ----------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------- |
| Outer wrapper    | `class="page-wrapper"` + `data-barba="wrapper"`             | `class="page-wrapper"` only                  | We don’t use Barba; structure is the same                     |
| Main content     | `class="main-wrapper"` + `data-barba="container"`           | `id="main-content"` + `class="main-wrapper"` | ✅ Same class; we use Astro View Transitions instead of Barba |
| Global CSS block | Inline in body (color-mode, body font-size, container vars) | In `global.css` / framework                  | ✅ Equivalent in external CSS                                 |

---

## Stage 3: Nav structure and classes

### 3.1 Reference nav (high level)

- **Outer:** `<nav class="nav-component">`
  - **Embed:** `<div data-css="nav" class="w-embed">` with `<style>` (nav transitions, overlay, floating modules, dropdown states).
  - **Bar:** `<div color-mode="dark" class="nav__wrapper">`
    - **Inner:** `<div class="nav__inner">` (logo, links, dropdowns, CTA).
  - **Dropdown:** `<div class="dropdown__wrapper">` (mega menu content).
  - **Floating:** `<div class="floating__nav-wrapper">` (e.g. share / modules).
- **Mobile:** `.m-nav__top-wrapper`, mobile menu structure.

### 3.2 Key reference classes

- `nav-component`, `nav__wrapper`, `nav__inner`, `nav__link`, `dropdown__wrapper`, `floating__nav-wrapper`, `m-nav__top-wrapper`.
- Nav CSS uses `--dur`, `--ease`, `backdrop-filter`, `data-show-modules`, `data-module-position`.

### 3.3 Our implementation vs reference (Stage 3)

- We use `Nav.astro` and preserve `nav__wrapper`, `nav__inner` and Webflow nav classes where applicable.
- **Action:** Ensure our `Nav.astro` and `nav-mobile.ts` keep the same BEM-style classes and structure so any reference-based CSS or scripts (e.g. “nav\_\_inner > \*”) still apply.

---

## Stage 4: Section pattern (padding-section, section-spacer, flex-section)

### 4.1 Reference section pattern

Every content section follows:

1. **Outer:** `<section class="section [is-home-hero | is-logos | overlapping]">` sometimes with `color-mode="dark|grey|light|blue"` on the section or inner div.
2. **Inner padding block:** `<div [color-mode="..."] class="padding-section [no-bg | is-home-hero | is-cta | is-slider]">`
   - **Spacer (optional):** `<div class="section-spacer"></div>` at top and/or bottom.
   - **Container:** `<aside class="container-small [flex-vertical flex-gap-2]">`
   - **Content:** `<div class="flex-section [centered]">` with optional `style="max-width: 70ch"`, then:
     - Subtitle row: `flex-gap-0-25` with `subtitle`, `opacity-03`.
     - Heading: `<h1|h2 class="section__heading text-balance">`.
     - Body/cards/slider as needed.
   - **Bottom spacer:** `<div class="section-spacer"></div>` again if used.
3. **Full-bleed blocks (e.g. hero Rive, logos marquee):** Siblings of `padding-section` inside the same `<section>` (e.g. `rive__hero`, `clinets__wrap` with marquee).

### 4.2 Reference CSS (recap)

- **`.padding-section`** — `position: absolute`, `inset: 0`, flex center, full size, rounded, background from var.
- **`.section-spacer`** — `padding-bottom: var(--spacing-container--spacer-8)`, `width: 100%`.
- **`.flex-section`** — column flex, gap `var(--common-used--size-3)`, full width, relative.
- **`.flex-section.centered`** — centered alignment; at 780px+ `.flex-section.centered .flex-vertical { align-items: center }`.

### 4.3 Our implementation vs reference (Stage 4)

| Item            | Reference                       | Our site                                                        | Action                                                                                   |
| --------------- | ------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Section wrapper | `<section class="section ...">` | Same                                                            | ✅                                                                                       |
| Padding block   | `padding-section` + variants    | Same in framework                                               | ✅                                                                                       |
| Section spacer  | `<div class="section-spacer">`  | We use spacer divs (`spacer-4`, `spacer-8`) for vertical rhythm | Reference uses `section-spacer` for bottom padding; we have both; ensure spacing matches |
| Container       | `aside class="container-small"` | Same                                                            | ✅                                                                                       |
| Flex section    | `flex-section centered`         | Same                                                            | ✅                                                                                       |
| Heading         | `section__heading text-balance` | Same                                                            | ✅                                                                                       |

**Action:** Audit sections that should have a bottom “breathing” space: add `section-spacer` where reference has it (or match the same padding-bottom with our spacer classes).

---

## Stage 5: Hero section (structure, Rive, buttons)

### 5.1 Reference hero markup

- **Section:** `<section class="section is-home-hero">`
  - **Padding block:** `<div color-mode="dark" class="padding-section is-home-hero">`
    - `<div class="spacer-8">`, `<div class="spacer-2">`
    - `<aside class="container-small z-index-1">`
    - **Flex:** `<div class="flex-section is-hero centered" data-hero="" style="max-width: 70ch">`
      - Subtitle: `flex-gap-0-25` + `subtitle` + `opacity-03` parentheses.
      - **H1:** `<h1 class="section__heading text-balance">` (no extra paragraph in reference).
      - **Buttons:** `<div link="" class="flex-gap-0-5 buttons__wrap is-hero">` with two `a.button_main` (secondary + primary), each with arrow SVG (h-arrow-wrap, arrow-wrap, arrow-parent, arrow).
  - **Rive (sibling of padding-section):** `<div data-w-id="..." class="rive__hero">` → inner `<div class="rive-home-hero" data-rive-url="..." data-rive-state-machine="..." data-rive-artboard="..." data-rive-autoplay="true" ... data-animation-type="rive">` → `<canvas>`.

### 5.2 Reference hero CSS

- `.section.is-home-hero { min-height: 120vh }`
- `.padding-section.is-home-hero` — part of global padding-section; absolute by default; overrides for hero (e.g. transparent) in custom.
- `.rive__hero` — absolute, full inset; `.rive-home-hero` — absolute, full inset.
- Buttons: shared `button_main`, arrow wrappers, SVG.

### 5.3 Our implementation vs reference (Stage 5)

| Item            | Reference                                              | Our site                                       | Action                                                                          |
| --------------- | ------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------- |
| Section/classes | `section is-home-hero`, `padding-section is-home-hero` | Same                                           | ✅                                                                              |
| Spacers         | `spacer-8`, `spacer-2`                                 | Same                                           | ✅                                                                              |
| Container       | `container-small z-index-1`                            | We have `text-center` on aside                 | Optional: keep text-center for our copy; ensure z-index-1 present               |
| H1              | Only `section__heading text-balance`                   | We add `text-center` and a `p-large` paragraph | Content choice; structure is fine                                               |
| Buttons         | Two CTAs, same button/arrow structure                  | Same structure, different labels/hrefs         | ✅                                                                              |
| Rive            | `rive__hero` → `rive-home-hero` → canvas, data-rive-\* | Same structure; our Rive path is local         | ✅ Ensure data-rive-\* and data-animation-type match if we use same init script |
| Hero min-height | 120vh                                                  | In webflow-framework                           | ✅                                                                              |

---

## Stage 6: Logos and content sections (sliders, bento, cards)

### 6.1 Reference logos section

- **Section:** `<section color-mode="dark" class="section is-logos">`
  - **Padding:** `<div class="padding-section no-bg">` with `spacer-4`, `container-small flex-vertical flex-gap-2`, `clinets__wrap` (subtitle “trusted by 100+…”), then `spacer-1`.
  - **Marquee (sibling):** `<div class="clinets__wrap">` → `clients__marquee` → `clients__stopper` → `clients_track` → `clients__collection` → `clients__list` → `client__card` (logo img, link “Read study” + arrow SVG).

### 6.2 Reference content sections (grey/dark)

- **Section:** `<section class="section">` with `<div color-mode="grey" class="padding-section">`
  - `section-spacer` → `container-small` → `flex-section centered` → subtitle row → `<h2 class="section__heading text-balance">` (with optional `split-words`, `letters-slide-up`, `highlight__text`).
  - Then content: **slider** (`.pretty__slider`, `.pretty__button-outter`, `.rive_wrapper.is-slider`, `.rive__bento` with Rive canvas) or **bento** (`.cards__wrapper.is-bento` with `.rive_wrapper`, `.rive_wrapper.is-bigger`).

### 6.3 Our implementation vs reference (Stage 6)

| Item             | Reference                                                                                 | Our site                                                                                      | Action                                                                                         |
| ---------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Logos section    | `section is-logos`, `padding-section no-bg`, `clinets__wrap` (typo in reference), marquee | We use `section is-logos`, `padding-section no-bg`, `clinets__wrap` + `clients__marquee` etc. | ✅ Structure aligned; we use `logos-section__intro` / `logos-section__epidemic` for our copy   |
| Logos spacers    | `spacer-4` top, `spacer-1` before marquee                                                 | We use `spacer-4` top and bottom                                                              | Minor: match spacer-1 vs spacer-4 at bottom if we want pixel-perfect                           |
| Content sections | grey/dark padding-section, section-spacer, flex-section centered, section\_\_heading      | We have CorrosionTypes, ManufacturerValidation, Interface, CathodicProtection                 | Ensure each uses same section pattern (section-spacer, container-small, flex-section centered) |
| Rive in sections | `rive_wrapper is-slider`, `rive__bento`, canvas                                           | We use Rive where we have equivalent content                                                  | Ensure class names and data-rive-\* match where we use Rive                                    |

---

## Stage 7: Awards slider, CTA, footer

### 7.1 Reference awards

- **Section:** `<section class="section overlapping">` with `<div color-mode="light" class="padding-section is-slider">`
  - `section-spacer` → `spacer-4` → `container-small` → `flex-section centered` (subtitle + `section__heading`) → slider:
  - **Slider:** `<div class="swiper-wrapper slider-new is-awards w-dyn-items">` with `<button class="slide-scale is-award">` per slide → `.award__wrapper`, content (year, icon, title, text).

### 7.2 Reference CTA

- **Section:** `<section class="section is-cta">` with `<div color-mode="blue" class="padding-section is-cta">` (no extra wrapper; CTA content directly in padding-section).

### 7.3 Reference footer

- **Section:** `<section class="section footer">` with `<div color-mode="dark" class="padding-section">` (footer links, Rive area, sitemap, etc.).

### 7.4 Our implementation vs reference (Stage 7)

| Item   | Reference                                                                                                                           | Our site                                                                                                                                                                | Action                                                                                                |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Awards | `section overlapping`, `padding-section is-slider`, `swiper-wrapper slider-new is-awards`, `slide-scale is-award`, `award__wrapper` | We use `section overlapping`, `padding-section is-slider`, `slider-awards_component`, `swiper is-awards`, `swiper-wrapper slider-new is-awards`, `slide-scale is-award` | ✅ Class names aligned; we use `slider__wards-overlay` etc.; ensure Swiper init and cursor/drag match |
| CTA    | `section is-cta`, `padding-section is-cta` color-mode blue                                                                          | We have CTASection                                                                                                                                                      | Ensure section + padding-section classes and color-mode match                                         |
| Footer | `section footer`, `padding-section` color-mode dark                                                                                 | We have Footer.astro                                                                                                                                                    | Ensure same section + padding-section + color-mode and link/button classes                            |

---

## Stage 8: Scripts (order and dependencies)

### 8.1 Reference script order (bottom of body)

1. **jQuery** (sync)
2. **Webflow** (schunk + main) (sync)
3. **GSAP** (core)
4. **GSAP** ScrollTrigger, CustomEase, Draggable
5. **Swiper** (bundle)
6. **Lenis**
7. **SplitType**
8. **Barba** (core + prefetch)
9. **Inline:** `gsap.registerPlugin(ScrollTrigger, Draggable, CustomEase)`; on `DOMContentLoaded`: `SmoothScroll`, `Nav`, `Globe`, `PageTransition` (with prefetch, heroAnimation), assign `pageTransition.nav = nav`.
10. **Inline:** Custom cursor (gsap.set cursor position, mousemove).
11. **Inline:** Nav entrance animation (`.nav__inner > *`, `.nav__spr`), cursor fade-in.
12. **Inline:** Cookie banner logic.
13. **Inline:** Rive observer (IntersectionObserver for `.rive__file`, play/pause on viewport).
14. Other page-specific scripts (e.g. mobile nav GSAP).

### 8.2 Our implementation vs reference (Stage 8)

| Item          | Reference                                        | Our site                                                                                                | Action                             |
| ------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| jQuery        | First                                            | We load jQuery then Webflow                                                                             | ✅                                 |
| Webflow       | After jQuery                                     | Same                                                                                                    | ✅                                 |
| GSAP          | After Webflow; core then plugins                 | We use GSAP from npm (likely in bundle); ensure ScrollTrigger, CustomEase, Draggable registered if used | Confirm plugin order in our bundle |
| Swiper        | After GSAP                                       | We have Swiper                                                                                          | ✅                                 |
| Lenis         | After Swiper                                     | We use Lenis                                                                                            | ✅                                 |
| SplitType     | After Lenis                                      | We have Split Type                                                                                      | ✅                                 |
| Barba         | After SplitType                                  | We use Astro View Transitions; no Barba                                                                 | By design; no change needed        |
| Cursor        | GSAP set + mousemove                             | We have cursor elements; ensure same GSAP pattern if we want same behavior                              | Optional                           |
| Nav animation | GSAP fromTo on `.nav__inner > *` and `.nav__spr` | Ensure our nav has these classes and we run equivalent animation if desired                             | Optional                           |
| Rive          | IntersectionObserver for `.rive__file`           | We may use Rive runtime elsewhere; ensure we observe same class or equivalent                           | Align with our Rive init           |

---

## Stage 9: Comparison summary (gaps and fixes)

### 9.1 Layout and spacing

- **Reference:** Sections use `section` → `padding-section` (absolute, inset 0) → `section-spacer` (padding-bottom) + `container-small` + `flex-section centered` for consistent rhythm.
- **Us:** Same classes in framework; some sections may use only `spacer-*` divs. **Fix:** Use `section-spacer` at bottom of sections where reference has it so vertical rhythm matches.

### 9.2 Section-specific CSS

- **Reference:** `.section.is-home-hero { min-height: 120vh }`, `.section.is-logos { margin-top: -20vh }`, `.padding-section` absolute.
- **Us:** In `webflow-framework.css` / `custom.css`. **Fix:** Avoid overrides that make `.padding-section` non-absolute in sections where reference keeps it absolute (e.g. hero we correctly make hero content relative for z-index).

### 9.3 Color modes

- **Reference:** `[color-mode="dark"]`, `[color-mode="grey"]`, `[color-mode="light"]`, `[color-mode="blue"]` switch CSS variables for background, text, buttons, etc.
- **Us:** We use same color-mode pattern. **Fix:** Ensure every section that should look like the reference has the same `color-mode` on the same element (section or padding-section).

### 9.4 Rive

- **Reference:** `rive__hero` → `rive-home-hero` (hero); content sections use `rive_wrapper is-slider` / `rive_wrapper is-stack` / `rive_wrapper` / `rive__bento` with `data-rive-url`, `data-rive-state-machine`, `data-rive-artboard`, `data-rive-autoplay`, `data-rive-fit`, `data-rive-alignment`, `data-animation-type="rive"`.
- **Us:** Same structure in Hero; Rive used in other sections. **Fix:** Keep same class names and data attributes; ensure our Rive init (and any observer) targets the same selectors.

### 9.5 Swiper / awards

- **Reference:** `swiper`, `swiper-wrapper slider-new is-awards`, `swiper-slide slider-new`, `slide-scale is-award`, `award__wrapper`.
- **Us:** Same. **Fix:** Ensure Swiper config (e.g. slidesPerView, loop, navigation, pagination, cursor/drag) matches reference behavior.

### 9.6 Buttons and SVGs

- **Reference:** `button_main`, `button__text`, `h-arrow-wrap`, `arrow-wrap`, `arrow-parent`, `arrow` (single path SVG); optional `w-variant-*` for secondary.
- **Us:** Same. **Fix:** No change if already matching; only replace href/labels for CoilShield.

### 9.7 Cursor and cookie

- **Reference:** Custom cursor div, GSAP follow; cookie banner with `[cookie="accept"]`.
- **Us:** We have cursor and modal. **Fix:** If we want identical cursor behavior, use same GSAP set/mousemove pattern; cookie is separate from design structure.

---

## Stage 10: Actionable alignment checklist

Use this to fix “all our issues” by matching the reference without changing CoilShield content.

### Structure

- [ ] **Body:** `page-wrapper` → Nav → `main-wrapper` (we already have this).
- [ ] **Sections:** Every section uses `<section class="section [modifier]">` and inner `<div class="padding-section [modifier]">` with correct `color-mode` where applicable.
- [ ] **Spacing:** Where reference has `<div class="section-spacer"></div>` at top/bottom of a section, add the same (or equivalent padding) in our sections.
- [ ] **Containers:** Content in sections lives in `<aside class="container-small">` (or equivalent) and headings in `<div class="flex-section centered">` with `section__heading text-balance`.

### CSS

- [ ] **No breaking overrides:** Don’t remove `position: absolute` from `.padding-section` in sections that are not hero (hero is special-cased).
- [ ] **Section modifiers:** Confirm `.section.is-home-hero` (min-height 120vh), `.section.is-logos` (margin-top -20vh), `.section.overlapping`, `.section.is-cta`, `.section.footer` are defined and not overridden incorrectly.
- [ ] **Color modes:** Each section’s background/text matches reference by using the same `color-mode` on the same element.

### Hero

- [ ] **Markup:** `section is-home-hero` → `padding-section is-home-hero` → spacer-8, spacer-2 → container-small → flex-section is-hero centered → subtitle row → h1 → buttons\_\_wrap is-hero → two button_main.
- [ ] **Rive:** Sibling `rive__hero` → `rive-home-hero` with same data-rive-\* and canvas.

### Logos

- [ ] **Markup:** `section is-logos` → `padding-section no-bg` → spacer-4 → container-small → clinets**wrap (subtitle) → spacer-1 → clinets**wrap (marquee) with clients**marquee, clients_track, clients**list, client\_\_card.

### Content sections

- [ ] **Pattern:** section → padding-section (color-mode) → section-spacer → container-small → flex-section centered → subtitle → section\_\_heading → content (slider/bento/cards).
- [ ] **Rive:** Use `rive_wrapper`, `rive__bento` (and variants) with same data attributes where we have Rive.

### Awards

- [ ] **Markup:** `section overlapping`, `padding-section is-slider` → section-spacer → container-small → flex-section centered → `swiper is-awards`, `swiper-wrapper slider-new is-awards`, `swiper-slide slider-new`, `slide-scale is-award`, `award__wrapper`.
- [ ] **Script:** Swiper initialized with same options as reference (if we rely on reference behavior).

### CTA and footer

- [ ] **CTA:** `section is-cta`, `padding-section is-cta` with `color-mode="blue"`.
- [ ] **Footer:** `section footer`, `padding-section` with `color-mode="dark"`.

### Scripts

- [ ] **Order:** jQuery → Webflow → GSAP (+ plugins) → Swiper → Lenis → SplitType; then our inlines (no Barba).
- [ ] **Rive:** If we use viewport play/pause, observer targets same class (e.g. `.rive__file` or our equivalent).
- [ ] **Nav/cursor:** Optional: same GSAP entrance and cursor follow as reference.

---

## File reference

- **Reference:** `docs/reference-html/home.html` (single-file export; ~23k lines; CSS in head, then body with nav, main-wrapper, sections, then scripts).
- **Our home:** `src/pages/index.astro` → `BaseLayout.astro` with `showHomeContent={true}` → Hero, LogosSection, CorrosionTypesSection, ManufacturerValidationSection, InterfaceSection, CathodicProtectionSection, AwardsSection, FeaturedProductsSection, CTASection.
- **Our styles:** `src/styles/webflow-framework.css`, `src/styles/custom.css`, `src/styles/global.css`, `src/styles/variables.css`.

Using this teardown, fix issues by: (1) matching section and wrapper structure, (2) keeping reference class names and color-mode usage, (3) using the same spacer/section-spacer pattern, and (4) aligning script order and Rive/Swiper init with the reference where we want the same behavior.
