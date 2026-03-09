# Shop vs Shopify store

**All of this is explained in one place: [SHOPIFY_INTEGRATION.md](./SHOPIFY_INTEGRATION.md).**

- **Our site** (`/shop`, `/shop/[handle]`, `/cart`) = your storefront. Products and cart come from Shopify’s API when configured; checkout link goes to Shopify.
- **Shopify store** (e.g. `your-store.myshopify.com`) = the theme storefront. Separate from this repo unless you run the Shopify app (theme extension) and add blocks in the theme editor.

No “import theme” step for the main site. Just set the two env vars and you’re good.
