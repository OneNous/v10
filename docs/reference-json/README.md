# Reference JSON – Shopify REST / Holstee-style specs

This folder documents the JSON shapes used to rebuild the shop as a **single collection page** (Holstee-style).

## Sources

- **Collection**: `https://www.holstee.com/collections/all/products.json?limit=250`
- **Product (poster)**: `https://www.holstee.com/products/holstee-manifesto-poster.json`
- **Product (sweatshirt)**: `https://www.holstee.com/products/holstee-manifesto-sweatshirt.json`

## Scraping JSON from HTML

Product/collection pages often embed JSON in the HTML (e.g. `application/ld+json` for SEO, or `application/json` for app state). To extract it from a saved HTML snippet or fetched page:

```ts
import {
  extractJsonFromHtml,
  extractLdJsonFromHtml,
} from "@utils/extract-json-from-html";

const html = `...`; // full HTML string

// All parsed blocks (ld+json and application/json)
const { blocks, parseErrors } = extractJsonFromHtml(html);

// Only schema.org / ld+json (Product, ItemList, etc.)
const ldJson = extractLdJsonFromHtml(html);
```

- **`extractJsonFromHtml(html)`** – returns `{ blocks: ExtractedJsonBlock[], parseErrors }`. Each block has `data`, `type`, and optional `id` from the script tag.
- **`extractLdJsonFromHtml(html)`** – returns `unknown[]` of parsed ld+json objects.
- **`extractAppJsonFromHtml(html)`** – returns only blocks with `type="application/json"`.

Script tags must have `type="application/ld+json"` or `type="application/json"`; others are ignored.

### One-off extraction from a saved HTML file

From this folder you can run the standalone script (no TS path aliases):

1. Save the full page HTML (e.g. from Holstee `/collections/all`) to a file, e.g. `holstee-collection-all.html`.
2. Run:
   ```bash
   node docs/reference-json/extract-from-html.mjs docs/reference-json/holstee-collection-all.html docs/reference-json/extracted-holstee-collection.json
   ```
3. Output is written to `extracted-holstee-collection.json` with `{ blocks, parseErrors }`. Omit the output path to print JSON to stdout.

## Types

TypeScript types for these shapes live in **`src/types/shopify-rest.ts`**:

- `ShopifyRestCollectionResponse` – `{ products: ShopifyRestProduct[] }`
- `ShopifyRestProductResponse` – `{ product: ShopifyRestProduct }`
- `ShopifyRestProduct` – id, title, body_html, handle, variants[], options[], images[], image
- `ShopifyRestVariant` – id, title, price, compare_at_price, option1/2/3, available, featured_image
- `ShopifyRestImage` – id, src, position, variant_ids
- `ShopifyRestOption` – name, position, values[]

## Collection page layout (Holstee)

- Breadcrumb: Home > Collection: Shop All [X] Products
- Title: "Collection: Shop All [X] Products"
- Toolbar: "[N] products" + Sort (Featured, Best selling, Alphabetically A–Z/Z–A, Price low–high/high–low, Date)
- Grid of product cards: image, title, Regular price / Sale price, "Add to cart" or "Choose options"

## Product card behavior

- **Single variant**: show "Add to cart" (when variant has Shopify GID) or "View product"
- **Multiple variants**: show "Choose options" linking to product page
