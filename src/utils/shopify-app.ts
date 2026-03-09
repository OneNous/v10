/**
 * Shopify API client (Admin + Storefront) via @shopify/shopify-api.
 * Server-only – use for products, orders, customers. Cart stays in shopify.ts (client-safe).
 */

import "@shopify/shopify-api/adapters/node";
import { shopifyApi, ApiVersion, Session } from "@shopify/shopify-api";
import type { ShopifyProduct } from "@utils/shopify";

const STORE_DOMAIN = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN as
  | string
  | undefined;
const ADMIN_TOKEN = import.meta.env.SHOPIFY_ADMIN_ACCESS_TOKEN as
  | string
  | undefined;
const STOREFRONT_TOKEN = import.meta.env
  .PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN as string | undefined;
const API_SECRET = import.meta.env.SHOPIFY_APP_API_SECRET_KEY as
  | string
  | undefined;
const SITE_URL =
  (import.meta.env.PUBLIC_SITE_URL as string) || "https://localhost:4321";

function getHost(): string {
  try {
    const u = new URL(SITE_URL);
    return u.hostname;
  } catch {
    return "localhost";
  }
}

/** Shopify API instance (custom app mode) */
let shopifyInstance: ReturnType<typeof shopifyApi> | null = null;

function getShopify() {
  if (!STORE_DOMAIN || !API_SECRET) return null;
  if (shopifyInstance) return shopifyInstance;

  shopifyInstance = shopifyApi({
    apiSecretKey: API_SECRET,
    hostName: getHost(),
    hostScheme: SITE_URL.startsWith("https") ? "https" : "http",
    apiVersion: ApiVersion.October24,
    isEmbeddedApp: false,
    isCustomStoreApp: true,
    adminApiAccessToken: ADMIN_TOKEN || undefined,
    privateAppStorefrontAccessToken: STOREFRONT_TOKEN || undefined,
  });
  return shopifyInstance;
}

/** Session for Admin client – needs shop + accessToken */
function getAdminSession(): Session | null {
  if (!STORE_DOMAIN || !ADMIN_TOKEN) return null;
  return new Session({
    id: `custom-admin-${STORE_DOMAIN}`,
    shop: STORE_DOMAIN,
    state: "custom",
    isOnline: false,
    accessToken: ADMIN_TOKEN,
  });
}

/** Session for Storefront – only needs shop; token comes from config for custom apps */
function getStorefrontSession(): Session | null {
  if (!STORE_DOMAIN) return null;
  return new Session({
    id: `custom-storefront-${STORE_DOMAIN}`,
    shop: STORE_DOMAIN,
    state: "custom",
    isOnline: false,
    accessToken: ADMIN_TOKEN || "unused",
  });
}

/** Admin GraphQL client (orders, customers). Requires SHOPIFY_ADMIN_ACCESS_TOKEN. */
export function getAdminGraphqlClient() {
  const shopify = getShopify();
  const session = getAdminSession();
  if (!shopify || !session) return null;
  return new shopify.clients.Graphql({ session });
}

/** Storefront GraphQL client (products). Requires PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN. */
export function getStorefrontClient() {
  const shopify = getShopify();
  const session = getStorefrontSession();
  if (!shopify || !session || !STOREFRONT_TOKEN) return null;
  return new shopify.clients.Storefront({ session });
}

/** Whether shopify-app can serve products (Storefront configured) */
export function isStorefrontAppConfigured(): boolean {
  return !!(STORE_DOMAIN && API_SECRET && STOREFRONT_TOKEN);
}

/** Whether shopify-app can serve Admin API (orders, customers) */
export function isAdminAppConfigured(): boolean {
  return !!(STORE_DOMAIN && API_SECRET && ADMIN_TOKEN);
}

const PRODUCTS_QUERY = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          handle
          availableForSale
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          compareAtPriceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
                availableForSale
              }
            }
          }
        }
      }
    }
  }
`;

const PRODUCT_BY_HANDLE_QUERY = `
  query getProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      descriptionHtml
      handle
      availableForSale
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 6) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 10) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            availableForSale
          }
        }
      }
    }
  }
`;

interface RawProductNode {
  id: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  handle: string;
  availableForSale: boolean;
  priceRange?: { minVariantPrice?: { amount: string; currencyCode: string } };
  compareAtPriceRange?: {
    minVariantPrice?: { amount: string; currencyCode: string };
  };
  images?: { edges: Array<{ node: { url: string; altText?: string | null } }> };
  variants?: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        price: { amount: string; currencyCode: string };
        availableForSale: boolean;
      };
    }>;
  };
}

function formatPrice(amount: string, currencyCode = "USD"): string {
  const numAmount = parseFloat(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(numAmount);
}

function mapProductNode(product: RawProductNode): ShopifyProduct {
  const image = product.images?.edges?.[0]?.node;
  const price = product.priceRange?.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice;

  return {
    id: product.id,
    title: product.title,
    description: product.description || "",
    descriptionHtml: product.descriptionHtml || undefined,
    handle: product.handle,
    price: formatPrice(price?.amount || "0", price?.currencyCode || "USD"),
    compareAtPrice: compareAtPrice?.amount
      ? formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode || "USD")
      : undefined,
    imageUrl: image?.url || "/assets/images/placeholder.svg",
    imageAlt: image?.altText || product.title,
    availableForSale: product.availableForSale,
    images: (product.images?.edges || []).map((edge) => ({
      url: edge.node.url,
      altText: edge.node.altText,
    })),
    variants: (product.variants?.edges || []).map((v) => ({
      id: v.node.id,
      title: v.node.title,
      price: formatPrice(
        v.node.price.amount,
        v.node.price.currencyCode || "USD",
      ),
      availableForSale: v.node.availableForSale,
    })),
  };
}

/** Fetch products via @shopify/shopify-api Storefront client. Server-only. */
export async function getShopifyProductsApp(
  limit = 50,
): Promise<ShopifyProduct[]> {
  const client = getStorefrontClient();
  if (!client) return [];

  try {
    const response = await client.request(PRODUCTS_QUERY, {
      variables: { first: limit },
    });
    const data = (
      response as {
        data?: { products?: { edges?: Array<{ node: RawProductNode }> } };
      }
    ).data;
    if (!data?.products?.edges) return [];
    return data.products.edges.map((edge) => mapProductNode(edge.node));
  } catch (err) {
    const { logger } = await import("@utils/logger");
    logger.error("Shopify app products fetch:", err);
    return [];
  }
}

/** Fetch product by handle via @shopify/shopify-api Storefront client. Server-only. */
export async function getShopifyProductByHandleApp(
  handle: string,
): Promise<ShopifyProduct | null> {
  const client = getStorefrontClient();
  if (!client) return null;

  try {
    const response = await client.request(PRODUCT_BY_HANDLE_QUERY, {
      variables: { handle },
    });
    const data = (response as { data?: { product: RawProductNode | null } })
      .data;
    if (!data?.product) return null;
    return mapProductNode(data.product);
  } catch (err) {
    const { logger } = await import("@utils/logger");
    logger.error("Shopify app product by handle:", err);
    return null;
  }
}
