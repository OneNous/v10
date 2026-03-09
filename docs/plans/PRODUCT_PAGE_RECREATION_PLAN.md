# Recreate Product Detail Page (Reference Screenshot)

Plan to align the CoilShield product detail page with the Holstee-style reference: same shop header, breadcrumb, two-column hero (gallery left; info right with rating, badge, variant label/In Stock, in-column accordions), reviews section with summary + list layout, and related products with badges and sale pricing.

---

## Reference vs current

| Area                 | Reference (screenshot)                                                                                                                                                                                                                                                                     | Current                                                                                                                                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Header**           | Same as main shop: dark teal bar, logo center, nav + search/cart                                                                                                                                                                                                                           | Uses ShopProductLayout → ShopLayout → site Nav. Once ShopHeader is used in ShopLayout (main shop plan), product page gets it automatically.                                                                                                                                                                   |
| **Breadcrumb**       | "Shop / Journal / Reflect & Reset Journal" (slash separator, category)                                                                                                                                                                                                                     | ProductPageBreadcrumb: "Home › Shop › Product Title" (›, no category).                                                                                                                                                                                                                                        |
| **Hero – gallery**   | Main image, prev/next arrows, thumbnail row with highlighted border; optional "Explore More Products" badge                                                                                                                                                                                | ProductGallery: main image, arrows, thumbnails; no highlighted border on selected thumb; no badge.                                                                                                                                                                                                            |
| **Hero – info**      | Stars + "5.0 (4 Reviews)" → green "BEST SELLER" badge → title → description + bullets → price → variant: label "Edition Color", value + swatch, "In Stock" → quantity (- 1 +) → ADD TO CART → Wishlist, Share → accordions: "What's in it", "Why & How", "Read This", "Shipping & Returns" | ProductInfo: reviewSummary + statusBadge, title, subtitle, price, description, bullets, quantity, variant &lt;select&gt; (no label, no swatch, no "In Stock"), Add to Cart + Buy Now, shipping. **Missing:** star rating UI, variant label + In Stock, Wishlist/Share, **accordions inside the info column**. |
| **Reviews**          | "Customer Reviews"; "4.8 out of 5 stars"; "350 total reviews"; star breakdown bars; list of reviews; pagination (1,2,3)                                                                                                                                                                    | ReviewsSection: placeholder. No star display or pagination.                                                                                                                                                                                                                                                   |
| **FAQ / accordions** | In the **right column** below CTA                                                                                                                                                                                                                                                          | FAQAccordion: separate **section below** hero.                                                                                                                                                                                                                                                                |
| **Related products** | 4 cards; badges (NEW, BEST SELLER, SALE); one card with strikethrough + sale price                                                                                                                                                                                                         | RelatedProducts + ProductCard: no badge or compareAtPrice.                                                                                                                                                                                                                                                    |

---

## 1. Header

Product page uses ShopProductLayout → ShopLayout. No product-page-specific change: once the **main shop plan** is done (ShopHeader in ShopLayout), the product page will use the same header.

---

## 2. Breadcrumb

- In **ProductPageBreadcrumb.astro**, support a **slash** separator (" / ") to match reference; keep optional `collectionLabel` / `collectionHref` for the middle segment.
- In **shop/[handle].astro**, pass e.g. `collectionLabel="Shop"`, `collectionHref="/shop"` so breadcrumb is "Home / Shop / Product Title".

---

## 3. Product gallery

- **Thumbnail selected state:** In **ProductGallery.astro**, add a visible selected state for the thumbnail matching the main image (e.g. `border-[#2F5D50]` or `ring-2`). Sync selected index when main image changes (thumb click and arrow nav). Script in [handle].astro already switches main image; add class or data-selected for the active thumb.
- Optional: "Explore More Products" badge/link on the gallery.

---

## 4. Product info column (right)

**4.1 Order**  
Ensure **reviewSummary** (rating text) is first, then **statusBadge**.

**4.2 Star rating**  
Add optional star display in ProductInfo when `rating` and `ratingCount` are passed (e.g. 5 stars + "X.X (N Reviews)").

**4.3 Variant: label, "In Stock"**

- Add a **label** above the variant select (e.g. "Edition" or prop `variantLabel`).
- Show **"In Stock"** or "Out of Stock" next to the selector from `primaryVariant.availableForSale`.
- Optional later: color swatches for color variants.

**4.4 Wishlist and Share**  
Optional row below ADD TO CART: "Add to Wishlist", "Share" (Web Share or copy link).

**4.5 Accordions inside the info column**

- Add an optional **product-detail accordions** block **inside** ProductInfo (below CTA and shipping text). Same accordion UI as FAQAccordion.
- In **productDetailBlocks.ts**, add product-detail accordion entries (e.g. "What's in it", "Shipping & Returns") and a getter. Pass into ProductInfo as e.g. `accordionItems`.
- In **shop/[handle].astro**, pass these items into ProductInfo. Optionally reduce or hide the standalone FAQ section below to avoid duplication.

---

## 5. Reviews section

- **ReviewsSection.astro:** Match reference **layout** even as placeholder: "Customer Reviews" heading; left: overall rating text + **star breakdown bars** (5 bars); right: "Recent reviews" list area; **pagination** (1, 2, 3 + arrows, disabled or fake). When you integrate Judge.me (or similar), keep this layout and feed real data.

---

## 6. Related products: badges and sale price

- **ProductCard.astro:** Add optional `badge?: string` and `compareAtPrice?: string`. Render badge on image (top-left); when `compareAtPrice` is set, show original struck through and main `price` as sale price.
- **RelatedProducts.astro:** Pass `badge` and `compareAtPrice` from recommendations or static list into ProductCard. Ensure ProductRecommendations (if used) returns compare_at_price and a badge source where applicable.

---

## 7. Section order and divider

- Add a **light horizontal divider** (e.g. `border-t border-[#E5E0D8]`) before the Reviews section to match the reference.

---

## File change summary

| File                        | Change                                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| ProductPageBreadcrumb.astro | Slash separator; use collection segment.                                                                                 |
| ProductGallery.astro        | Selected state for active thumbnail; sync with main image and arrows.                                                    |
| ProductInfo.astro           | Rating before badge; optional stars; variant label + "In Stock"; optional Wishlist/Share; optional in-column accordions. |
| productDetailBlocks.ts      | Product-detail accordion entries + getter.                                                                               |
| shop/[handle].astro         | Pass accordion items, breadcrumb collection, rating when available; divider above Reviews.                               |
| ReviewsSection.astro        | Reference layout: summary + star bars + list + pagination (placeholder or wired).                                        |
| ProductCard.astro           | Optional `badge` and `compareAtPrice`.                                                                                   |
| RelatedProducts.astro       | Pass badge and compareAtPrice to ProductCard.                                                                            |

---

## Dependencies

- **Header:** Matches reference after the main shop page plan (ShopHeader in ShopLayout).
- **Reviews:** Layout can be placeholder; real data needs Judge.me or similar.

Run `npm run check` after changes; manually verify a product URL (e.g. `/shop/residential-anode`).
