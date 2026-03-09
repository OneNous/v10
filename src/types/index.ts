/**
 * TypeScript type definitions
 * Shared types across the application
 */

// Re-export third-party types
export type {
  GSAP,
  Timeline,
  ScrollTrigger,
  ScrollTriggerInstance,
  ScrollTriggerVars,
  CustomEase,
  Draggable,
  Lenis,
  LenisOptions,
  LenisInstance,
  Swiper,
  SwiperOptions,
  SwiperInstance,
  SplitType,
  SplitTypeOptions,
  SplitTypeInstance,
  Rive,
  RiveOptions,
  RiveInstance,
} from "./third-party";

// Window extensions for global objects
export interface WindowWithGSAP extends Omit<
  Window,
  "Swiper" | "SplitType" | "Lenis" | "Draggable"
> {
  gsap: GSAP;
  ScrollTrigger: ScrollTrigger;
  CustomEase: any;
  Draggable?: any;
  smoothScroll?: any;
  Lenis?: any;
  coilshieldContactGlobe?: any; // Keep as any - custom global object
  Swiper?: any;
  SplitType?: any;
  scriptsReady?: Promise<void>;
}

// Image metadata for Astro <Image> use cases.
import type { ImageMetadata } from "astro";

// Component data types
export interface Client {
  name: string;
  logo: ImageMetadata;
  link: string;
  hasStudy: boolean;
  srcset?: string;
}

export interface Feature {
  number: string;
  title: string;
  titleStyle?: string;
  description: string;
  riveUrl?: string;
  /** ImageMetadata for rasters, string for SVGs */
  imageUrl?: ImageMetadata | string;
  reversed?: boolean;
  reversedClasses?: string;
}

export interface Capability {
  id: string;
  title: string;
  icon: string;
  heading: string;
  description: string;
  riveUrl?: string;
  riveAlignment?: string;
  /** ImageMetadata for rasters, string for SVGs */
  imageUrl?: ImageMetadata | string;
  iconWrap?: string;
  visualClass?: string;
}

export interface BentoCard {
  row: number;
  col: string;
  title: string;
  description: string;
  riveUrl?: string;
  /** ImageMetadata for rasters, string for SVGs */
  imageUrl?: ImageMetadata | string;
  wrapperClass?: string;
}

export interface StickyCard {
  number: string;
  title: string;
  description: string;
  /** ImageMetadata for rasters, string for SVGs */
  imageUrl: ImageMetadata | string;
  /** ImageMetadata for rasters, string for SVGs */
  mobileImageUrl: ImageMetadata | string;
  riveUrl?: string;
  reversed: boolean;
  reversedClasses?: string;
}

export interface FooterLink {
  name: string;
  href: string;
  inactive?: boolean;
}

export interface FooterLinks {
  "how-it-works": FooterLink[];
  products: FooterLink[];
  resources: FooterLink[];
  company: FooterLink[];
  legals: FooterLink[];
}

// Blog/Content types (for future Content Collections)
export interface BlogPost {
  title: string;
  description: string;
  publishDate: Date;
  readTime?: number;
  tags?: string[];
  author?: string;
  draft?: boolean;
  thumbnailColor?: string;
  slug?: string;
}

export interface Resource {
  title: string;
  description: string;
  publishDate: Date;
  readTime?: number;
  tags?: string[];
  category?: "blog" | "news";
  draft?: boolean;
  slug?: string;
}

// Form types
export interface FormSubmissionResult {
  redirectUri?: string;
  inlineMessage?: string;
}

// Animation config types
export interface AnimationConfig {
  duration?: number;
  ease?: string;
  delay?: number;
}

// Re-export animation types
export type {
  ScrollTriggerUpdateCallback,
  GSAPAnimationVars,
  ElementAnimationProperties,
  TimelineAnimationConfig,
} from "./animations";

// Re-export form types
export type {
  BlockListConfig,
  FormValidationResult,
  EmailDomainValidation,
} from "./forms";

// Re-export global types
export type { CoilShieldContactGlobe } from "./globals";

// UCP (Universal Commerce Protocol) types for cart/checkout/order alignment
export type {
  UcpLineItemCreate,
  UcpCheckoutCreateRequest,
  UcpLineItemResp,
  UcpOrderConfirmation,
} from "./ucp";
export { UCP_VERSION } from "./ucp";
