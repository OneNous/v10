/**
 * Type definitions for third-party libraries
 * Provides proper typing for GSAP, Lenis, Swiper, SplitType, etc.
 */

// GSAP Types
export interface GSAP {
  registerPlugin(...plugins: any[]): void;
  from(targets: any, vars: any): any;
  to(targets: any, vars: any): any;
  fromTo(targets: any, fromVars: any, toVars: any): any;
  set(targets: any, vars: any): any;
  timeline(vars?: any): Timeline;
  [key: string]: any;
}

export interface Timeline {
  to(targets: any, vars: any): Timeline;
  from(targets: any, vars: any): Timeline;
  fromTo(targets: any, fromVars: any, toVars: any): Timeline;
  set(targets: any, vars: any): Timeline;
  add(label?: string): Timeline;
  [key: string]: any;
}

// ScrollTrigger Types
export interface ScrollTrigger {
  register(): void;
  refresh(): void;
  getAll(): ScrollTriggerInstance[];
  create(vars: ScrollTriggerVars): ScrollTriggerInstance;
  [key: string]: any;
}

export interface ScrollTriggerInstance {
  kill(): void;
  refresh(): void;
  [key: string]: any;
}

export interface ScrollTriggerVars {
  trigger?: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean | string | Element;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
  [key: string]: any;
}

// CustomEase Types
export interface CustomEase {
  create(name: string, path: string): string;
  [key: string]: any;
}

// Draggable Types
export interface Draggable {
  [key: string]: any;
}

// Lenis Types
export interface Lenis {
  new (options?: LenisOptions): LenisInstance;
  [key: string]: any;
}

export interface LenisOptions {
  duration?: number;
  easing?: (t: number) => number;
  orientation?: "vertical" | "horizontal";
  gestureOrientation?: "vertical" | "horizontal";
  smoothWheel?: boolean;
  wheelMultiplier?: number;
  smoothTouch?: boolean;
  touchMultiplier?: number;
  infinite?: boolean;
  [key: string]: any;
}

export interface LenisInstance {
  lenis: {
    isStopped: boolean;
  };
  start(): void;
  stop(): void;
  destroy(): void;
  scrollTo(target: string | number | Element, options?: any): void;
  [key: string]: any;
}

// Swiper Types
export interface Swiper {
  new (
    container: string | HTMLElement,
    options?: SwiperOptions,
  ): SwiperInstance;
  [key: string]: any;
}

export interface SwiperOptions {
  slidesPerView?: number | "auto";
  spaceBetween?: number;
  loop?: boolean;
  autoplay?: boolean | { delay?: number; disableOnInteraction?: boolean };
  pagination?: { el?: string; clickable?: boolean };
  navigation?: { nextEl?: string; prevEl?: string };
  breakpoints?: Record<number, Partial<SwiperOptions>>;
  [key: string]: any;
}

export interface SwiperInstance {
  slideNext(): void;
  slidePrev(): void;
  slideTo(index: number): void;
  update(): void;
  destroy(): void;
  [key: string]: any;
}

// SplitType Types
export interface SplitType {
  new (target: string | Element, options?: SplitTypeOptions): SplitTypeInstance;
  [key: string]: any;
}

export interface SplitTypeOptions {
  types?: string;
  tagName?: string;
  lineClass?: string;
  wordClass?: string;
  charClass?: string;
  [key: string]: any;
}

export interface SplitTypeInstance {
  lines: HTMLElement[];
  words: HTMLElement[];
  chars: HTMLElement[];
  revert(): void;
  [key: string]: any;
}

// Rive Types
export interface Rive {
  new (options: RiveOptions): RiveInstance;
  [key: string]: any;
}

export interface RiveOptions {
  src: string;
  canvas: HTMLCanvasElement;
  autoplay?: boolean;
  stateMachines?: string[];
  artboard?: string;
  layout?: {
    fit?:
      | "contain"
      | "cover"
      | "fill"
      | "fitWidth"
      | "fitHeight"
      | "none"
      | "scaleDown";
    alignment?:
      | "center"
      | "topLeft"
      | "topCenter"
      | "topRight"
      | "centerLeft"
      | "centerRight"
      | "bottomLeft"
      | "bottomCenter"
      | "bottomRight";
  };
  onLoad?: () => void;
  onLoadError?: (error: any) => void;
  [key: string]: any;
}

export interface RiveInstance {
  play(): void;
  pause(): void;
  reset(): void;
  cleanup(): void;
  [key: string]: any;
}
