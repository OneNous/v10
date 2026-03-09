# Comprehensive Code Review Report

**Date:** 2026-02-08  
**Scope:** Main site (Astro), themed store (Shopify), theme app extension, config, and tests.

---

## 1. Summary

| Area                   | Status   | Notes                                                                          |
| ---------------------- | -------- | ------------------------------------------------------------------------------ |
| **Build**              | ✅ Fixed | `getStaticPaths` scope issue in `/shop/[handle].astro` fixed; build completes. |
| **Type check**         | ✅ Pass  | 0 errors, 0 warnings. 21 hints from theme export reference JS (see §5).        |
| **Unit tests**         | ✅ Fixed | ContactForm test updated to match current form fields (no Company\*).          |
| **Site config & shop** | ✅ OK    | `shopBaseUrl` / `shopAccountUrl` used consistently; redirects correct.         |
| **Theme extension**    | ✅ OK    | Badge and embed blocks valid; one recommendation for embed link (§4).          |

---

## 2. Main Site – Fixes Applied

### 2.1 Shop product route – `getStaticPaths` scope (fixed)

**Issue:** Build failed with `HANDLES is not defined` when generating `/shop/[handle].astro` static paths.

**Cause:** Astro runs `getStaticPaths()` in an isolated scope and does not see other top-level constants in the same file ([Astro routing reference](https://docs.astro.build/en/reference/routing-reference/#getstaticpaths)).

**Fix:**

- **`src/data/products.ts`:** Added `PRODUCT_HANDLES` (and `ProductHandle` type) as the single source of truth for shop handles.
- **`src/pages/shop/[handle].astro`:** Uses `PRODUCT_HANDLES` from `@data/products` inside `getStaticPaths()` and for `knownHandle` check.

Result: All four product routes build: `iccp-device`, `commercial-anode`, `residential-anode`, `minisplit-anode`.

### 2.2 ContactForm unit test (fixed)

**Issue:** Test expected placeholder `Company*`, but the form has no Company field.

**Fix:** `src/components/shared/ContactForm.test.ts` now asserts the actual placeholders: `firstname*`, `lastname*`, `Email*`, `Phone Number*`, `Your Message*`.

---

## 3. Main Site – Verification

### 3.1 Config and shop URLs

- **`@config/site`:** `shopBaseUrl` and `shopAccountUrl` derived from `PUBLIC_SHOP_URL` / `PUBLIC_SHOPIFY_STORE_DOMAIN`; trailing slash stripped.
- **Nav:** Shop → `{shopBaseUrl}/collections/all` or `/shop`; Cart → `{shopBaseUrl}/cart` or `/cart`; Account → `shopAccountUrl` or `/auth/sign-in`.
- **Footer:** Shop and newsletter/contact use `shopBaseUrl` when set.
- **`/shop`:** Redirects to `{shopBaseUrl}/collections/all` (fallback `https://shop.coil-shield.com/collections/all`).
- **`/cart`:** Redirects to `{shopBaseUrl}/cart`.
- **`/shop/[handle]`:** Redirects to `{shopBaseUrl}/products/{handle}` for known handles; unknown handles show “Product not found” with back link.

Aligned with `docs/shop/NAVIGATION_MAIN_SITE_AND_STORE.md`.

### 3.2 Products data

- **`PRODUCT_HANDLES`** and product list in `src/data/products.ts` are in sync; all four handles have matching `shopifyHandle` and entries in `products`.
- **`productHref(handle)`** uses `shopBaseUrl` when set, else `/shop/{handle}` (main-site fallback).

### 3.3 API routes

- **`/api/contact`:** POST; requires Supabase env; dual-write backup for HubSpot form; validates email and message.
- **`/api/shopify/sync`:** Intentionally returns 410 Gone (account/orders on store); no code issues.

### 3.4 Build warnings (non-blocking)

- **Vite:** Two SVGs reference themselves under `/assets/images/graphics/`; “didn’t resolve at build time, will remain unchanged to be resolved at runtime.” Safe to leave or fix asset paths if desired.

---

## 4. Theme App Extension

**Location:** `extensions/coilshield-theme/`  
**Type:** Theme app extension (Shopify); `shopify.extension.toml` valid.

### 4.1 Blocks

| Block                | Purpose                                    | Schema / behavior                                                  |
| -------------------- | ------------------------------------------ | ------------------------------------------------------------------ |
| **CoilShield badge** | Section block (index, product, collection) | Heading, tagline, colors; `target: section`; schema valid.         |
| **CoilShield embed** | App embed (before `</body>`)               | Fixed badge linking to “CoilShield”; `target: body`; schema valid. |

### 4.2 Embed link – recommendation

- **Current:** `coilshield-embed.liquid` uses `href="/solutions/sacrificial-anode"` (relative).
- **On the store:** This resolves to the store domain (e.g. `shop.coil-shield.com/solutions/sacrificial-anode`), which may 404 if that path does not exist on the store.
- **Recommendation:** For “back to main site” behavior, the link should point to the main site (e.g. `https://coil-shield.com/solutions/sacrificial-anode`). Options:
  - Add an optional block or app embed setting “Main site URL” and use it for the href, or
  - Rely on the theme’s “Main website URL” (Brand information) if the Taste theme exposes it to Liquid and use it in the embed (would require theme-specific Liquid).

No code bug; behavioral improvement for store visitors.

---

## 5. TypeScript Check – Theme Export Hints

**Observation:** `astro check` reports 21 hints (unused variables, optional chaining, etc.) in:

`docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/assets/*.js`

Those files are **reference exports** from the Taste theme (cart, global, product-info, etc.), not project source. They are useful for comparison and CSS scraping, but they are third-party JS and not maintained here.

**Recommendation:** Exclude this folder from TypeScript so it is not checked. In `tsconfig.json`:

- Add to `exclude`: `"docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm"`

(If the export folder name changes in the future, update the exclude accordingly.)

---

## 6. Environment and Docs

- **`.env.example`:** Documents `PUBLIC_SITE_URL`, `PUBLIC_SHOP_URL` / `PUBLIC_SHOPIFY_STORE_DOMAIN`, Supabase, Shopify, and Motion; no secrets.
- **Navigation and GSAP:** `docs/shop/NAVIGATION_MAIN_SITE_AND_STORE.md` and `docs/shop/GSAP_MAIN_SITE_TO_THEME.md` match current behavior (main site ↔ store, theme settings, GSAP parity).

---

## 7. Checklist (from NAVIGATION_MAIN_SITE_AND_STORE.md)

- [ ] **Theme settings:** Main website URL set (e.g. `https://coil-shield.com`) on the store theme.
- [ ] **Main site:** `PUBLIC_SHOP_URL` (or `PUBLIC_SHOPIFY_STORE_DOMAIN`) set so Shop/Cart/Account point to the store.
- [ ] **Store header/footer/404:** Main-site link present and styled per theme (handled by theme, not this repo).
- **Code:** Main site Nav/Footer and redirects use `siteConfig.shopBaseUrl` / `shopAccountUrl` correctly.

---

## 8. Commands Run

```bash
npm run check   # 0 errors, 0 warnings (21 hints from theme export)
npm run build   # Success after getStaticPaths fix
npm run test    # All pass after ContactForm test update
```

---

**Conclusion:** Main site and theme extension are in good shape. The only code changes made were: (1) fix `getStaticPaths` in `shop/[handle].astro` via `PRODUCT_HANDLES`, and (2) update ContactForm test to match the current form. Optional follow-ups: exclude theme export folder from `tsconfig.json`, and make the theme embed “CoilShield” link point to the main site when used on the store.
