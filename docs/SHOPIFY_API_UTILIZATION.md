# Shopify Storefront API Utilization

Overview of what we use vs. what’s available in the Storefront API.

---

## What We Use

### Products

| Feature                        | Used | Notes                                                         |
| ------------------------------ | ---- | ------------------------------------------------------------- |
| `products` query               | ✅   | `getShopifyProducts`, `getShopifyProductsSortable`            |
| `product(handle)` query        | ✅   | `getShopifyProductByHandle`                                   |
| `productRecommendations`       | ✅   | `getProductRecommendations` for product detail page           |
| Product sort keys              | ✅   | ID, TITLE, BEST_SELLING, PRICE, etc.                          |
| Product images                 | ✅   | First image only; `images(first: 1)` or `first: 6` for detail |
| Product variants               | ✅   | ID, title, price, availableForSale                            |
| `descriptionHtml`              | ✅   | Fetched for product detail; not used on cards                 |
| `collections` query            | ❌   | Not used (we group by handle pattern instead)                 |
| `productByHandle` with `query` | ❌   | Not used                                                      |
| Product metafields             | ❌   | Not fetched                                                   |
| Product tags                   | ❌   | Not fetched                                                   |
| Product media (video, 3D)      | ❌   | Only images used                                              |
| Multiple images per variant    | ❌   | Only first image per product                                  |

### Cart

| Feature                           | Used | Notes                                                   |
| --------------------------------- | ---- | ------------------------------------------------------- |
| `cartCreate`                      | ✅   |                                                         |
| `cart` query                      | ✅   | `getCart`                                               |
| `cartLinesAdd`                    | ✅   |                                                         |
| `cartLinesUpdate`                 | ✅   | Debounced quantity updates                              |
| `cartLinesRemove`                 | ✅   |                                                         |
| `cartBuyerIdentityUpdate`         | ✅   | Email, phone, country, customerAccessToken for pre-fill |
| `cartDiscountCodesUpdate`         | ✅   | Discount code field on cart page                        |
| `cartAttributesUpdate`            | ✅   | UTM and other tracking attributes                       |
| Cart delivery groups / shipping   | ❌   | Not used; no estimated shipping                         |
| Cart note                         | ❌   | Not used                                                |
| Selling plan (subscriptions)      | ❌   | Not used                                                |
| Cart line selling plan allocation | ❌   | Not used                                                |

### Customer / Checkout

| Feature                                 | Used | Notes                                               |
| --------------------------------------- | ---- | --------------------------------------------------- |
| `customerAccessToken` in buyer identity | ✅   | Authenticated checkout                              |
| Localization (country, language)        | ⚠️   | `countryCode` in buyer identity; no full locale API |
| Localization API (`localization`)       | ❌   | Not used                                            |
| `shop` query (currency, etc.)           | ❌   | Not used                                            |

### Other Storefront Features

| Feature                          | Used | Notes                                                        |
| -------------------------------- | ---- | ------------------------------------------------------------ |
| `shop` query                     | ❌   | Could get shop name, description, currency                   |
| `metaobjects`                    | ❌   | Not used                                                     |
| `menu` / `menuByHandle`          | ❌   | Not used (we use static nav)                                 |
| `page` / `pages`                 | ❌   | Not used                                                     |
| `blog` / `article`               | ❌   | Not used                                                     |
| `urlRedirects`                   | ❌   | Not used                                                     |
| Customer API (orders, addresses) | ❌   | Admin API used for account sync; not Storefront Customer API |
| Predictive Search                | ❌   | Not implemented                                              |
| Predictive Search API            | ❌   | Not used                                                     |

---

## Possible Improvements

1. **Estimated shipping** – Use cart `deliveryGroups` / `deliveryOptions` to show estimates.
2. **Shop info** – Use `shop` query for currency, policies, or store name.
3. **Collections** – Use `collections` if Shopify collections exist instead of grouping by handle.
4. **Product metafields** – Fetch if product specs/install guides are stored in metafields.
5. **Multiple product images** – Use full image set for galleries and zoom.
6. **Variant images** – Use variant-specific images when available.
7. **Predictive search** – Add search-as-you-type with Storefront Predictive Search.
8. **Localization** – Use `localization` for multi-currency or multi-language.

---

## Summary

- **Products:** Strong coverage (list, by handle, recommendations, sorting, variants).
- **Cart:** Strong coverage (create, add/update/remove lines, buyer identity, discounts, attributes).
- **Gaps:** Collections, metafields, full image set, estimated shipping, shop info, predictive search, localization.
