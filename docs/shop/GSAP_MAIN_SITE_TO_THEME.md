# GSAP: Main Site → Theme

What the main CoilShield site (Astro) does with GSAP and what’s already ported or can be added to the Taste theme.

---

## Already in the theme (`coilshield-gsap.js` + CSS)

| Effect                   | Main site                                                           | Theme                                                                         |
| ------------------------ | ------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Scroll reveal (fade + y) | Hero `[data-hero]`, scroll-animations `fadeSmall`, `smallerStagger` | Cards, headings, footer newsletter, image-with-text, multicolumn, page titles |
| Stagger on scroll        | `stagger-smaller`, hero stagger                                     | Per-grid stagger for product/collection/article cards                         |
| Button feedback          | —                                                                   | Subtle scale 0.98 on active (CSS)                                             |
| Modal/drawer open        | Modal overlay + panel timeline in global-scripts                    | Quick-add content fade + slide (CSS); cart drawer (Taste)                     |

---

## Main-site GSAP animations (reference)

| Name                                    | Where                                                        | What it does                                                                          | Theme-relevant?                                                                 |
| --------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| **Hero**                                | `hero-animation.ts`                                          | `[data-hero]` children: opacity 0, y 5em → 1, 0; stagger 0.15; trigger top 90%        | ✅ Ported conceptually (our scroll reveal is similar).                          |
| **smallerStagger**                      | `scroll-animations.ts`                                       | `[data-trigger='stagger-smaller']` → children from opacity 0, y 80, stagger 0.13      | ✅ Can add as optional `[data-coilshield-stagger]` in theme.                    |
| **staggerSubtitle**                     | `scroll-animations.ts`                                       | Middle child opacity; first/third slide x from ±0.6em                                 | ⚠️ Niche; theme could do similar with a custom block.                           |
| **fadeSmall**                           | `scroll-animations.ts`                                       | `[data-trigger='fade-in-small']`: set 0, y 80, scale 1.1 → to 1,0,1                   | ✅ Already covered by our heading/element reveals.                              |
| **clipIn / clipInNb**                   | `scroll-animations.ts`                                       | Scale + clipPath (+ blur) reveal, scrub 2                                             | ✅ Can add for sections that add `[data-coilshield-clip]` (clip only, no blur). |
| **imageParalaxHero**                    | `scroll-animations.ts`                                       | `[parallax-hero]`: yPercent -50, scrub 1                                              | ✅ Can add light parallax for banner/slideshow (e.g. -20% to -30%).             |
| **imageParalaxPure**                    | `scroll-animations.ts`                                       | `[parallax-pure]`: yPercent -30, scrub 1                                              | ✅ Same as above; one theme parallax is enough.                                 |
| **speedOneTwo**                         | `scroll-animations.ts`                                       | `[speed-one]` / `[speed-two]` / `[speed-three]`: y scroll-linked, scrub, desktop only | ✅ Can add for decorative elements if we add the attributes in Liquid.          |
| **Nav dropdown**                        | `init-page-scripts-optimized.ts`                             | `.nav__inner > *` y + rotateX; `.nav__spr` width                                      | ❌ Theme uses different nav structure (header, menu-drawer).                    |
| **Modal open/close**                    | `global-scripts.ts`                                          | Overlay + panel timeline                                                              | ✅ Theme: quick-add uses CSS; cart drawer is Taste.                             |
| **Floating nav hide/show**              | `global-scripts.ts` + `sacrificial-anode-timeline-scroll.ts` | Nav visibility with ScrollTrigger                                                     | ❌ Theme has different header behavior.                                         |
| **QA accordion**                        | `animations.ts`                                              | Click: height, y, opacity, rotate on .qa_card_btn                                     | ⚠️ Theme has collapsible-content / accordion; could add GSAP later.             |
| **Button tap**                          | `animations.ts`                                              | Arrow bg scale 0.94 → 1 on click                                                      | ✅ Theme already has button active scale (CSS).                                 |
| **Talent count / graph / key insights** | `animations.ts`                                              | Scroll-linked charts, pillars, key metric cards                                       | ❌ Very page-specific; no direct theme equivalent.                              |
| **Sticky cards**                        | `sticky-cards.ts`                                            | Sticky card stack with ScrollTrigger pin                                              | ❌ Depends on .sticky\_\_card-wrap; not in theme.                               |
| **Sacrificial anode timeline**          | `sacrificial-anode-timeline-scroll.ts`                       | Horizontal pinned timeline                                                            | ❌ Product/solution page hero; not in theme.                                    |

---

## Recommended additions to the theme

1. **Stagger children**
   - **Main site:** `stagger-smaller`.
   - **Theme:** Support a wrapper with `data-coilshield-stagger` (and optional `data-coilshield-stagger-delay` for delay). Animate direct children: opacity 0, y 24–32, stagger ~0.08s.
   - **Use in Liquid:** Add the attribute to any section wrapper (e.g. rich-text blocks wrapper, multicolumn inner) for a staggered reveal.

2. **Light image parallax**
   - **Main site:** `imageParalaxHero` / `imageParalaxPure`.
   - **Theme:** Target banner/slideshow media (e.g. `.slideshow__media .media`, `.banner__media`) or elements with `data-coilshield-parallax`.
   - **Effect:** `yPercent: -20` or `-25`, `scrub: 1`, trigger element in view.
   - **Respect:** `prefers-reduced-motion` (disable parallax when reduced).

3. **Clip-in reveal (no blur)**
   - **Main site:** `clipInNb`.
   - **Theme:** Elements with `data-coilshield-clip`: from scale 1.2 + clipPath inset(50%) to scale 1 + inset(0%), scrub ~1.5.
   - **Use:** One-off “reveal” sections (e.g. image-with-text image) where merchant adds the attribute.

4. **Speed (scroll-linked y)**
   - **Main site:** `speedOneTwo`.
   - **Theme:** Optional `[data-coilshield-speed="1"]` (or 2, 3) for subtle y movement, scrub, desktop only.
   - **Use:** Decorative text or shapes in a section for a bit of depth.

---

## Implementation notes

- **Data attributes** keep the theme agnostic: no need to change every section, only where you want the effect (e.g. `data-coilshield-stagger`, `data-coilshield-parallax`, `data-coilshield-clip`, `data-coilshield-speed`).
- **Reduced motion:** For any new GSAP scroll/parallax, check `prefers-reduced-motion` and skip or simplify (e.g. no scrub, instant or no parallax).
- **Performance:** Keep scrub at 1 (or low); avoid animating large images with blur in the theme.
- **Dependencies:** Theme already loads GSAP + ScrollTrigger when “Reveal sections on scroll” is on; no new scripts needed for these additions.
