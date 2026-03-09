/**
 * Product Grid Card Size Utility
 * Converted from util-product-grid-card-size.liquid
 */

export type LayoutType = "grid" | "organic";
export type ProductCardSize = "small" | "medium" | "large" | "extra-large";
export type ProductGridWidth = "centered" | "full-width";

export interface SectionSettings {
  layout_type: LayoutType;
  product_card_size: ProductCardSize;
  product_grid_width: ProductGridWidth;
}

/**
 * Calculate product card size based on section settings
 */
export function getProductCardSize(settings: SectionSettings): string {
  if (settings.layout_type === "organic") {
    return settings.product_grid_width === "centered" ? "250px" : "260px";
  }

  if (settings.product_grid_width === "centered") {
    switch (settings.product_card_size) {
      case "small":
        return "165px";
      case "medium":
        return "250px";
      case "large":
        return "340px";
      case "extra-large":
        return "480px";
      default:
        return "250px";
    }
  } else {
    switch (settings.product_card_size) {
      case "small":
        return "180px";
      case "medium":
        return "260px";
      case "large":
        return "365px";
      case "extra-large":
        return "530px";
      default:
        return "260px";
    }
  }
}
