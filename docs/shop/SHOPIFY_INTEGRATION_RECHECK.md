# Shopify Integration Recheck (MCP Servers)

Recheck of Shopify integration across available MCP tooling. **Strategy:** themed store for all commerce; main site is marketing + links only (see [THEMED_STORE_COMMERCE.md](./THEMED_STORE_COMMERCE.md)).

---

## 1. Shopify MCP (learn_shopify_api, validate_graphql_codeblocks, introspect, search_docs)

### APIs in use

- **Storefront API** (`src/utils/shopify.ts`): products, productByHandle, collections, cart (create, get, lines add/update/remove), buyer identity, discount codes, shop, predictive search, localization, product recommendations. Used when `PUBLIC_SHOPIFY_STORE_DOMAIN` + `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` are set.
- **Admin API**: Used by `GET /api/shopify/stats` when `PUBLIC_SHOPIFY_STORE_DOMAIN` and `SHOPIFY_ADMIN_ACCESS_TOKEN` are set (shop name + orders count for the app dashboard). Back-office otherwise stays in Shopify Admin.

### GraphQL validation (Storefront API)

Validated with `validate_graphql_codeblocks` (api: `storefront-graphql`):

| Operation                 | Status                                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `getProducts`             | ✅ Valid                                                                                                  |
| `getProductByHandle`      | ✅ Valid                                                                                                  |
| `getCart` (with fragment) | ⚠️ Inline snippet had syntax error; full query in repo uses `CartFields` fragment and is valid at runtime |
| `createCart`              | ✅ Valid                                                                                                  |
| `addCartLines`            | ✅ Valid                                                                                                  |

**Recommendation:** When adding or changing Storefront queries/mutations, run them through the Shopify MCP `validate_graphql_codeblocks` tool (storefront-graphql) before committing.

### Docs alignment

- **Themed store vs custom storefront:** Shopify docs say use Storefront API for headless/custom storefronts when you need a unique frontend; for “make Shopify do the work,” the **online store (theme)** handles collections, products, cart, checkout, account, search, policies. Our setup: main site links to the themed store; Storefront API in `shopify.ts` remains available for optional server-side product data (e.g. meta, redirects) but product pages **redirect to the store**.
- **Tokenless access:** Storefront API supports tokenless access for products, collections, cart, etc., with a complexity limit; we use a storefront access token.

---

## 2. Supabase MCP (list_projects, list_tables)

- **Project:** CoilShieldv2 (active). Used for: auth (profiles, user_roles), contact form backup (`contact_submissions`), newsletter (`newsletter_subscribers`), and generic app tables (orders, order_items, sync_status, etc.).
- **Shopify-specific:** No dedicated “Shopify orders” table. The deprecated sync API previously used Admin API + Supabase; sync is now 410 and account/orders live on the store. `sync_status` and `orders` in Supabase are for non-Shopify flows (e.g. Stripe/other); no active sync from Shopify into Supabase.
- **Conclusion:** Supabase is not used for Shopify identity or order sync; safe to keep for contact/newsletter/auth only.

---

## 3. UCP MCP (v10-ucp: list_capabilities, get_schema, validate_json)

- **Capabilities:** checkout, order, payment, fulfillment (and extensions: discount, buyer_consent). See `list_capabilities`.
- **Codebase:** `src/utils/ucp.ts` – `buildUcpCheckoutCreateFromShopifyCart()` builds a UCP checkout create payload from Shopify cart lines (variant GID as item id); `mapShopifyOrderToUcpOrder()` mapped the **deprecated** sync API order shape to UCP order confirmation; `ucpCheckoutResponseMeta()` returns UCP version and capability.
- **Usage:** Checkout is done on Shopify (store checkout URL). UCP helpers are for future use (e.g. validating payloads or integrating with a UCP-compliant service). No UCP discovery or live checkout calls from the main site today.
- **Recommendation:** If you add a UCP-based flow, use `mcp_v10_ucp_validate_json` with the appropriate schema (e.g. `shopping/checkout_resp`) and `generate_checkout_request` for samples.

---

## 4. Context7 / Webflow / Browser MCP

- **Context7:** Use for up-to-date Storefront API or Hydrogen docs when needed (e.g. `resolve-library-id` + `query-docs` for `@shopify/storefront-api-client`).
- **Webflow:** Not used for Shopify; site is Astro + themed store.
- **Browser:** Use for manual checks (e.g. Nav → Shop/Account, product redirect, cart link) on dev/preview.

---

## 5. Code changes from this recheck

1. **`src/pages/shop/[handle].astro`**
   - Removed dependency on deleted `ShopProductLayout` and `ShopProductDetail`.
   - Product page **always redirects** to the themed store (`/products/{handle}` on `shopBaseUrl`).
   - No in-site product UI; aligns with “themed store for everything commerce.”

2. **GraphQL**
   - Storefront queries in `src/utils/shopify.ts` validated; cart fragment is used correctly in repo (validation failure was on a trimmed inline snippet).

---

## 6. Env and config summary

| Env / config                             | Purpose                                                                                                               |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SHOP_URL`                        | Themed store base (e.g. `https://shop.coil-shield.com`). When set, Nav/sitemap/cart/account/product links point here. |
| `PUBLIC_SHOPIFY_STORE_DOMAIN`            | Storefront/Admin domain (e.g. `store.myshopify.com`). Fallback when `PUBLIC_SHOP_URL` is not set.                     |
| `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Storefront API token (Headless channel). Used by `shopify.ts`.                                                        |
| `SHOPIFY_ADMIN_ACCESS_TOKEN`             | Admin API (only used by deprecated sync; not required for main site).                                                 |
| `shopBaseUrl` / `shopAccountUrl`         | From site config; drive redirects and links.                                                                          |

---

**Last recheck:** 2026-02-08 (Shopify + Supabase + UCP MCPs; product page fix; Storefront GraphQL validation).
