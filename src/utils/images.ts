/**
 * Image utility functions
 * Helper functions for image optimization and srcset generation
 */

export interface ImageSrcsetOptions {
  basePath: string;
  widths?: number[];
  format?: "webp" | "jpg" | "png";
}

/**
 * Generate srcset string from base path and widths
 * Assumes images follow pattern: basePath-p-{width}.{ext}
 */
export function getImageSrcset(
  basePath: string,
  widths: number[] = [500, 800, 1200, 1600],
): string {
  const extension = basePath.split(".").pop() || "webp";
  const baseName = basePath.replace(`.${extension}`, "");

  return widths
    .map((width) => `${baseName}-p-${width}.${extension} ${width}w`)
    .concat(`${basePath} ${widths[widths.length - 1] + 200}w`)
    .join(", ");
}

import { BREAKPOINTS } from "@constants/breakpoints";

/**
 * Generate sizes attribute for responsive images
 * Uses shared breakpoints (tablet 768px, desktop 1024px).
 */
export function getImageSizes(
  breakpoints: { [key: string]: string } = {
    mobile: "100vw",
    tablet: "100vw",
    desktop: "80vw",
    large: "1200px",
  },
): string {
  return Object.entries(breakpoints)
    .map(([breakpoint, size]) => {
      if (breakpoint === "mobile") return size;
      const px =
        breakpoint === "tablet"
          ? BREAKPOINTS.tabletMin
          : breakpoint === "desktop"
            ? BREAKPOINTS.desktop
            : 1440;
      return `(min-width: ${px}px) ${size}`;
    })
    .join(", ");
}

/**
 * Get optimized image path with format
 */
export function getOptimizedImagePath(
  basePath: string,
  format: "webp" | "jpg" | "png" = "webp",
): string {
  const extension = basePath.split(".").pop();
  if (extension === format) {
    return basePath;
  }
  return basePath.replace(`.${extension}`, `.${format}`);
}
