# SHOP ISOLATED - COMPLETE SEPARATION

This directory contains ALL files related to the shop functionality, completely isolated from the rest of the theme.

## STRUCTURE

```
shop-isolated/
├── templates/        # Shop page templates
├── sections/         # Shop-related sections
├── blocks/           # Product, collection, and cart blocks
├── snippets/         # Reusable shop components
├── assets/           # JavaScript, CSS, and icons
└── layout/           # Theme layout (shared but needed for shop)

```

## WHAT'S INCLUDED

### Templates (5 files)

- `collection.json` - Collection/Shop page
- `product.json` - Product detail page
- `cart.json` - Shopping cart page
- `list-collections.json` - Collection listing
- `index.json` - Homepage (with product sections)

### Sections (13 files)

All shop-related sections including:

- Main collection
- Product information
- Product lists
- Cart
- Product recommendations
- And more...

### Blocks (40+ files)

All blocks for:

- Products (cards, galleries, details, etc.)
- Collections (cards, titles, images, etc.)
- Cart (products, summary, title)
- Filters and navigation

### Snippets (15+ files)

Reusable components for:

- Product cards and grids
- Cart components
- Collection displays
- Utility functions

### Assets (40+ files)

JavaScript files for:

- Product functionality
- Cart management
- Collection/filtering
- Shared components and utilities
- Icons

## ISOLATION STATUS

✅ **COMPLETE ISOLATION**

- All shop files are separated from non-shop content
- Dependencies on shared files (component.js, utilities.js, events.js) are included
- Theme layout is included for proper rendering
- No dependencies on blog, pages, or other non-shop functionality

## USAGE

To use this isolated shop:

1. Copy the `shop-isolated` contents to your theme root
2. Ensure shared dependencies (base.css, etc.) are still accessible
3. The shop will function independently

## DEPENDENCIES ON SHARED FILES

The shop functionality still requires these shared files from the main theme:

- `assets/base.css` - Base styles (contains shop-specific CSS)
- Other shared CSS files
- Locale files for translations
- Config files (settings_schema.json, settings_data.json)

## NOTES

- This isolation maintains functionality while separating shop-specific code
- Some files like `theme.liquid` are shared but needed for shop pages
- JavaScript dependencies (component.js, utilities.js, events.js) are included as they're essential
