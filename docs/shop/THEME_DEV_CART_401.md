# Theme dev: Cart 401 and how to fix it

When you run the theme locally with **Shopify CLI** (`shopify theme dev`), add-to-cart (and other cart API calls) can return **401 Unauthorized** in the browser. The theme code is correct; the issue is how the dev server targets the store.

## Cause

- The page is served from `http://127.0.0.1:9292` and cart requests go to the same origin (e.g. `POST http://127.0.0.1:9292/cart/add`).
- The local server proxies those requests to your Shopify store. If the CLI isn’t explicitly bound to the right store, the proxy/auth context can be wrong and the store returns 401.

## Fix: run theme dev with `--store`

Always point the CLI at your store by name:

```bash
shopify theme dev --store YOUR_STORE_NAME
```

- **YOUR_STORE_NAME** = the store subdomain (e.g. from `https://your-store.myshopify.com` use `your-store`).
- If you’re not sure, run `shopify theme list` (or check the store URL in the Shopify admin).

This has resolved 401s for many users (see [Shopify Community: Theme Dev 401](https://community.shopify.com/t/shopify-theme-dev-401-api-request-unauthorized-error/303448)).

## If 401 persists

1. **Re-auth:**  
   `shopify logout` then `shopify theme dev --store YOUR_STORE_NAME` and log in again when prompted.

2. **Test cart on the real store:**  
   Use the **preview URL** the CLI prints (e.g. `https://your-store.myshopify.com/?preview_theme_id=…`). That loads your theme on the real store domain, so cart requests go to the store and cookies/session work. Checkout customizations can’t be previewed on `127.0.0.1:9292` anyway; the docs recommend using the store for that.

## Theme-side behavior (no change needed)

The theme uses Liquid routes as intended:

- `layout/theme.liquid`: `window.shopUrl = '{{ request.origin }}'`, `window.routes.cart_add_url = '{{ routes.cart_add_url }}'`, etc.
- On theme dev, `request.origin` is `http://127.0.0.1:9292`, so cart requests correctly target the local server; the fix is making sure that server is correctly connected to your store via `--store`, not changing theme code.

## References

- [Shopify theme dev 401 – Community fix](https://community.shopify.com/t/shopify-theme-dev-401-api-request-unauthorized-error/303448)
- [Shopify CLI 2.x – serve](https://shopify.dev/docs/themes/tools/cli#serve) (theme dev / serve behavior)
- [Shopify CLI: theme dev](https://shopify.dev/docs/themes/tools/cli#theme-dev)
