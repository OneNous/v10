# Review of Uncommitted Code vs MCPs and Fixes Applied

Review date: 2026-02-08. Focus: Shopify-related new/modified code, contact/API, and reliability.

---

## 1. Shopify Admin API – `/api/shopify/stats.ts`

**Validated:** GraphQL `query StoreStats { shop { name } ordersCount(limit: 10000) { count } }` ✅ valid (Shopify MCP `validate_graphql_codeblocks`, admin API).

**Issues found and fixed:**

- **Env read at module load** – Moved `PUBLIC_SHOPIFY_STORE_DOMAIN` and `SHOPIFY_ADMIN_ACCESS_TOKEN` inside the `GET` handler so they are read at request time (more reliable on edge/serverless).
- **Duplication** – Introduced `jsonResponse()` helper and `JSON_HEADERS` to avoid repeated status/header logic; response shape unchanged.

**Left as-is:** Error handling and response shapes are correct; no schema issues.

---

## 2. App page Store snapshot (`/app`)

**Issues found and fixed:**

- **Non-null assertion in BaseLayout** – Replaced `shopBaseUrl={siteConfig.shopBaseUrl!}` with conditional `featuredProducts.length > 0 && siteConfig.shopBaseUrl` and passing `shopBaseUrl` so TypeScript no longer needs `!`.
- **Display of API error** – Use `String(data.error)` when showing the error message to avoid non-string values.

**Left as-is:** `fetch('/api/shopify/stats').then(r => r.json())` is fine because this API always returns JSON; if something else returns HTML, `.json()` throws and the existing `.catch()` shows "Could not load store stats."

---

## 3. Featured products (BaseLayout + FeaturedProductsSection)

**Checked:** Section only renders when `featuredProducts.length > 0 && siteConfig.shopBaseUrl`; product links use `base` (trimmed `shopBaseUrl`) and `handle` from Storefront API. No GraphQL changes in `getShopifyProducts` in this diff.

**Left as-is:** Logic and types are correct; no MCP validation needed for the section markup.

---

## 4. Contact form backup and Supabase

**Code:** `contact-form-supabase-backup.ts` skips backup when `form.action.startsWith('http')` (form posts to store); otherwise sends to `/api/contact`. API writes to `contact_submissions` (see `docs/supabase-full-migrations.sql`).

**Doc fix:** `docs/shop/SHOPIFY_INTEGRATION_RECHECK.md` said `contact_messages`; corrected to **`contact_submissions`** to match the migration and API.

**Left as-is:** Backup and API field names align; no Supabase MCP table list run (permission error in this environment).

---

## 5. Other uncommitted files (no code changes)

- **Deleted shop components/APIs** – Intentional (themed store; product pages redirect). No MCP re-check.
- **sync.ts** – Returns 410; no Shopify calls. No change.
- **Footer/Nav/ContactHero/sitemap/shop pages** – Link and config usage for `shopBaseUrl`/store; no API or schema checks required for this review.

---

## Summary of code changes made

| File                                       | Change                                                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------- |
| `src/pages/api/shopify/stats.ts`           | Read env inside GET; add `jsonResponse()` and `JSON_HEADERS`; rename constants. |
| `src/layouts/BaseLayout.astro`             | Render featured section only when `shopBaseUrl` is set (no `!`).                |
| `src/pages/app/index.astro`                | Show error with `String(data.error)`.                                           |
| `docs/shop/SHOPIFY_INTEGRATION_RECHECK.md` | Fix table name: `contact_messages` → `contact_submissions`.                     |

---

## Recommendations

1. **Run `npm run check`** before commit (per CLAUDE.md).
2. **Supabase:** Confirm table `contact_submissions` exists and columns match the API (`first_name`, `last_name`, `email`, etc.) in your project.
3. **Stats API:** If you add more Admin fields later, re-validate the GraphQL with Shopify MCP `validate_graphql_codeblocks` (admin).
