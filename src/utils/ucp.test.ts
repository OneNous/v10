import { describe, expect, it } from "vitest";
import {
  buildUcpCheckoutCreateFromShopifyCart,
  mapShopifyOrderToUcpOrder,
  ucpCheckoutResponseMeta,
} from "./ucp";

/**
 * UCP (Universal Commerce Protocol) unit tests
 *
 * Validates output shape aligns with UCP schemas. Use UCP MCP validate_json
 * for full schema validation; these tests assert required structure.
 *
 * UCP schemas: shopping/checkout.create_req, shopping/types/line_item.create_req,
 * shopping/types/item.create_req (item.id = Shopify variant GID).
 *
 * @see docs/UCP_MCP_WHAT_IT_CAN_DO.md
 * @see mcp_v10-ucp_validate_json, mcp_v10-ucp_get_schema
 */

describe("buildUcpCheckoutCreateFromShopifyCart", () => {
  it("produces UCP-aligned checkout create payload (line_items, currency)", () => {
    const lines = [
      {
        id: "gid://shopify/CartLine/1",
        quantity: 2,
        merchandise: {
          id: "gid://shopify/ProductVariant/123",
          title: "Default",
          price: { amount: "99.99", currencyCode: "USD" },
          product: { title: "Test Product", imageUrl: null, imageAlt: null },
        },
      },
    ];

    const result = buildUcpCheckoutCreateFromShopifyCart(lines, "USD");

    expect(result.currency).toBe("USD");
    expect(result.line_items).toHaveLength(1);
    expect(result.line_items[0]).toEqual({
      item: { id: "gid://shopify/ProductVariant/123" },
      quantity: 2,
    });
  });

  it("uses Shopify variant GID as item.id (UCP item.create_req)", () => {
    const lines = [
      {
        id: "line1",
        quantity: 1,
        merchandise: {
          id: "gid://shopify/ProductVariant/abc",
          title: "Small",
          price: { amount: "40", currencyCode: "USD" },
          product: { title: "Anode", imageUrl: null, imageAlt: null },
        },
      },
    ];

    const result = buildUcpCheckoutCreateFromShopifyCart(lines);

    expect(result.line_items[0].item.id).toBe(
      "gid://shopify/ProductVariant/abc",
    );
    expect(typeof result.line_items[0].quantity).toBe("number");
    expect(result.line_items[0].quantity).toBeGreaterThanOrEqual(1);
  });

  it("enforces minimum quantity of 1", () => {
    const lines = [
      {
        id: "line1",
        quantity: 0,
        merchandise: {
          id: "gid://shopify/ProductVariant/1",
          title: "Default",
          price: { amount: "10", currencyCode: "USD" },
          product: { title: "Product", imageUrl: null, imageAlt: null },
        },
      },
    ];

    const result = buildUcpCheckoutCreateFromShopifyCart(lines);

    expect(result.line_items[0].quantity).toBe(1);
  });

  it("handles empty cart", () => {
    const result = buildUcpCheckoutCreateFromShopifyCart([], "EUR");

    expect(result.line_items).toEqual([]);
    expect(result.currency).toBe("EUR");
  });
});

describe("mapShopifyOrderToUcpOrder", () => {
  it("produces UCP order confirmation shape with required id", () => {
    const shopifyOrder = {
      name: "#1234",
      total: "$199.98",
      createdAt: "2025-01-15T12:00:00Z",
    };

    const result = mapShopifyOrderToUcpOrder(shopifyOrder);

    expect(result.id).toBe("#1234");
    expect(result.created_at).toBe("2025-01-15T12:00:00Z");
    expect(result.totals_display).toBe("$199.98");
  });

  it("produces object valid for UCP order_confirmation (id required)", () => {
    const result = mapShopifyOrderToUcpOrder({
      name: "ORD-001",
      total: "$50.00",
      createdAt: "2025-02-01T08:00:00Z",
    });

    expect(result).toHaveProperty("id");
    expect(typeof result.id).toBe("string");
    expect(result.id.length).toBeGreaterThan(0);
  });
});

describe("ucpCheckoutResponseMeta", () => {
  it("returns UCP version and checkout capability", () => {
    const meta = ucpCheckoutResponseMeta();

    expect(meta.version).toBeTruthy();
    expect(meta.capabilities).toBeDefined();
    expect(meta.capabilities.some((c) => c.name?.includes("checkout"))).toBe(
      true,
    );
  });
});
