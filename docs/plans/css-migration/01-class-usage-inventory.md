# Step 1: Class Usage Inventory

**Phase 1 – CSS Migration (Webflow → Astro-owned)**  
**Generated**: From `src/components`, `src/pages`, `src/layouts` via `scripts/extract-classes.js`

## Summary

- **Total unique classes in use**: 735
- **Source**: All `class="..."` and `class='...'` in `.astro` and `.html` under `src/`

## Categories (used for migration prioritization)

### Webflow-specific (`w-*`) — replace or drop

- `w--current`
- `w-button`
- `w-checkbox`, `w-checkbox-input`
- `w-condition-invisible`
- `w-dyn-item`, `w-dyn-items`, `w-dyn-list`
- `w-embed`
- `w-form`, `w-form-done`, `w-form-fail`, `w-form-label`
- `w-full`
- `w-inline-block`
- `w-input`
- `w-layout-grid`
- `w-richtext`
- `w-script`
- `w-variant-*` (8 UUID variants used)

### Layout — containers, grid, flex, spacing

- **Containers**: `container-inner`, `container-small`, `page-wrapper`, `main-wrapper`
- **Grid**: `grid-1-1`, `col-50`
- **Flex**: `flex`, `flex-between`, `flex-center`, `flex-gap-0-125`, `flex-gap-0-25`, `flex-gap-0-5`, `flex-gap-0-75`, `flex-gap-1`, `flex-gap-1-5`, `flex-gap-2`, `flex-gap-3`, `flex-gap-4`, `flex-horizontal`, `flex-left`, `flex-section`, `flex-vertical`, `centered`, `left-align`, `v-flex`, `items-center`, `justify-center`
- **Spacing**: `h-h-spacer-1` … `h-h-spacer-8`, `padding-section`, `section-spacer`, `spacer-025`, `spacer-05`, `spacer-2`, `spacer-3`, `spacer-10`, `margin-top-1`, `margin__top-auto`, `section__item-padding`, `section__item-padding-10`, `no-margin`, `no-pad`, `no-pad-top`, `padding-left`

### Typography

- **Headings**: `heading-2`, `heading-style-h1` … `heading-style-h6`, `heading-style-humongous`, `section__heading`
- **Body**: `subtitle`, `p-body`, `p-large`, `p-mono-large`, `p-small`, `p-tiny`, `font-body-bolder`, `font-normal`
- **Modifiers**: `text-balance`, `text-brand-accent`, `text-center`, `text-color-accent`, `text-link`, `clamp-2lines`, `clamp-4lines`, `color__text`

### Sections & page structure

- `section`, `padding-section`, `footer`, `main-wrapper`, `page-wrapper`
- **Modifiers**: `is-cta`, `is-home-hero`, `is-preetier`, `overlapping`, `reversed`, `section_mobile-image`, `section-sticky-cards`

### Components — buttons, cards, nav, forms

- **Buttons**: `button`, `button_main`, `button_nav`, `button_dropdown`, `button__borderless`, `button__borderless-inner`, `button__form`, `button__text`, `button-group`, `buttons__wrap`, `sm__button`
- **Cards**: `card__item`, `card-blurrer`, `card__icon-bg`, `card__icon-wrap`, `card__image`, `card__image-wrap`, `card__visual-wrap`, `cs__card`, `et__card`, `large__card`, `sticky-card`, `sticky-card-overlay`, `sticky-card__img`, `sticky-card__visual`, `sticky-card__visual-wrap`, `insights-card`, `featured-product-card`, `qa_card`, `qa_card_btn`
- **Nav**: `nav-component`, `nav__wrapper`, `nav__inner`, `nav__link`, `nav__module`, `nav__module-inner`, `nav__module-text`, `nav__button-cart`, `nav__button-notifications`, `nav__button-sign-in`, `nav__expand-inner`, `nav__icon-account`, `nav__icon-wrap`, `nav__overlay`, `nav__plus`, `nav__spr`, `floating__nav-modules`, `floating__nav-modules-outter`, `floating__nav-outter`, `floating__nav-wrapper`, `floating_nav`, `dropdown__wrapper`, `m-nav`, `m-nav-link`, `m-nav__btn`, `m-nav__btn-hidden`, `m-nav__expander`, `m-nav__link`, `m-nav__links`, `m-nav__links-wrap`, `m-nav__top-wrapper`, `m-nav__wrap`, `mobile_nav`, `mobile__return`
- **Forms**: `form-group`, `form_50-wrap`, `form__button`, `form__checkboxes`, `form__closer`, `form__grid`, `form__input`, `contact__form`, `contact__form-wrapper`, `auth-form`, `auth-input`, `auth-label`, etc.

### Pretty slider / timeline / bento

- `pretty__slider`, `pretty__content__bg`, `pretty__buttons-wrap`, `pretty__button`, `pretty__button-inner`, `pretty__bg-wrap`, `pretty__bg`, `pretty__time-line`, `pretty__icon`, `pretty__icon-wrap`, `pretty__content-wrap`, `pretty__content-inner`, `pretty__content`, `pretty__content-item`, `pretty__visual-wrap`, `pretty__visual-inner`, `pretty__visual`, `perspective-top`, `evenly`
- `sticky__wrap`, `sticky__trigger`, `sticky__track`, `sticky__holder`, `sticky__card-wrap`
- `cards__wrapper`, `cards__holder`, `cards__inner`, `cards__sticky-wapper`, `bento-13`, `bento__visual`, `et__card` (with `is__bento`, `is_sticky-card`)
- `timeline__progress`, `timeline__progess-indiator`, `timeline__parent`, `timeline__list`, `timeline__item`, `timeline__year`, `timeline__buttons`, `timeline__slider`, `timeline__content-collection`, `timeline__years-collection`, `timeline-heading`, `mvno__timeline`, `swiper`, `swiper-pagination`, `swiper-wrapper`, `swiper-slide`, `swiper-next`, `swiper-prev`, `swiper-overlay`

### Visibility & state

- `hide`, `hide-on-desktop`, `hide-on-mobile`, `hide-on-tablet`, `hidden`, `sr-only`, `is-hidden`, `hidden__anim`, `hidden__rive`
- **Opacity**: `opacity-01`, `opacity-02`, `opacity-05`, `opacity-30`, `opacity-40`, `opacity-70`
- **Context**: `is-first`, `is-empty`, `relative`, `is-absolute`, `z-1`, `z-2`, `z-index-1`, `max-w-60ch`, `max-w-70ch`, `max-w-80ch`, `max-w-90ch`

### Blog, resources, legal, FAQ

- `blog-content`, `blog-rich`, `blog-tag`, `blog__content`, `blog__grid`, `blog__heading`, `blog__heading-wrap`, `blog__image-scaler`, `blog__large-slider`, `blog__link`, `blog__overlay`, `blog__slider-wrap`, `blog__thumb`, `blog__thumb-arrow`, `blog__thumbnail`, `blog__toc-wrap`, `blog__wrapper`, `blogpage__thumb`, `blog-progress-counter`
- `resource-feedback*`, `resource__filter-button`, `resource__filter-wrap`, `resource__filter_outter`, `resources__*`, `tag`, `tag-count`, `tag__form`
- `legal__toc-wrap`, `toc__contents`, `toc__inner`
- `faq-nav-grid`, `faq-nav-item`, `faq-category-section`, `faq-accordion-wrapper`, `faq-item`, `faq-question`, `faq-question-text`, `faq-icon`, `faq-answer`, `faq-answer-content`

### CTA, footer, contact, map

- `cta__inner-wrap`, `cta__text-wrap`, `cta-heading-wrap`, `cta__button`, `cta__btn-icon`, `cta__btn-text`, `cta__arrow`
- `footer__links-wrap`, `footer__spacer`, `footer-button`
- `contact__map`, `contact__scroller`, `contact__unlock`, `contact__wrap`, `contact-desktop`, `map__*`, `globe__*`, `country`
- `close__map`, `close__bg`, `map__close-x`

### Images, visuals, Rive

- `image`, `image__full`, `image__static`, `image__wrapper`, `image_test`, `visual__el`, `visual__el-wrap`, `with-bg`, `dotted-bg`, `dotted-bg-wrap`, `card-blurrer`
- `rive__bento`, `rive__hero`, `rive__inner`, `rive__visua-wrap`, `rive_wrapper`, `rive-home-hero`, `hero-rive-fallback`

### Modals, tabs, sliders, other UI

- `modal`, `modal-wrapper`, `modal__inner`, `modal__overlay`, `modal_job`, `tab__active-bg`, `tab__active-bg-wrap`, `tab__link-single`, `tab__single`, `tabs-wrap`, `tabs__wrap-outter`
- `slider-*`, `swiper-*`, `arrow`, `arrow-parent`, `arrow-wrap`, `h-arrow-parent`, `h-arrow-wrap`, `arrow__bg`, `key__*`, `separator`, `separator-top`, `loader`, `loading__text`
- `sitemap-section`, `sitemap-list`, `sitemap-link`, `sitemap-footer`, `error-page__code`, `error-page__content`, `button-group`, `calendly_form`, `cookie`, `cart-count`, `cart-drawer-button`, `shop-tabs__*`, `testimonial__*`, `team__*`, `award__*`, `offices__*`, `partner__*`, `client__*`, `clients__*`, `share__*`, `search__*`, `serach__*`, `revolution__*`, `key__*`, `study__*`, `ev__sin__item`, `basic`, `basic_secondary`, `basic-2` … `basic-7`, `basic_secondary-2` … `basic_secondary-7`

### Auth (standalone)

- `auth-page`, `auth-card`, `auth-subtitle`, `auth-form`, `auth-error`, `auth-success`, `auth-divider`, `auth-links`, `auth-submit`, `auth-field`, `auth-input`, `auth-label`

### Misc / one-off

- `__cf_email__`, `aling__down`, `trim`, `no-bg`, `white-bg`, `global-css`, `cursor`, `cursor__wrap`, `custom__cursor`, `custom__cursor-img`, `x-mark-icon`, `to-bottom`, `m__plus`, `m-line`, `m-hidden-outter`, `temp__fix`, `comming-soon`, `ext__link`, `code-embed`, `coilshield-logo`, `coilshield__logo`, `logo-text`, `logo_wrap`, `icon`, `icon-account`, `icon-cart`, `icon__svg`, `first`, `last`, `leading`, `secondary`, `borderles__underline`, `is-*` (many context modifiers)

---

## Full alphabetical list (735 classes)

See `scripts/extract-classes.js` — run `node scripts/extract-classes.js` to regenerate. Output is a JSON array of unique class names.

---

## Next step

**Step 2**: Map each of these classes to the Webflow CSS file(s) and selectors that define them → `02-webflow-selectors-used.md`.
