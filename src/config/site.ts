/**
 * Site-wide configuration
 * Centralizes all site metadata, defaults, and configuration values.
 * Messaging aligns with the CoilShield story (Prevention Beats Replacement); see docs/STORY_AND_THEME.md.
 */

export const siteConfig = {
  name: "CoilShield",
  /** Primary tagline from story; use in CTAs and key messaging. */
  tagline: "Prevention beats replacement. Every single time.",
  /** Closing story line; use at end of value props and CTAs. */
  taglineClosing: "CoilShield: Because your comfort shouldn't depend on luck.",
  title:
    "CoilShield: Protect Your HVAC Coils from Corrosion | Prevention Beats Replacement",
  description:
    "Your HVAC system is essential—when the coil fails, everything fails. CoilShield uses 200-year proven cathodic protection to prevent coil corrosion and extend life by 10+ years. Prevention beats replacement. Sacrificial anode and ICCP systems; easy installation.",
  url: import.meta.env.PUBLIC_SITE_URL || "https://yourdomain.com",
  themeColor: "#66e8fa",

  // Default OG/Twitter images
  ogImage: "/assets/images/graphics/67a0b448ff3b8b47a719fe30_ETCover.webp",
  ogType: "website" as const,
  twitterCard: "summary_large_image" as const,
  twitterImage: "/assets/images/graphics/67a0b448ff3b8b47a719fe30_ETCover.webp",
  twitterSite: undefined, // e.g., "@coilshield" - optional
  twitterCreator: undefined, // e.g., "@coilshield" - optional

  // Default thumbnail color for resources
  defaultThumbnailColor: "#e32429",

  // Google Site Verification
  googleSiteVerification: "zsajCORJb1sjt5Kona-bMfxreQrQfYuaJxX81ANSXyE",

  /** Shopify online store – used for API and fallback product URLs */
  shopifyStoreUrl: import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN
    ? `https://${import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN}`
    : "",
  /** Storefront base URL for Shop/Cart/Product links. When set (e.g. https://shop.coilshield.com), all shop entry points use this; otherwise falls back to shopifyStoreUrl. */
  shopBaseUrl: import.meta.env.PUBLIC_SHOP_URL
    ? import.meta.env.PUBLIC_SHOP_URL.replace(/\/$/, "")
    : import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN
      ? `https://${import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN}`
      : "",
  /** Shopify customer account – login/account live on the store; main site links here so we don't store personal data. */
  shopAccountUrl: ((): string => {
    const base = import.meta.env.PUBLIC_SHOP_URL
      ? String(import.meta.env.PUBLIC_SHOP_URL).replace(/\/$/, "")
      : import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN
        ? `https://${import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN}`
        : "";
    return base ? `${base}/account` : "";
  })(),

  // Font preloads
  fonts: {
    satoshi: "/assets/fonts/Satoshi-Variable.woff2",
    etMono: "/assets/fonts/et_mono.woff2",
  },
} as const;
