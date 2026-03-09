// ABOUTME: TypeScript interfaces for animated logo components
// ABOUTME: Shared types for logo animation system

export interface AnimatedLogoProps {
  size?: number;
  autoPlay?: boolean;
  loop?: boolean;
  showParticles?: boolean;
  className?: string;
  variant?: "full" | "subtle" | "loading";
  linkTo?: string;
}

export interface EllipseRingProps {
  index: number;
  rotation: number;
  autoPlay: boolean;
  isHovering?: boolean;
  hasPlayedInitial?: boolean;
  onComplete?: () => void;
}

export interface ParticleTrailProps {
  ringIndex: number;
  rotation: number;
  particleCount?: number;
  enabled: boolean;
}
