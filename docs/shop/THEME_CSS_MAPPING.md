# Theme CSS Mapping: Main Site ↔ Liquid (Taste)

This document maps **main CoilShield site** (Astro) component classes to **Shopify Taste theme** (Liquid) class names. CoilShield theme overrides (e.g. `coilshield-brand.css`, `coilshield-main.css`) target the **Liquid** selectors so the store looks identical to the main site while keeping Taste structure and JS intact.

**Single source of truth for design:** [src/styles/variables.css](../../src/styles/variables.css). Theme consumes tokens via `coilshield-tokens.css` (generated with `npm run export-shop-tokens`).

**Override status legend:** Done = override in theme CSS; Partial = some rules missing; Not started = no override yet; N/A = no equivalent or out of scope.

**Main site CSS sources:** [webflow-framework.css](../../src/styles/webflow-framework.css), [custom.css](../../src/styles/custom.css), [variables.css](../../src/styles/variables.css), [global.css](../../src/styles/global.css).

---

## Global / layout

| Purpose         | Main site selector(s)                                                    | Theme (Liquid)                                                           | Status |
| --------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------ |
| Page background | `body`, `.main-wrapper`; `:root` / `--color--background` (variables.css) | `body`; Taste `--color-background` → override with `--color--background` | Done   |
| Text color      | `:root` `--color--text`, `--color--text-body` (variables.css)            | `:root`, `.color-*` → CoilShield tokens                                  | Done   |
| Main content    | `#MainContent` (skip link target)                                        | `main#MainContent` (same)                                                | Done   |
| Page width      | Container / section width (layout vars)                                  | `.page-width`; Taste `--page-width`                                      | Done   |
| Section padding | `.padding-section`, `.section` (webflow-framework.css)                   | `.section-*-padding`, Taste spacing vars (`--spacing-sections-*`)        | Done   |

---

## Typography

| Purpose    | Main site selector(s)                                                                                 | Theme (Liquid)                                                                           | Status |
| ---------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------ |
| Font stack | `:root` `--font-family--display`, `--font-family--body` (variables.css); Satoshi in webflow-framework | `--font-heading-family`, `--font-body-family` (coilshield-brand.css)                     | Done   |
| Headings   | `.heading-style-h1` … `.heading-style-h6` (webflow-framework.css); vars `--h1--font-size` etc.        | `.card__heading`, `.product__title`, `.header__heading`, `.h2`, `.section-header .title` | Done   |
| Body       | `body` font-size from global.css; `--font-body-scale` (variables.css)                                 | `body`; Taste `--font-body-scale` overridden in :root                                    | Done   |
| Monospace  | `:root` `--font-family--monospaced` (Et Mono); `.button__text` (webflow-framework.css)                | `.button`, `.button--primary`, etc. (coilshield-main.css)                                | Done   |

---

## Buttons

All theme CTAs use the **same CSS and behavior as the main site**: Et Mono, CoilShield tokens, simple hover (no slide/scale). See coilshield-main.css; coilshield-animations.css has tertiary underline only.

| Purpose     | Main site selector(s)                                                                                                    | Theme (Liquid)                                                                                                                   | Status |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Primary CTA | `.button_main`, `.button__text`; variant basic (webflow-framework.css, custom.css); `--color--button-bg` (variables.css) | `.button--primary`, `.product-form__submit`, `.product-form .button--primary`, `.coilshield-contact__submit .button`, Buy it now | Done   |
| Secondary   | `.button_main` variant basic_secondary; `.button__text.basic_secondary` (webflow-framework.css)                          | `.button--secondary`                                                                                                             | Done   |
| Tertiary    | `.button_dropdown`, simple links (custom.css)                                                                            | `.button--tertiary` (underline on hover)                                                                                         | Done   |
| Full width  | —                                                                                                                        | `.button--full-width`                                                                                                            | N/A    |
| Disabled    | —                                                                                                                        | Primary `[disabled]` / `[aria-disabled]`: accent, not-allowed                                                                    | Done   |

---

## Cards (product / collection)

| Purpose    | Main site selector(s)                         | Theme (Liquid)                                                    | Status |
| ---------- | --------------------------------------------- | ----------------------------------------------------------------- | ------ |
| Wrapper    | (Shop on theme only)                          | `.card-wrapper`, `.product-card-wrapper`                          | Done   |
| Card block | `.et__card.is__bento` (content cards on main) | `.card`, `.card--standard`, `.card--media`, `.card__inner`        | Done   |
| Media area | —                                             | `.card__media`, `.media`, `.media--transparent`                   | Done   |
| Content    | —                                             | `.card__content`, `.card__information`                            | Done   |
| Title      | —                                             | `.card__heading`, `.card__heading h3` or link inside              | Done   |
| Badge      | —                                             | `.card__badge`, `.badge`, `.badge--bottom-left`                   | Done   |
| Price      | —                                             | `.price`, `.price__regular`, `.price__sale` (component-price.css) | Done   |
| Quick add  | —                                             | `.quick-add`, `.quick-add__submit`, `.quick-add-modal`            | Done   |

---

## Product page

| Purpose        | Main site selector(s)                                                           | Theme (Liquid)                                                                                   | Status |
| -------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| Product block  | —                                                                               | `.product`, `.product__media-wrapper`, `.product__info-wrapper`, `.product__info-container`      | Done   |
| Title          | —                                                                               | `.product__title`                                                                                | Done   |
| Form           | `.form__input`, `.form__button` (webflow-framework.css) for form styling intent | `.product-form`, `#product-form-*`                                                               | Done   |
| Quantity       | —                                                                               | `.product-form__quantity`, `.quantity__input`                                                    | Done   |
| Variant picker | `.form__input` (webflow-framework.css) for input styling intent                 | `.product-form__input`, `.product-form__input--pill`, `--dropdown`, `--swatch`, variant snippets | Done   |
| Buy buttons    | —                                                                               | `.product-form__buttons`, `.button--primary`, `.button--secondary`                               | Done   |
| Price display  | —                                                                               | `.price`, `.price__container`                                                                    | Done   |
| Collapsible    | —                                                                               | `.collapsible-content`, `.caption-with-letter-spacing`                                           | Done   |

---

## Header & footer

| Purpose           | Main site selector(s)                                                                        | Theme (Liquid)                                                                                                                | Status |
| ----------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------ |
| Header            | `.nav__wrapper`, `.nav__inner`, `.nav__single-link` (webflow-framework.css)                  | `.header`, `.header-wrapper`, `.header__heading`, `.header__icons`                                                            | Done   |
| Logo              | Nav logo link (inside .nav)                                                                  | `.header__heading-link`, `.header__heading-logo-wrapper`                                                                      | Done   |
| Footer            | `.section.footer`, `.padding-section[color-mode="dark"]` (webflow-framework.css, custom.css) | `.footer`, `.footer__*`, section color scheme                                                                                 | Done   |
| Footer bottom bar | Main site footer caption/links (centered, body font)                                         | `.footer__copyright`, `.footer__content-bottom-wrapper:has(.footer__copyright)` — centered flex, body font, bullet separators | Done   |

---

## Forms & inputs

| Purpose | Main site selector(s)                                                        | Theme (Liquid)                                       | Status |
| ------- | ---------------------------------------------------------------------------- | ---------------------------------------------------- | ------ |
| Field   | `.form__input`, `.form__button`, `.form__checkboxes` (webflow-framework.css) | `.field`, `.field__label`, `.field__input`           | Done   |
| Contact | Main site contact form components                                            | `.coilshield-contact__*` (coilshield-contact.liquid) | Done   |

---

## Sections

| Purpose       | Main site selector(s)                                                         | Theme (Liquid)                                    | Status |
| ------------- | ----------------------------------------------------------------------------- | ------------------------------------------------- | ------ |
| Section       | `.section`, `.padding-section` (webflow-framework.css)                        | `section`, `.section-*-padding`, `.page-width`    | Done   |
| Section title | `.section__heading` (if present); heading-style-h2/h3 (webflow-framework.css) | `.section-header`, `.title`, section block titles | Done   |
| Divider       | —                                                                             | `.section-divider`, `.border-top` (if present)    | N/A    |

**Section panels (rounded, no straight grey bars):** In `coilshield-main.css`, main content sections use rounded corners and inset margin instead of full-width grey dividers. Variables: `--coilshield-section-radius` (1.25rem), `--coilshield-section-margin` (1rem; 0.75rem on mobile). First section under nav has bottom-only radius; other sections and footer have full radius (footer top-only). Header and announcement bar use rounded bottom; no `border-bottom`/`border-top` hard lines.

---

## Links

| Purpose                         | Main site selector(s)                                | Theme (Liquid)                                                                                   | Status |
| ------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------ |
| Default links                   | `a`, `.link`; color-mode link overrides (custom.css) | `a`, `.link`, `.link--text`                                                                      | Done   |
| Nav link underline              | (custom.css / coilshield-animations: nav hover)      | `.header__inline-menu .header__menu-item`, `.menu-drawer__menu-item` (coilshield-animations.css) | Done   |
| Footer links (no underline/bar) | —                                                    | Footer link `::after` removed in coilshield-animations.css                                       | Done   |

---

## Contrast (WCAG AA)

| Purpose                                      | Main site / target                                            | Theme (Liquid)                                                                                                   | Status |
| -------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------ |
| Body text                                    | Solid `--color--text` / `--color--text-body` (no low-opacity) | `body` overridden in coilshield-main.css; Taste’s `rgba(foreground, 0.75)` replaced                              | Done   |
| Price (compare-at, unit)                     | Body color on light background                                | `.price--on-sale .price-item--regular`, `.unit-price` → `--color--text-body`                                     | Done   |
| Slider (counter, arrows, disabled)           | Readable labels and icons                                     | `.slider-counter__link--numbers`, `.slider-button`, disabled icon → body/n-500                                   | Done   |
| Quick-add toggle, variant disabled, captions | Muted but ≥4.5:1                                              | `.quick-add-modal__toggle`, variant picker disabled label, volume/pickup/article captions → `--color--text-body` | Done   |
| Footer / header on dark                      | Light text on dark                                            | `--swatch--n-200` on `--swatch--n-800` (existing)                                                                | Done   |
| Audit note                                   | —                                                             | See [CONTRAST_AUDIT.md](CONTRAST_AUDIT.md)                                                                       | Done   |

---

## Animations (GSAP + ScrollTrigger + CSS)

**How to enable scroll animations:** In the Shopify theme editor go to **Theme settings → Animations** and turn on **Reveal sections on scroll**. (Taste defaults this to on.) When enabled, GSAP + ScrollTrigger and `coilshield-gsap.js` load and run the scroll reveals below; button and quick-add CSS animations work regardless.

| Purpose                                                               | Implementation                                                                                                                      | Status |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Scroll reveal (cards, headings, footer, image-with-text, multicolumn) | GSAP + ScrollTrigger in `coilshield-gsap.js`; loaded only when “Reveal sections on scroll” is on; respects `prefers-reduced-motion` | Done   |
| Optional: stagger children                                            | Add `data-coilshield-stagger` to a wrapper; children animate with stagger (main site “stagger-smaller”)                             | Done   |
| Optional: image parallax                                              | Add `data-coilshield-parallax` to media element; light yPercent scrub (main site “imageParalaxPure”)                                | Done   |
| Optional: clip-in reveal                                              | Add `data-coilshield-clip`; scale + clipPath scrub (main site “clipInNb”)                                                           | Done   |
| Optional: scroll-linked y                                             | Add `data-coilshield-speed="1"` or `"2"` or `"3"`; subtle y movement, desktop only (main site “speedOneTwo”)                        | Done   |
| Main site ↔ theme reference                                           | See [GSAP_MAIN_SITE_TO_THEME.md](GSAP_MAIN_SITE_TO_THEME.md) for full list and porting notes                                        | Done   |
| GSAP source                                                           | CDN (gsap@3.14.2 + ScrollTrigger); `coilshield-gsap.js` in theme assets                                                             | Done   |
| Button active feedback                                                | Subtle scale 0.98 on primary/secondary/submit in coilshield-animations.css                                                          | Done   |
| Quick-add modal open                                                  | Content fade + slide (opacity + translateY) in coilshield-animations.css                                                            | Done   |
| Cart drawer                                                           | Taste’s component-cart-drawer.css (slide); no change                                                                                | N/A    |
| Form focus                                                            | Field border/outline transition in coilshield-animations.css (§10)                                                                  | Done   |

---

## Usage

- **When adding or changing theme overrides:** Target the **Theme (Liquid)** selectors in `coilshield-brand.css` or `coilshield-main.css`; use only variables from `coilshield-tokens.css` (e.g. `var(--color--text)`, `var(--color--accent)`, `var(--swatch--n-*)`).
- **When adding new Liquid sections/snippets:** Use Taste's existing class names (e.g. `card__heading`, `button--primary`) so existing CoilShield overrides apply; extend this mapping if you introduce new patterns.
- **After changing [variables.css](../../src/styles/variables.css):** Run `npm run export-shop-tokens` and re-upload or repackage the theme so `coilshield-tokens.css` stays in sync.
- **Override status:** Update the Status column when you add or complete overrides so this doc stays the single checklist for Phase 2 work.
