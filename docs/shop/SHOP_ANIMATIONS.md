# Shopify Theme Animations (CoilShield Taste)

The Taste theme uses **`assets/coilshield-animations.css`** for custom motion. It is loaded **after** `coilshield-main.css` in `layout/theme.liquid`.

## What’s implemented

### Core (nav, CTA, product grid)

1. **Nav underline** – Animated underline on header and menu-drawer links (scale on hover/focus). Ref: [Shopify Partners – text animation](https://www.shopify.com/partners/blog/text-animation-css).
2. **CTA button** – Slide-over effect on primary and add-to-cart buttons (::before/::after).
3. **Product grid hover** – Card lift + shadow on collection product cards (`.product-card-wrapper`: `translateY(-5px)` and stronger box-shadow). Ref: [GroPulse Shopify Animation Guide](https://gropulse.com/shopify-animation-guide/).
4. **Add-to-cart micro-interaction** – Slight scale on primary/add-to-cart buttons on hover/focus (`scale(1.02)`). Ref: GroPulse.

### Expanded (footer, buttons, cards, forms)

5. **Footer link underline** – Same underline treatment as nav for `.footer .link`, `.list-menu__item--link`, and footer block links (scale on hover/focus).
6. **Secondary button** – Scale `1.02` and color/background transition on hover/focus for `.button--secondary`.
7. **Tertiary button** – Underline (::after) and slight scale on hover/focus for `.button--tertiary`.
8. **Product card badge + media** – Badge scales `1.05` on card hover; card media has subtle `scale(1.02)` on hover on viewports below 990px (desktop keeps Taste’s existing image zoom).
9. **Section header title link** – Accent underline on `.section-header .title` links (scale on hover/focus).
10. **Form field focus** – Smooth transition for border, box-shadow, and outline on `.field__input` focus.
11. **Collection card hover** – Same lift + shadow as product cards for `.collection-card-wrapper`.
12. **Quantity / pagination** – Slight scale `1.05` on `.quantity__button` and `.pagination__item` hover/focus.

All of the above are disabled or neutralized when the user prefers reduced motion (`prefers-reduced-motion: reduce`).

## Guidelines (GroPulse + performance)

- **Durations:** ≤300ms where possible (e.g. 0.25s card hover, 0.2s button scale) for mobile.
- **Accessibility:** All motion is disabled or neutralized inside `@media (prefers-reduced-motion: reduce)` (no transform, no transition, pseudo-elements hidden where relevant).
- **Performance:** CSS-only; no extra JS. Taste’s built-in “Reveal sections on scroll” (Theme settings → Animations) is unchanged.

## Files

- **Theme:** `docs/shop/theme_export__shop-coil-shield-com-taste__08FEB2026-1241pm/assets/coilshield-animations.css`
- **Layout:** `layout/theme.liquid` (stylesheet load order)
