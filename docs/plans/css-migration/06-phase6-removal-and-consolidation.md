# Phase 6: Animations, Removal, Consolidation (Steps 17–19)

## Step 17 – Own animation styles ✅

- **Created**: `src/styles/animations.css`
- **Contents**: [data-hero], [data-animate="stagger"|"fade-in-small"|"clip-in"], .nav__inner (perspective/transform), .section.mvno_hero overrides, [split-words/lines/chars], .line, .flex-section.centered .flex-vertical (tablet), Lenis (html.lenis, lenis-smooth, lenis-stopped).
- **Import**: Added to `global.css` after components and before webflow-framework.
- **Removed**: `@import "./webflow-animations.css"` — our animations.css replaces it.

## Step 18 – Remove Webflow CSS in stages

### Done in this phase

- **Removed imports** from `global.css`:
  - `webflow-animations.css` → replaced by `animations.css`
  - `webflow-nav.css` → replaced by `components/nav.css`
  - `webflow-mobile-nav.css` → replaced by `components/nav.css`
- Files **webflow-nav.css** and **webflow-mobile-nav.css** and **webflow-animations.css** are no longer loaded; the files remain in the repo for reference until full cleanup.

### Next stages (when ready)

1. **webflow-custom.css** ✅ **Done**  
   Replaced by `src/styles/theme.css` (color-mode nested rules, autofill, selection, tap-highlight, scrollbar, layout/utility classes). Body font-size/smoothing remain in `base/typography.css`; `[color-mode]` variable overrides stay in `variables.css`. Import removed from `global.css`; file can be deleted when convenient.

2. **webflow-pages.css** ✅ **Done**  
   Replaced by `src/styles/pages.css` (same content: nav visibility/transitions, button variants/hovers, resources/tabs/search, blog-rich, sliders, CTA hovers, case studies, events, jobs, legals, contact, pretty slider, cursor, globe, forms). Import removed from `global.css`; file can be deleted when convenient.

3. **webflow-framework.css** ✅ **Done**  
   Replaced by `src/styles/framework.css` (same content: normalize, layout grid, w-layout-*, w-nav-*, utility classes). Import removed from `global.css`; file can be deleted when convenient. Trim unused selectors later via class-usage inventory (Phase 1).

**Current global order**: variables → base → layout → components → animations → **framework** (replaces webflow-framework) → **theme** → **pages** → site → print.

## Step 19 – Consolidate and trim

After **full** Step 18 (all Webflow removed):

- [ ] **custom.css**: Remove rules that only overrode Webflow (e.g. duplicate .button_main, .section__heading) or that are now in our components (e.g. .cta__arrow in cta.css). Keep color-mode and section modifiers that are still needed.
- [ ] **site.css**: Remove notes that reference "webflow-framework.css" or "webflow-nav.css"; drop any overrides that targeted Webflow-only selectors.
- [ ] **Unused selectors**: Grep for class names in markup vs our new CSS; remove or consolidate unused rules.
- [ ] **Optional**: PurgeCSS or Tailwind purge so only used utilities remain.

Until Webflow is fully removed, leave custom.css and site.css as-is to avoid regressions.

---

## Post-removal: consolidation and trim

- **Legacy Webflow files**: All six `webflow-*.css` files have been **deleted**; styling is fully Astro-owned.
- **theme.css**: Scrollbar rules grouped (shared selectors + `--scroll-thumb` / `--scroll-track`); line-clamp uses `[class*="clamp-"]` base.
- **variables.css**: Added `--ease--button`, `--ease--smooth`, `--ease--cta`, `--ease--nav` for reuse.
- **pages.css**: Repeated cubic-bezier values replaced with the easing variables.
- **framework.css**: Still ~11k lines; see [07-css-consolidation-and-trim.md](./07-css-consolidation-and-trim.md) for optional usage-based purge.
