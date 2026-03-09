# Shop: Animations, Components & Dependencies

Reference: `docs/shop/shophome.html`, `docs/shop/shoproduct.html` (Holstee).

## In reference vs our implementation

| Item                           | Reference                                                                                                                               | Our implementation                                                                                                                                                                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Swiper**                     | Product media gallery: `.product__media-gallery-viewer.swiper`, `.swiper-wrapper`, `.swiper-slide`; announcement bar as swiper carousel | Swiper in package.json; lazy-loaded when `.swiper` exists. Product gallery: optional Swiper markup + `setupProductMediaGallerySwiper` in sliders.ts. Announcement bar: single slide (no Swiper). |
| **Animation vars**             | `--animation-nav`, `--animation-default`, `--animation-fast`                                                                            | In `shop-reference.css` (scoped to `.shop-layout`).                                                                                                                                              |
| **Motion / scroll animations** | `motion-element` with `data-motion="fade-up"`, `data-motion="zoom-out-sm"`, `data-motion-delay`                                         | Optional `[data-motion]` script using Motion library on shop pages.                                                                                                                              |
| **Accordion**                  | `.accordion-details`, `.accordion-details__summary`, `.accordion-details__content`, icon rotate on open                                 | FAQAccordion.astro uses same classes; transition for icon in shop-theme or reference CSS.                                                                                                        |
| **Drawer**                     | `.drawer`, `[open]`, `.drawer__inner`, `.fixed-overlay`                                                                                 | CartDrawer.astro with `[data-cart-drawer]`, custom open/close.                                                                                                                                   |
| **Reviews**                    | Stamped.io (widget.min.css/js), Judge.me (jdgm-\*)                                                                                      | ReviewsSection.astro placeholder; optional Stamped/Judge.me if env/config added later.                                                                                                           |
| **Image zoom**                 | PhotoSwipe (`js-photoswipe--zoom`)                                                                                                      | ProductGallery has zoom button; full PhotoSwipe not added (optional).                                                                                                                            |

## Dependencies (package.json)

- **gsap** – Used site-wide; shop uses for any shared animations.
- **swiper** – Used for product media carousel and (reference) announcement bar.
- **motion** – Used for optional `[data-motion]` on shop (fade-up, zoom-out-sm).
- **lenis** – Smooth scroll (site-wide).

Not added (reference-only / optional):

- **PhotoSwipe** – Image zoom modal; can add if needed.
- **Stamped.io / Judge.me** – Third-party review widgets; integrate via snippet/env when desired.

## Components

- **ProductGallery** – Main image + thumbs; supports Swiper for main carousel when multiple images.
- **FAQAccordion** – `accordion-details` markup; toggles `open` and icon.
- **ShopAnnouncementBar** – Single message; reference can be multi-slide Swiper (optional).
- **CartDrawer** – Slide-out cart; not using native `<dialog>` to match reference behavior.

## Scripts

- **init-page-scripts-optimized.ts** – Loads Swiper when `.swiper` exists and calls `initSliders()` (includes product media gallery).
- **sliders.ts** – `setupProductMediaGallerySwiper()` for `.product__media-gallery-viewer.swiper`.
- **shop-motion.ts** – Animates `[data-motion="fade-up"]` and `[data-motion="zoom-out-sm"]` on shop layout (Motion library).
- **shopify-cart.ts** – Cart, add-to-cart, checkout (no animation deps).

## Shop CSS sources

| Doc file                        | Added as                                                      | Notes                                                                                           |
| ------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `docs/shop/main-product.css`    | `src/styles/shop-main-product.css` (scoped to `.shop-layout`) | Product layout, media gallery, blocks, inventory, product-form, payment button, recipient form. |
| `docs/shop/product-variant.txt` | Same file (variant picker, pills, swatch, dropdown)           | `variant-selects` and `.product-form__input--*` rules.                                          |
| `docs/shop/shophome.css.txt`    | Covered by `shop-reference.css` + `shop-main-product.css`     | Full theme (~15k lines); `shop-reference.css` was built from the inline theme in the HTML.      |
| `docs/shop/shopproduct.css.txt` | Same as above                                                 | Same theme as shophome; product-specific rules in `shop-main-product.css`.                      |

ShopLayout loads: `global.css` → `shop-reference.css` → `shop-theme.css` → `shop-main-product.css`.

## Adding more later

1. **Reviews**: Add Stamped or Judge.me script/link in ShopLayout when `PUBLIC_STAMPED_KEY` or similar is set; keep ReviewsSection as wrapper.
2. **Announcement bar carousel**: Add `swiper` + `swiper-wrapper` + multiple `swiper-slide` in ShopAnnouncementBar and ensure a generic “announcement” Swiper init in sliders or a dedicated script.
3. **PhotoSwipe**: Add dependency and `data-image-zoom` / `js-photoswipe--zoom` handler to open zoom modal.
