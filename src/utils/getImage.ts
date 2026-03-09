/**
 * Centralized image resolver for Astro <Image> component.
 * Uses import.meta.glob to eagerly import all raster images from src/assets/images/
 * so they can be passed as ImageMetadata to Astro's <Image> component for optimization.
 *
 * Usage:
 *   import { getImage } from '@utils/getImage';
 *   const hero = getImage('graphics/67ab354a46a20fc65c38ca9c_Hero CoilShield.png');
 *   <Image src={hero} alt="Hero" />
 */
import type { ImageMetadata } from "astro";

const allImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/**/*.{png,webp,avif,jpg,jpeg}",
  { eager: true },
);

/**
 * Resolve a relative image path to an Astro ImageMetadata object.
 * @param relativePath - Path relative to src/assets/images/, e.g. "graphics/hero.png"
 * @returns ImageMetadata for use with Astro's <Image> component
 * @throws Error if image is not found (build-time only)
 */
export function getImage(relativePath: string): ImageMetadata {
  const key = `/src/assets/images/${relativePath}`;
  const entry = allImages[key];
  if (!entry) {
    throw new Error(
      `[getImage] Image not found: "${relativePath}" (resolved key: "${key}")`,
    );
  }
  return entry.default;
}

/**
 * Try to resolve an image path, returning undefined instead of throwing.
 * Useful when an image may or may not exist (e.g. optional product images).
 */
export function tryGetImage(relativePath: string): ImageMetadata | undefined {
  const key = `/src/assets/images/${relativePath}`;
  return allImages[key]?.default;
}

/**
 * Convert an old public path like "/assets/images/graphics/hero.png"
 * to the relative path format used by getImage ("graphics/hero.png").
 */
export function publicPathToRelative(publicPath: string): string {
  return publicPath.replace(/^\/assets\/images\//, "");
}
