# SHOPIFY_CODING_RULES.md – Shopify Development Guide for CoilShield

This document defines rules, conventions, and best practices for developing with Shopify in the CoilShield project. Use it alongside `CLAUDE.md` for all Shopify-related work.

---

## 1. Project Context

### 1.1 Two Shopify Surfaces

| Surface               | Purpose                                     | APIs                           | Location                                                      |
| --------------------- | ------------------------------------------- | ------------------------------ | ------------------------------------------------------------- |
| **Custom storefront** | Shop, product pages, cart on our Astro site | Storefront API                 | `src/`, `src/utils/shopify.ts`, `src/scripts/shopify-cart.ts` |
| **Shopify app**       | Theme blocks, Admin blocks                  | Theme Extension API, Admin API | `extensions/`, `shopify.app.toml`                             |

### 1.2 Data Flow

- **Browse & cart** → Our site (Astro), powered by **Storefront API**
- **Checkout** → Shopify hosted checkout (`cart.checkoutUrl`)
- **Admin blocks** → Shopify Admin (product details), powered by **Admin API**
- **Theme blocks** → Theme editor (sections, app embeds) on the Shopify storefront

---

## 2. Shopify MCP Server – Mandatory Usage

When working with Shopify in Cursor, the **Shopify MCP server** must be used. Follow these rules:

### 2.1 First Step: `learn_shopify_api`

**Always call `learn_shopify_api` first** before any other Shopify MCP tool. It returns a `conversationId` that must be passed to every subsequent call.

| API                           | When to use                                          |
| ----------------------------- | ---------------------------------------------------- |
| `admin`                       | Admin GraphQL (orders, customers, products, etc.)    |
| `storefront-graphql`          | Storefront API (products, cart, checkout URL)        |
| `liquid`                      | Theme extensions, Liquid templates, blocks, sections |
| `polaris-admin-extensions`    | Admin UI extensions (blocks, actions)                |
| `polaris-checkout-extensions` | Checkout UI extensions                               |
| `hydrogen`                    | Hydrogen storefront (if we adopt it)                 |

For our project, use at least:

- `storefront-graphql` – shop, cart, products on the site
- `admin` – `/api/shopify/sync`, order/customer sync
- `liquid` – theme blocks in `extensions/coilshield-theme/`
- `polaris-admin-extensions` – Admin block in `extensions/coilshield-admin/`

### 2.2 GraphQL Validation – Required

**All GraphQL operations must be validated** with `validate_graphql_codeblocks`.

- **Admin API** → `api: "admin"`
- **Storefront API** → `api: "storefront-graphql"`

Do not deploy or commit GraphQL queries/mutations without validation. This prevents schema drift and hallucinated fields.

### 2.3 Component Validation – Required for Extensions

When generating Polaris Admin Extension or Checkout Extension code:

- **Always call** `validate_component_codeblocks` after generating code
- Use the correct `api` and `extensionTarget` for the surface
- Fix any validation errors before committing

### 2.4 Theme Validation – Required for Liquid

When creating or modifying Liquid files in theme extensions:

- Use `validate_theme` with `absoluteThemePath` and `filesCreatedOrUpdated`
- Include all modified `.liquid`, `.json` (locales, config), and related JS/CSS files

### 2.5 Schema Introspection

Use `introspect_graphql_schema` to explore:

- Queries, mutations, types
- Correct field names and argument types
- API-specific schema (admin vs storefront-graphql)

Use short search terms (e.g. `product`, `cart`, `order`) for better results.

### 2.6 Documentation Lookup

- **search_docs_chunks** – search Shopify docs for examples and patterns
- **fetch_full_docs** – retrieve full documentation pages by path

Prefer these over assumptions when implementing new features.

---

## 3. Environment Variables

### 3.1 Required for Shop/Cart (Storefront)

| Variable                                 | Purpose                                   | Where used             |
| ---------------------------------------- | ----------------------------------------- | ---------------------- |
| `PUBLIC_SHOPIFY_STORE_DOMAIN`            | Store domain (e.g. `store.myshopify.com`) | `src/utils/shopify.ts` |
| `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Storefront API access token               | `src/utils/shopify.ts` |

### 3.2 Optional for Order/Customer Sync (Admin)

| Variable                     | Purpose                       | Where used                      |
| ---------------------------- | ----------------------------- | ------------------------------- |
| `SHOPIFY_ADMIN_ACCESS_TOKEN` | Admin API token (server-side) | `src/pages/api/shopify/sync.ts` |

### 3.3 App Configuration

The Shopify app (`shopify.app.toml`) uses:

- `SHOPIFY_APP_API_SECRET_KEY` – for app backend (if applicable)
- OAuth URLs, scopes – configured in `shopify.app.toml`

See `docs/SHOPIFY_INTEGRATION.md` and `.env.example` for setup details.

---

## 4. API Usage Rules

### 4.1 Storefront API (Public)

- **Endpoint**: `https://{STORE_DOMAIN}/api/{VERSION}/graphql.json`
- **Auth**: `X-Shopify-Storefront-Access-Token` header
- **Use for**: Products, cart create/get/add/update/remove, checkout URL
- **Never**: Expose Admin token; Storefront API is public-facing

**Current version**: `2024-10` (see `src/utils/shopify.ts`). Update deliberately and test.

### 4.2 Admin API (Server-Side Only)

- **Endpoint**: `https://{STORE_DOMAIN}/admin/api/{VERSION}/graphql.json`
- **Auth**: `X-Shopify-Access-Token` header
- **Use for**: Orders, customers, products (Admin context)
- **Never**: Call from client-side; Admin token must stay server-side

**Current version**: `2024-10` (see `src/pages/api/shopify/sync.ts`).

### 4.3 ID Formats

- **Storefront**: GIDs like `gid://shopify/ProductVariant/123456`
- **Admin**: Same GID format
- **Cart ID**: Full value including `?key=...` when provided by Shopify

Always use full GIDs. Do not strip or transform IDs for API calls.

---

## 5. File Locations

| Concern                          | Path                            |
| -------------------------------- | ------------------------------- |
| Storefront client                | `src/utils/shopify.ts`          |
| Cart UI logic                    | `src/scripts/shopify-cart.ts`   |
| Shop page                        | `src/pages/shop.astro`          |
| Product detail                   | `src/pages/shop/[handle].astro` |
| Cart page                        | `src/pages/cart.astro`          |
| Order/customer sync API          | `src/pages/api/shopify/sync.ts` |
| Theme extension (blocks, embeds) | `extensions/coilshield-theme/`  |
| Admin block extension            | `extensions/coilshield-admin/`  |
| App config                       | `shopify.app.toml`              |

---

## 6. GraphQL Conventions

### 6.1 Fragments

- Reuse fragments for cart, product, line item shapes
- Example: `CartFields` in `src/utils/shopify.ts` for cart responses

### 6.2 Error Handling

- Request `userErrors` on mutations
- Log and handle `userErrors` before assuming success
- Do not ignore `result.errors` at the top level

### 6.3 Field Selection

- Request only fields needed for the UI
- Prefer `edges { node { ... } }` for paginated connections
- Use `first` with sensible limits (e.g. 50 for cart lines)

---

## 7. Theme Extensions (Liquid)

### 7.1 Structure

```
extensions/coilshield-theme/
├── blocks/           # App blocks (sections, embeds)
│   ├── coilshield-badge.liquid
│   └── coilshield-embed.liquid
├── locales/
│   └── en.default.schema.json
└── shopify.extension.toml
```

### 7.2 Schema Requirements

- Every block/section must have a `{% schema %}` tag with valid JSON
- Use `target` (e.g. `"section"`, `"body"`) and `enabled_on` where applicable
- Validate schema JSON against `schemas/section.json` or `schemas/theme_block.json` when available

### 7.3 Block Types

| Type          | Target                | Use case                          |
| ------------- | --------------------- | --------------------------------- |
| Section block | `"target": "section"` | Add to product, collection, index |
| App embed     | `"target": "body"`    | Global footer badge, scripts      |

### 7.4 Liquid Best Practices

- Use `{{- ... -}}` and `{%- ... -%}` for whitespace control
- Escaping: use `| escape` for user content
- Prefer `render` over `include` for snippets
- Add `{% doc %}` headers for snippets and blocks when documented

---

## 8. Admin Extensions (Polaris)

### 8.1 Structure

```
extensions/coilshield-admin/
├── src/
│   └── BlockExtension.js   # Preact + Polaris web components
├── locales/
│   └── en.default.json
└── shopify.extension.toml
```

### 8.2 Extension Target

- Current target: `admin.product-details.block.render`
- Use `learn_extension_target_types` to discover components and APIs for a target
- Use `validate_component_codeblocks` for any generated UI code

### 8.3 Scaffolding

**Prefer Shopify CLI** for new extensions:

```bash
shopify app generate extension --template admin_block --name my-admin-block
```

### 8.4 Components

- Use Polaris web components (e.g. `s-admin-block`, `s-stack`, `s-text`, `s-paragraph`)
- Access product context via `shopify.data.selected`
- Use `shopify.extend()` with the exact target string from `shopify.extension.toml`

---

## 9. Cart & Checkout Flow

### 9.1 Flow Summary

1. **Create cart** – `cartCreate` mutation
2. **Store cart ID** – `localStorage` key `shopify_cart_id`
3. **Add/update/remove lines** – `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`
4. **Checkout** – Redirect to `cart.checkoutUrl`

### 9.2 Variant ID Validation

- Add-to-cart only when variant ID is a valid GID: `id.startsWith('gid://')`
- If not configured or invalid, show “View product” or “Configure Shopify” instead of Add to cart

### 9.3 Fallback When Shopify Not Configured

- Shop page: static/demo products from `src/data/products.ts`
- Cart page: message to configure `PUBLIC_SHOPIFY_STORE_DOMAIN` and `PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- Add to cart: disabled or hidden

---

## 10. Code Quality

### 10.1 Logging

- Use `@utils/logger` – never `console.log` for production paths
- Log API errors and `userErrors` at appropriate levels

### 10.2 TypeScript

- Type all Shopify response shapes (e.g. `ShopifyProduct`, `ShopifyCart`, `ShopifyCartLine`)
- Avoid `any`; use proper types for GraphQL responses

### 10.3 Path Aliases

Use project aliases:

- `@utils/shopify`
- `@utils/logger`

---

## 11. Validation Script

Run before commits that touch Shopify code:

```bash
npm run check:shopify
```

This lists GraphQL operations and runs `shopify theme check` on `extensions/coilshield-theme`. For full validation, use the Shopify MCP tools in Cursor (validate_graphql_codeblocks, validate_theme, validate_component_codeblocks).

---

## 12. Checklist Before Committing Shopify Changes

- [ ] `learn_shopify_api` was called for the relevant API(s)
- [ ] GraphQL operations validated with `validate_graphql_codeblocks`
- [ ] Admin/Checkout component code validated with `validate_component_codeblocks` (if applicable)
- [ ] Liquid/theme changes validated with `validate_theme` (if applicable)
- [ ] No Admin token exposed to client
- [ ] Storefront token only in `PUBLIC_*` (expected; never log or expose unnecessarily)
- [ ] Fallback behavior works when Shopify is not configured
- [ ] Types and logger used consistently

---

## 13. References

| Document                        | Purpose                                |
| ------------------------------- | -------------------------------------- |
| `docs/SHOPIFY_INTEGRATION.md`   | Single source for integration overview |
| `docs/SHOP_VS_SHOPIFY_STORE.md` | Clarifies our site vs Shopify store    |
| `CLAUDE.md`                     | Project-wide conventions               |

---

**Last Updated**: 2025-02-07  
**Version**: 1.0.0
