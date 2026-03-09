# CoilShield Admin UI extension

This extension adds a **block** on the **Product details** page in Shopify Admin. Merchants can pin the block to show CoilShield info for each product.

- **Target:** `admin.product-details.block.render`
- **Tech:** Preact, Polaris web components (`s-admin-block`, `s-stack`, `s-text`, `s-paragraph`)

## Develop

From the project root:

```bash
shopify app dev
```

Then open a product in your dev store Admin and add the **CoilShield** block (page settings → Apps → CoilShield).

## Edit

- **UI:** `src/BlockExtension.jsx`
- **Strings:** `locales/en.default.json`
- **Config:** `shopify.extension.toml` (target, handle)
