/**
 * Breakpoint constants – single source of truth.
 * Values MUST match CSS variables in src/styles/variables.css:
 *   --bp-mobile, --bp-tablet-min, --bp-tablet-max, --bp-desktop
 *
 * Mobile: max 767px | Tablet: 768–1023px | Desktop: 1024px+
 */

export const BREAKPOINTS = {
  /** Max width for mobile (inclusive). */
  mobile: 767,
  /** Min width for tablet. */
  tabletMin: 768,
  /** Max width for tablet (inclusive). */
  tabletMax: 1023,
  /** Min width for desktop. */
  desktop: 1024,
} as const;

export const BREAKPOINT_QUERIES = {
  mobile: `(max-width: ${BREAKPOINTS.mobile}px)`,
  tablet: `(min-width: ${BREAKPOINTS.tabletMin}px) and (max-width: ${BREAKPOINTS.tabletMax}px)`,
  tabletAndUp: `(min-width: ${BREAKPOINTS.tabletMin}px)`,
  tabletAndDown: `(max-width: ${BREAKPOINTS.tabletMax}px)`,
  desktop: `(min-width: ${BREAKPOINTS.desktop}px)`,
} as const;

/** CSS custom property names in variables.css */
const BP_VAR_NAMES = {
  mobile: "--bp-mobile",
  tabletMin: "--bp-tablet-min",
  tabletMax: "--bp-tablet-max",
  desktop: "--bp-desktop",
} as const;

/**
 * Read a breakpoint value (in px) from CSS custom properties.
 * Use this in client-side JS so scripts use the same values as CSS.
 * Falls back to BREAKPOINTS if document is not available (SSR).
 */
export function getBreakpointFromCSS(name: keyof typeof BP_VAR_NAMES): number {
  if (typeof document === "undefined") {
    const key =
      name === "tabletMin"
        ? "tabletMin"
        : name === "tabletMax"
          ? "tabletMax"
          : name;
    return BREAKPOINTS[key];
  }
  const varName = BP_VAR_NAMES[name];
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  const fallback = BREAKPOINTS[name];
  if (!value) return fallback;
  const num = parseInt(value.replace(/px$/, ""), 10);
  return Number.isNaN(num) ? fallback : num;
}
