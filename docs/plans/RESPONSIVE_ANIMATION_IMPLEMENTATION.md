# Responsive & Animation Implementation Plan

**Goal:** Swift and seamless experience on any sized screen.

This document captures research-backed implementations applied across the codebase.

---

## 1. Layout & Overflow (Responsive Research)

### Implemented

- **`overflow-x: hidden`** on `.page-wrapper` – prevents horizontal scrollbar
- **`min-width: 0`** on `.container-small`, `.padding-section`, `.flex-vertical`, `.bento-stack`, `.flex-section` – lets flex/grid children shrink and prevents overflow
- **`min-width: 0`**, **`max-width: 100%`** on `.et__card.is__bento` – keeps cards contained
- **`overflow-wrap: break-word`** on bento-stack text – handles long strings (e.g. manufacturer exclusions)
- **Container padding override** at 1920px+ – uses `var(--container--small)` instead of 15em for consistent layout
- **Grid overflow prevention** – `.grid-1-1`, `.flex-section.centered`, `.cards__holder` get `min-width: 0`

### Bento-Stack Specific

- Text-only bento cards use single-row grid (`grid-template-rows: auto`) – no 220px empty space
- `min-height: 0` for text-only cards
- `padding: 1.5em 2em` for consistent spacing

---

## 2. Animation Accessibility (prefers-reduced-motion)

### Implemented

- **CSS** (`accessibility.css`): Animations and transitions set to 0.01ms for users who prefer reduced motion
- **Parallax/speed elements**: `transform: none !important` when reduced motion is preferred
- **GSAP ScrollTrigger**: `initScrollAnimations()` checks `prefersReducedMotion()` and skips scroll animations
- **Rive**: `initRiveAnimations()` skips initialization when `prefersReducedMotion()` is true
- **Utility**: `src/utils/reducedMotion.ts` – `prefersReducedMotion()` and `onReducedMotionChange()`

---

## 3. GSAP & ScrollTrigger Performance

### Implemented

- **Throttled `ScrollTrigger.refresh()` on resize** – 250ms debounce to avoid layout thrashing during breakpoint changes
- **Singleton resize listener** – prevents duplicate handlers
- **`will-change: transform`** on `[data-trigger]`, `[parallax-hero]`, `[parallax-pure]`, `[speed-one]`, `[speed-two]`, `[speed-three]` – GPU hints for scroll animations
- **`will-change: auto`** when reduced motion is preferred – frees GPU memory

### Research Notes

- Prefer `transform` and `opacity` (GPU-accelerated)
- Avoid animating `fill`, `stroke`, path `d`, `width`, `height` on SVG
- Use `gsap.set()` for SVG `transformOrigin` (cross-browser)

---

## 4. Rive Performance

### Already Present

- **Intersection Observer** – Rive instances pause when offscreen, play when visible
- **Lazy initialization** – Rive loads only when elements enter viewport (except `data-rive-autoplay="true"`)
- **Debounced resize** – 200ms debounce for `resizeDrawingSurfaceToCanvas()`

### Implemented

- **Reduced motion** – Skips Rive init when user prefers reduced motion

---

## 5. Fluid Typography

### Implemented

- **Body font-size** (`custom.css`): `clamp(16px, 1rem + 0.35vw, 20px)` for viewports ≥961px
- Reduces sharp changes at breakpoints (e.g. 1920px transition from 1.14vw to 0.75vw)

---

## 6. Touch Targets (Mobile)

### Implemented

- **44px minimum** for `.button_main`, `.nav__button`, `button[type="submit"]`, `.pretty__button` on screens ≤991px
- Meets WCAG 2.5.5 (Target Size) for mobile

---

## File Changes Summary

| File                               | Changes                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------- |
| `src/utils/reducedMotion.ts`       | New – prefers-reduced-motion utility                                      |
| `src/utils/index.ts`               | Export `reducedMotion`                                                    |
| `src/styles/accessibility.css`     | Parallax/speed overrides for reduced motion                               |
| `src/styles/custom.css`            | Responsive layout, GPU hints, fluid typography, touch targets, grid fixes |
| `src/scripts/scroll-animations.ts` | Reduced motion check, ScrollTrigger resize throttling                     |
| `src/scripts/rive-init.ts`         | Reduced motion check before init                                          |

---

## References

- MDN: Responsive Design, overflow, prefers-reduced-motion
- web.dev: Animation performance, fluid typography
- GSAP: Common mistakes, ScrollTrigger performance
- CSS-Tricks: Grid blowout prevention, SVG animation benchmarks
- Smashing Magazine: Fluid typography with clamp
- Rive: Best practices, Canvas vs WebGL
- LambdaTest: Responsive design mistakes
