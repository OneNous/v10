# Shopify Theme Tests

E2E tests for the CoilShield themed store. Run against the live or preview store – no main site server required.

## Run

```bash
npm run test:theme
```

With a specific store:

```bash
PUBLIC_SHOP_URL=https://your-store.myshopify.com npm run test:theme
```

## What These Tests Validate

- **Cart behavior** – Add to cart from collection and product pages, cart drawer opens, count updates
- **Theme layout** – Header, main content, main site link (when configured)

When tests fail, the assertion messages point to the likely cause (e.g. `product-form.js`, `cart-drawer.liquid`).

## Password-Protected Store

If the store is password-protected, tests skip with a clear message. To run:

- Temporarily disable the password in Shopify Admin, or
- Use a public/staging store URL in `PUBLIC_SHOP_URL`

## Theme Source

Tests use selectors from the CoilShield theme export:

`docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/`

Update `theme-selectors.ts` when the theme structure changes.
