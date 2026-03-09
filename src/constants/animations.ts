/**
 * Animation constants
 * Durations, easings, and animation-related values
 */

export const ANIMATION_DURATIONS = {
  fast: 0.15,
  normal: 0.25,
  medium: 0.3,
  slow: 0.4,
  slower: 0.5,
  slowest: 0.6,
  verySlow: 0.7,
  extraSlow: 0.8,
} as const;

export const ANIMATION_EASINGS = {
  easeInOut: "ease-in-out",
  power3InOut: "power3.inOut",
  power3Out: "power3.out",
  power4Out: "power4.out",
  customEase:
    "M0,0 C0.022,0.402 0.039,0.662 0.197,0.81 0.389,0.989 0.818,1.001 1,1",
} as const;

export const ANIMATION_DELAYS = {
  none: 0,
  short: 0.1,
  medium: 0.15,
  long: 0.2,
} as const;
