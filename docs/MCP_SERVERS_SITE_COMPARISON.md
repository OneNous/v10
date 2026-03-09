# CoilShield Site vs. MCP Servers Comparison

This document compares the CoilShield Astro site to each MCP (Model Context Protocol) server available in the workspace: what each server does, how the site relates to it, and alignment or gaps.

**Site summary:** Astro 5 SSG, 53 pages, Shopify Storefront API for shop/cart/checkout, UCP discovery at `/.well-known/ucp`, converted from Webflow reference HTML. Hosted on Vercel.

---

## 1. **Webflow MCP** (Data + Designer tools)

| Aspect        | MCP capability                                                                                                 | Site relationship                                                                                                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sites**     | List/get sites, publish, CMS, pages, components, scripts, assets, comments, enterprise (redirects, robots.txt) | **Direct link:** One Webflow site exists: **CoilShield** (site ID `69269b57d9355a1c5b89a60e`). The Astro site was converted _from_ Webflow reference HTML; design/CSS preserve Webflow framework classes. |
| **CMS**       | Collections, items, fields                                                                                     | **Gap:** CoilShield Webflow site has **no CMS collections**. Content lives in Astro: `src/data/*.ts`, `src/content/resources/`, and Shopify products. No need to sync Webflow CMS.                        |
| **Use cases** | Publish site, manage CMS, edit pages/components, add scripts                                                   | Use Webflow MCP to: inspect or update the Webflow project (e.g. reference design), publish, or add CMS if you later move some content back to Webflow. Designer tools require Webflow Designer open.      |

**Verdict:** Site is **decoupled** from Webflow for content; Webflow remains the **design source** (reference HTML, preserved classes). MCP is useful for design/site ops, not for driving Astro content.

---

## 2. **Astro Docs MCP** (`mcp_Astro_docs_server_search_astro_docs`)

| Aspect        | MCP capability                                                   | Site relationship                                                                                                                                                   |
| ------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Docs**      | Search official Astro docs (project structure, deployment, etc.) | **Aligned:** Project follows Astro conventions: `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/`, `public/`, `astro.config.mjs`, content collections. |
| **Use cases** | Look up Astro APIs, project structure, integrations              | Use when adding pages, components, or debugging Astro-specific behavior (e.g. SSG, endpoints, content collections).                                                 |

**Verdict:** Site is a **standard Astro project**. Astro MCP is the right place for framework how-to and best practices.

---

## 3. **Context7 MCP** (Library docs + code examples)

| Aspect        | MCP capability                                                              | Site relationship                                                                                                           |
| ------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Libraries** | Resolve library IDs (e.g. `/withastro/docs`) and query docs + code examples | **Relevant libraries:** Astro (e.g. `/withastro/docs`), and any other stack (Tailwind, GSAP, Lenis, Motion, Shopify, etc.). |
| **Use cases** | Get up-to-date docs and snippets for dependencies                           | Use for Astro, Tailwind, GSAP, Swiper, Rive, Zod, Sharp, Vercel, or Shopify when implementing or refactoring features.      |

**Verdict:** **Complementary** to the Astro MCP; use Context7 for versioned, multi-library reference (Astro + rest of stack).

---

## 4. **Shopify MCP** (learn_shopify_api, introspect_graphql_schema, search_docs_chunks, validate_graphql_codeblocks, etc.)

| Aspect         | MCP capability                                                            | Site relationship                                                                                                                                                                                                                                     |
| -------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **APIs**       | Storefront GraphQL, Admin, Customer, Liquid, Functions, Polaris, Hydrogen | **Heavy use:** Site uses **Storefront API** (`@shopify/storefront-api-client`), shopify utils (`src/utils/shopify.ts`, `shopify-customer.ts`, `shopify-app.ts`), product/cart/checkout, customer auth, and API routes under `src/pages/api/shopify/`. |
| **Validation** | Validate GraphQL and component code blocks                                | Use before committing new Storefront (or Admin) queries/mutations or Polaris UI code.                                                                                                                                                                 |
| **Docs**       | search_docs_chunks, fetch_full_docs                                       | Use for Storefront cart/checkout, customer auth, product display, and any new Shopify features.                                                                                                                                                       |

**Verdict:** **Core integration.** Shopify MCP should be used for any Storefront/Admin/Liquid work and to validate GraphQL and Polaris code.

---

## 5. **shopify-dev-mcp** (duplicate Shopify tooling)

| Aspect    | MCP capability                                                                               | Site relationship                                                                                                                   |
| --------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Tools** | Same set as Shopify MCP (learn_shopify_api, introspect_graphql_schema, validate_theme, etc.) | Same as above. **Redundant** with Shopify MCP for this project; use one consistently (e.g. Shopify MCP) to avoid duplicate context. |
| **Theme** | validate_theme for Liquid/theme files                                                        | **Not used:** Site is Astro, not a Shopify theme. Only relevant if you add or edit theme code (e.g. for a separate theme repo).     |

**Verdict:** Treat as **duplicate** of Shopify MCP unless you need theme validation for a separate theme codebase.

---

## 6. **v10-ucp MCP** (UCP Shopping: checkout, order, payment, fulfillment)

| Aspect           | MCP capability                                                                                                       | Site relationship                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Capabilities** | Checkout, Order, Payment, Fulfillment; extensions (discount, buyer_consent); schemas (e.g. `checkout_resp`, `order`) | **Implemented:** Site advertises UCP in `src/config/ucp.ts`: `dev.ucp.shopping.checkout` (Shopify Storefront cart/checkout) and `dev.ucp.shopping.order` (Shopify Admin orders via `/api/shopify/sync`). UCP types and helpers in `src/types/ucp.ts`, `src/utils/ucp.ts`; tests use `mcp_v10-ucp_validate_json` / `mcp_v10-ucp_get_schema`.          |
| **Discovery**    | `discover_merchant` fetches `/.well-known/ucp`                                                                       | **Gap:** Discovery against `https://coilshield.com` returned HTML (e.g. site index), not JSON. The Astro endpoint lives at `src/pages/.well-known/ucp.ts` (dynamic route, `prerender = false`). For discovery to work: (1) production must be the Astro app on that domain, and (2) `/.well-known/ucp` must serve JSON (check Vercel/server config). |
| **Schemas**      | list_schemas, get_schema, validate_json, generate_checkout_request                                                   | Use to validate checkout/order payloads and to generate sample requests; already used in `ucp.test.ts`.                                                                                                                                                                                                                                              |

**Verdict:** Site is **UCP-aware** and implements checkout + order capabilities via Shopify. Fix production `/.well-known/ucp` so discovery returns JSON; keep using v10-ucp for schema validation and discovery checks.

---

## 7. **cursor-ide-browser MCP** (Browser automation)

| Aspect        | MCP capability                                                          | Site relationship                                                                                                                                                                      |
| ------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Actions**   | Navigate, snapshot, click, type, fill, scroll, screenshot, etc.         | **Direct use:** Open `http://localhost:4321` (or your dev port, e.g. 4322) or production URL to test UI, run through flows (e.g. nav, shop, forms), and capture snapshots/screenshots. |
| **Use cases** | E2E-style checks, visual verification, form testing, accessibility tree | Use alongside Playwright e2e tests for quick, interactive verification of pages and components.                                                                                        |

**Verdict:** **Testing and QA.** Use to compare “live” site behavior and structure (e.g. after design or script changes) without running full Playwright suites every time.

---

## Summary Table

| MCP Server             | Relevance to site       | Primary use                                                     |
| ---------------------- | ----------------------- | --------------------------------------------------------------- |
| **Webflow**            | Design source; no CMS   | Reference design, publish, optional CMS later                   |
| **Astro Docs**         | Framework reference     | Astro structure, APIs, deployment                               |
| **Context7**           | Multi-library docs      | Astro + Tailwind, GSAP, Shopify, etc.                           |
| **Shopify**            | Core (Storefront, auth) | GraphQL, docs, validate operations/components                   |
| **shopify-dev-mcp**    | Same as Shopify         | Use one; theme validation only if you have a theme repo         |
| **v10-ucp**            | Checkout/order protocol | Schemas, validation, discovery (fix `/.well-known/ucp` in prod) |
| **cursor-ide-browser** | Live site testing       | Navigate, snapshot, click, screenshot, QA                       |

---

## Recommended actions

1. **UCP:** Ensure production `https://coilshield.com/.well-known/ucp` (or your canonical origin) returns JSON from the Astro dynamic route; re-run `discover_merchant` to confirm.
2. **Webflow:** If you add CMS in Webflow later, consider sync or manual content flow; for now the site does not depend on Webflow CMS.
3. **Shopify:** Use a single Shopify MCP (either Shopify or shopify-dev-mcp) for all Storefront/Admin work and validation.
4. **Browser:** Use cursor-ide-browser for quick visual and interaction checks on dev or staging (e.g. after nav/shop/script changes).

---

_Generated from workspace rules, MCP tool results, and codebase inspection. Last updated: 2026-02-16._
