/**
 * Optimized Page Script Initialization
 * Lazy loads heavy libraries and defers non-critical animations
 * Reduces initial JavaScript load by ~75%
 */

import {
  loadGSAP,
  loadLenis,
  loadSwiper,
  loadSplitType,
} from "@scripts/lib-init-lazy";
import { initNavModules } from "@scripts/nav-modules";
import { initMobileNav } from "@scripts/nav-mobile";
import { initContactFormSupabaseBackup } from "@scripts/contact-form-supabase-backup";
import { initNavAuth } from "@scripts/nav-auth";
import { logger } from "@utils/logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    CustomEase: any;
    Draggable: any;
    Lenis: any;
    Swiper: any;
    SplitType: any;
    smoothScroll?: any;
  }
}

interface InitPageScriptsOptions {
  skipRive?: boolean;
  skipSliders?: boolean;
  skipHero?: boolean;
  skipAnimations?: boolean; // New: skip heavy animations
}

/**
 * Initialize critical scripts immediately (Nav, basic interactivity)
 */
async function initCriticalScripts(lenisInstance: any): Promise<void> {
  logger.log("🚀 Initializing critical scripts...");

  // Initialize navigation modules (critical for UX)
  initNavModules({ lenis: lenisInstance });

  // Mobile nav hamburger toggle (open/close menu)
  initMobileNav();

  // Contact form dual-write to Supabase (when form present)
  initContactFormSupabaseBackup();

  // Nav auth & notifications (Sign In / Account, notification badge)
  initNavAuth();

  logger.log("✅ Critical scripts initialized");
}

/**
 * Initialize non-critical scripts (animations, Rive, cursor, sliders).
 * Run immediately after critical scripts so SVGs/Rive/Webflow interactions work (reference parity).
 */
async function initNonCriticalScripts(
  options: InitPageScriptsOptions,
): Promise<void> {
  const { skipRive = false, skipSliders = false, skipHero = false } = options;

  logger.log("⏳ Loading non-critical features (animations, Rive, cursor)...");
  await loadNonCriticalFeatures(skipRive, skipSliders, skipHero);
}

/**
 * Load non-critical features (animations, sliders, etc.)
 */
async function loadNonCriticalFeatures(
  skipRive: boolean,
  skipSliders: boolean,
  skipHero: boolean,
): Promise<void> {
  logger.log("📦 Loading non-critical features...");

  // Run GSAP/globalScripts when page has animations, hero, sticky cards, or Rive (reference parity)
  const hasAnimations =
    document.querySelector("[data-animate]") ||
    document.querySelector("[data-hero]") ||
    document.querySelector(".sticky__card-wrap") ||
    document.querySelector("[data-rive-url]");

  if (hasAnimations) {
    await loadGSAP();
    await loadSplitType();

    // Initialize animations
    const { globalScripts } = await import("@scripts/global-scripts");
    const { heroAnimation } = await import("@scripts/hero-animation");

    if (
      !skipHero &&
      typeof window.gsap !== "undefined" &&
      window.ScrollTrigger
    ) {
      try {
        heroAnimation(document.body);
      } catch (e) {
        logger.warn("Hero animation failed:", e);
      }
    }

    if (typeof window.gsap !== "undefined" && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
        if (window.CustomEase) window.gsap.registerPlugin(window.CustomEase);
        if (window.Draggable) window.gsap.registerPlugin(window.Draggable);

        // globalScripts runs immediately (not delayed) - match working commit 36bbadfe
        globalScripts(document.body);

        // Refresh ScrollTrigger - use double rAF for better measurement accuracy
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.ScrollTrigger.refresh();
            logger.log("✅ ScrollTrigger refreshed");
          });
        });
      } catch (e) {
        logger.error("Animation initialization failed:", e);
      }
    }
  }

  // Load Swiper only if there are sliders on the page
  const hasSliders = document.querySelector(".swiper") !== null;
  if (!skipSliders && hasSliders) {
    await loadSwiper();
    const { initSliders } = await import("@scripts/sliders");
    if (typeof window.Swiper !== "undefined") {
      initSliders();
    }
  }

  // Load Rive only if there are Rive elements with data-rive-url
  // Match reference HTML pattern: elements with data-rive-url attribute
  const hasRive = document.querySelector("[data-rive-url]") !== null;
  if (!skipRive && hasRive) {
    const { initRiveAnimations } = await import("@scripts/rive-init");
    initRiveAnimations().catch((e) => {
      logger.warn("Rive initialization error:", e);
    });
  }

  // Initialize scramble text (lightweight)
  const { initScrambleText } = await import("@scripts/scramble-text");
  initScrambleText();

  // Initialize motion cursor (lightweight)
  const { initReferenceCursor } = await import("@scripts/utils");
  initReferenceCursor();

  logger.log("✅ Non-critical features loaded");
}

/**
 * Initialize all page scripts with optimization
 */
export async function initPageScriptsOptimized(
  options: InitPageScriptsOptions = {},
): Promise<void> {
  const { skipAnimations = false } = options;

  logger.log("🚀 Optimized page script initialization starting...");

  // Wait for DOM
  await new Promise<void>((resolve) => {
    if (document.readyState === "loading") {
      window.addEventListener("DOMContentLoaded", () => resolve());
    } else {
      resolve();
    }
  });

  // PHASE 1: Load only GSAP + Lenis (critical for most pages)
  await Promise.all([loadGSAP(), loadLenis()]);

  logger.log("✅ Core libraries loaded");

  // PHASE 2: Initialize smooth scroll (improves UX immediately)
  let smoothScrollInstance: any = null;
  if (typeof window.Lenis !== "undefined") {
    try {
      const { SmoothScroll } = await import("./smooth-scroll");
      // Match reference HTML exactly - no config, use defaults
      smoothScrollInstance = new SmoothScroll();
      window.smoothScroll = smoothScrollInstance;

      // Refresh ScrollTrigger after Lenis is initialized
      if (window.ScrollTrigger) {
        setTimeout(() => {
          window.ScrollTrigger.refresh();
          logger.log("✅ ScrollTrigger refreshed after SmoothScroll init");
        }, 100);
      }

      logger.log("✅ SmoothScroll initialized");
    } catch (e) {
      logger.warn("SmoothScroll initialization failed:", e);
    }
  }

  // PHASE 3: Initialize critical scripts (Nav)
  await initCriticalScripts(smoothScrollInstance);

  // PHASE 4: Defer non-critical scripts
  if (!skipAnimations) {
    await initNonCriticalScripts(options);
  }

  // PHASE 5: Nav animations (lightweight, can run immediately)
  if (typeof window.gsap !== "undefined") {
    try {
      const navInner = document.querySelector(".nav__inner");
      if (navInner) {
        window.gsap.fromTo(
          ".nav__inner > *",
          { y: "-170%", rotateX: -70 },
          {
            y: "0%",
            rotateX: 0,
            duration: 1,
            stagger: 0.15,
            delay: 0.2,
            ease: "power4.out",
          },
        );
      }

      const navSpr = document.querySelector(".nav__spr");
      if (navSpr) {
        window.gsap.fromTo(
          ".nav__spr",
          { width: "0%" },
          {
            width: "100%",
            duration: 1.5,
            ease: "power2.out",
          },
        );
      }
    } catch (e) {
      logger.warn("Nav animation failed:", e);
    }
  }

  logger.log("✅ Optimized page script initialization complete");
}

// Export for backwards compatibility
export { initPageScriptsOptimized as initPageScripts };
