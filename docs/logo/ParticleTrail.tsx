// ABOUTME: Particle trail system following ellipse paths
// ABOUTME: Uses useTime for continuous motion along SVG paths

import React from 'react';
import { m, useTime, useTransform } from 'motion/react';
import { ParticleTrailProps } from './types';

const Particle: React.FC<{
  rotation: number;
  offset: number;
  rx: number;
  ry: number;
  delay: number;
}> = ({ rotation, offset, rx, ry, delay }) => {
  const time = useTime();
  const duration = 4000; // 4 seconds per orbit

  // Calculate progress (0-1) with offset and delay
  const progress = useTransform(time, (latest) => {
    const adjusted = latest - delay;
    if (adjusted < 0) return 0;
    return ((adjusted % duration) / duration + offset) % 1;
  });

  // Convert progress to angle (0-360 degrees)
  const angle = useTransform(progress, (p) => p * 360);

  // Calculate x,y position on ellipse
  const x = useTransform(angle, (a) => {
    const rad = (a * Math.PI) / 180;
    const rotRad = (rotation * Math.PI) / 180;
    const px = rx * Math.cos(rad);
    const py = ry * Math.sin(rad);
    // Apply rotation
    return 128 + px * Math.cos(rotRad) - py * Math.sin(rotRad);
  });

  const y = useTransform(angle, (a) => {
    const rad = (a * Math.PI) / 180;
    const rotRad = (rotation * Math.PI) / 180;
    const px = rx * Math.cos(rad);
    const py = ry * Math.sin(rad);
    // Apply rotation
    return 128 + px * Math.sin(rotRad) + py * Math.cos(rotRad);
  });

  // Fade in/out near completion for smooth loop
  const opacity = useTransform(progress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <m.circle
      r="3"
      fill="var(--teal-9)"
      filter="url(#particle-glow)"
      style={{ x, y, opacity }}
    />
  );
};

export const ParticleTrail: React.FC<ParticleTrailProps> = ({
  ringIndex,
  rotation,
  particleCount = 3,
  enabled,
}) => {
  if (!enabled) return null;

  const startDelay = 1500 + ringIndex * 300; // Particles start after ring completes
  const isHorizontal = rotation === 0;
  const rx = isHorizontal ? 90 : 42;
  const ry = isHorizontal ? 42 : 90;

  return (
    <>
      {Array.from({ length: particleCount }).map((_, i) => (
        <Particle
          key={i}
          rotation={rotation}
          offset={i / particleCount}
          rx={rx}
          ry={ry}
          delay={startDelay}
        />
      ))}
    </>
  );
};
