# Reference HTML – Do Not Drift

**Purpose:** SVGs, Rive animations, and sticky cards break when our markup diverges from the reference (working Webflow export). This file documents the **exact** structure so we stop changing it.

**Single source of truth for home hero + sticky cards:** Commit **36bbadfe** (working). See **`docs/HOME_PAGE_36BBADFE_DIFF.md`** for what differs when things break locally.

## Rules

1. **Do not refactor** `InterfaceSection.astro`, `Hero.astro`, or sticky-card sections (ICCP/MNO/Interface) for “cleaner” code if it changes class names, attribute names, or DOM order.
2. **Before changing** any of these, compare output to the reference HTML (pastings from working site or commit `36bbadfe` / first parent `d4b22d0`).
3. **Rive canvas (home hero + sticky cards):** Use the **simple** canvas that works in 36bbadfe: `<canvas style="height: 100%; width: 100%"></canvas>`. Do **not** use `class="canvas-full"` on the hero. Do **not** add long inline styles or `width="0"` `height="0"` on sticky-card canvases—`rive-init.ts` applies full sizing in JS. Using a different canvas markup has broken layout/animations in the past.
4. **Sticky cards markup:** Use **plain** `<section class="section">` and `<div class="padding-section">` (no `is-sticky-cards` or `is-sticky-cards-inner`). Section must contain `.sticky__card-wrap` so `.section:has(.sticky__card-wrap)` in CSS applies. Each card must be `.sticky-card` with a direct child `.sticky-card-overlay` (use `<div class="sticky-card-overlay"></div>`, not self-closing). Reversed cards use classes `normal-reversed`, `normal-reversed-2`, … from `reversedClasses` split by space.
5. **Sticky cards CSS:** Target only via `.section:has(.sticky__card-wrap)` (no `.is-sticky-cards` classes). The padding-section must have `min-height: 100vh` (not 400vh). See `custom.css` “Sticky Card Styles”.
6. **Sticky cards init:** Run sticky cards **only** inside `globalScripts(document.body)` after the single 500ms delay (initWebflowInteractions then globalScripts). Do **not** init sticky cards earlier (e.g. right after Lenis); that breaks layout. See `init-page-scripts-optimized.ts`.
7. **InterfaceSection header:** Use the **SectionHeader** component (subtitle, heading, description, maxWidth, headingClass, descriptionClass). Inlining the header has broken structure in the past.
8. **Data attributes:** Use `data-wf--button--variant` (double hyphen) and `data-wf--05a_card__info-box--general-variant` exactly as in reference.

## Key files

- `src/components/sections/InterfaceSection.astro` – value prop + 4 sticky cards
- `src/components/hero/Hero.astro` – home hero + Rive
- `src/data/productShowcase.ts` – sticky card data (reversedClasses must match reference)
- `src/scripts/rive-init.ts` – expects `[data-rive-url]` and `canvas` inside
- `src/scripts/sticky-cards.ts` – expects `.sticky__card-wrap` and `.sticky-card` / `.sticky-card-overlay`

## What breaks when we change things

- **Adding `is-sticky-cards` / `is-sticky-cards-inner` to InterfaceSection** → CSS expected the plain section; layout broke. Use only `.section` and `.padding-section`; CSS uses `.section:has(.sticky__card-wrap)`.
- **Sticky section `min-height: 400vh`** → Should be `100vh` in `custom.css` for the padding-section.
- **Initializing sticky cards before the 500ms callback** (e.g. “early” init after Lenis) → Layout/scroll breaks. Sticky cards must run only inside globalScripts after the single 500ms delay.
- **Removing or renaming classes** (e.g. `normal-reversed-*`) → CSS/JS selectors no longer match; sticky stack or Rive layout breaks.
- **Changing data attributes** (e.g. `data-wf-button-variant` vs `data-wf--button--variant`) → Webflow/button or card logic can break.
- **Changing DOM order or wrapper divs** → Scripts that use `querySelector`/`querySelectorAll` (e.g. `.sticky-card`, `.rive__bento`) get wrong or no elements.
- **Canvas:** Use only `style="height: 100%; width: 100%"` for hero and sticky cards (see rule 3). Extra classes or long inline styles have broken the working state.
- **Replacing SectionHeader with inlined header** in InterfaceSection → DOM/structure differs; scripts or CSS can break.

Last updated: 2026-02-08
