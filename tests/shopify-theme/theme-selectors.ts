/**
 * CoilShield theme selectors for E2E tests.
 * Source: docs/shop/theme_export__shop-coil-shield-com-taste__.../
 *
 * Update these when the theme structure changes so failures point to the right elements.
 */
export const selectors = {
  /** Cart drawer (cart-drawer.liquid) */
  cartDrawer: "cart-drawer",
  cartDrawerActive: "cart-drawer.active, cart-drawer[open]",
  cartDrawerItems:
    "cart-drawer .cart-item, cart-drawer [id^='CartDrawer-Item']",

  /** Cart icon / count (cart-icon-bubble.liquid) */
  cartIconBubble: "#cart-icon-bubble",
  cartCountBubble:
    "#cart-icon-bubble .cart-count-bubble, [class*='cart-count']",

  /** Product cards (card-product.liquid, main-collection-product-grid) */
  productCard: "article.card, .card-product, [class*='product-card']",
  productCardLink: "a[href*='/products/']",

  /** Add to cart buttons */
  addToCartButton: "button:has-text('Add to cart'), [name='add']",
  chooseOptionsButton:
    "button:has-text('Choose options'), button:has-text('Choose product options')",

  /** Quick-add modal */
  quickAddModal:
    "quick-add-modal [role='dialog'], .quick-add-modal__content, quick-add-modal",

  /** Product form (product-form.js, buy-buttons.liquid) */
  productForm: "product-form",
  productFormSubmit: ".product-form__submit, .product-form .button--primary",
} as const;
