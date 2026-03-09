# Shopify App v10.2 – MCP Standards Audit

**Date**: 2025-02-07  
**App**: v10.2 (CoilShield org)  
**Reference**: `docs/SHOPIFY_CODING_RULES.md`, Shopify MCP tools

---

## 1. MCP Validation Results

### 1.1 Storefront GraphQL

| Operation            | Status   | Notes                                                            |
| -------------------- | -------- | ---------------------------------------------------------------- |
| `getProducts`        | ✅ Valid |                                                                  |
| `getProductByHandle` | ✅ Valid | Migrated from deprecated `productByHandle` to `product(handle:)` |
| `getCart`            | ✅ Valid |                                                                  |
| `createCart`         | ✅ Valid |                                                                  |
| `addCartLines`       | ✅ Valid | Uses `merchandiseId` (correct)                                   |
| `updateCartLines`    | ✅ Valid |                                                                  |
| `removeCartLines`    | ✅ Valid |                                                                  |

### 1.2 Admin GraphQL

| Operation           | Status   | Notes |
| ------------------- | -------- | ----- |
| `getCustomerOrders` | ✅ Valid |       |
| `findCustomer`      | ✅ Valid |       |
| `customerCreate`    | ✅ Valid |       |

### 1.3 Admin Extension (polaris-admin-extensions)

| Component         | Status   | Notes                                                         |
| ----------------- | -------- | ------------------------------------------------------------- |
| BlockExtension.js | ✅ Valid | `s-admin-block`, `s-stack`, `s-text`, `s-paragraph` validated |

### 1.4 Theme Extension (Liquid)

| File                    | Status   | Notes              |
| ----------------------- | -------- | ------------------ |
| coilshield-badge.liquid | ✅ Valid | Theme Check passed |
| coilshield-embed.liquid | ✅ Valid | Theme Check passed |

---

## 2. App Configuration (shopify.app.toml)

| Setting              | Value                                                       | Status        |
| -------------------- | ----------------------------------------------------------- | ------------- |
| name                 | v10.2                                                       | OK            |
| client_id            | 5774afbb...                                                 | OK            |
| application_url      | https://coilshield.com/app                                  | OK            |
| embedded             | true                                                        | OK            |
| webhooks.api_version | 2026-04                                                     | OK (webhooks) |
| access_scopes        | read_customers, write_customers, read_orders, read_products | OK            |
| auth.redirect_urls   | coilshield.com + localhost:4321                             | OK            |

---

## 3. Extensions

### 3.1 coilshield-admin

| Item        | Value                              | Status |
| ----------- | ---------------------------------- | ------ |
| api_version | 2025-10                            | OK     |
| target      | admin.product-details.block.render | OK     |
| type        | ui_extension                       | OK     |

### 3.2 coilshield-theme

| Item   | Value                              | Status |
| ------ | ---------------------------------- | ------ |
| type   | theme                              | OK     |
| Blocks | coilshield-badge, coilshield-embed | OK     |
| Schema | Valid JSON, target, enabled_on     | OK     |

---

## 4. API Versions

| Surface         | Version | Location                                           |
| --------------- | ------- | -------------------------------------------------- |
| Storefront API  | 2024-10 | src/utils/shopify.ts                               |
| Admin API       | 2024-10 | src/pages/api/shopify/sync.ts                      |
| Admin extension | 2025-10 | extensions/coilshield-admin/shopify.extension.toml |
| Webhooks        | 2026-04 | shopify.app.toml                                   |

**Note**: Different APIs version independently. Storefront/Admin 2024-10 is stable. Consider quarterly updates per Shopify recommendations.

---

## 5. Environment Variables

| Variable                               | Required          | Documented                    |
| -------------------------------------- | ----------------- | ----------------------------- |
| PUBLIC_SHOPIFY_STORE_DOMAIN            | Yes (storefront)  | .env.example                  |
| PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN | Yes (storefront)  | .env.example                  |
| SHOPIFY_ADMIN_ACCESS_TOKEN             | Optional (sync)   | .env.example                  |
| SHOPIFY_APP_API_SECRET_KEY             | Yes (app backend) | shopify.app.toml comment only |

**Recommendation**: Add `SHOPIFY_APP_API_SECRET_KEY` to .env.example if app backend/OAuth is used.

---

## 6. MCP Standards Compliance

| Rule                           | Status                             |
| ------------------------------ | ---------------------------------- |
| learn_shopify_api first        | Documented in SHOPIFY_CODING_RULES |
| validate_graphql_codeblocks    | All operations validated           |
| validate_component_codeblocks  | Admin block validated              |
| validate_theme                 | Theme Liquid validated             |
| Fragments for cart             | CartFields fragment used           |
| userErrors on mutations        | All mutations request userErrors   |
| merchandiseId in CartLineInput | Implemented                        |
| Full GIDs (no strip)           | product.id preserved               |
| Logger (no console.log)        | @utils/logger used                 |
| TypeScript types               | Raw\* interfaces, no any           |

---

## 7. Fixes Applied

1. **productByHandle deprecation** → Migrated to `product(handle: $handle)` in shopify.ts ✅
2. _(Optional)_ Add SHOPIFY_APP_API_SECRET_KEY to .env.example

---

## 8. Summary

**Overall**: v10.2 is fully aligned with MCP standards. productByHandle → product migration applied. All validations pass.
