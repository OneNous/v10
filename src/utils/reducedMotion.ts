/**
 * Reduced Motion Utility
 * Respects prefers-reduced-motion for accessibility (vestibular disorders, motion sensitivity)
 * Use to skip or simplify GSAP, Rive, and other animations
 */

/**
 * Check if user prefers reduced motion (OS/browser setting)
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Subscribe to reduced-motion preference changes (e.g. user toggles system setting)
 */
export function onReducedMotionChange(
  callback: (reduced: boolean) => void,
): () => void {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = () => callback(mq.matches);
  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}
