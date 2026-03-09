/**
 * Shop Products Data
 * Products available in the shop
 *
 * When Shopify is configured, these are replaced with live Shopify products.
 * These serve as placeholder/fallback products for development.
 *
 * Evap coil placeholder images: add to src/assets/images/products/
 * See docs/EVAP_COIL_PLACEHOLDERS.md for free image sources.
 */

import type { ImageMetadata } from "astro";
import { getImage } from "@utils/getImage";
import { productDescriptions } from "./productDescriptions";

/** Evap coil placeholder paths – add images to src/assets/images/products/ */
const EVAP_COIL_IMAGES = {
  default: getImage("products/evap-coil.png"),
  minisplit: getImage("products/evap-coil-minisplit.png"),
  residential: getImage("products/evap-coil-residential.png"),
  commercial: getImage("products/evap-coil-commercial.png"),
  iccp: getImage("products/evap-coil-iccp.png"),
} as const;
export interface ProductVariant {
  id: string;
  title: string;
  size: string;
  price: string;
  availableForSale: boolean;
}

export type ProductCategory =
  | "residential"
  | "commercial"
  | "industrial"
  | "accessories"
  | "bundles";

export interface ProductCategoryInfo {
  id: ProductCategory;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  compareAtPrice?: string;
  imageUrl: ImageMetadata | string;
  mobileImageUrl?: string;
  href: string;
  features: string[];
  badge?: string;
  popular?: boolean;
  availableForSale?: boolean;
  category?: ProductCategory;
  variants?: ProductVariant[];
  shopifyId?: string;
  shopifyHandle?: string;
}

/** Handles for /shop/[handle] static paths and redirects. Single source of truth. */
export const PRODUCT_HANDLES = [
  "iccp-device",
  "commercial-anode",
  "residential-anode",
  "minisplit-anode",
] as const;

export type ProductHandle = (typeof PRODUCT_HANDLES)[number];

export const productCategories: ProductCategoryInfo[] = [
  {
    id: "residential",
    name: "Residential",
    description: "Protection systems for homes and small properties",
  },
  {
    id: "commercial",
    name: "Commercial",
    description: "Solutions for businesses and commercial buildings",
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Heavy-duty systems for industrial facilities",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Replacement parts and add-ons",
  },
  {
    id: "bundles",
    name: "Bundles",
    description: "Value packages with multiple products",
  },
];

const shopBase = import.meta.env?.PUBLIC_SHOP_URL
  ? String(import.meta.env.PUBLIC_SHOP_URL).replace(/\/$/, "")
  : "";
const productHref = (handle: string) =>
  shopBase ? `${shopBase}/products/${handle}` : `/shop/${handle}`;

export const products: Product[] = [
  {
    id: "minisplit-anode",
    name: "CoilShield™ Minisplit Anode",
    description: productDescriptions.minisplitAnode.short,
    price: "$40.00",
    imageUrl: EVAP_COIL_IMAGES.minisplit,
    href: productHref("minisplit-anode"),
    shopifyHandle: "minisplit-anode",
    features: [
      "No power required",
      "For ductless & minisplit systems",
      "10+ year lifespan",
      "Prevents galvanic corrosion",
      'Sizes: 3/8", 1/2", 5/8"',
    ],
    badge: "Ductless",
    popular: false,
    availableForSale: true,
    variants: [
      {
        id: "minisplit-38",
        title: 'CoilShield™ Minisplit Anode 3/8"',
        size: '3/8"',
        price: "$40.00",
        availableForSale: true,
      },
      {
        id: "minisplit-12",
        title: 'CoilShield™ Minisplit Anode 1/2"',
        size: '1/2"',
        price: "$40.00",
        availableForSale: true,
      },
      {
        id: "minisplit-58",
        title: 'CoilShield™ Minisplit Anode 5/8"',
        size: '5/8"',
        price: "$40.00",
        availableForSale: true,
      },
    ],
  },
  {
    id: "residential-anode",
    name: "CoilShield™ Residential Anode",
    description: productDescriptions.residentialAnode.short,
    price: "$50.00",
    imageUrl: EVAP_COIL_IMAGES.residential,
    href: productHref("residential-anode"),
    shopifyHandle: "residential-anode",
    features: [
      "No power required",
      "Easy installation",
      "10+ year lifespan",
      "Prevents all corrosion types",
      'Sizes: 5/8", 3/4", 7/8"',
    ],
    badge: "Most Popular",
    popular: true,
    availableForSale: true,
    variants: [
      {
        id: "residential-58",
        title: 'CoilShield™ Residential Anode 5/8"',
        size: '5/8"',
        price: "$50.00",
        availableForSale: true,
      },
      {
        id: "residential-34",
        title: 'CoilShield™ Residential Anode 3/4"',
        size: '3/4"',
        price: "$50.00",
        availableForSale: true,
      },
      {
        id: "residential-78",
        title: 'CoilShield™ Residential Anode 7/8"',
        size: '7/8"',
        price: "$50.00",
        availableForSale: true,
      },
    ],
  },
  {
    id: "commercial-anode",
    name: "CoilShield™ Commercial Anode",
    description: productDescriptions.commercialAnode.short,
    price: "$60.00",
    imageUrl: EVAP_COIL_IMAGES.commercial,
    href: productHref("commercial-anode"),
    shopifyHandle: "commercial-anode",
    features: [
      "No power required",
      "Industrial-grade",
      "10+ year lifespan",
      "For rooftop & commercial units",
      'Sizes: 3/4", 1", 1 1/8"',
    ],
    badge: "Commercial",
    popular: false,
    availableForSale: true,
    variants: [
      {
        id: "commercial-34",
        title: 'CoilShield™ Commercial Anode 3/4"',
        size: '3/4"',
        price: "$60.00",
        availableForSale: true,
      },
      {
        id: "commercial-1",
        title: 'CoilShield™ Commercial Anode 1"',
        size: '1"',
        price: "$60.00",
        availableForSale: true,
      },
      {
        id: "commercial-118",
        title: 'CoilShield™ Commercial Anode 1 1/8"',
        size: '1 1/8"',
        price: "$60.00",
        availableForSale: true,
      },
    ],
  },
  {
    id: "iccp-device",
    name: "CoilShield™ ICCP Device",
    description: productDescriptions.iccpDevice.short,
    price: "$500.00",
    imageUrl: EVAP_COIL_IMAGES.iccp,
    href: productHref("iccp-device"),
    shopifyHandle: "iccp-device",
    features: [
      "Real-time monitoring",
      "Adjustable current control",
      "Professional installation",
      "Industrial grade",
      "Critical facility protection",
    ],
    badge: "Professional",
    popular: false,
    availableForSale: true,
    variants: [
      {
        id: "iccp-standard",
        title: "CoilShield™ ICCP Device",
        size: "Standard",
        price: "$500.00",
        availableForSale: true,
      },
    ],
  },
];

/**
 * Get products by category
 */
export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

/**
 * Get featured/popular products
 */
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.popular || p.badge);
}

/**
 * Get product by ID
 */
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/**
 * Get product by handle (e.g. URL slug or shopifyHandle)
 */
export function getProductByHandle(handle: string): Product | undefined {
  return products.find((p) => p.shopifyHandle === handle || p.id === handle);
}
