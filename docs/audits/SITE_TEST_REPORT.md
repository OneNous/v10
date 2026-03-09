# Site Test Report

**Date:** 2026-02-08  
**Scope:** Full site testing (build, unit tests, e2e, assets, a11y, API).

---

## Summary

| Area                       | Status     | Notes                                    |
| -------------------------- | ---------- | ---------------------------------------- |
| TypeScript / Astro check   | ✅ Pass    | 0 errors                                 |
| Production build           | ✅ Pass    | With warnings (see below)                |
| Unit tests (Vitest)        | ✅ Pass    | 191 tests, 48 files                      |
| E2E smoke + navigation     | ✅ Pass    | After fixes applied                      |
| E2E accessibility-extended | ⚠️ Partial | WCAG AA and some a11y checks fail        |
| Missing assets             | ❌ 2 SVGs  | Background images 404                    |
| CSS                        | ⚠️ Warning | @import order in site.css                |
| API routes (prerender)     | ⚠️ Warning | customer-token uses headers on prerender |

---

## Fixes Applied During This Run

1. **E2E: `products.ts` env access**  
   `import.meta.env` is undefined when Playwright loads `routes.ts` (which imports `products.ts`) in Node. Fixed by using optional chaining: `import.meta.env?.PUBLIC_SHOP_URL` so product hrefs fall back to `/shop/${handle}` when env is missing.

2. **E2E: Smoke test for `/shop`**  
   `/shop` is a redirect-only page (no `<main>`). Smoke test updated to require only `body` visible for `/shop` instead of `getByRole("main")`.

3. **E2E: Navigation logo selector**  
   Test used `.nav__wrapper .brand-link`; actual logo link is `a[data-nav="logo"]`. Updated selector to `.nav__wrapper a[data-nav="logo"]`.

4. **A11y: Invalid ARIA on cart button**  
   Cart link had `aria-controls="cart-drawer"` but no element with `id="cart-drawer"` exists. Removed `aria-controls` from both desktop and mobile cart links in `Nav.astro` to fix axe “aria-valid-attr-value” critical violation.

---

## Build Warnings

### 1. Asset resolution (Vite)

- `/assets/images/graphics/674dc445075041f0f888ecbe_CoilShield-dots.svg`
- `/assets/images/graphics/674ede581e847fe6a18c8bad_CoilShield-dots-greyish.svg`

Referenced in `src/styles/webflow-framework.css` (background-image). These files are **not** present under `public/assets/images/graphics/`. At runtime the backgrounds will 404.  
**Recommendation:** Add the two SVGs to `public/assets/images/graphics/` or replace the URLs in the framework CSS (project rules say do not modify webflow-framework.css; if so, add the assets).

### 2. CSS @import order (PostCSS)

```
@import must precede all other statements (besides @charset or empty @layer)
```

`src/styles/site.css` has a large block of rules (lines 1–637) and then `@import` statements at the end (642+). Per CSS spec, `@import` must come first.  
**Recommendation:** Move the four `@import` lines to the top of `site.css` and keep the rest of the file as-is, or restructure so all imports are in one layer at the top.

### 3. API routes (prerender)

- **customer-login / customer-logout:** “No API Route handler exists for the method GET” — expected if these are POST-only.
- **customer-token:** “`Astro.request.headers` was used when rendering … `Astro.request.headers` is not available on prerendered pages.”  
  **Recommendation:** Ensure API routes that need headers are server-rendered (`export const prerender = false` or use `output: "server"` for those routes).

---

## E2E: Accessibility-Extended Failures

(Chromium, after fixing logo and smoke.)

1. **WCAG AA (axe)**
   - **aria-valid-attr-value:** Fixed by removing invalid `aria-controls="cart-drawer"` (see above).
   - **color-contrast:** Multiple nodes (20–56 per page) fail contrast. Needs design/token review (e.g. in `variables.css` and component overrides).

2. **Screen reader**
   - “Page has proper document structure” — one test failed (needs specific node check).
   - “Links have discernible text” — at least one link has no accessible text (e.g. icon-only without aria-label or visible text).

**Recommendation:** Run axe in the browser on key pages, fix remaining contrast and link-text issues, then re-run `tests/e2e/accessibility-extended.spec.ts`.

---

## What Was Not Tested

- **all-pages.spec.ts** (load + a11y for every route): Not run in this session due to size; would hit the same a11y issues on many pages.
- **Shop flows** (add-to-cart, checkout): Not run; may require Shopify env.
- **Lighthouse / performance:** Not run (`npm run check:lighthouse` available).
- **Manual cross-browser:** Only Chromium for e2e; Firefox/WebKit not run.

---

## Commands Reference

```bash
npm run check          # Type check
npm run build          # Production build
npm run test           # Unit tests (Vitest)
npm run test:e2e       # Playwright e2e (all)
npx playwright test tests/e2e/smoke.spec.ts tests/e2e/navigation.spec.ts --project=chromium
npm run check:lighthouse
```

---

## File Changes Made (This Session)

- `src/data/products.ts` — optional chaining for `import.meta.env?.PUBLIC_SHOP_URL`
- `tests/e2e/smoke.spec.ts` — allow `/shop` without `<main>`
- `tests/e2e/navigation.spec.ts` — logo selector to `a[data-nav="logo"]`
- `src/components/layout/Nav.astro` — removed `aria-controls="cart-drawer"` from both cart links
- `docs/audits/SITE_TEST_REPORT.md` — this report
