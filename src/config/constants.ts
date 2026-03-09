/**
 * Site constants
 * Re-exports from constants directory for backward compatibility
 * @deprecated Use @constants/animations, @constants/breakpoints instead
 */

export * from "../constants/animations";
export * from "../constants/breakpoints";

// Legacy exports for backward compatibility
export const CONTAINER_WIDTHS = {
  small: "70ch",
  medium: "80ch",
  large: "100ch",
} as const;

export const SPACING = {
  "2em": "2em",
  "4em": "4em",
  "6em": "6em",
  "8em": "8em",
} as const;
