/**
 * UCP (Universal Commerce Protocol) types aligned with Shopify for CoilShield.
 * Item ids are Shopify variant GIDs (Storefront API). Use get_schema / validate_json
 * via UCP MCP for full schemas.
 * @see docs/UCP_MCP_WHAT_IT_CAN_DO.md
 */

/** UCP protocol version (YYYY-MM-DD) */
export const UCP_VERSION = "2026-01-11" as const;

/** Line item for checkout create (UCP line_item.create_req). id = Shopify variant GID. */
export interface UcpLineItemCreate {
  item: { id: string };
  quantity: number;
}

/** Checkout create request (UCP checkout.create_req). Maps from Shopify cart lines. */
export interface UcpCheckoutCreateRequest {
  line_items: UcpLineItemCreate[];
  currency: string;
  payment?: unknown;
}

/** Line item response (UCP line_item_resp). item.id = Shopify variant GID. */
export interface UcpLineItemResp {
  id: string;
  item: { id: string; [key: string]: unknown };
  quantity: number;
  totals?: Array<{
    type: string;
    amount_cents?: number;
    [key: string]: unknown;
  }>;
}

/** Order confirmation (UCP order_confirmation). Maps from Shopify Admin API order data. */
export interface UcpOrderConfirmation {
  id: string;
  created_at?: string;
  [key: string]: unknown;
}
