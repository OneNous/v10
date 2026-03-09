/**
 * Navigation utilities
 * Share, copy, and smooth scroll controls
 */

declare global {
  interface Window {
    smoothScroll?: any;
  }
}

import { logger } from "./logger";

// 12 - Share
export function share(container: Document | HTMLElement = document): void {
  const shareButtons = container.querySelectorAll('[data-animate="share"]');
  if (!shareButtons.length) return;

  shareButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const url = window.location.href;
      const title = document.title;

      if (navigator.share) {
        navigator.share({ title, url }).catch((error) => {
          logger.error("Error sharing:", error);
        });
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(url).catch((error) => {
          logger.error("Error copying URL:", error);
        });
      }
    });
  });
}

// 21 - Start Lenis
export function startLenis(container: Document | HTMLElement = document): void {
  const btns = container.querySelectorAll('[data-lenis="start"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        window.smoothScroll.start();
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 22 - Stop Lenis
export function stopLenis(container: Document | HTMLElement = document): void {
  const btns = container.querySelectorAll('[data-lenis="stop"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        window.smoothScroll.stop();
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 23 - Toggle Lenis
export function toggleLenis(
  container: Document | HTMLElement = document,
): void {
  const btns = container.querySelectorAll('[data-lenis="toggle"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        if (!window.smoothScroll.lenis.isStopped) {
          window.smoothScroll.stop();
        } else {
          window.smoothScroll.start();
        }
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 25 - Copy Text
export function copyText(container: Document | HTMLElement = document): void {
  const copyButtons = container.querySelectorAll('[data-target="copy-text"]');
  if (!copyButtons.length) return;

  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const pageURL = window.location.href;
      navigator.clipboard.writeText(pageURL).catch((err) => {
        logger.error("Failed to copy URL:", err);
      });
    });
  });
}
