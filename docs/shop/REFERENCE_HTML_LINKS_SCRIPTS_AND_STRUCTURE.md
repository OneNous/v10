# Reference HTML: Links, Scripts, and Structure (Pixel-Perfect Comparison)

This document compares **docs/shop/shop-home.html** and **docs/shop/product-shop.html** to our implementation so we can align links, scripts, and DOM structure. The reference files are full Holstee (Shopify) theme output (~600k+ chars each).

---

## 1. Document and `<head>` (both reference pages)

### 1.1 Document

| Item                     | Reference (shop-home + product-shop)                                      | Our implementation                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| DOCTYPE                  | `<!DOCTYPE html>`                                                         | Same                                                                                                                     |
| `<html>`                 | `class="no-js" lang="en"`                                                 | `lang="en" dir="ltr"` — **no `class="no-js"`**                                                                           |
| `<body>` class (shop)    | `collection-template  blocks-corner--slightly` (+ `data-initializing=""`) | `shop-layout blocks-corner--slightly` (+ optional `bodyClass`); **no `collection-template`**, **no `data-initializing`** |
| `<body>` class (product) | `product-template rich-product-meta blocks-corner--slightly`              | `shop-layout ... product-template sticky-atc-bar-enabled` (via bodyClass); **no `rich-product-meta`**                    |

### 1.2 Meta

| Meta            | Reference                            | Ours                                                      |
| --------------- | ------------------------------------ | --------------------------------------------------------- |
| charset         | `utf-8`                              | Same                                                      |
| X-UA-Compatible | `content="IE=edge"`                  | **Missing**                                               |
| viewport        | `width=device-width,initial-scale=1` | `width=device-width, initial-scale=1, viewport-fit=cover` |
| theme-color     | `content=""` (empty)                 | `content="#f7f6f2"`                                       |

### 1.3 Links (head) – reference

- `rel="canonical"` — collection or product URL
- `rel="preconnect" href="https://cdn.shopify.com" crossorigin=""`
- `rel="icon" type="image/png"` — Holstee favicon URL
- `rel="preconnect" href="https://fonts.shopifycdn.com" crossorigin=""`
- **Two font preloads:** Inter (n3) and Figtree (n3) woff2
- `rel="stylesheet"` — **vendor.css**, **theme.css** (theme CDN)
- **Shop home only:** `rel="alternate" type="application/atom+xml" title="Feed" href="/collections/all.atom"`
- **Shop home only:** `rel="next" href="/collections/all?page=2"`
- **Both:** `rel="alternate" type="application/json+oembed"` (collection or product .oembed URL)
- **Product only:** (same as shop plus product-specific meta; no extra link for product)
- Later in head: `rel="preconnect" href="https://shop.app"` (Shop Pay)
- **Accelerated checkout:** `id="shopify-accelerated-checkout-styles"` stylesheet
- **Judge.me:** `dns-prefetch` for cdnwidget.judge.me, cdn.judge.me, cdn1.judge.me, api.judge.me
- **Monorail:** `dns-prefetch` for monorail-edge.shopifysvc.com
- **In body (section-scoped):** component-custom-card.css (lazy), component-country-flag.css (lazy), section-collection-hero.css / collection.css (shop), section-main-product.css + component-deferred-media.css + component-product-variant-picker.css + photoswipe-component.css (product), search.css (lazy, on search drawer), section-sticky-atc-bar.css (product)

### 1.4 Links (head) – ours

- canonical, viewport, theme-color, title, description
- Favicons: favicon.svg, favicon-32x32, favicon-16x16, apple-touch-icon, manifest
- OG and Twitter meta (no product-specific on product page)
- preconnect to `siteConfig.url`
- **One font preload:** Satoshi (siteConfig.fonts.satoshi)
- **No** vendor/theme CDN, **no** Inter/Figtree preload, **no** atom/next/oembed, **no** shop.app preconnect, **no** Judge.me/Monorail dns-prefetch, **no** section/component CSS links in head or body

---

## 2. Scripts – reference (shop-home and product-shop)

### 2.1 In `<head>` (order roughly as in file)

- Inline script (theme/Shopify bootstrap)
- `/checkouts/internal/preloads.js` (async)
- `https://shop.app/checkouts/internal/preloads.js` (async)
- `script id="apple-pay-shop-capabilities" type="application/json"`
- `script id="shopify-features" type="application/json"`
- Inline script (Shopify)
- `type="module"` inline
- Inline script
- Inline script
- `id="shop-js-analytics" type="application/json"`
- **shop-js modules (defer, type=module):** client.init-shop-cart-sync, chunk.common, chunk.modal; product page also: client.payment-terms, chunk.common, chunk.modal again
- Inline script
- Inline script (Shopify)
- `id="__st"` script
- Inline script
- `id="captcha-bootstrap"`
- **storefront/load_feature-** (integrity, defer)
- **shopify_pay/storefront-** (defer)
- **shopify.dynamic_checkout** (dynamic.init, buyer_consent, cart.bootstrap)
- **Privacy banner** (async)
- **vendor.js** (defer)
- **theme.js** (defer)
- Inline script
- Inline script (theme)
- **Klaviyo** (async)
- Inline script
- **Judge.me** (jdgm-settings-script, jdgm-script)
- Inline script
- **Extensions:** sc-easy-redirects, judgeme-extensions loader
- **Product only:** `id="viewed_product"` script
- Inline script
- **web-pixels-manager-setup**
- Inline script
- **analytics** (class="analytics")
- **perf-kit** (defer, data-page-type="collection" or "product", data-theme-name="Sleek", etc.)

### 2.2 In body (after header, section-scoped)

- **header.js** (defer) — right after header section
- **Shop:** facets.js, show-more.js (in collection section); **product:** product-info.js, variant-selects.js, product-recommendations.js, complementary-product-slider.js, quick-view.js, product-share.js, photoswipe.js, media-gallery.js; section-specific: collapsible-tabs.js, product-recommendations.js, product-slider.js
- **footer.js** (defer)
- **search.js** (defer) — near SearchDrawer
- **quick-view.js** (defer) — at end
- Inline scripts (theme, cart, quick view init)
- **goaffpro** loader (async)
- **application/ld+json** — Organization (in header group); BreadcrumbList + ProductGrid (shop); Product/ProductGroup + AggregateRating (product)

### 2.3 Scripts – ours

- **Body end:** jquery-3.5.1.min.js (inline ref), webflow.schunk.js (defer), webflow.3d216da1.js (defer)
- **Astro:** `import "@scripts/page-init-browser"`
- Inline: add `page-loaded` to body
- Vercel Analytics and SpeedInsights
- **No** Shopify shop-js, load_feature, storefront, dynamic checkout, vendor/theme.js, Judge.me, Klaviyo, perf-kit, header.js, facets, show-more, product-info, variant-selects, product-recommendations, photoswipe, media-gallery, collapsible-tabs, product-share, footer.js, search.js (we have SearchBar component but different script model)
- **Shop page:** inline script in shop.astro for `initShopifyCartUI` (DOMContentLoaded + astro:page-load)
- **Product page:** large inline script in [handle].astro for cart, variant UI, gallery, sticky ATC, lightbox, recently viewed

---

## 3. Body DOM structure – reference

### 3.1 Shop home (shop-home.html)

```
body.collection-template.blocks-corner--slightly[data-initializing]
  a.skip-to-content-link.button.visually-hidden[href="#MainContent"]  "Skip to content"
  page-transition.loading-bar
  div.site-wrapper.min-height-screen
    <!-- header-group -->
    div#shopify-section-...announcement_bar (announcement-bar-section)
      announcement-bar, swiper, slides
    div#shopify-section-...header (header-section)
      link component-custom-card.css (lazy)
      script header.js (defer)
      header.header.section--padding... (sticky-header)
        header__icons (left: menu-drawer button)
        header__logo (link + img mobile/desktop)
        header__navigation (nav ul: Shop, Course, App)
        header__icons (right: search, account, cart with cart-count)
      fixed-overlay
      menu-drawer#MenuDrawer (drawer--left)
        drawer__inner, menu-drawer__header (logo, close), menu-drawer__content (nav ul), menu-drawer__footer (localization country form)
      script type="application/ld+json" (Organization)
    main#MainContent.main-content.content-for-layout.focus-none[role=main][tabindex=-1]
      div (breadcrumb section)
        section--breadcrumb, page-width, nav.breadcrumbs (Home > Shop All Holstee Products)
      div (collection hero)
        link section-collection-hero.css
        collection-hero, hero--extra-small, page-width, h1.collection-hero__title ("Collection:" + "Shop All Holstee Products")
      div (product grid section)
        link collection.css
        script facets.js, show-more.js
        section-divider page-width, border-top
        div.section--padding.color-scheme-1
          div.collection.page-width
            div.collection__content.flex
              div#FacetFiltersContainer.hidden
              div#ProductGridWrapper (sticky toolbar + ProductGridContainer)
                collection__toolbar (ProductCount, SortBy select, layout-switcher)
                grid-list#ProductsList (f-grid, product cards)
                  [each] div.f-column.card > product-card.product-card-style-standard > product-card__wrapper > product-card__image-wrapper (a, media-wrapper, img, badge, quickview button, actions) + product-card__info (h3.product-card__title > a, f-price)
    footer (footer-group)
    div (overlay-group)
      cart-drawer section (empty placeholder)
      search-drawer section
        link search.css (lazy)
        script search.js
        search-drawer#SearchDrawer.drawer--right
          form action="/search" predictive-search, search input, recommendations (Most searched products, Most Searched Categories)
    script quick-view.js
    [inline scripts, ld+json, goaffpro]
```

### 3.2 Product page (product-shop.html)

```
body.product-template.rich-product-meta.blocks-corner--slightly[data-initializing]
  a.skip-to-content-link[href="#MainContent"]  "Skip to content"
  page-transition.loading-bar
  div.site-wrapper.min-height-screen
    [same header-group as shop: announcement_bar, header, menu-drawer, Organization ld+json]
    main#MainContent.main-content.content-for-layout.focus-none[role=main][tabindex=-1]
      div (breadcrumb)
        section--breadcrumb, page-width, nav.breadcrumbs (Home > All products > Reflection Cards)
      product-info#MainProduct-... (section block section--padding page-width color-scheme-1)
        link section-main-product.css, component-deferred-media.css, component-product-variant-picker.css, Photoswipe
        script product-info.js
        div.product.flex.product--small.product--carousel.product--media-has-many
          product__media-wrapper
            media-gallery#MediaGallery-... (product__media-gallery)
              GalleryStatus (visually-hidden)
              product__media-gallery-viewer-wrap (slider-controls--below)
                a.skip-to-content-link[href="#ProductInfo-..."] "Skip to product information"
                GalleryViewer (swiper), Slider-Gallery (swiper-wrapper), product__media-item (listitem, zoom button, img)
                slider-controls (prev/next, pagination)
              GalleryThumbnails (swiper, product__thumbs-item)
          product__info-wrapper
            div#ProductInfo-....product__info-container (sticky-element)
              product__blocks (reviews, title h1, price, description, variant picker, quantity, buy buttons)
        script variant-selects.js, data-selected-variant json
      [multicolumn / value props sections]
      section section--collapsible-tabs (FAQ: section__heading h2, details/summary)
      section-divider
      section section--related-products (product recommendations)
      section-divider
    footer
    overlay-group (cart, search same as shop)
    [quick-view product-info duplicate for drawer]
    link section-sticky-atc-bar.css
    script sticky-atc-bar.js
    script quick-view.js
    [inline, ld+json, goaffpro]
```

### 3.3 Our structure (ShopLayout + shop / product pages)

```
body.shop-layout.blocks-corner--slightly[+ bodyClass]
  a.skip-to-content-link.button.visually-hidden[href="#MainContent"]  "Skip to content"
  [optional ShopAnnouncementBar]
  div.site-wrapper.min-height-screen.page-wrapper
    Nav (persist)  [not same as reference header: different markup, no menu-drawer, no header.js]
    CartDrawer
    QuickViewDrawer
    main#MainContent.main-content.content-for-layout.focus-none.shop-layout__main[role=main][tabindex=-1]
      <slot />  → shop: CollectionLandingPage; product: ProductPageBreadcrumb, ProductHero, FeatureReasons, Reviews, FAQ, ValuePropsRow, RelatedProducts, RecentlyViewed
    Footer
  script jquery, webflow x2, page-init-browser, page-loaded inline, Analytics, SpeedInsights
```

- **Missing vs reference:** `page-transition.loading-bar`, `data-initializing`, body classes `collection-template` / `product-template` / `rich-product-meta` (we add product-template in bodyClass but not collection-template on shop), same header/menu-drawer/search-drawer markup and scripts, section-scoped CSS links, section-scoped scripts (facets, show-more, product-info, variant-selects, media-gallery, photoswipe, sticky-atc-bar, etc.), footer.js, search drawer with predictive form.

---

## 4. Key structural differences (summary)

| Area                       | Reference                                                                                                                                                                                                | Ours                                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **html**                   | `class="no-js"`                                                                                                                                                                                          | No no-js                                                                                                                                                                          |
| **Body class (shop)**      | `collection-template blocks-corner--slightly`                                                                                                                                                            | `shop-layout blocks-corner--slightly` (no collection-template)                                                                                                                    |
| **Body class (product)**   | `product-template rich-product-meta blocks-corner--slightly`                                                                                                                                             | `shop-layout ... product-template sticky-atc-bar-enabled` (no rich-product-meta)                                                                                                  |
| **Pre-body**               | `page-transition.loading-bar`, `data-initializing`                                                                                                                                                       | Neither                                                                                                                                                                           |
| **Head links**             | preconnect cdn.shopify + fonts; preload 2 fonts; vendor + theme CSS; atom/next/oembed (shop); dns-prefetch Judge.me, Monorail; section/component CSS in body                                             | preconnect site; preload Satoshi; no vendor/theme; no atom/next/oembed; no Judge.me/Monorail; no section CSS links                                                                |
| **Head scripts**           | Many Shopify/shop-js/checkout/theme/vendor/Judge.me/Klaviyo/perf-kit                                                                                                                                     | jQuery, Webflow, page-init-browser, page-loaded only                                                                                                                              |
| **Header**                 | Dedicated header section + header.js, menu-drawer, sticky-header, search/cart/account                                                                                                                    | Shared Nav; no header.js, no menu-drawer (different component)                                                                                                                    |
| **Main content (shop)**    | Breadcrumb → Collection hero (h1) → Section divider → Toolbar + Product grid (grid-list, product-card with exact classes)                                                                                | Breadcrumb → Optional h1 when single section → Toolbar → CollectionSection(s) with product cards (we have similar class names but different wrapper/order)                        |
| **Main content (product)** | Breadcrumb → product-info (custom element) with media-gallery + ProductInfo, variant-selects, product-info.js, photoswipe, media-gallery.js; then multicolumn, collapsible-tabs, related; sticky-atc-bar | Breadcrumb → ProductHero (ProductGallery + ProductInfo) → FeatureReasons, Reviews, FAQ, ValuePropsRow, Related, RecentlyViewed; inline script for variant/gallery/lightbox/sticky |
| **Overlays**               | Cart drawer (empty section), Search drawer (full markup + form + search.js)                                                                                                                              | CartDrawer, QuickViewDrawer; SearchBar in page (not drawer with same markup)                                                                                                      |
| **Footer**                 | footer.js + full footer markup                                                                                                                                                                           | Footer component (no footer.js)                                                                                                                                                   |
| **Scripts end**            | quick-view.js, inline theme/cart, goaffpro, ld+json                                                                                                                                                      | jQuery, Webflow, page-init, page-loaded, Analytics, SpeedInsights; shop/product inline for cart and product UI                                                                    |

---

## 5. What “pixel-perfect” would require

1. **Head**
   - Add `class="no-js"` on `<html>` (and optionally remove with script).
   - Add `meta http-equiv="X-UA-Compatible" content="IE=edge"`.
   - Align body classes: `collection-template` (+ optional `all-products-collection`) on shop; `product-template rich-product-meta` on product; consider `data-initializing` and `page-transition.loading-bar`.
   - Add preconnect for CDN/fonts if we serve from CDN; add font preloads for the fonts we use (we use Satoshi, not Inter/Figtree).
   - For ref parity: section/component CSS as link tags (we bundle in our CSS instead — could match selectors/order).
   - Product page: og:type=product, product image, product JSON-LD (see REFERENCE_JSON_VS_IMPLEMENTATION.md).

2. **Scripts**
   - We cannot ship Shopify’s vendor/theme/checkout/shop-js; we keep our stack (Astro, our cart, our product UI).
   - We can: (a) match **order** of our scripts and (b) add any **section-scoped** behavior (e.g. facets, show-more, product-info, variant-selects, media-gallery, sticky-atc-bar) in our own JS so behavior matches, even if file names differ.
   - Search: either implement a search drawer with same structure and form action (e.g. `/search`) and predictive UI, or document the difference.

3. **DOM structure**
   - **Shop:** Same order: skip link → (announcement) → site-wrapper → header group (or our Nav) → main → footer → overlay group. Inside main: breadcrumb → hero (h1 “Collection: …”) → section-divider → toolbar + grid with same class hierarchy (collection, collection**content, ProductGridWrapper, grid-list, product-card, product-card**wrapper, product-card**image-wrapper, product-card**info, h3, f-price).
   - **Product:** Same order: breadcrumb → product-info section → product flex → product**media-wrapper (media-gallery, skip to ProductInfo, viewer, thumbnails) → product**info-wrapper → ProductInfo block; then sections (multicolumn, collapsible-tabs, related); sticky-atc-bar; overlays.
   - Use same IDs where ref uses them (e.g. MainContent, ProductInfo-template-..., MediaGallery-..., GalleryStatus, GalleryViewer, Slider-Gallery, GalleryThumbnails, SearchDrawer, CartDrawer, MenuDrawer) so any ref CSS/JS that targets them still works if we adopt ref scripts.

4. **Links**
   - Shop: add `rel="alternate" type="application/atom+xml"` and `rel="next"` for pagination if we support pagination; oembed is optional.
   - Keep canonical, favicons, preconnect/preload as we have; add dns-prefetch only if we add Judge.me or similar.

5. **CSS**
   - See WHAT_WE_ARE_MISSING.md: we need reference **component** CSS (product card, collection hero, buttons, media, variant picker, collapsible tabs, sticky-atc-bar) in addition to base theme; either add to shop-reference extract or shop-theme.css scoped under `.shop-layout` (and match body class to ref where needed).

---

## 6. File reference

| Reference file              | Our files                                                                                                                                                                                                                                                                                     |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| docs/shop/shop-home.html    | src/pages/shop.astro, src/layouts/ShopLayout.astro, src/components/shop/CollectionLandingPage.astro, CollectionSection.astro, CollectionProductCard.astro, CollectionPageBreadcrumb.astro, CollectionToolbar.astro                                                                            |
| docs/shop/product-shop.html | src/pages/shop/[handle].astro, src/layouts/ShopProductLayout.astro, ProductPageBreadcrumb.astro, ProductHero.astro, ProductGallery.astro, ProductInfo.astro, FeatureReasons.astro, ReviewsSection.astro, FAQAccordion.astro, ValuePropsRow.astro, RelatedProducts.astro, RecentlyViewed.astro |
| Header / overlays           | Nav.astro, CartDrawer.astro, QuickViewDrawer.astro, SearchBar.astro                                                                                                                                                                                                                           |

This document plus **REFERENCE_JSON_VS_IMPLEMENTATION.md** and **WHAT_WE_ARE_MISSING.md** give the full picture of links, scripts, structure, and CSS gaps between the reference HTML and our implementation.
