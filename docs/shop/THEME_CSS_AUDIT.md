# Theme CSS Audit: Override Status Checklist

Tracks **translation status** for main site → Shopify Taste so we can close gaps. See [THEME_CSS_ALIGNMENT_WEAK_POINTS.md](./THEME_CSS_ALIGNMENT_WEAK_POINTS.md) for why this matters; [THEME_BREAKPOINTS.md](./THEME_BREAKPOINTS.md) for Taste vs main site breakpoints.

**Legend:** ✅ Done (override in coilshield-main.css or coilshield-brand.css) · 🟡 Partial · ❌ Not started · N/A = no equivalent or out of scope

---

## 1. THEME_CSS_MAPPING translation status

| Purpose                                            | Theme (Liquid) selectors                                                              | Status                                  |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------- |
| Page background                                    | `body`, `--color-background`                                                          | ✅                                      |
| Text color                                         | `:root`, `.color-*`                                                                   | ✅                                      |
| Main content                                       | `main#MainContent`                                                                    | ✅                                      |
| Page width                                         | `.page-width`, `--page-width`                                                         | ✅ (vars in :root)                      |
| Section padding                                    | section spacing vars                                                                  | ✅ (--spacing-sections-\*)              |
| Font stack                                         | heading/body family                                                                   | ✅ (coilshield-brand)                   |
| Headings                                           | `.card__heading`, `.product__title`, `.section-header .title`, `.h2`                  | ✅                                      |
| Body scale                                         | `--font-body-scale`                                                                   | ✅                                      |
| Monospace / Et Mono                                | `.button`                                                                             | ✅ (coilshield-brand + coilshield-main) |
| Primary CTA                                        | `.button--primary`, product-form                                                      | ✅                                      |
| Secondary button                                   | `.button--secondary`                                                                  | ✅                                      |
| Tertiary button                                    | `.button--tertiary`                                                                   | ✅                                      |
| Cards (wrapper, inner, content, badge, price)      | `.card-wrapper`, `.card__inner`, etc.                                                 | ✅                                      |
| Product page (info, form, quantity, inputs, price) | `.product__*`, `.product-form__*`, `.field__input`                                    | ✅                                      |
| Header                                             | `.header-wrapper`, `.header`                                                          | ✅                                      |
| Footer                                             | `.footer`, `.footer__*`                                                               | ✅                                      |
| Forms / inputs                                     | `.field`, `.field__label`, `.field__input`, `.form__message`, select, checkbox, radio | ✅                                      |
| Section / section title                            | `section`, `.section-header`, `.title`                                                | ✅                                      |
| Links                                              | `a`, `.link`                                                                          | ✅                                      |

---

## 2. Section types (Taste sections)

| Section                                                             | Main site equivalent | Override status                                   |
| ------------------------------------------------------------------- | -------------------- | ------------------------------------------------- |
| header, footer                                                      | Nav, footer          | ✅                                                |
| announcement-bar                                                    | —                    | ✅ (colors)                                       |
| featured-collection, main-collection-product-grid                   | Collection/shop grid | ✅ (section + cards)                              |
| main-product                                                        | Product page         | ✅                                                |
| image-banner, image-with-text, multicolumn, multirow                | Content sections     | ✅ (image-with-text overrides in coilshield-main) |
| slideshow, video                                                    | Hero / media         | ✅ (overrides in coilshield-main)                 |
| collapsible-content                                                 | FAQ / accordion      | ✅ (colors)                                       |
| rich-text                                                           | Body content         | 🟡 (inherits body/headings)                       |
| featured-blog, main-article, main-blog                              | Blog                 | 🟡                                                |
| collection-list, main-list-collections                              | Collection list      | ✅ (cards)                                        |
| predictive-search                                                   | Search               | ✅ (colors)                                       |
| cart-drawer, cart-notification-\*                                   | Cart UI              | ✅ (colors); layout ❌                            |
| main-search                                                         | Search results page  | 🟡                                                |
| main-login, main-register, main-account, main-addresses, main-order | Account              | 🟡                                                |
| contact-form, coilshield-contact                                    | Contact              | ✅ (coilshield-contact custom)                    |
| newsletter, email-signup-banner                                     | Newsletter           | 🟡                                                |
| collage                                                             | Mixed blocks         | 🟡                                                |
| pickup-availability                                                 | —                    | ❌                                                |
| quick-order-list, bulk-quick-order-list                             | —                    | ❌                                                |
| coilshield-scrolling-text                                           | Custom               | N/A (our section)                                 |
| apps                                                                | App blocks           | N/A                                               |

---

## 3. Component inventory

| Component                             | Taste selectors                                                                   | Override status                              |
| ------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------- |
| Product card                          | `.product-card-wrapper`, `.card__inner`, `.card__media`, `.card__badge`, `.price` | ✅                                           |
| Collection card                       | `.collection-card-wrapper`                                                        | ✅ (animations + scheme)                     |
| Primary / secondary / tertiary button | `.button--primary`, `.button--secondary`, `.button--tertiary`                     | ✅                                           |
| Form field                            | `.field__input`, `.field__label`, `.form__message`, select, checkbox, radio       | ✅                                           |
| Facets / filters                      | Taste facet components                                                            | ❌                                           |
| Quantity selector                     | `.quantity__button`, `.quantity__input`                                           | ✅ (colors + focus-visible)                  |
| Variant picker (pills, dropdown)      | `.product-form__input`, variant snippets                                          | ✅ (coilshield-main: pills, dropdown, focus) |
| Pagination                            | `.pagination__item`                                                               | ✅ (animations)                              |
| Modal / drawer (quick-add, cart)      | `.quick-add-modal`, `.cart-drawer`                                                | ✅ (colors, corners, box-shadow)             |
| Breadcrumb                            | `.breadcrumb`, `.breadcrumbs`                                                     | ✅ (colors)                                  |

---

## 4. Limits (we will not match)

| Area                                              | Reason                                      |
| ------------------------------------------------- | ------------------------------------------- |
| Shopify Checkout                                  | Hosted by Shopify; not theme CSS.           |
| Customer account (order history, addresses, etc.) | Partially theme; some UI is Shopify-hosted. |
| Payment buttons (Shop Pay, etc.)                  | Shopify component styling limited.          |

---

## 5. Next actions (from weak points doc)

- [x] Add Et Mono to buttons in coilshield-brand + coilshield-main (font-family on .button).
- [x] Full form layout: label position, error state, checkbox/radio, select (coilshield-main).
- [x] Section-by-section: image-with-text, slideshow, video — overrides in coilshield-main.
- [x] Breakpoint audit: [THEME_BREAKPOINTS.md](./THEME_BREAKPOINTS.md); 750/990 documented; mobile overrides only where needed (animations).
- [x] Structure: coilshield-main has logical section comments at top (single file, no split).

Update this checklist when adding or changing overrides in `coilshield-main.css` or `coilshield-brand.css`.
