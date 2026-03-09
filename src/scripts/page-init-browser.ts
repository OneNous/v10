/**
 * Browser-side page initialization script
 * This file is bundled and loaded as a module by Astro
 */

import { initPageScriptsOptimized } from "@scripts/init-page-scripts-optimized";
import { logger } from "@utils/logger";

// Initialize scripts - works for both initial load and View Transitions
async function initScripts() {
  try {
    await initPageScriptsOptimized();
    // Ensure page is visible after scripts load
    if (typeof document !== "undefined") {
      document.body.style.opacity = "1";
      document.body.style.visibility = "visible";
    }
  } catch (error) {
    logger.error("Failed to initialize page scripts:", error);
    // Ensure page is visible even if scripts fail
    if (typeof document !== "undefined") {
      document.body.style.opacity = "1";
      document.body.style.visibility = "visible";
    }
  }
}

// Handle initial page load
if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScripts);
  } else {
    initScripts();
  }

  // Handle View Transitions - reinitialize scripts after navigation
  document.addEventListener("astro:page-load", () => {
    // Only reinitialize if this is a navigation (not initial load)
    if (document.querySelector("[data-astro-transition]")) {
      initScripts();
    }
  });

  // Clean up before page swap to prevent memory leaks
  document.addEventListener("astro:before-swap", () => {
    // Kill all ScrollTrigger instances
    if (typeof window !== "undefined" && (window as any).ScrollTrigger) {
      (window as any).ScrollTrigger.getAll().forEach((trigger: any) =>
        trigger.kill(),
      );
    }
    // Reset cart init so Add to Cart / Buy Now handlers are reattached to the new document
    if (typeof window !== "undefined")
      (window as any).__shopifyCartInit = false;
  });
}
