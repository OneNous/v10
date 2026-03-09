// ABOUTME: Individual ellipse ring with path drawing animation
// ABOUTME: Handles staggered reveal using Motion pathLength

import { useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { EllipseRingProps } from './types';

export const EllipseRing: React.FC<EllipseRingProps> = ({
  index,
  rotation,
  autoPlay,
  isHovering = false,
  hasPlayedInitial = false,
  onComplete,
}) => {
  const controls = useAnimationControls();
  const staggerDelay = index * 0.6;
  const reverseStaggerDelay = (2 - index) * 0.6;
  const duration = 0.8;
  const pauseDuration = 0.4;

  // Initial animation on mount
  useEffect(() => {
    if (autoPlay && !hasPlayedInitial) {
      controls.start({
        pathLength: 1,
        fillOpacity: 1,
        opacity: 1,
        transition: {
          pathLength: { duration, delay: staggerDelay, ease: 'easeOut' },
          fillOpacity: { duration, delay: staggerDelay, ease: 'easeOut' },
          opacity: { duration: 0.3, delay: staggerDelay }
        }
      }).then(() => {
        onComplete?.();
      });
    }
  }, [autoPlay, hasPlayedInitial, controls, onComplete, staggerDelay, duration]);

  // Hover loop animation - use Motion's native repeat
  useEffect(() => {
    if (isHovering && hasPlayedInitial) {
      // Calculate total animation cycle duration
      const cycleDuration = duration * 2 + pauseDuration * 2;
      
      // Phase timings as percentages of total cycle
      // 0-22%: Erase, 22-33%: Blank pause, 33-55%: Draw, 55-100%: Full pause
      const eraseEnd = duration / cycleDuration;
      const blankEnd = (duration + pauseDuration) / cycleDuration;
      const drawEnd = (duration * 2 + pauseDuration) / cycleDuration;
      
      controls.start({
        pathLength: [1, 0, 0, 1, 1],
        fillOpacity: [1, 0, 0, 1, 1],
        transition: {
          duration: cycleDuration,
          times: [0, eraseEnd, blankEnd, drawEnd, 1],
          repeat: Infinity,
          ease: 'easeOut',
          delay: isHovering ? (index === 2 ? reverseStaggerDelay : (index === 1 ? 0.6 : 1.2)) : 0
        }
      });
    } else if (!isHovering && hasPlayedInitial) {
      // Stop loop and return to full state
      controls.start({ 
        pathLength: 1, 
        fillOpacity: 1, 
        transition: { duration: 0.3 } 
      });
    }
  }, [isHovering, hasPlayedInitial, controls, duration, pauseDuration, index, reverseStaggerDelay]);

  // Determine rx and ry based on rotation
  const isHorizontal = rotation === 0;
  const rx = isHorizontal ? 90 : 42;
  const ry = isHorizontal ? 42 : 90;

  return (
    <motion.ellipse
      cx="128"
      cy="128"
      rx={rx}
      ry={ry}
      stroke="#66e8fa"
      strokeWidth="6"
      fill="transparent"
      transform={`rotate(${rotation} 128 128)`}
      animate={controls}
      initial={{ pathLength: 0, fillOpacity: 0, opacity: 0 }}
    />
  );
};
