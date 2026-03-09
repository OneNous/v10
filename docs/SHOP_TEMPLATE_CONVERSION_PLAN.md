# Shop Template Conversion Plan

## Files to Convert (Full Template Conversion)

### Pages

- [x] `src/pages/shop.astro` - Main shop page (based on collection.json template structure)

### Sections (from shop-isolated/sections/)

- [ ] `src/components/shop/MainCollection.astro` - Main collection section (from main-collection.liquid)

### Snippets (from shop-isolated/snippets/)

- [ ] `src/components/shop/ProductGrid.astro` - Product grid (from product-grid.liquid)
- [ ] `src/components/shop/ProductCard.astro` - Product card wrapper (from product-card.liquid)
- [ ] `src/components/shop/CardGallery.astro` - Card gallery (inferred from \_product-card-gallery.liquid usage)

### Blocks (from shop-isolated/blocks/)

- [ ] `src/components/shop/blocks/ProductCardBlock.astro` - Product card block (from \_product-card.liquid)
- [ ] `src/components/shop/blocks/ProductCardGalleryBlock.astro` - Gallery block (from \_product-card-gallery.liquid)
- [ ] `src/components/shop/blocks/PriceBlock.astro` - Price block (from price.liquid)
- [ ] `src/components/shop/blocks/ProductTitleBlock.astro` - Title block (from product-title.liquid)

### JavaScript/TypeScript (from shop-isolated/assets/)

- [ ] `src/scripts/shop/results-list.ts` - Results list component (from results-list.js)
- [ ] `src/scripts/shop/product-card.ts` - Product card component (from product-card.js)

### Utilities

- [ ] `src/utils/shop/product-grid-card-size.ts` - Card size utility (from util-product-grid-card-size.liquid)

## Status

IN PROGRESS - Converting core components first
