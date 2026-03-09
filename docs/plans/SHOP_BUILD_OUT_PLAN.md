# Shop Build-Out Plan | CoilShield

## Overview

Plan to fully build out the CoilShield shop experience with **Sacrificial Anodes** (3 product lines, 9 size variants) and **ICCP Device**. Covers product data, payment integration (Stripe IDs provided), UI components, and UX flows.

---

## 1. Product Catalog

### 1.1 Products

| Product Line          | Description                                                      | Variants                   | Notes                         |
| --------------------- | ---------------------------------------------------------------- | -------------------------- | ----------------------------- |
| **Minisplit Anode**   | Passive cathodic protection for minisplit/ductless systems.      | 3 sizes (3/8", 1/2", 5/8") | Coil diameter determines size |
| **Residential Anode** | Passive protection for residential HVAC coils.                   | 3 sizes (5/8", 3/4", 7/8") | Coil diameter determines size |
| **Commercial Anode**  | Passive protection for commercial HVAC systems.                  | 3 sizes (3/4", 1", 1 1/8") | Coil diameter determines size |
| **ICCP Device**       | Active protection with adjustable current, real-time monitoring. | 1 variant                  | Professional-grade            |

### 1.2 Sacrificial Anode – 9 Variants (By Product Line)

**Minisplit Anode** (3 variants):
| Variant | Title | Size |
|---------|-------|------|
| 1 | CoilShield™ Minisplit Anode 3/8" | 3/8" |
| 2 | CoilShield™ Minisplit Anode 1/2" | 1/2" |
| 3 | CoilShield™ Minisplit Anode 5/8" | 5/8" |

**Residential Anode** (3 variants):
| Variant | Title | Size |
|---------|-------|------|
| 1 | CoilShield™ Residential Anode 5/8" | 5/8" |
| 2 | CoilShield™ Residential Anode 3/4" | 3/4" |
| 3 | CoilShield™ Residential Anode 7/8" | 7/8" |

**Commercial Anode** (3 variants):
| Variant | Title | Size |
|---------|-------|------|
| 1 | CoilShield™ Commercial Anode 3/4" | 3/4" |
| 2 | CoilShield™ Commercial Anode 1" | 1" |
| 3 | CoilShield™ Commercial Anode 1 1/8" | 1 1/8" |

**Note:** Price IDs (Stripe format) are available per variant; omit from public docs.

### 1.3 ICCP Device

- Single variant (or add future configs as needed)
- Price, image, description

---

## 2. Data & Content Strategy

### 2.1 Static Data (`src/data/products.ts`)

Update `products.ts` to support full variant structure:

```typescript
interface ProductVariant {
  id: string;
  title: string; // e.g. "Small", "Medium"
  size?: string; // e.g. "< 2 ton", "2-5 ton"
  price: string;
  compareAtPrice?: string;
  availableForSale: boolean;
  shopifyVariantId?: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  descriptionHtml?: string;
  price: string; // "From $X" when multiple variants
  compareAtPrice?: string;
  imageUrl: string;
  images?: Array<{ url: string; altText?: string }>;
  href: string; // /shop/minisplit-anode, /shop/residential-anode, etc.
  features: string[];
  badge?: string;
  popular?: boolean;
  availableForSale: boolean;
  variants: ProductVariant[];
  shopifyId?: string;
  shopifyHandle?: string;
}
```

### 2.2 Payment Integration

**Stripe** (price IDs provided per variant – use server-side, do not expose in client):

- Minisplit: 3/8", 1/2", 5/8"
- Residential: 5/8", 3/4", 7/8"
- Commercial: 3/4", 1", 1 1/8"

**Shopify** (if using instead of or alongside Stripe):

1. Create products:
   - `minisplit-anode` with 3 variants (3/8", 1/2", 5/8")
   - `residential-anode` with 3 variants (5/8", 3/4", 7/8")
   - `commercial-anode` with 3 variants (3/4", 1", 1 1/8")
   - `iccp-device` with 1 variant
2. Add product images (per product and per variant if needed)
3. Configure Storefront API access
4. Ensure `PUBLIC_SHOPIFY_STORE_DOMAIN` and `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` in `.env`

### 2.3 Fallback Without Shopify

- Use static `products.ts` as fallback
- Product detail pages read from static data when Shopify is not configured
- Cart uses Shopify Storefront API; without it, “Add to Cart” can link to contact/quote form

---

## 3. Page Structure

### 3.1 Shop Home (`/shop`)

| Element       | Status                   | Work Required                                        |
| ------------- | ------------------------ | ---------------------------------------------------- |
| Hero / Intro  | Exists (MainCollection)  | Optional: add short hero copy                        |
| Product Grid  | Exists                   | Ensure correct links to `/shop/[handle]`             |
| Product Cards | Exists                   | Show “From $X” when multiple variants; Quick Add     |
| Filtering     | Partial                  | Add filter by product type (Anode vs ICCP)           |
| Sorting       | Exists (ShopProductGrid) | MainCollection uses ProductGrid – add sort if needed |
| Empty State   | Exists                   | ✓                                                    |

**Changes:**

- Set `product.href` to `/shop/{handle}` for Astro product pages (not Shopify URL) when running Astro-first
- Or keep Shopify URLs if all traffic goes to Shopify store
- Add product type filter (Minisplit | Residential | Commercial | ICCP | All)

### 3.2 Product Detail (`/shop/[handle]`)

| Element                  | Status                     | Work Required                                                |
| ------------------------ | -------------------------- | ------------------------------------------------------------ |
| Layout (image + content) | Exists (ShopProductDetail) | ✓                                                            |
| Image Gallery            | Basic                      | Add thumbnails, zoom, variant images                         |
| Title & Description      | Exists                     | ✓                                                            |
| Price                    | Exists                     | Handle variant price updates                                 |
| Variant Selector         | Basic (select)             | **Enhance for Anode sizes** – radio/buttons, size guide link |
| Add to Cart              | Exists                     | Ensure variant ID is correct                                 |
| Features List            | Missing                    | Add from solution page content                               |
| CTA to Solution          | Missing                    | “Learn more” link to `/solutions/sacrificial-anode`          |

**Anode – Variant UX:**

- Size selector (e.g. 3/8", 1/2", 5/8" for Minisplit) as buttons or radios
- Show coil compatibility per size
- Optional: “Which size do I need?” → size guide modal or page
- Update price when variant changes

**ICCP Device:**

- Single “Add to Cart” if one variant
- Or variant dropdown if multiple configs

### 3.3 Cart (`/cart`)

| Element              | Status                   | Work Required                                |
| -------------------- | ------------------------ | -------------------------------------------- |
| Cart Container       | Exists                   | ✓                                            |
| Line Items (Shopify) | Exists (shopify-cart.ts) | ✓                                            |
| Qty +/-              | Exists                   | ✓                                            |
| Remove               | Exists                   | ✓                                            |
| Summary & Checkout   | Exists                   | ✓                                            |
| Empty State          | Exists                   | ✓                                            |
| Cart Init (client)   | Exists                   | Ensure `initShopifyCartUI` runs on cart page |

**Enhancements:**

- Show variant title (e.g. “Sacrificial Anode – Medium”) in line items
- Optional: Cart drawer for quick add (slide-out from nav)

---

## 4. Component Updates

### 4.1 ProductCardBlock / ProductGrid

- **Price:** Show `From $X` when product has multiple variants with different prices
- **Link:** Use `/shop/{handle}` for Astro product pages
- **Quick Add:** Add variant selector in quick-add flow or require “View product” for multi-variant

### 4.2 ShopProductDetail

- [ ] Variant selector UI for Anode products (size buttons, not just select)
- [ ] Size guide section or link
- [ ] Per-variant images
- [ ] Price update on variant change
- [ ] Features block (from solution content)
- [ ] “Learn more” link to solution page
- [ ] Meta / structured data for product

### 4.3 ProductCardGalleryBlock

- Support multiple images
- Optional: variant-specific images when variant changes

---

## 5. Shopify Integration

### 5.1 Current State

- `src/utils/shopify.ts` – Storefront API client
- `src/scripts/shopify-cart.ts` – Cart create/add/update/remove, count display
- GraphQL queries for products and product by handle
- Variants supported in API responses

### 5.2 Work Required

- [ ] Ensure Shopify product handles: `sacrificial-anode`, `iccp-device`
- [ ] Ensure 4 variants for Sacrificial Anode in Shopify admin
- [ ] Test `getShopifyProductByHandle` and `getShopifyProducts` with real data
- [ ] Map Shopify variant IDs to Add to Cart correctly
- [ ] Handle “Shopify not configured” – hide Add to Cart or show “Contact for quote”

---

## 6. Routing & Links

### 6.1 Product Links

| Source                   | Link Target                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| Nav “Shop”               | `/shop`                                                                                              |
| Shop grid card           | `/shop/minisplit-anode`, `/shop/residential-anode`, `/shop/commercial-anode`, or `/shop/iccp-device` |
| Solution page CTA        | `/shop/minisplit-anode`, `/shop/residential-anode`, `/shop/commercial-anode`, or `/shop/iccp-device` |
| Cart “Continue shopping” | `/shop`                                                                                              |

### 6.2 Static Paths

`getStaticPaths` in `/shop/[handle].astro` generates:

- `/shop/minisplit-anode`
- `/shop/residential-anode`
- `/shop/commercial-anode`
- `/shop/iccp-device`

From `products.ts` when Shopify is not configured; from Shopify when configured.

---

## 7. Size Guide (Anode)

### 7.1 Content

Create a size guide for Sacrificial Anode:

- Table: Size | Coil Tonnage | Dimensions | Use Case
- “How to measure” or “How to choose” short guide
- Link from product detail variant section

### 7.2 Implementation

- Option A: Section in `ShopProductDetail` (collapsible)
- Option B: Modal triggered by “Which size?” link
- Option C: Dedicated `/resources/anode-size-guide` page

---

## 8. Task Checklist (Phased)

### Phase 1: Data & Core Pages

- [ ] Update `src/data/products.ts` with 3 anode product lines (Minisplit, Residential, Commercial) + ICCP
- [ ] Add 9 anode variants with correct titles (Minisplit: 3/8", 1/2", 5/8"; Residential: 5/8", 3/4", 7/8"; Commercial: 3/4", 1", 1 1/8")
- [ ] Map Stripe price IDs server-side (do not expose in client)
- [ ] Confirm product hrefs: `/shop/minisplit-anode`, `/shop/residential-anode`, `/shop/commercial-anode`, `/shop/iccp-device`
- [ ] Test `/shop` and all product detail pages with static data

### Phase 2: Product Detail UX

- [ ] Replace variant `<select>` with size button/radio UI for Anode
- [ ] Add size guide content and link/modal
- [ ] Add features list to product detail
- [ ] Add “Learn more” link to solution pages
- [ ] Ensure variant change updates price and Add to Cart `data-variant-id`

### Phase 3: Shopify (if used)

- [ ] Create products and variants in Shopify admin
- [ ] Configure env vars and verify API access
- [ ] Test full flow: grid → detail → add to cart → cart → checkout
- [ ] Handle Shopify unconfigured state (fallback UI)

### Phase 4: Polish

- [ ] Product grid: show “From $X” for multi-variant products
- [ ] Optional: product type filter on shop page
- [ ] Optional: cart drawer for quick add
- [ ] Image gallery improvements (thumbnails, zoom)
- [ ] SEO: product schema, meta tags, sitemap

---

## 9. File Reference

| File                                                | Purpose                  |
| --------------------------------------------------- | ------------------------ |
| `src/data/products.ts`                              | Static product catalog   |
| `src/pages/shop.astro`                              | Shop home                |
| `src/pages/shop/[handle].astro`                     | Product detail (dynamic) |
| `src/pages/cart.astro`                              | Cart page                |
| `src/components/shop/MainCollection.astro`          | Shop layout              |
| `src/components/shop/ProductGrid.astro`             | Product grid             |
| `src/components/shop/blocks/ProductCardBlock.astro` | Product card             |
| `src/components/shop/ShopProductDetail.astro`       | Product detail layout    |
| `src/utils/shopify.ts`                              | Shopify API client       |
| `src/scripts/shopify-cart.ts`                       | Cart UI logic            |

---

## 10. Open Questions

1. **Pricing:** Final display prices per variant (Stripe price IDs are for backend only)?
2. **Shopify vs Stripe:** Use Stripe Checkout (price IDs provided), Shopify, or both?
3. **Images:** Do variants need different images, or one set per product line?
4. **Size guide:** Modal vs inline vs separate page for lineset diameter sizing?

---

_Last updated: 2025-02-07_
