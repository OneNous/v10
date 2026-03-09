/// <reference types="astro/client" />

// Type augmentations for Astro-specific features
// These help TypeScript understand Astro's compile-time directives and built-in modules

// Augment Astro's HTML attributes to recognize transition directives
// These are compile-time directives transformed by Astro, not runtime attributes
declare namespace astroHTML.JSX {
  interface IntrinsicAttributes {
    "transition:animate"?: string;
    "transition:persist"?: string;
    "transition:name"?: string;
    "transition:route"?: string;
  }
  interface HTMLAttributes {
    "transition:animate"?: string;
    "transition:persist"?: string;
    "transition:name"?: string;
    "transition:route"?: string;
    /** Webflow/Rive export attributes */
    view?: string;
    section?: string;
    STYLE?: string;
  }
}

// Augment the global JSX namespace for standard HTML elements
// This ensures TypeScript recognizes transition attributes on all HTML elements in Astro
declare global {
  namespace JSX {
    interface IntrinsicAttributes {
      "transition:animate"?: string;
      "transition:persist"?: string;
      "transition:name"?: string;
      "transition:route"?: string;
    }
    interface HTMLAttributes {
      "transition:animate"?: string;
      "transition:persist"?: string;
      "transition:name"?: string;
      "transition:route"?: string;
      /** Webflow/Rive export attributes */
      view?: string;
      section?: string;
      STYLE?: string;
    }
  }
}

// Astro 5 uses module augmentation for component props; extend HTMLAttributes for transition directives
// Also re-export API/image types in case they are not resolved from the main package
declare module "astro" {
  namespace JSX {
    interface HTMLAttributes {
      "transition:animate"?: string;
      "transition:persist"?: string;
      "transition:name"?: string;
      "transition:route"?: string;
    }
  }
  export type APIRoute = (context: APIContext) => Response | Promise<Response>;
  /** Matches astro/dist/assets/types ImageMetadata for use with <Image /> */
  export interface ImageMetadata {
    src: string;
    width: number;
    height: number;
    format: "svg" | "webp" | "avif" | "png" | "jpg" | "jpeg" | "gif" | "tiff";
    orientation?: number;
  }
  export interface APIContext {
    request: Request;
    params: Record<string, string | undefined>;
    props: Record<string, unknown>;
    redirect(path: string, status?: number): Response;
    url: URL;
    cookies: import("astro").AstroCookies;
    getActionResult<T>(key: string): Promise<T | undefined>;
    locals: Record<string, unknown>;
    [key: string]: unknown;
  }
}

// Declare Astro built-in modules that TypeScript doesn't recognize
// These are built-in Astro modules that exist at runtime but TypeScript needs declarations for
declare module "astro:transitions" {
  // ClientRouter is a component used as <ClientRouter />
  // Using a function type that returns JSX-like structure
  export const ClientRouter: (props?: {
    fallback?: "animate" | "none" | "swap";
  }) => any;
  export function fade(options?: { duration?: string }): any;
  export function slide(options?: { duration?: string }): any;
}

declare module "astro:transitions/client" {
  export function navigate(
    href: string,
    options?: { history?: "auto" | "push" | "replace" },
  ): void;
}

// Declare Vercel packages for TypeScript
declare module "@vercel/analytics/astro" {
  const Analytics: (props?: any) => any;
  export default Analytics;
}

declare module "@vercel/speed-insights/astro" {
  const SpeedInsights: (props?: any) => any;
  export default SpeedInsights;
}

// Environment variables
interface ImportMetaEnv {
  readonly PUBLIC_SUPABASE_URL?: string;
  readonly PUBLIC_SUPABASE_ANON_KEY?: string;
  readonly SUPABASE_SERVICE_ROLE_KEY?: string; // server-side only
  readonly SHOPIFY_APP_API_SECRET_KEY?: string; // app secret (v10.2); server-side only
  readonly SHOPIFY_ADMIN_ACCESS_TOKEN?: string;
  /** Shopify Storefront API – shop/cart on this site, checkout on Shopify */
  readonly PUBLIC_SHOPIFY_STORE_DOMAIN?: string; // e.g. your-store.myshopify.com
  readonly PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN?: string;
  /** Custom storefront base URL when using Shopify theme on subdomain (e.g. https://shop.coilshield.com). When set, Shop/Cart/Product links point here. */
  readonly PUBLIC_SHOP_URL?: string;
}
