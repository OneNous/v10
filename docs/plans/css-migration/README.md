# CSS Migration: Webflow → Astro-owned

This folder holds the **20-step plan** deliverables for migrating from Webflow CSS to Astro-owned CSS. Each step produces an artifact; Phases are grouped below.

## Phase 1 — Audit and baselines ✅

| Step | Document | Description |
|------|----------|-------------|
| 1 | [01-class-usage-inventory.md](./01-class-usage-inventory.md) | All unique classes in use (735); categories for migration |
| 2 | [02-webflow-selectors-used.md](./02-webflow-selectors-used.md) | Webflow rules that affect those classes; what to reimplement |
| 3 | [03-visual-baseline.md](./03-visual-baseline.md) | How to run the site and capture regression baseline |
| 4 | [04-css-architecture.md](./04-css-architecture.md) | Naming (BEM + utilities) and file structure |

## Phase 2 — Design tokens and base (Steps 5–7) ✅

- **Step 5**: Extended `variables.css` with base font-size tokens, shadows (`--shadow--sm/md/lg`), transitions (duration + easing).
- **Step 6**: Added `src/styles/base/reset.css` (box-sizing, html/body, img, focus-visible, prefers-reduced-motion).
- **Step 7**: Added `src/styles/base/typography.css` (body font-family, color, background, font-size with breakpoints).
- `global.css` now imports `base/reset.css` and `base/typography.css` after variables and before Webflow.

## Phase 3 — Layout (Steps 8–10) ✅

- **Step 8**: `src/styles/layout/containers.css` — `.container-small`, `.container-full`, `.container-inner` (position, padding, max-width from variables).
- **Step 9**: `src/styles/layout/flex-grid.css` — `.flex-section`, `.flex-vertical`, `.flex-horizontal`, `.flex-gap-*` (0-125–4), `.centered`, `.left-align`, `.flex-center`, `.flex-between`, `.grid-1-1`, `.col-50`.
- **Step 10**: `src/styles/layout/spacing.css` — `.section`, `.padding-section` (base), `.h-h-spacer-1` through `.h-h-spacer-8`.
- `global.css` imports layout after base and before Webflow (Webflow still wins until Step 18).

## Phase 4 — Critical components (Steps 11–13) ✅

- **Step 11**: `src/styles/components/nav.css` — Desktop nav: .nav__wrapper, .floating__nav-modules-outter, overlay, logo/contacts visibility, dropdown link and .nav__plus transitions (min-width: 1024px).
- **Step 12**: Mobile nav in same file — .m-nav__links clip-path/animation, .m-nav__wrap transform/opacity, .mobile_nav .button_main sizing.
- **Step 13**: `src/styles/components/buttons-forms.css` — .button_main, .button__text, .w-button; .w-form, .w-form-done/fail; .w-input, .w-select, .w-form-label, .w-checkbox, .w-radio (all from variables).
- `global.css` imports components after layout and before Webflow.

## Phase 5 — Per-component migration (Steps 14–16) ✅

- **Step 14**: [05-phase5-migration-order.md](./05-phase5-migration-order.md) — Ordered batches: layout (Nav, Footer), shared (SectionHeader, CTASection, ContactForm, modals, cards, layouts), sections (Bento, StickyCards, Timeline, etc.), heros, domain (ICCP, MNO, MVNO, Product, Blog, Shop).
- **Step 15**: Procedure documented; **worked example**: CTASection — removed `w-inline-block` from CTA link; added `src/styles/components/cta.css` (`.section.is-cta`, `.cta__*`, color-mode overrides). CTA styling now owned in our CSS.
- **Step 16**: Checklist of remaining sections in same doc (FeaturedProducts, CorrosionTypes, PrettyImage variants, Timeline/PrettySlider/KeyInsights variants, blog, shop).

## Phase 6 — Animations and cleanup (Steps 17–19) ✅

- **Step 17**: `src/styles/animations.css` — [data-hero], [data-animate], .nav__inner, .line, Lenis, mvno_hero overrides. Replaces webflow-animations.css.
- **Step 18**: Removed imports for webflow-animations.css, webflow-nav.css, webflow-mobile-nav.css (replaced by animations.css + components/nav.css). [06-phase6-removal-and-consolidation.md](./06-phase6-removal-and-consolidation.md) documents next stages (webflow-custom → webflow-pages → webflow-framework).
- **Step 19**: Consolidation checklist in same doc (trim custom.css/site.css after full Webflow removal; unused selectors; optional purge).
- **Webflow files removed**: All six `webflow-*.css` deleted; [07-css-consolidation-and-trim.md](./07-css-consolidation-and-trim.md) documents consolidation (theme scrollbar/clamp, easing vars, pages.css vars) and optional framework.css purge.

## Phase 7 — Validation (Step 20)

- Visual pass; update CLAUDE.md and docs

---

**Helper**: `scripts/extract-classes.js` — run `node scripts/extract-classes.js` to regenerate the full list of unique class names (used in Step 1).
