// @vitest-environment jsdom
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

/**
 * Shopify Utility Tests
 *
 * Tests cover:
 * - Price formatting with various currencies and edge cases
 * - Product and cart data transformation
 * - Configuration checks
 * - API error handling
 * - URL generation
 */

// Mock environment variables
const mockEnv = {
  PUBLIC_SHOPIFY_STORE_DOMAIN: "test-store.myshopify.com",
  PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN: "test-token-123",
};

// Store original import.meta.env
const originalEnv = { ...import.meta.env };

// Mock the module with dynamic env
vi.mock("@utils/logger", () => ({
  logger: {
    log: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

describe("shopify utilities", () => {
  beforeEach(() => {
    vi.resetModules();
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("formatPrice", () => {
    it("formats USD prices correctly", async () => {
      // We need to test the formatPrice function indirectly through mapProductNode
      // since it's not exported. Let's test via the full flow.
      const mockProductResponse = {
        data: {
          products: {
            edges: [
              {
                node: {
                  id: "gid://shopify/Product/123",
                  title: "Test Product",
                  description: "A test product",
                  handle: "test-product",
                  availableForSale: true,
                  priceRange: {
                    minVariantPrice: {
                      amount: "99.99",
                      currencyCode: "USD",
                    },
                  },
                  compareAtPriceRange: {
                    minVariantPrice: {
                      amount: "149.99",
                      currencyCode: "USD",
                    },
                  },
                  images: { edges: [] },
                  variants: { edges: [] },
                },
              },
            ],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      // Import fresh module with mocked env
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts(1);

      expect(products).toHaveLength(1);
      expect(products[0].price).toBe("$99.99");
      expect(products[0].compareAtPrice).toBe("$149.99");
    });

    it("handles zero prices", async () => {
      const mockProductResponse = {
        data: {
          products: {
            edges: [
              {
                node: {
                  id: "gid://shopify/Product/123",
                  title: "Free Product",
                  description: "",
                  handle: "free-product",
                  availableForSale: true,
                  priceRange: {
                    minVariantPrice: {
                      amount: "0",
                      currencyCode: "USD",
                    },
                  },
                  compareAtPriceRange: { minVariantPrice: null },
                  images: { edges: [] },
                  variants: { edges: [] },
                },
              },
            ],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts(1);

      expect(products[0].price).toBe("$0.00");
    });

    it("handles missing price data gracefully", async () => {
      const mockProductResponse = {
        data: {
          products: {
            edges: [
              {
                node: {
                  id: "gid://shopify/Product/123",
                  title: "No Price Product",
                  description: "",
                  handle: "no-price",
                  availableForSale: false,
                  priceRange: null,
                  compareAtPriceRange: null,
                  images: { edges: [] },
                  variants: { edges: [] },
                },
              },
            ],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts(1);

      expect(products[0].price).toBe("$0.00");
      expect(products[0].compareAtPrice).toBeUndefined();
    });
  });

  describe("mapProductNode", () => {
    it("extracts product ID from Shopify GID format", async () => {
      const mockProductResponse = {
        data: {
          products: {
            edges: [
              {
                node: {
                  id: "gid://shopify/Product/7654321",
                  title: "Test",
                  description: "",
                  handle: "test",
                  availableForSale: true,
                  priceRange: {
                    minVariantPrice: { amount: "10", currencyCode: "USD" },
                  },
                  compareAtPriceRange: { minVariantPrice: null },
                  images: { edges: [] },
                  variants: { edges: [] },
                },
              },
            ],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts(1);

      expect(products[0].id).toBe("gid://shopify/Product/7654321");
    });

    it("maps all product images correctly", async () => {
      const mockProductResponse = {
        data: {
          product: {
            id: "gid://shopify/Product/123",
            title: "Multi-Image Product",
            description: "Has multiple images",
            descriptionHtml: "<p>Has multiple images</p>",
            handle: "multi-image",
            availableForSale: true,
            priceRange: {
              minVariantPrice: { amount: "50", currencyCode: "USD" },
            },
            compareAtPriceRange: { minVariantPrice: null },
            images: {
              edges: [
                {
                  node: {
                    url: "https://cdn.shopify.com/image1.jpg",
                    altText: "Image 1",
                  },
                },
                {
                  node: {
                    url: "https://cdn.shopify.com/image2.jpg",
                    altText: "Image 2",
                  },
                },
                {
                  node: {
                    url: "https://cdn.shopify.com/image3.jpg",
                    altText: null,
                  },
                },
              ],
            },
            variants: { edges: [] },
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProductByHandle } = await import("./shopify");
      const product = await getShopifyProductByHandle("multi-image");

      expect(product?.images).toHaveLength(3);
      expect(product?.images?.[0].url).toBe(
        "https://cdn.shopify.com/image1.jpg",
      );
      expect(product?.images?.[0].altText).toBe("Image 1");
      expect(product?.images?.[2].altText).toBeNull();
      // Primary image should be first image
      expect(product?.imageUrl).toBe("https://cdn.shopify.com/image1.jpg");
      expect(product?.imageAlt).toBe("Image 1");
    });

    it("uses placeholder image when no images exist", async () => {
      const mockProductResponse = {
        data: {
          product: {
            id: "gid://shopify/Product/123",
            title: "No Image Product",
            description: "",
            handle: "no-image",
            availableForSale: true,
            priceRange: {
              minVariantPrice: { amount: "25", currencyCode: "USD" },
            },
            compareAtPriceRange: { minVariantPrice: null },
            images: { edges: [] },
            variants: { edges: [] },
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProductByHandle } = await import("./shopify");
      const product = await getShopifyProductByHandle("no-image");

      expect(product?.imageUrl).toBe("/assets/images/placeholder.svg");
      expect(product?.imageAlt).toBe("No Image Product");
    });

    it("maps product variants correctly", async () => {
      const mockProductResponse = {
        data: {
          product: {
            id: "gid://shopify/Product/123",
            title: "Product with Variants",
            description: "",
            handle: "variants-product",
            availableForSale: true,
            priceRange: {
              minVariantPrice: { amount: "30", currencyCode: "USD" },
            },
            compareAtPriceRange: { minVariantPrice: null },
            images: { edges: [] },
            variants: {
              edges: [
                {
                  node: {
                    id: "gid://shopify/ProductVariant/111",
                    title: "Small",
                    price: { amount: "30", currencyCode: "USD" },
                    availableForSale: true,
                  },
                },
                {
                  node: {
                    id: "gid://shopify/ProductVariant/222",
                    title: "Large",
                    price: { amount: "40", currencyCode: "USD" },
                    availableForSale: false,
                  },
                },
              ],
            },
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockProductResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProductByHandle } = await import("./shopify");
      const product = await getShopifyProductByHandle("variants-product");

      expect(product?.variants).toHaveLength(2);
      expect(product?.variants[0]).toEqual({
        id: "gid://shopify/ProductVariant/111",
        title: "Small",
        price: "$30.00",
        availableForSale: true,
        imageUrl: undefined,
        imageAlt: undefined,
      });
      expect(product?.variants[1]).toEqual({
        id: "gid://shopify/ProductVariant/222",
        title: "Large",
        price: "$40.00",
        availableForSale: false,
        imageUrl: undefined,
        imageAlt: undefined,
      });
    });
  });

  describe("isShopifyConfigured", () => {
    it("returns true when both env vars are set", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "test.myshopify.com");
      vi.stubEnv("PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN", "token123");

      const { isShopifyConfigured } = await import("./shopify");
      expect(isShopifyConfigured()).toBe(true);
    });

    it("returns false when store domain is missing", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "");
      vi.stubEnv("PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN", "token123");

      const { isShopifyConfigured } = await import("./shopify");
      expect(isShopifyConfigured()).toBe(false);
    });

    it("returns false when access token is missing", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "test.myshopify.com");
      vi.stubEnv("PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN", "");

      const { isShopifyConfigured } = await import("./shopify");
      expect(isShopifyConfigured()).toBe(false);
    });
  });

  describe("getShopifyStoreUrl", () => {
    it("returns correct store URL", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "my-store.myshopify.com");

      const { getShopifyStoreUrl } = await import("./shopify");
      expect(getShopifyStoreUrl()).toBe("https://my-store.myshopify.com");
    });

    it("returns empty string when not configured", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "");

      const { getShopifyStoreUrl } = await import("./shopify");
      expect(getShopifyStoreUrl()).toBe("");
    });
  });

  describe("getShopifyCartUrl", () => {
    it("returns cart URL when configured", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "my-store.myshopify.com");

      const { getShopifyCartUrl } = await import("./shopify");
      expect(getShopifyCartUrl()).toBe("https://my-store.myshopify.com/cart");
    });

    it("returns fallback cart path when not configured", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "");

      const { getShopifyCartUrl } = await import("./shopify");
      expect(getShopifyCartUrl()).toBe("/cart");
    });
  });

  describe("getShopifyCheckoutUrl", () => {
    it("generates checkout URL with variant and quantity", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "my-store.myshopify.com");

      const { getShopifyCheckoutUrl } = await import("./shopify");
      expect(getShopifyCheckoutUrl("12345", 2)).toBe(
        "https://my-store.myshopify.com/cart/12345:2",
      );
    });

    it("defaults to quantity 1", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "my-store.myshopify.com");

      const { getShopifyCheckoutUrl } = await import("./shopify");
      expect(getShopifyCheckoutUrl("12345")).toBe(
        "https://my-store.myshopify.com/cart/12345:1",
      );
    });

    it("returns fallback when not configured", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "");

      const { getShopifyCheckoutUrl } = await import("./shopify");
      expect(getShopifyCheckoutUrl("12345")).toBe("/cart");
    });
  });

  describe("API error handling", () => {
    it("returns null when API returns non-ok status", async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 401,
        statusText: "Unauthorized",
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts();

      expect(products).toEqual([]);
    });

    it("returns null when API returns GraphQL errors", async () => {
      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          errors: [{ message: "Invalid query" }],
        }),
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts();

      expect(products).toEqual([]);
    });

    it("handles network errors gracefully", async () => {
      (global.fetch as any).mockRejectedValueOnce(new Error("Network error"));

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts();

      expect(products).toEqual([]);
    });

    it("returns empty array when not configured", async () => {
      vi.stubEnv("PUBLIC_SHOPIFY_STORE_DOMAIN", "");
      vi.stubEnv("PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN", "");

      const { getShopifyProducts } = await import("./shopify");
      const products = await getShopifyProducts();

      expect(products).toEqual([]);
      expect(global.fetch).not.toHaveBeenCalled();
    });
  });

  describe("cart operations", () => {
    it("creates a new cart", async () => {
      const mockCartResponse = {
        data: {
          cartCreate: {
            cart: {
              id: "gid://shopify/Cart/abc123",
              checkoutUrl: "https://test-store.myshopify.com/checkout/abc123",
              totalQuantity: 0,
              cost: {
                totalAmount: { amount: "0", currencyCode: "USD" },
              },
              lines: { edges: [] },
            },
            userErrors: [],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { createCart } = await import("./shopify");
      const cart = await createCart();

      expect(cart).not.toBeNull();
      expect(cart?.id).toBe("gid://shopify/Cart/abc123");
      expect(cart?.totalQuantity).toBe(0);
      expect(cart?.totalPrice).toBe("$0.00");
    });

    it("gets an existing cart", async () => {
      const mockCartResponse = {
        data: {
          cart: {
            id: "gid://shopify/Cart/existing123",
            checkoutUrl:
              "https://test-store.myshopify.com/checkout/existing123",
            totalQuantity: 2,
            cost: {
              totalAmount: { amount: "199.98", currencyCode: "USD" },
            },
            lines: {
              edges: [
                {
                  node: {
                    id: "gid://shopify/CartLine/line1",
                    quantity: 2,
                    merchandise: {
                      id: "gid://shopify/ProductVariant/v123",
                      title: "Default",
                      price: { amount: "99.99", currencyCode: "USD" },
                      product: {
                        title: "Test Product",
                        featuredImage: {
                          url: "https://cdn.shopify.com/product.jpg",
                          altText: "Product image",
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getCart } = await import("./shopify");
      const cart = await getCart("gid://shopify/Cart/existing123");

      expect(cart).not.toBeNull();
      expect(cart?.totalQuantity).toBe(2);
      expect(cart?.totalPrice).toBe("$199.98");
      expect(cart?.lines).toHaveLength(1);
      expect(cart?.lines[0].quantity).toBe(2);
      expect(cart?.lines[0].merchandise.product.title).toBe("Test Product");
    });

    it("returns null for empty cart ID", async () => {
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getCart } = await import("./shopify");
      const cart = await getCart("");

      expect(cart).toBeNull();
      expect(global.fetch).not.toHaveBeenCalled();
    });

    it("adds lines to cart", async () => {
      const mockCartResponse = {
        data: {
          cartLinesAdd: {
            cart: {
              id: "gid://shopify/Cart/abc123",
              checkoutUrl: "https://test-store.myshopify.com/checkout/abc123",
              totalQuantity: 1,
              cost: {
                totalAmount: { amount: "99.99", currencyCode: "USD" },
              },
              lines: { edges: [] },
            },
            userErrors: [],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { addCartLines } = await import("./shopify");
      const cart = await addCartLines("cart123", [
        { variantId: "variant456", quantity: 1 },
      ]);

      expect(cart).not.toBeNull();
      expect(cart?.totalQuantity).toBe(1);
    });

    it("updates cart lines", async () => {
      const mockCartResponse = {
        data: {
          cartLinesUpdate: {
            cart: {
              id: "gid://shopify/Cart/abc123",
              checkoutUrl: "https://test-store.myshopify.com/checkout/abc123",
              totalQuantity: 5,
              cost: {
                totalAmount: { amount: "499.95", currencyCode: "USD" },
              },
              lines: { edges: [] },
            },
            userErrors: [],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { updateCartLines } = await import("./shopify");
      const cart = await updateCartLines("cart123", [
        { lineId: "line1", quantity: 5 },
      ]);

      expect(cart).not.toBeNull();
      expect(cart?.totalQuantity).toBe(5);
    });

    it("removes cart lines", async () => {
      const mockCartResponse = {
        data: {
          cartLinesRemove: {
            cart: {
              id: "gid://shopify/Cart/abc123",
              checkoutUrl: "https://test-store.myshopify.com/checkout/abc123",
              totalQuantity: 0,
              cost: {
                totalAmount: { amount: "0", currencyCode: "USD" },
              },
              lines: { edges: [] },
            },
            userErrors: [],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { removeCartLines } = await import("./shopify");
      const cart = await removeCartLines("cart123", ["line1", "line2"]);

      expect(cart).not.toBeNull();
      expect(cart?.totalQuantity).toBe(0);
    });

    it("handles user errors in cart operations", async () => {
      const mockCartResponse = {
        data: {
          cartLinesAdd: {
            cart: null,
            userErrors: [{ field: "lines", message: "Variant not found" }],
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { addCartLines } = await import("./shopify");
      const { logger } = await import("@utils/logger");

      const cart = await addCartLines("cart123", [
        { variantId: "invalid", quantity: 1 },
      ]);

      expect(cart).toBeNull();
      expect(logger.warn).toHaveBeenCalled();
    });
  });

  describe("mapCart", () => {
    it("handles cart with missing product images", async () => {
      const mockCartResponse = {
        data: {
          cart: {
            id: "gid://shopify/Cart/abc123",
            checkoutUrl: "https://test-store.myshopify.com/checkout",
            totalQuantity: 1,
            cost: {
              totalAmount: { amount: "50", currencyCode: "USD" },
            },
            lines: {
              edges: [
                {
                  node: {
                    id: "line1",
                    quantity: 1,
                    merchandise: {
                      id: "variant1",
                      title: "Default",
                      price: { amount: "50", currencyCode: "USD" },
                      product: {
                        title: "Product Without Image",
                        featuredImage: null,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
      };

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCartResponse,
      });

      vi.stubEnv(
        "PUBLIC_SHOPIFY_STORE_DOMAIN",
        mockEnv.PUBLIC_SHOPIFY_STORE_DOMAIN,
      );
      vi.stubEnv(
        "PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN",
        mockEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      );

      const { getCart } = await import("./shopify");
      const cart = await getCart("abc123");

      expect(cart?.lines[0].merchandise.product.imageUrl).toBe(
        "/assets/images/placeholder.svg",
      );
      expect(cart?.lines[0].merchandise.product.imageAlt).toBe(
        "Product Without Image",
      );
    });
  });
});
