# UCP + Shopify on CoilShield

CoilShield is a **Shopify store**. Cart and checkout use the **Shopify Storefront API**; orders and customer sync use the **Shopify Admin API**. The **UCP MCP server** (in `tools/ucp-mcp`) exposes [Universal Commerce Protocol](https://ucp.dev) schemas and tools so we can align our Shopify data with a standard, validate payloads, and expose discovery for agents.

---

## Shopify ↔ UCP mapping

| Shopify                                   | UCP                                                                   |
| ----------------------------------------- | --------------------------------------------------------------------- |
| Storefront API cart line `merchandise.id` | UCP line item `item.id` (variant GID)                                 |
| Cart → checkout                           | `buildUcpCheckoutCreateFromShopifyCart()` → UCP checkout create shape |
| Checkout                                  | Shopify `checkoutUrl` from cart; no custom UCP checkout server        |
| Admin API order (name, total, createdAt)  | `mapShopifyOrderToUcpOrder()` → UCP order confirmation shape          |
| `/api/shopify/sync`                       | Authenticated order list; optional UCP order validation               |

---

## Tools Overview (Shopify use)

| Tool                             | What it does                       | Use on our Shopify site                                                            |
| -------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------- |
| **list_schemas**                 | List UCP JSON schemas by category  | Find checkout/order/fulfillment schemas for Storefront and Admin API payloads.     |
| **get_schema**                   | Full JSON Schema for a name        | Align Shopify cart/order payloads with UCP (e.g. `shopping/checkout.create_req`).  |
| **validate_json**                | Validate JSON against a UCP schema | Validate cart or order payloads built from Shopify data before sending or storing. |
| **get_openapi_spec**             | UCP Shopping REST (OpenAPI 3.1)    | Reference if we add a UCP proxy in front of Shopify.                               |
| **get_openrpc_spec**             | UCP Shopping MCP/JSON-RPC          | Reference for MCP-style integrations.                                              |
| **list_capabilities**            | UCP capabilities and extensions    | Decide what we advertise in `/.well-known/ucp` (checkout + order via Shopify).     |
| **get_discovery_profile_schema** | Schema for `/.well-known/ucp`      | Implement and validate our discovery document.                                     |
| **discover_merchant**            | Fetch a store’s `/.well-known/ucp` | Test our discovery URL; see other merchants’ capabilities.                         |
| **generate_checkout_request**    | Sample UCP checkout create request | Compare with `buildUcpCheckoutCreateFromShopifyCart()` output; docs/tests.         |

---

## How Each Tool Helps (Shopify context)

### 1. **list_schemas** and **get_schema**

- **list_schemas(category: "shopping")** – All shopping schemas (checkout, order, fulfillment, line_item, etc.).
- **get_schema("shopping/checkout.create_req")** – Exact field names for aligning Shopify cart lines with UCP.

**Shopify use:** Keep Storefront API cart → UCP line_items (variant GID = item id). Keep Admin API order responses mappable to UCP order/order_line_item for sync or webhooks.

### 2. **validate_json**

- **validate_json(schema_name: "shopping/checkout.create_req", data: { ... })** – Returns valid/errors.

**Shopify use:** Validate payloads produced by `buildUcpCheckoutCreateFromShopifyCart()` or `mapShopifyOrderToUcpOrder()` in tests or in `/api/shopify/sync` when exposing UCP-shaped order data.

### 3. **get_openapi_spec** and **get_openrpc_spec**

- UCP Shopping REST (OpenAPI) and MCP (OpenRPC) specs.

**Shopify use:** We don’t run a UCP server; checkout is Shopify. Use these if we add a UCP proxy or partner API in front of Shopify.

### 4. **list_capabilities**

- Core capabilities (Checkout, Order, Payment, Fulfillment) and extensions.

**Shopify use:** We advertise Checkout + Order in `/.well-known/ucp`, both backed by Shopify (Storefront + Admin API). list_capabilities tells us the exact capability names and schema refs.

### 5. **get_discovery_profile_schema** and **discover_merchant**

- Schema for `/.well-known/ucp`; fetch and parse any merchant’s discovery URL.

**Shopify use:** Our discovery profile includes `ucp` (version, services, capabilities) and a **shopify** object (store_url, checkout_via: "shopify", cart/orders description). Use **discover_merchant** on our deployed URL to test.

### 6. **generate_checkout_request**

- **generate_checkout_request(items: [{ name, quantity, price_cents }], currency?)** – Sample UCP checkout create payload.

**Shopify use:** Compare with `buildUcpCheckoutCreateFromShopifyCart()`; use for docs or tests. Real checkout uses Shopify’s checkoutUrl from the cart.

---

## Summary: Practical uses (Shopify)

| Goal                                                  | UCP MCP tools                                                               |
| ----------------------------------------------------- | --------------------------------------------------------------------------- |
| Align Shopify cart with UCP checkout shape            | **get_schema** (checkout), **generate_checkout_request**, **validate_json** |
| Validate Shopify-derived payloads                     | **validate_json** + **get_schema**                                          |
| Map Shopify Admin orders to UCP order shape           | **list_schemas** (order), **get_schema**, `mapShopifyOrderToUcpOrder()`     |
| Expose and test `/.well-known/ucp`                    | **get_discovery_profile_schema**, **discover_merchant**                     |
| Decide what we advertise (checkout/order via Shopify) | **list_capabilities**                                                       |
| Add a UCP proxy in front of Shopify (optional)        | **get_openapi_spec**, **get_openrpc_spec**                                  |

The MCP server gives Cursor access to UCP schemas so we can **align Shopify data with UCP**, **validate** payloads, and **expose discovery** for agents. Checkout remains Shopify-hosted.

---

## Implementation status (Shopify)

| Item                      | Status   | Location                                                                                                                                                                                                                  |
| ------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`/.well-known/ucp`**    | Done     | `src/pages/.well-known/ucp.ts`, `src/config/ucp.ts`. Returns `ucp` (version, services, capabilities) and **shopify** (store_url, checkout_via, cart_and_checkout, orders). Test with **discover_merchant(merchant_url)**. |
| **UCP types (Shopify)**   | Done     | `src/types/ucp.ts` – item id = Shopify variant GID; order maps from Admin API.                                                                                                                                            |
| **Shopify → UCP helpers** | Done     | `src/utils/ucp.ts` – `buildUcpCheckoutCreateFromShopifyCart()`, `mapShopifyOrderToUcpOrder()`, `ucpCheckoutResponseMeta()`.                                                                                               |
| **Sync API**              | Done     | `src/pages/api/shopify/sync.ts` – Shopify Admin API orders; use `mapShopifyOrderToUcpOrder()` for UCP shape; optional **validate_json** in tests.                                                                         |
| **UCP REST/MCP server**   | Not used | Checkout is Shopify; use OpenAPI/OpenRPC only if we add a UCP proxy.                                                                                                                                                      |
| **Tests (UCP-aligned)**   | Done     | `tests/e2e/ucp.spec.ts` – UCP discovery validation; `tests/e2e/shop-add-to-cart.spec.ts` – uses store URL from discovery; `src/utils/ucp.test.ts` – UCP helper output shape.                                              |
