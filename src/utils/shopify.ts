/**
 * Shopify Storefront API Client
 * Fetches products from Shopify using the Storefront API
 */

import { logger } from "@utils/logger";

// Get environment variables
const SHOPIFY_STORE_DOMAIN = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN;
const SHOPIFY_STOREFRONT_ACCESS_TOKEN = import.meta.env
  .PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export interface ShopifyProductMetafield {
  namespace: string;
  key: string;
  value: string;
  type: string;
}

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  handle: string;
  price: string;
  compareAtPrice?: string;
  imageUrl: string;
  imageAlt: string;
  availableForSale: boolean;
  images?: Array<{ url: string; altText?: string | null }>;
  metafields?: ShopifyProductMetafield[];
  variants: Array<{
    id: string;
    title: string;
    price: string;
    availableForSale: boolean;
    imageUrl?: string;
    imageAlt?: string;
  }>;
}

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: string;
    product: {
      title: string;
      imageUrl: string;
      imageAlt: string;
    };
  };
}

export interface ShopifyCartDiscountCode {
  code: string;
  applicable: boolean;
}

export interface ShopifyCartDeliveryOption {
  handle: string;
  title: string;
  cost?: string;
}

export interface ShopifyCartDeliveryGroup {
  id: string;
  deliveryOptions: ShopifyCartDeliveryOption[];
}

export interface ShopifyCart {
  id: string;
  totalQuantity: number;
  totalPrice: string;
  checkoutUrl: string;
  lines: ShopifyCartLine[];
  discountCodes?: ShopifyCartDiscountCode[];
  subtotalAmount?: string;
  deliveryGroups?: ShopifyCartDeliveryGroup[];
}

/** Raw GraphQL response shapes (Storefront API) */
interface RawImageNode {
  url: string;
  altText?: string | null;
}
interface RawPriceNode {
  amount: string;
  currencyCode: string;
}
interface RawVariantNode {
  id: string;
  title: string;
  price: { amount: string; currencyCode: string };
  availableForSale: boolean;
  image?: { url: string; altText?: string | null } | null;
}
interface RawMetafieldNode {
  namespace: string;
  key: string;
  value: string;
  type: string;
}
interface RawProductNode {
  id: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  handle: string;
  availableForSale: boolean;
  priceRange?: { minVariantPrice?: RawPriceNode };
  compareAtPriceRange?: { minVariantPrice?: RawPriceNode };
  images?: { edges: Array<{ node: RawImageNode }> };
  variants?: { edges: Array<{ node: RawVariantNode }> };
  metafields?: RawMetafieldNode[] | null;
}
interface RawCartLineNode {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price?: RawPriceNode;
    product?: {
      title?: string;
      featuredImage?: RawImageNode;
    };
  };
}
interface RawDeliveryOption {
  handle: string;
  title: string;
  cost?: { totalAmount?: RawPriceNode };
}
interface RawDeliveryGroup {
  id: string;
  deliveryOptions: RawDeliveryOption[];
}
interface RawCartNode {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost?: {
    totalAmount?: RawPriceNode;
    subtotalAmount?: RawPriceNode;
  };
  deliveryGroups?: { nodes: RawDeliveryGroup[] };
  lines?: { edges: Array<{ node: RawCartLineNode }> };
  discountCodes?: Array<{ code: string; applicable: boolean }>;
}
interface CartLinesAddResponse {
  cartLinesAdd: {
    cart: RawCartNode | null;
    userErrors: Array<{ field?: string[]; message: string }>;
  };
}

/**
 * GraphQL query to fetch products
 */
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
          priceRange { minVariantPrice { amount currencyCode } }
          compareAtPriceRange { minVariantPrice { amount currencyCode } }
          images(first: 3) { edges { node { url altText } } }
          variants(first: 10) {
            edges {
              node {
                id
                title
                price { amount currencyCode }
                availableForSale
                image { url altText }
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
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      metafields(identifiers: [
        { namespace: "custom", key: "specs" },
        { namespace: "custom", key: "installation_guide" }
      ]) {
        namespace
        key
        value
        type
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
            image {
              url
              altText
            }
          }
        }
      }
    }
  }
`;

const SHOP_QUERY = `
  query getShop {
    shop {
      name
      moneyFormat
      privacyPolicy { url title }
      refundPolicy { url title }
      shippingPolicy { url title }
      termsOfService { url title }
    }
  }
`;

const COLLECTIONS_QUERY = `
  query getCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          image { url altText }
          productsCount { count }
        }
      }
    }
  }
`;

const COLLECTION_BY_HANDLE_QUERY = `
  query getCollectionByHandle($handle: String!, $first: Int = 50) {
    collection(handle: $handle) {
      id
      title
      handle
      description
      image { url altText }
      products(first: $first) {
        edges {
          node {
            id
            title
            description
            handle
            availableForSale
            priceRange { minVariantPrice { amount currencyCode } }
            images(first: 1) { edges { node { url altText } } }
            variants(first: 10) { edges { node { id title price { amount currencyCode } availableForSale image { url altText } } } }
          }
        }
      }
    }
  }
`;

const PREDICTIVE_SEARCH_QUERY = `
  query predictiveSearch($query: String!, $limit: Int) {
    predictiveSearch(query: $query, limit: $limit, limitScope: EACH) {
      products { id title handle availableForSale priceRange { minVariantPrice { amount currencyCode } } images(first: 1) { edges { node { url altText } } } }
      collections { id title handle image { url altText } }
      pages { id title handle }
      articles { id title handle }
      queries { text styledText }
    }
  }
`;

const LOCALIZATION_QUERY = `
  query getLocalization {
    localization {
      country { isoCode name currency { isoCode name symbol } }
      availableCountries { isoCode name currency { isoCode name symbol } }
      availableLanguages { isoCode name endonymName }
      language { isoCode name endonymName }
    }
  }
`;

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
    }
    discountCodes {
      code
      applicable
    }
    deliveryGroups(first: 5, withCarrierRates: true) {
      nodes {
        id
        deliveryOptions {
          handle
          title
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
        }
      }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              title
              price {
                amount
                currencyCode
              }
              product {
                title
                featuredImage {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  }
`;

const CART_QUERY = `
  ${CART_FRAGMENT}
  query getCart($cartId: ID!) {
    cart(id: $cartId) {
      ...CartFields
    }
  }
`;

const CART_CREATE_MUTATION = `
  ${CART_FRAGMENT}
  mutation createCart {
    cartCreate {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_ADD_MUTATION = `
  ${CART_FRAGMENT}
  mutation addCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_UPDATE_MUTATION = `
  ${CART_FRAGMENT}
  mutation updateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_REMOVE_MUTATION = `
  ${CART_FRAGMENT}
  mutation removeCartLines($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_BUYER_IDENTITY_UPDATE_MUTATION = `
  ${CART_FRAGMENT}
  mutation cartBuyerIdentityUpdate($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_DISCOUNT_CODES_UPDATE_MUTATION = `
  ${CART_FRAGMENT}
  mutation cartDiscountCodesUpdate($cartId: ID!, $discountCodes: [String!]!) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_ATTRIBUTES_UPDATE_MUTATION = `
  ${CART_FRAGMENT}
  mutation cartAttributesUpdate($cartId: ID!, $attributes: [AttributeInput!]!) {
    cartAttributesUpdate(cartId: $cartId, attributes: $attributes) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION = `
  mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
    customerAccessTokenCreate(input: $input) {
      customerAccessToken {
        accessToken
      }
      customerUserErrors {
        code
        message
        field
      }
    }
  }
`;

const PRODUCT_RECOMMENDATIONS_QUERY = `
  query productRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) {
      id
      title
      handle
      availableForSale
      priceRange {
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
      variants(first: 1) {
        edges {
          node {
            id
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

const PRODUCTS_QUERY_SORTABLE = `
  query getProductsSortable($first: Int!, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, sortKey: $sortKey, reverse: $reverse) {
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
          images(first: 3) {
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
                image { url altText }
              }
            }
          }
        }
      }
    }
  }
`;

function getStorefrontUrl(): string | null {
  if (!SHOPIFY_STORE_DOMAIN) return null;
  return `https://${SHOPIFY_STORE_DOMAIN}/api/2025-04/graphql.json`;
}

async function fetchShopify<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T | null> {
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    return null;
  }

  const storefrontUrl = getStorefrontUrl();
  if (!storefrontUrl) return null;

  try {
    const response = await fetch(storefrontUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(
        `Shopify API error: ${response.status} ${response.statusText}`,
      );
    }

    const result = await response.json();

    if (result.errors) {
      logger.error("Shopify GraphQL errors:", result.errors);
      return null;
    }

    return result.data as T;
  } catch (error) {
    logger.error("Error fetching Shopify data:", error);
    return null;
  }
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
    metafields: product.metafields?.length
      ? product.metafields.map((m) => ({
          namespace: m.namespace,
          key: m.key,
          value: m.value,
          type: m.type,
        }))
      : undefined,
    variants: (product.variants?.edges || []).map((variantEdge) => ({
      id: variantEdge.node.id,
      title: variantEdge.node.title,
      price: formatPrice(
        variantEdge.node.price?.amount || "0",
        variantEdge.node.price?.currencyCode || "USD",
      ),
      availableForSale: variantEdge.node.availableForSale,
      imageUrl: variantEdge.node.image?.url,
      imageAlt: variantEdge.node.image?.altText ?? undefined,
    })),
  };
}

function mapCart(cart: RawCartNode): ShopifyCart {
  const totalAmount = cart.cost?.totalAmount;
  const subtotalAmount = cart.cost?.subtotalAmount;
  const totalPrice = formatPrice(
    totalAmount?.amount || "0",
    totalAmount?.currencyCode || "USD",
  );
  const subtotal = subtotalAmount
    ? formatPrice(
        subtotalAmount.amount || "0",
        subtotalAmount.currencyCode || "USD",
      )
    : undefined;

  const deliveryGroups = (cart.deliveryGroups?.nodes || []).map((dg) => ({
    id: dg.id,
    deliveryOptions: (dg.deliveryOptions || []).map((opt) => ({
      handle: opt.handle,
      title: opt.title,
      cost: opt.cost?.totalAmount
        ? formatPrice(
            opt.cost.totalAmount.amount,
            opt.cost.totalAmount.currencyCode || "USD",
          )
        : undefined,
    })),
  }));

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    totalPrice,
    subtotalAmount: subtotal,
    discountCodes: cart.discountCodes,
    deliveryGroups: deliveryGroups.length > 0 ? deliveryGroups : undefined,
    lines: (cart.lines?.edges || []).map((edge) => {
      const node = edge.node;
      const merchandise = node.merchandise;
      const product = merchandise?.product;
      const featuredImage = product?.featuredImage;
      const price = merchandise?.price;

      return {
        id: node.id,
        quantity: node.quantity,
        merchandise: {
          id: merchandise?.id || "",
          title: merchandise?.title || "",
          price: formatPrice(
            price?.amount || "0",
            price?.currencyCode || "USD",
          ),
          product: {
            title: product?.title || "",
            imageUrl: featuredImage?.url || "/assets/images/placeholder.svg",
            imageAlt: featuredImage?.altText || product?.title || "",
          },
        },
      };
    }),
  };
}

/**
 * Fetch all products from Shopify using Storefront API
 */
export async function getShopifyProducts(
  limit: number = 50,
): Promise<ShopifyProduct[]> {
  const data = await fetchShopify<{
    products: { edges: Array<{ node: RawProductNode }> };
  }>(PRODUCTS_QUERY, { first: limit });

  if (!data?.products?.edges) return [];
  return data.products.edges.map((edge) => mapProductNode(edge.node));
}

/**
 * Fetch a single product by handle
 */
export async function getShopifyProductByHandle(
  handle: string,
): Promise<ShopifyProduct | null> {
  const data = await fetchShopify<{ product: RawProductNode | null }>(
    PRODUCT_BY_HANDLE_QUERY,
    { handle },
  );
  if (!data?.product) return null;
  return mapProductNode(data.product);
}

/** Shop info from Storefront API */
export interface ShopifyShopInfo {
  name: string;
  moneyFormat: string;
  privacyPolicy?: { url: string; title: string };
  refundPolicy?: { url: string; title: string };
  shippingPolicy?: { url: string; title: string };
  termsOfService?: { url: string; title: string };
}

export async function getShopInfo(): Promise<ShopifyShopInfo | null> {
  const data = await fetchShopify<{ shop: ShopifyShopInfo }>(SHOP_QUERY);
  return data?.shop ?? null;
}

/** Collection info for list/collection pages */
export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string;
  image?: { url: string; altText?: string | null };
  productsCount?: number;
  products?: ShopifyProduct[];
}

export async function getCollections(
  limit: number = 20,
): Promise<ShopifyCollection[]> {
  const data = await fetchShopify<{
    collections: { edges: Array<{ node: RawCollectionNode }> };
  }>(COLLECTIONS_QUERY, { first: limit });
  if (!data?.collections?.edges) return [];
  return data.collections.edges.map((e) => mapCollectionNode(e.node));
}

export async function getCollectionByHandle(
  handle: string,
  productCount: number = 50,
): Promise<ShopifyCollection | null> {
  const first = Math.min(250, Math.max(1, productCount));
  const data = await fetchShopify<{ collection: RawCollectionNode | null }>(
    COLLECTION_BY_HANDLE_QUERY,
    { handle, first },
  );
  if (!data?.collection) return null;
  return mapCollectionNode(data.collection);
}

interface RawCollectionNode {
  id: string;
  title: string;
  handle: string;
  description: string;
  image?: RawImageNode | null;
  productsCount?: { count: number };
  products?: { edges: Array<{ node: RawProductNode }> };
}

function mapCollectionNode(node: RawCollectionNode): ShopifyCollection {
  return {
    id: node.id,
    title: node.title,
    handle: node.handle,
    description: node.description || "",
    image: node.image
      ? { url: node.image.url, altText: node.image.altText }
      : undefined,
    productsCount: node.productsCount?.count,
    products: node.products?.edges?.map((e) => mapProductNode(e.node)),
  };
}

/** Predictive search result */
export interface PredictiveSearchResult {
  products: ShopifyProduct[];
  collections: Array<{
    id: string;
    title: string;
    handle: string;
    image?: { url: string; altText?: string | null };
  }>;
  pages: Array<{ id: string; title: string; handle: string }>;
  articles: Array<{ id: string; title: string; handle: string }>;
  queries: Array<{ text: string; styledText: string }>;
}

export async function predictiveSearch(
  query: string,
  limit: number = 10,
): Promise<PredictiveSearchResult | null> {
  if (!query?.trim()) return null;
  const data = await fetchShopify<{
    predictiveSearch: PredictiveSearchResult & { products?: RawProductNode[] };
  }>(PREDICTIVE_SEARCH_QUERY, { query: query.trim(), limit });
  if (!data?.predictiveSearch) return null;
  const ps = data.predictiveSearch;
  return {
    products: (ps.products || []).map((p: RawProductNode) => mapProductNode(p)),
    collections: ps.collections || [],
    pages: ps.pages || [],
    articles: ps.articles || [],
    queries: ps.queries || [],
  };
}

/** Localization (country, currency, language) */
export interface ShopifyLocalization {
  country?: {
    isoCode: string;
    name: string;
    currency?: { isoCode: string; name: string; symbol: string };
  };
  availableCountries?: Array<{
    isoCode: string;
    name: string;
    currency?: { isoCode: string; name: string; symbol: string };
  }>;
  availableLanguages?: Array<{
    isoCode: string;
    name: string;
    endonymName: string;
  }>;
  language?: { isoCode: string; name: string; endonymName: string };
}

export async function getLocalization(): Promise<ShopifyLocalization | null> {
  const data = await fetchShopify<{ localization: ShopifyLocalization }>(
    LOCALIZATION_QUERY,
  );
  return data?.localization ?? null;
}

/**
 * Format price for display
 */
function formatPrice(amount: string, currencyCode: string = "USD"): string {
  const numAmount = parseFloat(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(numAmount);
}

/**
 * DOM-safe product ID for use in HTML id attributes.
 * Prefers handle when available; otherwise sanitizes GID.
 */
export function getProductDomId(product: {
  id: string;
  handle?: string;
}): string {
  if (product.handle) return product.handle;
  return product.id.replace(/[^a-zA-Z0-9-_]/g, "_");
}

/**
 * Check if Shopify is configured
 */
export function isShopifyConfigured(): boolean {
  return !!(SHOPIFY_STORE_DOMAIN && SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}

/**
 * Get Shopify store URL
 */
export function getShopifyStoreUrl(): string {
  if (!SHOPIFY_STORE_DOMAIN) return "";
  return `https://${SHOPIFY_STORE_DOMAIN}`;
}

/**
 * Get Shopify cart URL
 */
export function getShopifyCartUrl(): string {
  const storeUrl = getShopifyStoreUrl();
  return storeUrl ? `${storeUrl}/cart` : "/cart";
}

/**
 * Get Shopify checkout URL for a variant
 */
export function getShopifyCheckoutUrl(
  variantId: string,
  quantity: number = 1,
): string {
  const storeUrl = getShopifyStoreUrl();
  if (!storeUrl) return "/cart";
  // Shopify checkout URL format: /cart/{variant_id}:{quantity}
  return `${storeUrl}/cart/${variantId}:${quantity}`;
}

/**
 * Create a cart
 */
export async function createCart(): Promise<ShopifyCart | null> {
  const data = await fetchShopify<{
    cartCreate: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_CREATE_MUTATION);
  if (!data?.cartCreate?.cart) {
    if (data?.cartCreate?.userErrors?.length) {
      logger.warn("Shopify cartCreate errors:", data.cartCreate.userErrors);
    }
    return null;
  }
  return mapCart(data.cartCreate.cart);
}

/**
 * Get a cart by ID
 */
export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  if (!cartId) return null;
  const data = await fetchShopify<{ cart: RawCartNode | null }>(CART_QUERY, {
    cartId,
  });
  if (!data?.cart) return null;
  return mapCart(data.cart);
}

/**
 * Add line items to a cart.
 * Accepts variantId (GID) – Storefront API expects merchandiseId; variant GID = merchandiseId.
 */
export async function addCartLines(
  cartId: string,
  lines: Array<{ variantId: string; quantity: number }>,
): Promise<ShopifyCart | null> {
  const apiLines = lines.map(({ variantId, quantity }) => ({
    merchandiseId: variantId,
    quantity,
  }));
  const data = await fetchShopify<CartLinesAddResponse>(
    CART_LINES_ADD_MUTATION,
    {
      cartId,
      lines: apiLines,
    },
  );

  if (!data?.cartLinesAdd?.cart) {
    if (data?.cartLinesAdd?.userErrors?.length) {
      logger.warn("Shopify cartLinesAdd errors:", data.cartLinesAdd.userErrors);
    }
    return null;
  }
  return mapCart(data.cartLinesAdd.cart);
}

/**
 * Update line items in a cart
 */
export async function updateCartLines(
  cartId: string,
  lines: Array<{ lineId: string; quantity: number }>,
): Promise<ShopifyCart | null> {
  const data = await fetchShopify<{
    cartLinesUpdate: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_LINES_UPDATE_MUTATION, { cartId, lines });

  if (!data?.cartLinesUpdate?.cart) {
    if (data?.cartLinesUpdate?.userErrors?.length) {
      logger.warn(
        "Shopify cartLinesUpdate errors:",
        data.cartLinesUpdate.userErrors,
      );
    }
    return null;
  }
  return mapCart(data.cartLinesUpdate.cart);
}

/**
 * Remove line items from a cart
 */
export async function removeCartLines(
  cartId: string,
  lineIds: string[],
): Promise<ShopifyCart | null> {
  const data = await fetchShopify<{
    cartLinesRemove: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_LINES_REMOVE_MUTATION, { cartId, lineIds });

  if (!data?.cartLinesRemove?.cart) {
    if (data?.cartLinesRemove?.userErrors?.length) {
      logger.warn(
        "Shopify cartLinesRemove errors:",
        data.cartLinesRemove.userErrors,
      );
    }
    return null;
  }
  return mapCart(data.cartLinesRemove.cart);
}

export interface CartBuyerIdentityInput {
  email?: string;
  phone?: string;
  countryCode?: string;
  customerAccessToken?: string;
}

/**
 * Update cart buyer identity (email, phone, customer token) before checkout
 */
export async function cartBuyerIdentityUpdate(
  cartId: string,
  buyerIdentity: CartBuyerIdentityInput,
): Promise<ShopifyCart | null> {
  const input: Record<string, unknown> = {};
  if (buyerIdentity.email) input.email = buyerIdentity.email;
  if (buyerIdentity.phone) input.phone = buyerIdentity.phone;
  if (buyerIdentity.countryCode) input.countryCode = buyerIdentity.countryCode;
  if (buyerIdentity.customerAccessToken)
    input.customerAccessToken = buyerIdentity.customerAccessToken;

  const data = await fetchShopify<{
    cartBuyerIdentityUpdate: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_BUYER_IDENTITY_UPDATE_MUTATION, { cartId, buyerIdentity: input });

  if (!data?.cartBuyerIdentityUpdate?.cart) {
    if (data?.cartBuyerIdentityUpdate?.userErrors?.length) {
      logger.warn(
        "Shopify cartBuyerIdentityUpdate errors:",
        data.cartBuyerIdentityUpdate.userErrors,
      );
    }
    return null;
  }
  return mapCart(data.cartBuyerIdentityUpdate.cart);
}

/**
 * Create a customer access token (Storefront API) for login.
 * Requires unauthenticated_write_customers scope.
 * Returns the accessToken string or null on failure.
 */
export async function customerAccessTokenCreate(
  email: string,
  password: string,
): Promise<string | null> {
  const data = await fetchShopify<{
    customerAccessTokenCreate: {
      customerAccessToken: { accessToken: string } | null;
      customerUserErrors: Array<{
        code?: string;
        message: string;
        field?: string[];
      }>;
    };
  }>(CUSTOMER_ACCESS_TOKEN_CREATE_MUTATION, {
    input: { email, password },
  });

  const payload = data?.customerAccessTokenCreate;
  if (!payload) return null;
  if (payload.customerUserErrors?.length) {
    logger.warn(
      "Shopify customerAccessTokenCreate errors:",
      payload.customerUserErrors,
    );
    return null;
  }
  return payload.customerAccessToken?.accessToken ?? null;
}

/**
 * Update discount codes on cart
 */
export async function cartDiscountCodesUpdate(
  cartId: string,
  discountCodes: string[],
): Promise<ShopifyCart | null> {
  const data = await fetchShopify<{
    cartDiscountCodesUpdate: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_DISCOUNT_CODES_UPDATE_MUTATION, { cartId, discountCodes });

  if (!data?.cartDiscountCodesUpdate?.cart) {
    if (data?.cartDiscountCodesUpdate?.userErrors?.length) {
      logger.warn(
        "Shopify cartDiscountCodesUpdate errors:",
        data.cartDiscountCodesUpdate.userErrors,
      );
    }
    return null;
  }
  return mapCart(data.cartDiscountCodesUpdate.cart);
}

/**
 * Update cart attributes (UTM, referral, etc.)
 */
export async function cartAttributesUpdate(
  cartId: string,
  attributes: Array<{ key: string; value: string }>,
): Promise<ShopifyCart | null> {
  const data = await fetchShopify<{
    cartAttributesUpdate: {
      cart: RawCartNode | null;
      userErrors: Array<{ message: string }>;
    };
  }>(CART_ATTRIBUTES_UPDATE_MUTATION, { cartId, attributes });

  if (!data?.cartAttributesUpdate?.cart) {
    if (data?.cartAttributesUpdate?.userErrors?.length) {
      logger.warn(
        "Shopify cartAttributesUpdate errors:",
        data.cartAttributesUpdate.userErrors,
      );
    }
    return null;
  }
  return mapCart(data.cartAttributesUpdate.cart);
}

/**
 * Get product recommendations for a product
 */
export async function getProductRecommendations(
  productId: string,
): Promise<ShopifyProduct[]> {
  const data = await fetchShopify<{
    productRecommendations: RawProductNode[];
  }>(PRODUCT_RECOMMENDATIONS_QUERY, { productId });

  if (!data?.productRecommendations?.length) return [];
  return data.productRecommendations.map(mapProductNode);
}

export type ProductSortKey =
  | "ID"
  | "TITLE"
  | "CREATED_AT"
  | "BEST_SELLING"
  | "PRICE"
  | "RELEVANCE"
  | "VENDOR";

/**
 * Fetch products with server-side sorting
 */
export async function getShopifyProductsSortable(
  limit: number = 50,
  sortKey?: ProductSortKey,
  reverse?: boolean,
): Promise<ShopifyProduct[]> {
  const variables: Record<string, unknown> = { first: limit };
  if (sortKey) variables.sortKey = sortKey;
  if (reverse != null) variables.reverse = reverse;

  const data = await fetchShopify<{
    products: { edges: Array<{ node: RawProductNode }> };
  }>(PRODUCTS_QUERY_SORTABLE, variables);

  if (!data?.products?.edges) return [];
  return data.products.edges.map((edge) => mapProductNode(edge.node));
}
