/**
 * Utils index
 * Central export for all utility functions
 */

// Re-export all utilities for backward compatibility
export * from "./animations";
export * from "./forms";
export * from "./navigation";
export * from "./ui";
export * from "./content";
export * from "./logger";
export * from "./reducedMotion";

// Note: These functions are deprecated/replaced:
// - cursorAnimations, cursorFadeIn - Replaced with motion cursor
// - speedOneTwo - Already in scroll-animations.ts
// - initGlobe, initCalendly - In separate files (globe.ts, calendly.ts)
