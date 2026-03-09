# Shopify Tokens and Where They’re Used

Quick reference for “we have all the API tokens” – which env vars are used where in the codebase.

| Env var                                  | Used in                                       | Purpose                                                                                                                                                    |
| ---------------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SHOPIFY_STORE_DOMAIN`            | `site.ts`, `shopify.ts`, `/api/shopify/stats` | Store host for Storefront/Admin API and config (`shopifyStoreUrl`, `shopBaseUrl` when `PUBLIC_SHOP_URL` unset).                                            |
| `PUBLIC_SHOP_URL`                        | `site.ts`                                     | When set, Shop/Cart/Account and product links point to this URL (themed store).                                                                            |
| `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | `shopify.ts`                                  | Storefront API: products, collections, cart, shop info, search, recommendations. Homepage **Featured products** and any server-side product data use this. |
| `SHOPIFY_ADMIN_ACCESS_TOKEN`             | `/api/shopify/stats`                          | Admin GraphQL: shop name and orders count for the **Store snapshot** on `/app`.                                                                            |
| `SHOPIFY_APP_API_SECRET_KEY`             | `shopify-app.ts`                              | When set, `@shopify/shopify-api` can use Admin + Storefront via the library (optional; stats API uses raw fetch + Admin token).                            |

**Summary**

- **Storefront token** → products, cart, featured block on homepage (when store is configured).
- **Admin token** → `/api/shopify/stats` → app page “Store snapshot” (shop name, orders count).
- **Store domain / shop URL** → links, sitemap, contact target, and API base URLs.

See `.env.example` for required/optional and where to get each value.
