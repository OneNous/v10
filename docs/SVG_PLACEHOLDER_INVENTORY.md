# SVG Placeholder Inventory

All SVGs referenced in the codebase that serve as placeholders or fallbacks, and where they are used.

---

## Explicit placeholder SVGs

### 1. `placeholder.svg`

| Path                             | File                        | Line     | Context                                                                                            |
| -------------------------------- | --------------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `/assets/images/placeholder.svg` | `src/utils/shopify.ts`      | 671      | Fallback when product has no image: `image?.url \|\| "/assets/images/placeholder.svg"`             |
| `/assets/images/placeholder.svg` | `src/utils/shopify.ts`      | 755      | Fallback for collection featured image: `featuredImage?.url \|\| "/assets/images/placeholder.svg"` |
| `/assets/images/placeholder.svg` | `src/utils/shopify-app.ts`  | 245      | Same fallback for product image                                                                    |
| `/assets/images/placeholder.svg` | `src/utils/shopify.test.ts` | 346, 916 | Test assertions for placeholder fallback                                                           |

**Physical path:** `public/assets/images/placeholder.svg`

---

### 2. `default.svg`

| Path                               | File                              | Line | Context                                                                                                         |
| ---------------------------------- | --------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------- |
| `/assets/images/icons/default.svg` | `src/pages/categories/blog.astro` | 29   | Fallback when no thumbnail mapped: `getThumbnailForSlug(resource.slug) \|\| "/assets/images/icons/default.svg"` |

**Physical path:** `public/assets/images/icons/default.svg` — **file does not exist** (will 404)

---

### 3. HVAC product placeholders

These files exist in `public/assets/images/products/placeholders/` but are **not referenced in `src/`**. They are documented in `docs/plans/SHOP_REFERENCE_VS_CURRENT.md` as intended for Shopify theme slots.

| File                                | Physical Path                                                                  | Used In Code |
| ----------------------------------- | ------------------------------------------------------------------------------ | ------------ |
| `hvac-placeholder-product.svg`      | `public/assets/images/products/placeholders/hvac-placeholder-product.svg`      | No           |
| `hvac-placeholder-in-use.svg`       | `public/assets/images/products/placeholders/hvac-placeholder-in-use.svg`       | No           |
| `hvac-placeholder-detail.svg`       | `public/assets/images/products/placeholders/hvac-placeholder-detail.svg`       | No           |
| `hvac-placeholder-installation.svg` | `public/assets/images/products/placeholders/hvac-placeholder-installation.svg` | No           |

---

## Thumbnail fallback (eSim icon used for all HVAC articles)

| Path                                                        | File                        | Line | Context                                                                       |
| ----------------------------------------------------------- | --------------------------- | ---- | ----------------------------------------------------------------------------- |
| `/assets/images/icons/67b36c59fe49ef166e90decf_05_eSim.svg` | `src/utils/thumbnailMap.ts` | 9–43 | Used for all 19 HVAC blog post thumbnails when a specific thumbnail is mapped |

---

## Summary

| Placeholder               | Count in Code     | Purpose                                                   |
| ------------------------- | ----------------- | --------------------------------------------------------- |
| `placeholder.svg`         | 4 refs            | Shopify product/collection image fallback                 |
| `default.svg`             | 1 ref             | Blog listing thumbnail fallback                           |
| `hvac-placeholder-*.svg`  | 0                 | Present on disk but unused in src                         |
| `05_eSim.svg` (thumbnail) | 19 entries in map | Generic blog thumbnails (all HVAC articles use same icon) |

---

## Recommendations

1. **Replace `placeholder.svg`** with a branded product placeholder when Shopify images are missing.
2. **Replace `default.svg`** with a branded blog/default thumbnail.
3. **Replace `05_eSim.svg`** in `thumbnailMap.ts` with article-specific thumbnails where possible.
4. **HVAC placeholders** — wire into shop/product pages if needed, or remove if unused.
