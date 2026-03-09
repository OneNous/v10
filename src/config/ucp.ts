/**
 * UCP (Universal Commerce Protocol) discovery profile for CoilShield.
 * CoilShield is a Shopify store: cart/checkout via Shopify Storefront API,
 * orders via Shopify Admin API (and account sync). This profile advertises
 * UCP capabilities backed by Shopify.
 * Served at /.well-known/ucp per https://ucp.dev
 */

import { siteConfig } from "@config/site";

/** UCP protocol version (YYYY-MM-DD) */
const UCP_VERSION = "2026-01-11";

/** Capabilities advertised: both implemented via Shopify (Storefront + Admin API) */
const CAPABILITIES = [
  {
    name: "dev.ucp.shopping.checkout",
    version: UCP_VERSION,
    spec: "https://ucp.dev/spec/shopping/checkout",
    schema: "https://ucp.dev/schemas/shopping/checkout_resp.json",
    description:
      "Shopify Storefront API: cart and checkout. UCP item id = Shopify variant GID.",
  },
  {
    name: "dev.ucp.shopping.order",
    version: UCP_VERSION,
    spec: "https://ucp.dev/spec/shopping/order",
    schema: "https://ucp.dev/schemas/shopping/order.json",
    description:
      "Shopify Admin API: order list for logged-in users; sync via /api/shopify/sync.",
  },
] as const;

/**
 * Build the discovery profile for /.well-known/ucp.
 * Includes UCP metadata plus Shopify-specific hints for agents (store URL, checkout via Shopify).
 */
export function getUcpDiscoveryProfile(origin: string) {
  const baseUrl = origin || siteConfig.url;

  return {
    ucp: {
      version: UCP_VERSION,
      services: {
        "dev.ucp.shopping": {
          version: UCP_VERSION,
          spec: "https://ucp.dev/spec/shopping",
          // Cart/checkout are served by Shopify; no custom UCP REST endpoint.
        },
      },
      capabilities: CAPABILITIES.map(({ name, version, spec, schema }) => ({
        name,
        version,
        spec,
        schema,
      })),
    },
    /** Shopify-specific: so agents know cart/checkout and store live on Shopify */
    shopify: {
      store_url: siteConfig.shopifyStoreUrl || `${baseUrl}/shop`,
      checkout_via: "shopify" as const,
      cart_and_checkout:
        "Shopify Storefront API (cart, checkoutUrl). Item id = variant GID.",
      orders:
        "Shopify Admin API; authenticated order list at /api/shopify/sync.",
    },
  };
}

export { UCP_VERSION, CAPABILITIES };
