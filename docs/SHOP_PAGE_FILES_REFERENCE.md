# Shop Page Files Reference

This document identifies all files related to the shop page from both the reference HTML and Shopify template.

## Reference HTML Files

### Primary Reference

- **`temp/reference-html/services.html`** - Main reference HTML file for the shop/services page
  - Contains the original structure, styling, and content
  - Used as the design reference for the shop page implementation

## Shopify Template Files (`docs/shoptemplate/`)

### Templates (Page Structure)

- **`templates/collection.json`** - Collection/shop page template configuration
  - Defines the layout structure for collection pages
  - Contains section blocks for filters, product cards, and grid layout
  - **Status**: ✅ Integrated into `ShopProductGrid.astro`

### Sections (Main Components)

- **`sections/main-collection.liquid`** - Main collection/shop page section
  - Handles product grid rendering
  - Manages pagination and infinite scroll
  - Contains filter and sorting integration
  - **Status**: ✅ Converted to `ShopProductGrid.astro`

- **`sections/main-cart.liquid`** - Shopping cart section
  - Cart drawer functionality
  - Cart items management
  - **Status**: ⚠️ Not yet integrated (future enhancement)

- **`sections/product-list.liquid`** - Product listing component
  - Alternative product display format
  - **Status**: ⚠️ Not yet integrated

- **`sections/collection-list.liquid`** - Collection listing
  - Multiple collections display
  - **Status**: ⚠️ Not yet integrated

- **`sections/collection-links.liquid`** - Collection navigation links
  - Category/collection navigation
  - **Status**: ⚠️ Not yet integrated

### Snippets (Reusable Components)

- **`snippets/product-card.liquid`** - Product card component
  - Individual product display
  - Image gallery, title, price, variants
  - Quick add functionality
  - **Status**: ✅ Converted to `ShopProductCard.astro`

- **`snippets/product-grid.liquid`** - Product grid layout
  - Grid container and layout logic
  - Responsive grid configuration
  - **Status**: ✅ Integrated into `ShopProductGrid.astro`

- **`snippets/card-gallery.liquid`** - Product image gallery
  - Image carousel/slideshow
  - Hover effects for second image
  - **Status**: ✅ Integrated into `ShopProductCard.astro`

- **`snippets/add-to-cart-button.liquid`** - Add to cart button
  - Button with animation states
  - Variant selection handling
  - **Status**: ✅ Integrated into `ShopProductCard.astro`

- **`snippets/price.liquid`** - Price display component
  - Regular price, sale price, compare-at-price
  - Volume pricing support
  - **Status**: ✅ Integrated into `ShopProductCard.astro`

- **`snippets/quick-add.liquid`** - Quick add to cart modal
  - Modal for quick product addition
  - Variant picker integration
  - **Status**: ⚠️ Not yet integrated (future enhancement)

- **`snippets/quick-add-modal.liquid`** - Quick add modal wrapper
  - Modal container and structure
  - **Status**: ⚠️ Not yet integrated

- **`snippets/facets.liquid`** - Filter facets component
  - Product filtering UI
  - Price range, options, tags
  - **Status**: ⚠️ Not yet integrated (filtering disabled in current implementation)

- **`snippets/sorting.liquid`** - Sorting dropdown
  - Sort options (price, title, date, etc.)
  - **Status**: ✅ Integrated into `ShopProductGrid.astro`

- **`snippets/pagination-controls.liquid`** - Pagination component
  - Page navigation
  - **Status**: ⚠️ Not yet integrated (using infinite scroll in template)

- **`snippets/product-media.liquid`** - Product media display
  - Image/video handling
  - **Status**: ✅ Partially integrated (basic image display)

- **`snippets/variant-picker.liquid`** - Variant selection
  - Size, color, option selection
  - **Status**: ⚠️ Not yet integrated (basic variant support only)

### JavaScript Assets

- **`assets/product-card.js`** - Product card interactions
  - Hover effects, quick add, variant updates
  - **Status**: ✅ Converted to `src/scripts/shop-product-card.ts`

- **`assets/facets.js`** - Filter functionality
  - Filter updates, URL management
  - **Status**: ⚠️ Not yet integrated

- **`assets/quick-add.js`** - Quick add functionality
  - Modal management, product fetching
  - **Status**: ⚠️ Not yet integrated

- **`assets/results-list.js`** - Results list management
  - Infinite scroll, pagination
  - **Status**: ⚠️ Not yet integrated (basic sorting only)

- **`assets/cart-drawer.js`** - Cart drawer functionality
  - Slide-out cart, cart updates
  - **Status**: ⚠️ Not yet integrated

- **`assets/cart-icon.js`** - Cart icon with count
  - Cart count display
  - **Status**: ⚠️ Not yet integrated

- **`assets/product-form.js`** - Product form handling
  - Add to cart form submission
  - **Status**: ⚠️ Not yet integrated

### CSS Assets

- **`assets/base.css`** - Base theme styles
  - Product card styles, grid layouts
  - Hover effects, transitions
  - **Status**: ✅ Styles integrated into component `<style>` blocks

- **`assets/overflow-list.css`** - Overflow list styles
  - Filter overflow handling
  - **Status**: ⚠️ Not yet integrated

## Current Implementation Files

### Astro Components

- **`src/components/shop/ShopProductCard.astro`** ✅
  - Based on: `snippets/product-card.liquid`, `snippets/card-gallery.liquid`, `snippets/add-to-cart-button.liquid`
  - Features: Image hover, price display, add to cart, badges

- **`src/components/shop/ShopProductGrid.astro`** ✅
  - Based on: `sections/main-collection.liquid`, `snippets/product-grid.liquid`, `snippets/sorting.liquid`
  - Features: Grid layout, sorting, responsive design

### Scripts

- **`src/scripts/shop-product-card.ts`** ✅
  - Based on: `assets/product-card.js`
  - Features: Image hover effects, add to cart button handling

### Pages

- **`src/pages/services.astro`** ✅
  - Uses: `ShopProductGrid` component
  - Integrates: Shopify Storefront API
  - Features: Hero section, trust indicators, benefits, product grid

### Utilities

- **`src/utils/shopify.ts`** ✅
  - Shopify Storefront API client
  - Product fetching functionality

## Files Not Yet Integrated

### High Priority (Future Enhancements)

1. **Cart Functionality**
   - `sections/main-cart.liquid`
   - `assets/cart-drawer.js`
   - `assets/cart-icon.js`
   - `snippets/cart-summary.liquid`
   - `snippets/cart-products.liquid`

2. **Filtering**
   - `snippets/facets.liquid`
   - `assets/facets.js`
   - `snippets/facets-actions.liquid`
   - `snippets/list-filter.liquid`

3. **Quick Add Modal**
   - `snippets/quick-add.liquid`
   - `snippets/quick-add-modal.liquid`
   - `assets/quick-add.js`

### Medium Priority

4. **Variant Selection**
   - `snippets/variant-picker.liquid`
   - `snippets/variant-swatches.liquid`
   - `assets/variant-picker.js`

5. **Pagination**
   - `snippets/pagination-controls.liquid`
   - Infinite scroll implementation

6. **Product Recommendations**
   - `sections/product-recommendations.liquid`
   - `snippets/product-recommendations.liquid`

### Low Priority

7. **Collection Navigation**
   - `sections/collection-list.liquid`
   - `sections/collection-links.liquid`
   - `snippets/collection-card.liquid`

8. **Search**
   - `sections/search-results.liquid`
   - `sections/predictive-search.liquid`
   - `assets/predictive-search.js`

## Integration Status Summary

| Category       | Files | Integrated | Pending |
| -------------- | ----- | ---------- | ------- |
| **Templates**  | 1     | 1          | 0       |
| **Sections**   | 5     | 1          | 4       |
| **Snippets**   | 12    | 5          | 7       |
| **JavaScript** | 6     | 1          | 5       |
| **CSS**        | 2     | 1          | 1       |
| **Total**      | 26    | 9          | 17      |

## Notes

- The current implementation focuses on the core product display and grid functionality
- Shopify integration is configured and ready for product fetching
- Styling matches CoilShield's existing design system
- Future enhancements can be added incrementally based on business needs
