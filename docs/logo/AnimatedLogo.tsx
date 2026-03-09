// ABOUTME: Main animated logo component with staggered ring reveal
// ABOUTME: Combines path drawing animation with particle trail effects

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { AnimatedLogoProps } from './types';
import { EllipseRing } from './EllipseRing';
import { cn } from '@/lib/utils';

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  size = 64,
  autoPlay = true,
  className,
  linkTo,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);
  const [hasPlayedInitial, setHasPlayedInitial] = useState(false);

  // Track when all rings complete initial animation
  const handleRingComplete = () => {
    setHasPlayedInitial(true);
  };

  // Respect reduced motion - show static logo
  if (prefersReducedMotion) {
    return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      className={cn('shrink-0 align-middle', className)}
      role="img"
      aria-label="CoilShield logo"
      xmlns="http://www.w3.org/2000/svg"
    >
        <ellipse cx="128" cy="128" rx="90" ry="42" stroke="var(--teal-9)" strokeWidth="6" fill="var(--teal-1)" />
        <ellipse cx="128" cy="128" rx="42" ry="90" stroke="var(--teal-9)" strokeWidth="6" fill="var(--teal-1)" transform="rotate(30 128 128)" />
        <ellipse cx="128" cy="128" rx="42" ry="90" stroke="var(--teal-9)" strokeWidth="6" fill="var(--teal-1)" transform="rotate(-30 128 128)" />
      </svg>
    );
  }

  const rings = [
    { rotation: 0, index: 0 },
    { rotation: 30, index: 1 },
    { rotation: -30, index: 2 },
  ];

  const svgContent = (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      className={cn('shrink-0 align-middle', className)}
      role="img"
      aria-label="CoilShield logo animation"
      xmlns="http://www.w3.org/2000/svg"
      style={{ willChange: 'transform' }}
    >
      {/* Ellipse rings with staggered drawing */}
      {rings.map((ring) => (
        <EllipseRing
          key={ring.index}
          index={ring.index}
          rotation={ring.rotation}
          autoPlay={autoPlay}
          isHovering={isHovering}
          hasPlayedInitial={hasPlayedInitial}
          onComplete={handleRingComplete}
        />
      ))}
    </svg>
  );

  if (linkTo) {
    return (
      <Link
        to={linkTo}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="inline-block cursor-pointer"
      >
        {svgContent}
      </Link>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="inline-block cursor-pointer"
    >
      {svgContent}
    </div>
  );
};
