/**
 * UCP helpers for CoilShield’s Shopify store.
 * Cart/checkout use Shopify Storefront API; item id = Shopify variant GID.
 * Use UCP MCP: get_schema("shopping/checkout.create_req"), validate_json(), generate_checkout_request().
 * @see docs/UCP_MCP_WHAT_IT_CAN_DO.md
 */

import type { ShopifyCartLine } from "@utils/shopify";
import type {
  UcpCheckoutCreateRequest,
  UcpLineItemCreate,
  UcpOrderConfirmation,
} from "@/types/ucp";
import { UCP_VERSION } from "@/types/ucp";

/**
 * Build a UCP-aligned checkout create payload from Shopify cart lines.
 * Item id is the Shopify variant GID (line.merchandise.id). Use for validation
 * or when sending to a UCP-compliant API; actual checkout goes to Shopify checkoutUrl.
 */
export function buildUcpCheckoutCreateFromShopifyCart(
  lines: ShopifyCartLine[],
  currency: string = "USD",
): UcpCheckoutCreateRequest {
  const line_items: UcpLineItemCreate[] = lines.map((line) => ({
    item: { id: line.merchandise.id },
    quantity: Math.max(1, line.quantity),
  }));

  return {
    line_items,
    currency,
  };
}

/**
 * Map Shopify Admin API order (from /api/shopify/sync) to UCP order confirmation shape.
 * Use when exposing order data in UCP form or validating with validate_json("shopping/order").
 */
export function mapShopifyOrderToUcpOrder(shopifyOrder: {
  name: string;
  total: string;
  createdAt: string;
}): UcpOrderConfirmation {
  return {
    id: shopifyOrder.name,
    created_at: shopifyOrder.createdAt,
    totals_display: shopifyOrder.total,
  };
}

/** UCP metadata for checkout responses (Shopify-backed checkout). */
export function ucpCheckoutResponseMeta() {
  return {
    version: UCP_VERSION,
    capabilities: [{ name: "dev.ucp.shopping.checkout", version: UCP_VERSION }],
  };
}
