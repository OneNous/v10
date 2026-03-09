# Theme & Shopify Integration Audit

Audit of the CoilShield **Liquid theme** (Taste-based) and **Astro ↔ Shopify** integration against [Shopify theme docs](https://shopify.dev/docs/storefronts/themes), [Ajax API](https://shopify.dev/docs/api/ajax), and [Storefront API](https://shopify.dev/docs/api/storefront) (MCP + docs). Theme root: `docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/`.

---

## 1. Theme architecture (Liquid)

| Check                   | Status | Notes                                                                                                                                                    |
| ----------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Layout**              | ✅     | `layout/theme.liquid`: has `content_for_header`, `content_for_layout`, `lang="{{ request.locale.iso_code }}"`. Required structure present.               |
| **Directory structure** | ✅     | `assets/`, `config/`, `layout/`, `locales/`, `sections/`, `snippets/`, `templates/` match standard theme layout.                                         |
| **Templates**           | ✅     | JSON templates (e.g. `product.json`, `cart.json`, `collection.json`) used; section groups in layout. Online Store 2.0.                                   |
| **Sections & snippets** | ✅     | Sections have `{% schema %}`, snippets used via `render`. Dawn-style patterns.                                                                           |
| **Routes in Liquid**    | ✅     | Links use `routes.*` (e.g. `routes.cart_url`, `routes.root_url`, `routes.account_login_url`) — no hardcoded `/cart` or `/collections/all`. Locale-aware. |
| **Meta / SEO**          | ✅     | `canonical_url`, `page_title`, `page_description`, `render 'meta-tags'`.                                                                                 |

**Docs:** [Theme architecture](https://shopify.dev/docs/storefronts/themes/architecture), [Layouts](https://shopify.dev/docs/storefronts/themes/architecture/layouts), [Liquid routes object](https://shopify.dev/docs/api/liquid/objects/routes).

---

## 2. Cart & Ajax API (theme)

| Check                            | Status  | Notes                                                                                                                                                                                                        |
| -------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Routes exposed to JS**         | ✅      | `layout/theme.liquid` sets `window.routes` (cart_add_url, cart_change_url, cart_update_url, cart_url, predictive_search_url). Matches Liquid `routes` (locale-aware).                                        |
| **Locale-aware cart URLs**       | ✅      | Liquid `routes.cart_add_url` etc. are locale-aware. Theme passes them to `window.routes`; no hardcoded `/cart/add`.                                                                                          |
| **Cart add endpoint**            | ⚠️ → ✅ | Docs recommend **`/cart/add.js`** for JSON. Theme previously used `routes.cart_add_url` (`/cart/add`). Fixed in theme to use `.js` for the fetch so the response is explicitly JSON (see fix below).         |
| **FormData vs JSON**             | ✅      | Theme uses FormData from the product form and posts to cart add; [Cart API](https://shopify.dev/docs/api/ajax/reference/cart) allows FormData to `cart/add.js`.                                              |
| **X-Requested-With**             | ✅      | `product-form.js` sets `config.headers['X-Requested-With'] = 'XMLHttpRequest'`.                                                                                                                              |
| **Cart drawer / sections**       | ✅      | When cart drawer exists, theme appends `sections` and `sections_url` for section rendering; matches [Bundled section rendering](https://shopify.dev/docs/api/ajax/reference/cart#bundled-section-rendering). |
| **Fallback**                     | ✅      | If `routes` or `cart_add_url` missing, theme falls back to `form.submit()`.                                                                                                                                  |
| **cart.js / cart change/update** | ✅      | `cart.js`, `quick-order-list.js`, `quick-add-bulk.js`, `predictive-search.js` use `window.routes` (cart_url, cart_change_url, cart_update_url, predictive_search_url).                                       |

**Docs:** [About the Shopify Ajax API](https://shopify.dev/docs/api/ajax), [Cart API reference](https://shopify.dev/docs/api/ajax/reference/cart), [Locale-aware URLs (markets)](https://shopify.dev/docs/storefronts/themes/markets/multiple-currencies-languages).

---

## 3. Product form & product page (theme)

| Check                         | Status | Notes                                                                                                                           |
| ----------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| **Product form**              | ✅     | `snippets/buy-buttons.liquid`: `{% form 'product', product %}` with hidden `name="id"` (variant id). Correct.                   |
| **Variant input**             | ✅     | `product-form.js` uses getter `variantIdInput` (form `querySelector('[name=id]')`); no duplicate assignment.                    |
| **Submit / loading state**    | ✅     | Submit button disabled during request, loading class, spinner; errors shown via `product-form__error-message`.                  |
| **Product page requirements** | ✅     | main-product: title, price, variant picker, quantity, Add to cart, media; buy-buttons support dynamic checkout (Shop Pay etc.). |
| **Accelerated checkout**      | ✅     | Buy-buttons snippet shows dynamic checkout when enabled; `quick-add.js` checks `window.Shopify.PaymentButton`.                  |

**Docs:** [Theme store requirements (product page)](https://shopify.dev/docs/storefronts/themes/store/requirements), [Cart API – add with FormData](https://shopify.dev/docs/api/ajax/reference/cart).

---

## 4. Storefront API (Astro)

| Check                | Status | Notes                                                                                                                                                                                                                                            |
| -------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Usage**            | ✅     | Storefront API used in `src/utils/shopify.ts` for products, collections, cart (create, add lines, update, remove, buyer identity), localization, predictive search.                                                                              |
| **Queries**          | ✅     | Product/collection/cart queries and mutations validated against Storefront API schema (MCP `validate_graphql_codeblocks`).                                                                                                                       |
| **Shop integration** | ✅     | Main site shop entry is redirect: `src/pages/shop.astro` redirects to `PUBLIC_SHOP_URL` / `shop.coil-shield.com`. Storefront API is available for server-side or future headless use; live shopping is on the **Liquid theme** (Shopify-hosted). |

**Docs:** [Storefront API](https://shopify.dev/docs/api/storefront), [Cart (Storefront)](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart).

---

## 5. Theme dev & 401 (cart)

| Check                     | Status | Notes                                                                                                                                                                                                         |
| ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cart 401 on theme dev** | ⚠️ Env | Under `shopify theme dev`, cart add can return 401; documented in `docs/shop/THEME_DEV_CART_401.md`. Fix: run `shopify theme dev --store YOUR_STORE_NAME`; if it persists, use preview URL on the real store. |
| **Checkout on 127.0.0.1** | N/A    | Checkout customizations are not previewable on `http://127.0.0.1:9292` per Shopify docs.                                                                                                                      |

**Docs:** [Shopify CLI – serve](https://shopify.dev/docs/themes/tools/cli#serve), [Theme dev 401 (community)](https://community.shopify.com/t/shopify-theme-dev-401-api-request-unauthorized-error/303448).

---

## 6. Gaps and fixes applied

1. **Cart add URL for JSON**  
   Docs recommend requesting the **`.js`** endpoint so the response is JSON. The theme’s `window.routes.cart_add_url` is `/cart/add` (or locale-prefixed).  
   **Fix:** In `product-form.js`, the fetch URL for add-to-cart is built so the path uses `cart/add.js` (locale preserved, query string preserved). Implemented in theme.

2. **window.Shopify.routes**  
   Docs sometimes show `window.Shopify.routes.root + 'cart/add.js'`. The theme uses `window.routes` from Liquid; Liquid `routes` are locale-aware. Theme does not rely on `window.Shopify.routes` for cart; no change required.

---

## 7. Summary

- **Theme:** Architecture, layout, Liquid routes, sections/snippets, and product form align with Shopify theme and Ajax API docs. Cart add now explicitly uses the `.js` endpoint for JSON.
- **Astro:** Storefront API usage and GraphQL are valid; shop page correctly redirects to the Liquid store; no conflict between theme cart (Ajax API) and Astro (Storefront API) for the live flow.
- **Theme dev 401:** Environment/CLI issue; mitigated by `--store` and preview URL; see `THEME_DEV_CART_401.md`.

**References:** Shopify theme architecture, Ajax API, Cart API reference, Liquid routes object, Storefront API, Theme dev (CLI) and THEME_DEV_CART_401.md.
