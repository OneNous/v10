# Shopify integration (one place)

The site has **one** Shopify integration. Everything below is how it works.

---

## What’s on our site vs Shopify

| Thing                                | Where it lives                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| **Shop page** (`/shop`)              | Our site. Lists products from Shopify (or static data if Shopify isn’t set up).                |
| **Product pages** (`/shop/[handle]`) | Our site. Product details from Shopify or static fallback.                                     |
| **Cart** (`/cart`)                   | Our site. Cart is managed via Shopify Storefront API; line items and totals come from Shopify. |
| **Checkout**                         | **Shopify.** User clicks “Checkout” and is sent to Shopify’s checkout URL.                     |

So: browse and cart stay on our site; only **checkout** happens on Shopify.

**Important:** The storefront never links to the themed Shopify store (store home, collections, or themed cart URL). Checkout is the only Shopify-hosted step; all "Checkout" and "Buy now" actions use the Storefront API cart and redirect to the API `cart.checkoutUrl` (or `getCheckoutUrlWithPrefill`) only.

---

## Setup (env vars)

Add these to `.env` (see `.env.example` for a template):

```env
# Store domain (no https://). Example: coilshield-v10.myshopify.com
PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com

# Storefront API token (Public). Used for shop/cart on this site.
PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_token_here
```

**Where to get the tokens**

Many stores no longer show a “Develop apps” / custom app list. Instead you see **“Build apps in Dev Dashboard”** and no API credentials in the store. Use the script below to create a Storefront token from an Admin API token.

**If your store only shows “Build apps in Dev Dashboard” (no custom app list)**

1. You need an **Admin API access token** for the store. Get it from your **v10.2 app**:
   - **Partners** (partners.shopify.com) → **Apps** → open **v10.2** → **API credentials** (or app config). If the app is installed on your dev store, some setups show a token for that store; copy it.
   - Or run `shopify app dev`, install the app on the store, then in your app’s server code you have the session with the token (you can temporarily log or display it once for dev).
2. In **Partners**, ensure the v10.2 app has **Storefront API** (or unauthenticated storefront) access if you want this app to create the token. Otherwise the script may need to be run with an Admin token from an app that has that scope.
3. In the project root, set env and run the script (Windows example):
   ```bash
   set PUBLIC_SHOPIFY_STORE_DOMAIN=coilshield-v10.myshopify.com
   set SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_xxxxxxxxxxxx
   node scripts/shopify-create-storefront-token.mjs
   ```
4. The script prints a line like `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=...`. Add that to your `.env`.
5. Keep `PUBLIC_SHOPIFY_STORE_DOMAIN=coilshield-v10.myshopify.com` in `.env` as well.

**If your store still has “Develop apps”**

1. **Shopify Admin** (your store) → **Settings** → **Apps and sales channels** → **Develop apps** → **Create an app** → **Create app manually**.
2. Name it (e.g. “CoilShield Storefront”) → **Create app** → **Configuration** → enable **Storefront API access** → **Install app** → copy **Storefront API access token** into `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` in `.env`.

- **Storefront API** = product list, product by handle, cart create/add/update/remove, checkout URL (shop/cart on this site).
- **Admin API** = optional; for server-only use (orders, customers). Not needed for the basic shop/cart/checkout flow.
- No “import theme” step. The theme is on Shopify; our site is a custom storefront that talks to Shopify via the Storefront API.

---

## Web Crawl Authentication (optional)

Shopify can issue **Web Crawl Authentication** credentials (Name, Domain, Signature, Signature-Input, Signature-Agent, Expires). These are used when Shopify's crawler needs to access your storefront with authentication (e.g. for SEO or bot allowlisting).

**What to do with them**

- **Store domain**: Use the same as `PUBLIC_SHOPIFY_STORE_DOMAIN` (e.g. `coil-shield.myshopify.com`).
- **Secrets**: Put the **Signature** and **Signature-Input** (and optional key id) in `.env` only — see optional vars in `.env.example` under "Web Crawl Authentication". Never commit these.
- **Code**: This project does **not** currently verify crawl signatures. If you add a route or middleware that must accept only Shopify's crawler, you would validate the `Signature` and `Signature-Input` headers (e.g. using the key id and expiry from Signature-Input) and allow the request only when valid.

---

## When Shopify is not configured

- **Shop page:** Shows static/demo products from `src/data/products.ts`. A small notice can say “Demo products. Configure Shopify to sell.”
- **Product pages:** Same static data and descriptions.
- **Add to cart:** Buttons only work when Shopify is configured and the product has real Shopify variant IDs. Otherwise we show “View product” or “Choose options” (no cart API call).
- **Cart page:** Shows “Shopify is not configured. Add env vars to enable cart and checkout.”

---

## Flow (when Shopify is configured)

1. **Shop** – We call the Storefront API, get products, show them in our grid. Links go to `/shop/[handle]`.
2. **Product page** – We fetch that product by handle from Shopify (or static fallback). “Add to cart” sends the Shopify variant GID to the cart API.
3. **Cart** – We create/get a cart by ID (stored in `localStorage`), add/update/remove lines via the Storefront API, show line items and total. “Checkout” is a link to `cart.checkoutUrl` (Shopify hosted checkout).
4. **Checkout** – User pays on Shopify; order appears in Shopify Admin.

---

## @shopify/shopify-api (Admin + Storefront) – fallback only

The site **prefers raw fetch** (`shopify.ts`) for Storefront API when `PUBLIC_SHOPIFY_STORE_DOMAIN` + `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` are set. This uses the standard Storefront API with `X-Shopify-Storefront-Access-Token` and works with Headless channel or Custom app tokens.

When `SHOPIFY_APP_API_SECRET_KEY` is set but raw fetch is not configured, the site falls back to `@shopify/shopify-api` for Storefront. Note: this can return 403 for Partners apps (v10.2) because it uses `isCustomStoreApp` mode. For Admin API (orders, customers), `shopify-app` is used when configured.

## Files that matter

| File                            | Role                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------- |
| `src/utils/shopify-app.ts`      | Admin + Storefront via @shopify/shopify-api (server-only).                            |
| `src/utils/shopify.ts`          | Storefront API: products (fallback), cart create/get/add/update/remove, checkout URL. |
| `src/pages/shop.astro`          | Redirects to external store (PUBLIC_SHOP_URL) or collections/all.                     |
| `src/pages/shop/[handle].astro` | Redirects to external store product page.                                             |
| `src/pages/api/shopify/sync.ts` | Admin API: orders, customer (deprecated when using themed store).                     |
| `src/pages/cart.astro`          | Redirects to external store cart.                                                     |

---

## Shopify app (separate)

The **Shopify app** (theme extension, admin block) is a different project under `extensions/` and `shopify.app.toml`. It’s for:

- Theme app extension (e.g. CoilShield block/embed on the **Shopify** store theme).
- Admin UI extension (e.g. product block in Shopify Admin).

That app does **not** drive the main site’s shop/cart; the main site uses the **Storefront API** and the two env vars above.

---

## No links to the themed Shopify store

The storefront **never** links to the Shopify store domain (store home, collections, or direct `/cart/{variant}:{qty}` URLs). Checkout is the **only** Shopify-hosted step and uses the API `cart.checkoutUrl` exclusively. All browsing, product pages, and cart management happen on our site.

- `getShopifyStoreUrl()` and `getShopifyCheckoutUrl()` in `shopify.ts` exist as low-level helpers but are **not used** for any user-facing link.
- "Checkout" and "Buy now" buttons always redirect to `cart.checkoutUrl` returned by the Storefront API (via `getCheckoutUrlWithPrefill()`).
- Express payment options (Shop Pay, Apple Pay, Google Pay) appear on the Shopify-hosted checkout page — not on our site.

---

## Express checkout (Buy now)

Products on the shop page and product detail pages have two action buttons:

1. **Add to cart** — adds the item to the Shopify cart; cart drawer opens.
2. **Buy now** — adds the item to the cart **and** immediately redirects to Shopify checkout (via `getCheckoutUrlWithPrefill()`).

Both use the existing `data-cart-add` attribute system. "Buy now" additionally has `data-cart-buy-now`. No new script logic was required — `shopify-cart.ts` already handled this pattern.

---

## Customer authentication (Shopify-only)

User login, checkout pre-fill, and order history use Shopify exclusively. No Supabase is required for shop users.

### Flow

1. User signs in at `/auth/shopify-sign-in` with email + password.
2. `POST /api/shopify/customer-login` calls `customerAccessTokenCreate` on the Storefront API.
3. On success, the customer access token is stored in an `httpOnly` `Secure` cookie (`shopify_customer_token`).
4. When the user checks out (Checkout or Buy now), the cart script fetches `GET /api/shopify/customer-token` to retrieve the token, then passes it to `getCheckoutUrlWithPrefill({ customerAccessToken })` so Shopify pre-fills the customer's details.
5. `/account` reads the cookie server-side; if valid, shows Shopify customer info and orders.
6. Sign-out calls `POST /api/shopify/customer-logout`, which clears the cookie and revokes the token.

### API routes

| Route                          | Method | Purpose                                       |
| ------------------------------ | ------ | --------------------------------------------- |
| `/api/shopify/customer-login`  | POST   | Authenticate, set cookie                      |
| `/api/shopify/customer-token`  | GET    | Return token from cookie (for client prefill) |
| `/api/shopify/customer-logout` | POST   | Clear cookie, revoke token                    |

### Required Storefront API scopes

The Storefront API token (`PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN`) must have `unauthenticated_read_customers` and `unauthenticated_write_customers` access for customer login to work.

---

## Segment tabs (shop page layout)

The shop page uses a tabbed layout with four segments: **Residential**, **Commercial**, **Industrial**, **Ductless**. One segment is visible at a time. Tabs use a pill / segment-control design.

Configuration: `src/config/segments.ts`
Component: `src/components/shop/ShopSegmentTabs.astro`

The `?segment=` query parameter selects the initial tab and is updated on tab change via `history.replaceState`.

---

## JSON-LD structured data

- **Shop page** (`/shop`): `ItemList` schema with one `ListItem` per product.
- **Product detail** (`/shop/[handle]`): `Product` schema with `AggregateOffer`.

---

## Summary

- **One integration:** Storefront API + two env vars.
- **One flow:** Shop and product pages and cart on our site; checkout on Shopify.
- **No themed store links:** The storefront never links to the Shopify store domain; checkout is the only Shopify-hosted step via API `checkoutUrl`.
- **One doc:** This file. No "shop vs store" confusion: our `/shop` and `/cart` are the storefront; Shopify is the backend and checkout.
