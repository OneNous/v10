/**
 * Component prop interface definitions
 */

// Section Header Component
export interface SectionHeaderProps {
  subtitle: string;
  heading: string;
  description?: string;
  maxWidth?: "70ch" | "80ch" | "100ch" | string;
  headingClass?: string;
  descriptionClass?: string;
  showSubtitle?: boolean;
}

// Hero Component Variants
export type HeroVariant =
  | "default"
  | "simple"
  | "split"
  | "contact"
  | "book-meeting";

export interface HeroProps {
  variant?: HeroVariant;
  subtitle?: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  graphicImageUrl?: string;
  graphicImageSrcset?: string;
  graphicImageSizes?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

// BaseLayout Props
export interface BaseLayoutProps {
  title?: string;
  description?: string;
  showHomeContent?: boolean;
  /** Use light canvas (#22282b) for main – shop/product pages (Holstee-style) */
  mainTheme?: "default" | "light";
  ogImage?: string;
  ogType?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  twitterImage?: string;
}

// CaseStudyHero Props
export interface CaseStudyHeroProps {
  backLink: string;
  backLinkText: string;
  title: string;
  readTime?: string;
  publishDate: string;
  thumbnailColor?: string;
}

// BlogContentSection Props
export interface BlogContentSectionProps {
  content?: string;
}

// OptimizedImage Props
export interface OptimizedImageProps {
  src: string;
  alt: string;
  srcset?: string;
  sizes?: string;
  loading?: "lazy" | "eager";
  class?: string;
  width?: number;
  height?: number;
}
