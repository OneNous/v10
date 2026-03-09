# Shop & Product Pages: Reference (Holstee) vs Current

Comparison of the **Holstee reference screenshots** and **schema (.md)** to the **current CoilShield implementation**, and what’s missing.

---

## Reference (Holstee) – Collection Page

| Element           | Reference                                                                                                              | Schema (.md)                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Background**    | Light off‑white / cream (`#22282b`)                                                                                    | `bg-[#22282b]`                                                                                                                            |
| **Breadcrumb**    | Home **>** Collection **>** New Arrivals (clean, `>` separator)                                                        | —                                                                                                                                         |
| **Section title** | Large, bold (e.g. “New Arrivals”)                                                                                      | `text-2xl font-semibold`                                                                                                                  |
| **Toolbar**       | “10 products” + “Sort by: Featured” (dropdown) on one line                                                             | SectionHeader + product count + sort                                                                                                      |
| **Product grid**  | 2–3 cards visible, even spacing, light background                                                                      | `grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6`                                                                                         |
| **Product card**  | White card, rounded, soft shadow; image area with badge (e.g. “New Arrival”, “Back In Stock”); title; “From $X.XX USD” | White card `rounded-md shadow-sm`, inner `bg-[#F1ECE2]`, badge `bg-[#E8B04A]`, title `text-sm font-medium`, price `text-sm font-semibold` |
| **Overall**       | Minimal, clean, light, clear hierarchy                                                                                 | Same intent in schema                                                                                                                     |

---

## Reference (Holstee) – Product Page _(target)_

The **product page reference** is the Holstee-style layout: light cream background, breadcrumb, then a clear two-column hero with **gallery left** (reasonably sized image, arrows, thumbnails) and **details right** (rating, badge, title, description, price, green bullets, quantity, ADD TO CART), followed by reviews, FAQ, and related products.

| Element         | Reference (Holstee product page)                                                                                            | Our implementation                                                                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Background**  | Light cream / off-white                                                                                                     | `#22282b` in ShopProductLayout                                                                                                                         |
| **Breadcrumb**  | Home > Shop > Product name (clean, no list numbers)                                                                         | ProductPageBreadcrumb with `›`, `list-style: none`                                                                                                     |
| **Layout**      | Two columns: **left** gallery, **right** info; image not oversized                                                          | ProductHero: `grid md:grid-cols-2 gap-12`; ProductGallery `max-w-md` + image `max-h`                                                                   |
| **Gallery**     | Main image (contained), prev/next arrows, thumbnail row                                                                     | ProductGallery: rounded-lg, white, shadow; arrows; thumbnails when multiple images                                                                     |
| **Info column** | Rating, green “In Stock” badge, title, short description, price, green bullets, quantity, **ADD TO CART** (green), shipping | ProductInfo: reviewSummary, statusBadge, title, description, price, green ✓ bullets, quantity, variant select, ADD TO CART / Buy Now, “Free shipping…” |
| **Below hero**  | Reviews, accordion/FAQ, value props, related products                                                                       | FeatureReasons, ReviewsSection, FAQAccordion, ValuePropsRow, RelatedProducts, RecentlyViewed                                                           |

---

## Current CoilShield – Gaps

| Issue                      | Cause                                                                                                                                                                                               | Fix                                                                                                                      |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Page looks dark / bare** | `BaseLayout` critical CSS sets `body` and `.main-wrapper` to dark (`#22282a`). Shop/product content uses `bg-[#22282b]` but sits inside that dark main, so the page still reads as “dark” and bare. | Use a **light-theme** main for `/shop` and `/shop/[handle]` so the whole content area is `#22282b`.                      |
| **“Placeholder” in cards** | Product image fell back to `placeholder.svg` when Shopify image was missing.                                                                                                                        | Resolved: use `getMainProductImage(handle)` for the 4 main products so cards show evap-coil images.                      |
| **Breadcrumb style**       | Current breadcrumb uses “/” and may look like “1. / Home”, “2. / Shop”.                                                                                                                             | Match reference: **Home > Shop > Shop All** (or section title), single line, `>` separator, no numbers.                  |
| **Toolbar**                | “8 products” / “Sort by: Featured” may be styled by defaults.                                                                                                                                       | Align with reference: one line, clear typography, “X products” + sort dropdown.                                          |
| **Cards don’t “pop”**      | Cards have correct Tailwind classes but sit on dark or low-contrast background.                                                                                                                     | With light-theme main, white cards on `#22282b` will match reference. Optional: ensure border/radius/shadow are visible. |
| **Product page**           | Same dark main; gallery/info structure exists in components but page can feel empty or broken.                                                                                                      | Light-theme main + ensure product data and images (including fallback) are set so hero and sections render.              |

---

## Schema Alignment (Already in Code)

- **Collection:** `CollectionLandingPage`, `CollectionSection`, `SectionHeader`, `CollectionProductCard` use the schema classes (e.g. `bg-[#22282b]`, grid, card, badge).
- **Product:** `ProductPageLayout`, `ProductHero`, `ProductGallery`, `ProductInfo`, `FeatureReasons`, etc. follow the product schema.
- **Gap:** The **layout** (dark main) and **data** (placeholder images, 4 products, 4 handles) have been or are being fixed; the main remaining fix is the **light-theme wrapper** so the designed components are visible on a Holstee-like canvas.

---

## Summary

- **Reference:** Light, minimal collection and product pages with clear hierarchy, white cards, badges, and teal CTAs.
- **Schema:** Matches that intent in Tailwind and structure.
- **Current:** Shop and product use **ShopLayout** / **ShopProductLayout** (light main `#22282b`), same Nav as BaseLayout. Collection page shows exactly **4 products** in a **2×2 grid**, with canonical evap-coil images, badges, and “X USD” on prices. Breadcrumb (Home › Shop › Shop All) and toolbar (4 products, Sort by) are in place. Shop → product navigation verified in browser.

---

## Browser testing (main shop page)

- **URL:** `http://localhost:4321/shop`
- **Content:** One section “Shop All” with 4 product cards (ICCP Device, Commercial Anode, Residential Anode, Minisplit Anode).
- **Layout:** 2×2 grid (`grid-cols-2`), light background, breadcrumb, “4 products” + “Sort by: Featured”.
- **Cards:** Teal badges (Pro, Commercial, Most Popular, Ductless), title, price with “ USD”.
- **Images:** Canonical evap-coil images forced for all 4 products (no Shopify/placeholder mismatch).
- **Navigation:** Clicking a product card goes to `/shop/[handle]` (e.g. `/shop/iccp-device`).

---

## What we've overlooked (reference vs current)

Compared to `docs/shop/shoproduct.html` and `docs/shop/shophome.html`, the following are **not** yet aligned or are intentionally different.

### Structure & classes

| Item                 | Reference                                                                                                                                                                                                | Current                                                                                                                           | Notes                                                                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Body classes**     | Product: `product-template rich-product-meta blocks-corner--slightly sticky-atc-bar-enabled page-loaded`. Collection: `collection-template all-products-collection blocks-corner--slightly page-loaded`. | Body has only `shop-layout`.                                                                                                      | Template-specific and `blocks-corner--slightly` / `page-loaded` not set on body. |
| **Section dividers** | `<div class="section-divider page-width">` + `<div class="border-top no-empty"></div>` between sections (e.g. before FAQ, before related products).                                                      | One divider in CollectionLandingPage; **none** between product-page sections (FeatureReasons, Reviews, FAQ, ValueProps, Related). | Add dividers between product sections to match ref.                              |
| **FAQ section**      | `section--collapsible-tabs section-header-vertical`, `section__wrapper`, `section__header section__header--vertical`, **h2 "Frequently Asked Questions"**.                                               | FAQAccordion: `section collapsible-tabs`, `page-width`, no section heading.                                                       | Missing ref wrapper classes and explicit "Frequently Asked Questions" heading.   |

### Header & navigation

| Item              | Reference                                                  | Current                                                                                                                                                      | Notes    |
| ----------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **Header**        | Dedicated shop header: sticky, nav links, search, cart.    | **Done:** ShopLayout uses ShopHeader (teal bar, Home/Shop/About, logo, search toggle, cart) instead of Nav for /shop and /shop/[handle]. CartDrawer remains. | Aligned. |
| **Search drawer** | `search-drawer-button`, `aria-controls="SearchDrawer"`.    | No dedicated shop search drawer.                                                                                                                             | —        |
| **Menu drawer**   | `menu-drawer-button`, `MenuDrawer`, `drawer drawer--left`. | Nav handles mobile; no separate menu-drawer component.                                                                                                       | —        |

### Product page

| Item                          | Reference                                                                                                                                  | Current                                                                                                                                                       | Notes                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **Related / recommendations** | `section--related-products`, product-slider with `f-grid-2-cols md:f-grid-3-cols lg:f-grid-4-cols`, product cards with quick-view and ATC. | RelatedProducts uses ref section classes; when using **ProductRecommendations** (API), markup is different (simple list/grid, no ref product-card structure). | Static list uses ProductCard; API path uses different card markup. |
| **Recently viewed**           | `<product-recently-viewed data-product-id="..." class="hidden">` (custom element).                                                         | Visible RecentlyViewed section (localStorage).                                                                                                                | Behavior present; ref uses hidden element + likely script.         |
| **Form**                      | `form method="post" action="/cart/add"`, hidden inputs.                                                                                    | JS + data attributes; no server POST.                                                                                                                         | Intentional (SPA-style add to cart).                               |

### Scripts & assets

| Item              | Reference                                                             | Current                                                                                                | Notes                                                  |
| ----------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| **Theme scripts** | vendor.js, theme.js, header.js, photoswipe.js, media-gallery.js, etc. | Single inline script on product page (variants, quantity, gallery, zoom, sticky bar, recently viewed). | No ref CDN scripts; behavior replicated in one script. |
| **Photoswipe**    | Dedicated photoswipe.js for lightbox.                                 | Inline lightbox (dialog + image).                                                                      | Same idea; different impl.                             |

### Optional / low impact

- **blocks-corner--slightly** – Ref body class for global corner radius; we don't set it.
- **page-loaded** – Ref adds to body after load (FOUC); we don't.
- **rich-product-meta** – Ref product body class; we don't set it.

---

## Implementation vs screenshots (checklist)

What’s done vs what still makes the page “far off” from reference screenshots:

| Done | Item                                                                                                                                                                                                        |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ✅   | **Placeholder media per product** – Each of the 4 canonical products has 4 image slots + 1 video slot (poster + “Video coming soon” when no `src`). Config: `src/config/shop-placeholder-media.ts`.         |
| ✅   | **Gallery** – ProductGallery shows multiple image slides + a video slide (poster, play button, “Video coming soon” overlay when no video URL). Thumbnails include a video thumb.                            |
| ✅   | **Product page data** – For canonical handles, `[handle].astro` applies placeholder images and video via `applyCanonicalPlaceholderMedia()` so hero and sticky bar use the same set.                        |
| ✅   | **Distinct HVAC placeholders** – Slots 2–4 use `placeholders/hvac-placeholder-installation.svg`, `hvac-placeholder-detail.svg`, `hvac-placeholder-in-use.svg`. `.shop-product-base` has `min-height: 60vh`. |

| Still missing / far off | Notes                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| Body classes            | Done: product-template rich-product-meta (product); collection-template all-products-collection (shop). |
| Section dividers        | Done: divider before first section and between all product sections.                                    |
| FAQ section             | Ref wrapper classes and explicit **“Frequently Asked Questions”** heading.                              |
| Header                  | Done: ShopLayout uses ShopHeader (teal bar, nav, search, cart).                                         |
| Real media assets       | Replace placeholder SVGs and evap-coil images in `shop-placeholder-media.ts` when ready.                |

**Why the page can look blank:** (1) Only handles `iccp-device`, `commercial-anode`, `residential-anode`, `minisplit-anode` exist. (2) Gallery uses Swiper; if it does not load, slides may not size correctly. (3) Shop styles are scoped to `.shop-layout`. (4) Product is always set for canonical handles (Shopify / App / static fallback).
