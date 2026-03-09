/**
 * Default Motion Cursor Implementation
 * Simple smooth-following cursor with fixed appearance
 */

import { logger } from "../utils/logger";

export function initMotionCursor(
  container: Document | HTMLElement = document,
): void {
  logger.log(
    `🖱️ initMotionCursor called - viewport: ${window.innerWidth}x${window.innerHeight}`,
  );

  // Only run on desktop (cursor doesn't make sense on mobile)
  // Using innerWidth check instead of matchMedia for more reliable detection
  if (window.innerWidth <= 1024) {
    logger.log(
      `🖱️ Motion cursor skipped (viewport width ${window.innerWidth} <= 1024)`,
    );
    return;
  }

  logger.log("🖱️ Creating motion cursor...");

  // Remove ALL existing motion-cursor elements to prevent duplicates
  const existingCursors = container.querySelectorAll(".motion-cursor");
  existingCursors.forEach((cursor) => cursor.remove());

  // Remove old cursor elements
  const oldCursor = container.querySelector(
    ".cursor__wrap, .custom__cursor, .custom__cursor-img",
  );
  if (oldCursor) {
    oldCursor.remove();
  }

  // Create cursor element with fixed size
  const cursorElement = document.createElement("div");
  cursorElement.className = "motion-cursor";

  // Set initial position to center of viewport
  const initialX = window.innerWidth / 2;
  const initialY = window.innerHeight / 2;

  cursorElement.style.cssText = `
    position: fixed !important;
    top: 0;
    left: 0;
    width: 20px !important;
    height: 20px !important;
    border-radius: 10px;
    background-color: #7e7e7e !important;
    pointer-events: none !important;
    z-index: 99999 !important;
    mix-blend-mode: multiply;
    transform: translate(${initialX}px, ${initialY}px) translate(-50%, -50%) !important;
    will-change: transform;
    opacity: 1 !important;
    visibility: visible !important;
    display: block !important;
  `;
  document.body.appendChild(cursorElement);
  // Add class to body so CSS can hide the default cursor
  document.body.classList.add("has-motion-cursor");
  logger.log("🖱️ Motion cursor created and appended to body");

  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;
  let isAnimating = false;

  // Track mouse position
  const handleMouseMove = (e: MouseEvent) => {
    targetX = e.clientX;
    targetY = e.clientY;

    // Initialize position on first move
    if (currentX === 0 && currentY === 0) {
      currentX = targetX;
      currentY = targetY;
      cursorElement.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    }

    if (!isAnimating) {
      isAnimating = true;
      requestAnimationFrame(updateCursor);
    }
  };

  // Smooth cursor follow animation
  const updateCursor = () => {
    const dx = targetX - currentX;
    const dy = targetY - currentY;

    // Smooth interpolation
    currentX += dx * 0.15;
    currentY += dy * 0.15;

    cursorElement.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;

    // Continue animating if there's still movement
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      requestAnimationFrame(updateCursor);
    } else {
      isAnimating = false;
    }
  };

  window.addEventListener("mousemove", handleMouseMove);

  // Hide cursor on mouse leave window
  window.addEventListener("mouseleave", () => {
    cursorElement.style.opacity = "0";
  });

  window.addEventListener("mouseenter", () => {
    cursorElement.style.opacity = "1";
  });
}

// DO NOT auto-initialize - it's called from BaseLayout.astro
// This prevents duplicate cursor elements
