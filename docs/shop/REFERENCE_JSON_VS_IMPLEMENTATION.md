# Reference JSON (Holstee) vs Our Shop & Product Implementation

This document compares the **open-source-home-json.txt** (Holstee collection/shop page) and **open-source-prodcut-json.txt** (Holstee product page) audit outputs to our implementation in `src/pages/shop.astro`, `src/pages/shop/[handle].astro`, and related components.

---

## 1. Shop / Collection Page

| Area                          | Reference (Holstee `/collections/all`)                                   | Our implementation (`/shop`)                                                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **SEO title**                 | "Shop All Holstee Products" (25 chars; warning: may be too short)        | "Shop \| CoilShield Protection Systems"                                                                                                                            |
| **Meta description**          | "A collection of every Holstee product."                                 | "Shop CoilShield cathodic protection systems for HVAC coil corrosion prevention. Residential, commercial, and industrial solutions with free shipping."            |
| **Canonical**                 | `https://www.holstee.com/collections/all`                                | Set via `ShopLayout` from `Astro.url.pathname` + `siteConfig.url`                                                                                                  |
| **Viewport / charset**        | width=device-width, initial-scale=1; utf-8                               | Same in `ShopLayout`                                                                                                                                               |
| **Open Graph**                | type: website, title, description, image (1200×630), url, siteName       | type: website, title, description, og:image (site default), url, og:site_name                                                                                      |
| **Twitter**                   | summary_large_image, title, description (image null in audit)            | title, description, twitter:image from site config                                                                                                                 |
| **Structured data (JSON-LD)** | Organization (×2), **BreadcrumbList** (Home → Shop All Holstee Products) | **BreadcrumbList** (Home → Shop) in `shop.astro`; **Organization** + **WebSite** in `ShopLayout`                                                                   |
| **Skip link**                 | `#MainContent` "Skip to content"                                         | Same in `ShopLayout`                                                                                                                                               |
| **H1**                        | "Collection: Shop All Holstee Products"                                  | Only when single section: `<h1>{firstSectionTitle}</h1>` (e.g. "Shop All"); otherwise section titles are in `CollectionSection` (optional `SectionHeader` with h2) |
| **Product headings**          | Each product card: **h3** product name                                   | `CollectionProductCard`: product name in **h3** (`.product-card__title`) — matches reference                                                                       |
| **Semantic**                  | header, nav×4, main, footer                                              | header (Nav), main#MainContent, footer; Nav may have multiple nav regions                                                                                          |
| **Forms**                     | /localization, /cart/add (×12), /contact newsletter, /search GET         | Cart add via JS (Shopify); SearchBar present when `showSearch={true}`; no /localization (we don’t do multi-region in same way)                                     |
| **Internal links**            | /, /collections/_, /products/_, /cart, /search                           | /, /shop, /shop/[handle], /cart, SearchBar                                                                                                                         |
| **Breadcrumb**                | In page structure (not in JSON)                                          | `CollectionPageBreadcrumb`: Home → Shop (and optional section title when single section)                                                                           |

**Gaps / differences**

- We use a **landing style** (curated sections with 4 main products) rather than one flat “collection” grid; our h1 is section-based when there’s a single section.
- **BreadcrumbList** matches intent (Home → Shop); we don’t add a “Collection: …” label in the breadcrumb schema.
- Reference has multiple navs (e.g. announcement, main nav, footer); we have Nav + Footer and optional ShopAnnouncementBar.

---

## 2. Product Page

| Area                          | Reference (Holstee product)                                                                                                                                                                                                                                                                    | Our implementation (`/shop/[handle]`)                                                                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **SEO title**                 | Long (92 chars): "Reflection Cards \| Self Reflection Questions..."                                                                                                                                                                                                                            | "${product.title} \| CoilShield Protection Systems"                                                                                                                                                          |
| **Meta description**          | Long (307 chars); product blurb                                                                                                                                                                                                                                                                | product.description (truncated in layout if >150 chars)                                                                                                                                                      |
| **Canonical**                 | Product URL                                                                                                                                                                                                                                                                                    | Set via `ShopLayout` from current path                                                                                                                                                                       |
| **Open Graph**                | **og:type = "product"**, product image (1600×1600), product url                                                                                                                                                                                                                                | **og:type = "website"** and **site default og:image** (same as shop) — **not product-specific**                                                                                                              |
| **Twitter**                   | summary_large_image (product image null in audit)                                                                                                                                                                                                                                              | Same as OG; not product-specific                                                                                                                                                                             |
| **Structured data (JSON-LD)** | Organization; **ProductGroup** (brand, hasVariant, description, image[], **aggregateRating**); **AggregateRating** (ratingValue, ratingCount)                                                                                                                                                  | **No Product / ProductGroup / Offer / AggregateRating**; only Organization + WebSite from `ShopLayout`. **No product BreadcrumbList** on product page.                                                       |
| **Skip links**                | #MainContent, **#ProductInfo-template-...** "Skip to product information"                                                                                                                                                                                                                      | #MainContent; **#ProductInfo-product** "Skip to product information" in `ProductGallery.astro`                                                                                                               |
| **H1**                        | "Reflection Cards"                                                                                                                                                                                                                                                                             | Product title in `ProductInfo.astro`: `<h1 class="product__title">`                                                                                                                                          |
| **H2 sections**               | "Reflection Cards", "What You Get", "Why It Works", "How To Use It", "Shipping & Returns", "Share this product", "Ask a question", "5 Ways...", "Customer Reviews", "Frequently Asked Questions", FAQ questions as h2, "Free Shipping", "Members Get 20%", "Love It Guarantee", footer, Search | We have: **Customer Reviews** (ReviewsSection), **Frequently Asked Questions** (FAQAccordion). FeatureReasons and ValuePropsRow use **h3** only (no h2 section titles like "What You Get" / "Why It Works"). |
| **Breadcrumb**                | Home → All products → product name                                                                                                                                                                                                                                                             | `ProductPageBreadcrumb`: Home → All products → product title                                                                                                                                                 |
| **Semantic**                  | header, nav×3, main, **section×4**, footer                                                                                                                                                                                                                                                     | main, sections in FeatureReasons, ReviewsSection, FAQAccordion, ValuePropsRow, RelatedProducts                                                                                                               |
| **Forms**                     | /cart/add, /contact (ask question), newsletter, /search                                                                                                                                                                                                                                        | Cart add via JS; no "Ask a question" form; no product-specific contact; Search in Nav                                                                                                                        |
| **Related links**             | Related products (e.g. Reflection Cards for Kids), collections, blog, policies                                                                                                                                                                                                                 | `RelatedProducts` ("You may also like"); `RecentlyViewed`; footer links                                                                                                                                      |

**Gaps / differences**

1. **Product-specific meta**
   - Reference: **og:type = product**, product image and URL.
   - Ours: **og:type = website** and shared default image for all shop/product pages. Product page should set `og:type` to `product`, `og:image` to main product image, and `og:url` to canonical product URL.

2. **Structured data**
   - Reference: **ProductGroup** (or Product) with brand, name, description, image, **hasVariant** (with Offer: price, availability, url), and **AggregateRating**.
   - Ours: **None** of these. We should add:
     - **BreadcrumbList** for product page (Home → Shop → Product).
     - **Product** (or ProductGroup) with name, description, image, offers (price, availability, url), and optionally **AggregateRating** when we have review data.

3. **Section headings**
   - Reference: Clear **h2** for "What You Get", "Why It Works", "How To Use It", "Shipping & Returns", then subsections with h3.
   - Ours: **FeatureReasons** and **ValuePropsRow** use only **h3**; no wrapping h2 like "What You Get" or "Why It Works". Optional improvement: add one h2 per section for consistency and accessibility.

4. **FAQ structure**
   - Reference: FAQ questions as **h2** (likely for accordion headings).
   - Ours: One **h2** "Frequently Asked Questions"; each question is a `<summary>` inside `<details>`, not an h2. This is acceptable; if we want to match reference strictly we could use h2 for each question.

5. **“Ask a question” / “Share this product”**
   - Reference: Sections with forms/links for contact and sharing.
   - Ours: No product-level contact form or share links (e.g. Facebook, Twitter, Pinterest). Could be added for parity.

6. **Shipping & Returns**
   - Reference: Dedicated h2 section.
   - Ours: No dedicated product-page section; could be a short block or link to a policy page.

---

## 3. Summary: What to Add or Align

### Shop page

- Consider a single, consistent **h1** for the shop (e.g. "Shop" or "Shop CoilShield Products") even with multiple sections, so structure matches reference and SEO.
- BreadcrumbList and skip link already align; optional: add collection/section name to breadcrumb schema if we want “Shop > Section” in JSON-LD.

### Product page (high impact)

1. **Product Open Graph**  
   In `ShopProductLayout` or product page: set `og:type` to `product`, `og:image` to the main product image URL, and `og:url` to the canonical product URL.

2. **Product JSON-LD**  
   Add on product page only:
   - **BreadcrumbList**: Home → Shop → [Product name].
   - **Product** (or **ProductGroup** if multiple variants): name, description, image(s), **offers** (price, priceCurrency, availability, url), brand; optionally **AggregateRating** when reviews exist.

3. **Section h2s (optional)**  
   Add h2 titles for "What You Get" / "Why It Works" (or equivalent) above FeatureReasons and ValuePropsRow if we want 1:1 heading structure with the reference.

4. **Optional features**
   - “Share this product” (social links).
   - “Ask a question” (link or form to contact).
   - Short “Shipping & Returns” block or link on product page.

---

## 4. Links and scripts (full comparison)

For a **full** comparison of every `<link>`, every `<script>`, and the exact body/DOM structure of the reference HTML files, see **[REFERENCE_HTML_LINKS_SCRIPTS_AND_STRUCTURE.md](./REFERENCE_HTML_LINKS_SCRIPTS_AND_STRUCTURE.md)**. That doc covers:

- All head links (canonical, preconnect, preload, stylesheets, atom/next/oembed, dns-prefetch)
- All scripts in head and body (Shopify, theme, vendor, Judge.me, Klaviyo, section-scoped scripts like facets.js, product-info.js, search.js, etc.)
- Full body DOM structure (skip link, page-transition, site-wrapper, header-group, main sections, footer, overlay-group)
- What “pixel-perfect” would require and what we can’t replicate (e.g. Shopify CDN scripts)

---

## 5. File Reference

| Reference JSON               | Page type              | Our files                                                                                                                                                                                                                                                            |
| ---------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| open-source-home-json.txt    | Collection / shop home | `src/pages/shop.astro`, `src/layouts/ShopLayout.astro`, `src/components/shop/CollectionLandingPage.astro`, `CollectionSection.astro`, `CollectionPageBreadcrumb.astro`                                                                                               |
| open-source-prodcut-json.txt | Product detail         | `src/pages/shop/[handle].astro`, `src/layouts/ShopProductLayout.astro`, `ProductHero.astro`, `ProductInfo.astro`, `ProductGallery.astro`, `FeatureReasons.astro`, `ReviewsSection.astro`, `FAQAccordion.astro`, `ValuePropsRow.astro`, `ProductPageBreadcrumb.astro` |

Structured data and meta are set in:

- `ShopLayout.astro` (meta, canonical, OG/Twitter, Organization, WebSite).
- `shop.astro` (BreadcrumbList for shop).
- `ShopProductLayout.astro` (forwards title/description to ShopLayout; no product-specific meta or JSON-LD).
