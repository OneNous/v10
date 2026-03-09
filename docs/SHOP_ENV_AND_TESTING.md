# Shop environment variables and testing

## Environment variables (unchanged)

These are the same as when we set them up. No changes required.

| Variable                                 | Purpose                                                                                                                            |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SHOPIFY_STORE_DOMAIN`            | Store domain (no `https://`). Example: `coilshield-v10.myshopify.com`. Used for Storefront API.                                    |
| `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Storefront API token. From Headless channel or Custom app with Storefront API scope. **Not** the app secret (`shpss_`).            |
| `PUBLIC_SHOP_URL`                        | Optional. When set (e.g. `https://shop.coil-shield.com`), all shop entry links use this. Otherwise falls back to the store domain. |

Defined/used in:

- `src/utils/shopify.ts` — `PUBLIC_SHOPIFY_STORE_DOMAIN`, `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- `src/config/site.ts` — `shopBaseUrl` from `PUBLIC_SHOP_URL` or store domain

## Current behavior

- **`/shop`** — Redirects to `shopBaseUrl/collections/all` (external store).
- **`/shop/[handle]`** — Redirects to `shopBaseUrl/products/{handle}` (external store).

So by default the main site never renders in-site shop or product UI; users are sent to the external store (e.g. `https://shop.coil-shield.com`). If that store is password-protected, you’ll see the password page.

## Testing Shopify integration

Product and collection pages **always redirect** to the themed store (`shopBaseUrl`). There is no in-site product UI on the main site (commerce lives on the store; see `docs/shop/THEMED_STORE_COMMERCE.md`).

To test shopping flows:

- **Option A:** Use the live themed store (e.g. `https://shop.coil-shield.com`) or a staging store URL in `PUBLIC_SHOP_URL`.
- **Option B:** Run the Shopify theme locally (e.g. `shop theme dev`) and set `PUBLIC_SHOP_URL` to your tunnel URL so main-site links point to your local theme.
