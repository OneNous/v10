/**
 * Shopify REST / Storefront JSON types
 * Matches the JSON returned by Shopify storefront endpoints such as:
 * - /collections/{handle}/products.json
 * - /products/{handle}.json
 *
 * Reference: Holstee (https://www.holstee.com) collection and product pages.
 */

/** Single product image from REST API */
export interface ShopifyRestImage {
  id: number;
  product_id: number;
  position: number;
  created_at: string;
  updated_at: string;
  alt: string | null;
  width: number;
  height: number;
  src: string;
  variant_ids: number[];
}

/** Featured image (first image) on product */
export interface ShopifyRestFeaturedImage extends ShopifyRestImage {}

/** Variant from REST API */
export interface ShopifyRestVariant {
  id: number;
  product_id: number;
  title: string;
  price: string;
  sku: string | null;
  position: number;
  compare_at_price: string | null;
  option1: string | null;
  option2: string | null;
  option3: string | null;
  created_at: string;
  updated_at: string;
  taxable: boolean;
  available: boolean;
  requires_shipping: boolean;
  featured_image?: {
    id: number;
    product_id: number;
    position: number;
    src: string;
    variant_ids: number[];
    width?: number;
    height?: number;
  };
}

/** Option (e.g. Title, Color, Size) */
export interface ShopifyRestOption {
  id?: number;
  product_id?: number;
  name: string;
  position: number;
  values: string[];
}

/** Product as returned by /products/{handle}.json */
export interface ShopifyRestProduct {
  id: number;
  title: string;
  body_html: string;
  vendor: string;
  product_type: string;
  handle: string;
  created_at: string;
  updated_at: string;
  published_at: string;
  template_suffix: string | null;
  published_scope: string;
  tags: string | string[];
  variants: ShopifyRestVariant[];
  options: ShopifyRestOption[];
  images: ShopifyRestImage[];
  /** First/featured image */
  image: ShopifyRestFeaturedImage | null;
}

/** Collection response: /collections/{handle}/products.json */
export interface ShopifyRestCollectionResponse {
  products: ShopifyRestProduct[];
}

/** Single product response: /products/{handle}.json */
export interface ShopifyRestProductResponse {
  product: ShopifyRestProduct;
}
