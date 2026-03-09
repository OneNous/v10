/**
 * Animation-related type definitions
 */

import type { ScrollTriggerInstance } from "./third-party";

// ScrollTrigger callback types (deprecated - use ScrollTriggerInstance directly)
export type ScrollTriggerUpdateCallback = (self: ScrollTriggerInstance) => void;

// GSAP animation properties
export interface GSAPAnimationVars {
  duration?: number;
  delay?: number;
  ease?: string | ((t: number) => number);
  opacity?: number;
  x?: number | string;
  y?: number | string;
  scale?: number;
  rotation?: number;
  width?: number | string;
  height?: number | string;
  autoAlpha?: number;
  onUpdate?: (self: any) => void;
  onComplete?: () => void;
  [key: string]: any;
}

// Element animation properties
export interface ElementAnimationProperties {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  [key: string]: any;
}

// Timeline animation config
export interface TimelineAnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string | ((t: number) => number);
  [key: string]: any;
}
