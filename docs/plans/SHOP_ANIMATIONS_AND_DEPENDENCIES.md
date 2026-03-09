# Shop: Animations, Components & Dependencies

Inventory of what the **Holstee reference** uses vs what we have, and what’s left to add or align.

---

## 1. Dependencies (package.json)

| Reference / need     | Our stack           | Status                                                                                                                                                 |
| -------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| jQuery               | —                   | **Not used** – we use vanilla TS + Astro. No need to add.                                                                                              |
| vendor.js / theme.js | —                   | Reference theme bundles; we replicate behavior in `@scripts` (shopify-cart, product page script).                                                      |
| Photoswipe           | —                   | **Not used** – we use a simple dialog lightbox. Optional to add later.                                                                                 |
| Swiper               | `swiper` ^12.0.3    | **Present** – used elsewhere (Testimonials, Team, Timeline, Blog). Not yet used on **shop** (gallery, related, announcement).                          |
| GSAP                 | `gsap` ^3.14.2      | **Present** – scroll animations, hero, modals. Shop pages don’t have `[data-hero]` / `[data-trigger]`, so scroll animations don’t run there by design. |
| Lenis                | `lenis` ^1.3.17     | **Present** – smooth scroll; initialized on all pages via `init-page-scripts-optimized`.                                                               |
| Motion               | `motion` ^12.25.0   | **Present** – cursor, etc. Not required for shop.                                                                                                      |
| Split Type           | `split-type` ^0.3.4 | **Present** – text animations. Optional for shop headings.                                                                                             |

**Summary:** No new npm dependencies are required for shop. We already have Swiper and GSAP if we want shop-specific animations or carousels.

---

## 2. Animation variables (CSS)

Reference uses:

- `--animation-nav`, `--animation-default`, `--animation-fast`
- `--duration-default`, `--duration-image`
- `--transform-origin-start`, `--transform-origin-end`

**Status:** All of these are already defined in `src/styles/shop-reference.css` under `.shop-layout`. No change needed.

---

## 3. Animations / transitions not yet used on shop

| Item                          | Reference                                          | Current                                                   | Action                                                                                |
| ----------------------------- | -------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Page load (FOUC)**          | Body gets class `page-loaded` after load.          | Body has `shop-layout` only.                              | Add `page-loaded` (and optionally `blocks-corner--slightly`) on load for shop layout. |
| **Section entrance**          | Sections can fade/slide in.                        | No section entrance on shop.                              | Optional: add `data-section-animate` + CSS or a small shop script using GSAP.         |
| **Sticky ATC bar**            | Bar appears on scroll.                             | We have a sticky bar; behavior is in product page script. | Done. Optional: add transition using `--animation-default`.                           |
| **Drawer open/close**         | Theme uses transition.                             | CartDrawer uses CSS transition.                           | Done.                                                                                 |
| **Gallery slide**             | Swiper or similar.                                 | Custom prev/next + thumbnails.                            | OK. Optional: replace with Swiper for ref parity.                                     |
| **Related products carousel** | Ref uses Swiper for “featured collection” sliders. | RelatedProducts is a grid.                                | Optional: add Swiper carousel variant for “You may also like”.                        |
| **Announcement bar**          | Ref uses Swiper for multiple slides.               | ShopAnnouncementBar is single message.                    | Optional: multi-slide announcement with Swiper.                                       |

---

## 4. Components not yet added or fully aligned

| Component            | Reference                                                        | Current                                                   | Notes                                                                          |
| -------------------- | ---------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Menu drawer**      | `menu-drawer`, `drawer drawer--left`                             | Nav handles mobile; no separate menu drawer.              | OK to keep single Nav.                                                         |
| **Search drawer**    | `search-drawer-button`, `SearchDrawer`                           | No shop-specific search drawer.                           | Optional.                                                                      |
| **Quick view modal** | `quick-view-modal`, `drawer drawer--right`                       | No quick view; cards link to product page.                | Optional: add QuickView drawer + “Quick view” on cards.                        |
| **Sticky header**    | `is="sticky-header"`, `data-sticky-type="always"`                | Nav may already be sticky via layout/CSS.                 | Confirm Nav sticky behavior; add class/attr if we want ref parity.             |
| **Section dividers** | `section-divider`, `border-top` between sections                 | One divider on collection; none between product sections. | Add dividers between product-page sections (see SHOP_REFERENCE_VS_CURRENT.md). |
| **FAQ heading**      | `section__header--vertical`, **h2 "Frequently Asked Questions"** | FAQAccordion has no section heading.                      | Add wrapper + h2 “Frequently Asked Questions”.                                 |

---

## 5. Scripts

| Script          | Reference                    | Current                                                                                         |
| --------------- | ---------------------------- | ----------------------------------------------------------------------------------------------- |
| Cart / checkout | Shopify shop-js, cart sync   | `shopify-cart.ts`, CartDrawer, checkout redirect.                                               |
| Product form    | Theme product form JS        | Product page script: variants, quantity, gallery, sticky bar, zoom, recently viewed.            |
| Media gallery   | media-gallery.js, photoswipe | Inline lightbox + gallery logic on product page.                                                |
| Theme init      | vendor.js, theme.js          | Our `page-init-browser` → `init-page-scripts-optimized`; `initShopifyCartUI()` on shop/product. |

No reference-only scripts are required; we’ve replaced them with our own.

---

## 6. Recommended next steps (priority)

1. **Body class** – Add `page-loaded` (and optionally `blocks-corner--slightly`) on shop layout after load.
2. **Section entrance** – Optional: add CSS or a small script for `[data-section-animate]` on shop sections using `--animation-default`.
3. **Section dividers / FAQ heading** – Align with SHOP_REFERENCE_VS_CURRENT.md (structure).
4. **Optional enhancements** – Announcement bar Swiper, Related products Swiper, Quick view drawer, Product gallery Swiper – as needed for design/UX.

---

**Last updated:** 2026-02-08
