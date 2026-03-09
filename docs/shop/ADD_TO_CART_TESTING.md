# Add-to-cart button testing

This doc covers how to verify that **every** add-to-cart button on the themed Shopify store actually adds items to the cart.

---

## 1. E2E tests (automated)

**File:** `tests/shopify-theme/cart.spec.ts`

**Run:**

```bash
npm run test:theme
```

Or: `playwright test --config=playwright.theme.config.ts`

**Store URL:** Uses `PUBLIC_SHOP_URL` or `SHOP_STORE_URL` from the environment, or falls back to `https://shop.coil-shield.com`.

**Behaviour:**

- If the store is **password-protected**, all tests are skipped (you’ll see “5 skipped”). To run them, either:
  - Temporarily remove the store password in Shopify Admin, or
  - Use a public/staging store URL in `PUBLIC_SHOP_URL`, or
  - Add Playwright logic to submit the password form and then run the tests.
- If the store is **public**, the tests:
  1. Load the collection page and check for product cards.
  2. Click the first inline “Add to cart” and assert the cart drawer opens or count increases.
  3. Click “Choose options” (if present), then “Add to cart” in the quick-add modal, and assert the cart updates.
  4. Open a product page, click “Add to cart”, and assert the cart updates.
  5. Click the cart icon and assert the cart drawer opens.

---

## 2. Manual test checklist

Use this when the store is behind a password or you want to verify by hand.

**Store base URL:** Your theme’s store (e.g. `https://shop.coil-shield.com`).

| #   | Location                                         | Action                                                                                | Pass criteria                                                         |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 1   | **Collection page** – single-variant product     | Click **Add to cart** on a product card                                               | Cart drawer opens and shows the line item (or cart count increases).  |
| 2   | **Collection page** – multi-variant product      | Click **Choose options** → select options if any → click **Add to cart** in the modal | Cart drawer opens and shows the line item.                            |
| 3   | **Product page**                                 | Choose variant if needed → click **Add to cart**                                      | Cart drawer opens and shows the line item.                            |
| 4   | **Featured product** (if used on homepage/index) | Click **Add to cart** in the featured product block                                   | Cart drawer opens and shows the line item.                            |
| 5   | **Featured collection** (if used)                | Click **Add to cart** on any product card in the section                              | Same as (1) or (2) depending on single/multi-variant.                 |
| 6   | **Cart icon**                                    | Click the header cart icon                                                            | Cart drawer opens and shows current cart state (empty or with items). |

**Notes:**

- If the cart drawer doesn’t open, check that theme setting **Cart type** is “Drawer” (not “Page”).
- If a button does nothing, check the browser console for JS errors and that `product-form.js` (and theme scripts) load on that page.
- Theme fixes for add-to-cart robustness are in the theme export under `docs/shop/theme_export__shop-coil-shield-com-taste__.../assets/product-form.js`; deploy that file to your live theme for the same behaviour on the store.

---

## 3. Entry points in the theme

| Entry point                    | Theme file(s)                                                  | Script                                                              |
| ------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------------------- |
| Product page – main add button | `snippets/buy-buttons.liquid`, `sections/main-product.liquid`  | `product-form.js`                                                   |
| Collection – inline add        | `snippets/card-product.liquid` (`<product-form>`)              | `product-form.js` (loaded by `main-collection-product-grid.liquid`) |
| Collection – quick-add modal   | `snippets/card-product.liquid` (modal) + `assets/quick-add.js` | Injected product form uses same `product-form.js`                   |
| Featured product               | `sections/featured-product.liquid` + buy-buttons               | `product-form.js`                                                   |
| Featured collection            | `sections/featured-collection.liquid` + card-product           | `product-form.js`                                                   |

All of these use the `<product-form>` custom element and the same `product-form.js` logic (with fallbacks so native form submit still adds to cart if JS fails).
