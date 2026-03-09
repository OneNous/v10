# Shop reference CSS: Project Wallace + scope script

Use this workflow when you scrape Holstee (or another reference) with **Project Wallace → CSS Scraper** and want to use the result in the shop layout.

## 1. Scrape CSS

1. Open [Project Wallace → CSS Scraper](https://projectwallace.com/css-scraper).
2. Enter the URL to crawl, e.g.:
   - **Shop home:** `https://www.holstee.com/`
   - **Product page:** `https://www.holstee.com/products/reflection-cards-conversation-questions`
3. Optionally enable **Prettify CSS** for easier inspection.
4. Click **Crawl URL**.
5. When done, click **Copy CSS** to copy the combined scraped CSS.

## 2. Update the extract file

- Paste the copied CSS into **`src/styles/shop-reference-extract.css`**.
- You can **replace** the whole file (e.g. when switching from shop home to product-page scrape) or **append** product-only blocks if you keep two scrapes.
- **Optional:** Remove or trim third-party blocks to reduce size (e.g. Judge.me `jdgm-*`, Shopify payment `shopify-payment-button__*`, `accelerated-checkout`). The scope script does not remove these.

## 3. Run the scope script

From the project root:

```bash
npm run scope-shop-reference
```

Or:

```bash
node scripts/scope-shop-reference-css.mjs
```

The script:

- Reads **`src/styles/shop-reference-extract.css`**
- Strips `@font-face` rules (we use our own fonts)
- Scopes `:root` and color-scheme/body rules under **`.shop-layout`**
- Removes global `html` / `*` resets that would affect the rest of the site
- Writes **`src/styles/shop-reference.css`**

## 4. Where it’s used

- **`ShopLayout.astro`** imports `shop-reference.css` (and `shop-theme.css`) for all shop pages.
- **Product pages** use `ShopProductLayout` → `ShopLayout`, so they get the same reference CSS. A product-page scrape adds rules for `.product`, `.product-form__*`, `.sticky-atc-bar`, collapsible tabs, media gallery, variant picker, etc.

## Files

| File                                    | Role                                                                                                |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `src/styles/shop-reference-extract.css` | **Input:** raw scraped CSS (paste from Project Wallace here).                                       |
| `scripts/scope-shop-reference-css.mjs`  | Script that scopes the extract to `.shop-layout` and writes the output.                             |
| `src/styles/shop-reference.css`         | **Output:** scoped reference CSS used by the shop. Do not edit by hand; regenerate with the script. |
| `src/styles/shop-theme.css`             | Our overrides and component styles; loaded after `shop-reference.css`.                              |

## Tips

- **Product page scrape** includes theme base + product sections; it’s a superset of a shop-home scrape. Replacing the extract with a product-page scrape is enough to cover both.
- To **reduce file size**, delete from the extract before running the script: Judge.me (`jdgm-*`), Shopify payment / accelerated-checkout CSS, and duplicate `@font-face` blocks if you already have Inter/Figtree defined elsewhere.
