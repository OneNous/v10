/**
 * Image Optimization Utilities
 * Helper functions for generating responsive image srcsets and sizes
 */

import { BREAKPOINTS } from "@constants/breakpoints";

/**
 * Generate srcset string for responsive images
 */
export function generateSrcset(
  baseUrl: string,
  widths: number[] = [400, 800, 1200, 1600, 2000],
): string {
  return widths.map((width) => `${baseUrl}?w=${width} ${width}w`).join(", ");
}

/**
 * Generate sizes attribute for responsive images
 */
export function generateSizes(
  breakpoints: Record<string, string> = {},
): string {
  const defaultBreakpoints: Record<string, string> = {
    [`(max-width: ${BREAKPOINTS.mobile}px)`]: "100vw",
    [`(max-width: ${BREAKPOINTS.desktop}px)`]: "50vw",
    default: "33vw",
  };

  const bp = { ...defaultBreakpoints, ...breakpoints };
  const sizes: string[] = [];

  Object.entries(bp).forEach(([query, size]) => {
    if (query === "default") {
      sizes.push(size);
    } else {
      sizes.push(`${query} ${size}`);
    }
  });

  return sizes.join(", ");
}

/**
 * Check if image should be lazy loaded based on position
 */
export function shouldLazyLoad(
  position: "above-fold" | "below-fold" = "below-fold",
): "lazy" | "eager" {
  return position === "above-fold" ? "eager" : "lazy";
}

/**
 * Generate WebP source URL if available
 */
export function getWebpUrl(originalUrl: string): string | undefined {
  if (
    originalUrl.endsWith(".png") ||
    originalUrl.endsWith(".jpg") ||
    originalUrl.endsWith(".jpeg")
  ) {
    return originalUrl.replace(/\.(png|jpg|jpeg)$/i, ".webp");
  }
  return undefined;
}

/**
 * Generate AVIF source URL if available
 */
export function getAvifUrl(originalUrl: string): string | undefined {
  if (
    originalUrl.endsWith(".png") ||
    originalUrl.endsWith(".jpg") ||
    originalUrl.endsWith(".jpeg")
  ) {
    return originalUrl.replace(/\.(png|jpg|jpeg)$/i, ".avif");
  }
  return undefined;
}
