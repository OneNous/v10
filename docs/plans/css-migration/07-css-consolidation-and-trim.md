# CSS Consolidation and Trim

**Post–Webflow removal.** Reduce bloat by grouping, reusing variables, and (optionally) purging unused framework rules.

---

## Done

### 1. Deleted legacy Webflow files

- `webflow-animations.css`
- `webflow-nav.css`
- `webflow-mobile-nav.css`
- `webflow-custom.css`
- `webflow-pages.css`
- `webflow-framework.css`

All styling now comes from Astro-owned files; no `webflow-*` imports remain.

### 2. theme.css — grouped and reused

- **Scrollbars**: Contact, blog, and events scroll areas share one set of `::-webkit-scrollbar` rules. Thumb/track colors use local CSS variables (`--scroll-thumb`, `--scroll-track`) so each area only overrides what’s different.
- **Line clamp**: Common base for `.clamp-*` via `[class*="clamp-"]` (display, overflow, -webkit-box-orient); only `-webkit-line-clamp` differs per class (2–5).
- **Breakpoints**: Uses `var(--bp-mobile)` where 767px was used; 991px left as literal for `.hide-tablet` (no variable for that breakpoint yet).

### 3. variables.css — shared easing

- `--ease--button`: cubic-bezier(0.579, 0.001, 0, 1.007) — buttons, arrow-wrap, h-arrow-wrap.
- `--ease--smooth`: cubic-bezier(0.368, 0.001, 0, 1.001) — tabs, filter-clear, search.
- `--ease--cta`: cubic-bezier(0.602, -0.005, 0, 0.995) — CTA icon/text.
- `--ease--nav`: cubic-bezier(0.433, 0.001, 0.14, 1.007) — nav module hovers.

### 4. pages.css — use easing variables

- All repeated instances of the four cubic-bezier curves above were replaced with the corresponding `var(--ease--*)` so timing is defined in one place and can be tuned globally.

---

## Framework.css purge ✅ Done

`framework.css` was trimmed using PurgeCSS with content from all `src/**/*.astro` and `src/**/*.html` files.

- **Script**: `scripts/purge-framework-css.mjs` (run: `npm run purge:framework-css`).
- **Result**: ~11.3k lines / 240KB → ~9.5k lines / 203KB (content-aware; safelist keeps w-*, swiper, nav, keyframes, variables).
- **Safelist**: Same patterns as `purgecss.config.js` (w-*, nav, is-*, swiper, keyframes, variables, greedy patterns for layout/button/modal etc.) so JS-injected and dynamic classes are kept.

Re-run after adding many new components or pages if you want to trim again. The script overwrites `src/styles/framework.css`.

---

## File roles (after consolidation)

| File | Role |
|------|------|
| `variables.css` | Tokens (colors, spacing, breakpoints, **easing**). |
| `base/reset.css`, `base/typography.css` | Reset and body/type. |
| `layout/*` | Containers, flex/grid, spacing. |
| `components/nav.css`, `buttons-forms.css`, `cta.css` | Nav, buttons, forms, CTA. |
| `animations.css` | Hero/animate/Lenis. |
| `framework.css` | Legacy layout + utilities (candidate for purge). |
| `theme.css` | Color-mode overrides, scrollbars, **grouped** clamp/hide/utilities. |
| `pages.css` | Page-level (nav/button/resources/blog/sliders/CTA/globe/cursor…) using **easing vars**. |
| `site.css` | Site overrides. |
