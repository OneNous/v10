/**
 * Sticky Cards Animation
 * Handles the sticky card stack animations in InterfaceSection
 */

import { BREAKPOINT_QUERIES } from "@constants/breakpoints";
import { logger } from "@utils/logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function initStickyCards(
  container: Document | HTMLElement = document,
): void {
  logger.log("📌 initStickyCards called", { container });

  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    logger.warn("❌ GSAP or ScrollTrigger not available for sticky cards");
    return;
  }

  // Register ScrollTrigger if not already registered
  if (window.gsap && window.ScrollTrigger) {
    try {
      window.gsap.registerPlugin(window.ScrollTrigger);
      logger.log("✅ ScrollTrigger registered in sticky-cards");
    } catch (e) {
      logger.error("❌ Failed to register ScrollTrigger:", e);
    }
  }

  const wrapper = container.querySelector<HTMLElement>(".sticky__card-wrap");
  if (!wrapper) {
    logger.warn("⚠️ Sticky card wrapper not found");
    return;
  }
  logger.log("✅ Found sticky card wrapper:", wrapper);

  const cards = wrapper.querySelectorAll<HTMLElement>(".sticky-card");
  logger.log("📊 Found", cards.length, "sticky cards");
  if (cards.length === 0) {
    logger.warn("⚠️ No sticky cards found in wrapper");
    return;
  }

  const killCardTriggers = () => {
    cards.forEach((card) => {
      const triggers = window.ScrollTrigger.getAll().filter(
        (trigger: any) => trigger.trigger === card,
      );
      triggers.forEach((trigger: any) => trigger.kill());
    });
  };

  // Log card details for debugging
  cards.forEach((card, i) => {
    logger.log(`Card ${i + 1}:`, {
      element: card,
      hasOverlay: !!card.querySelector(".sticky-card-overlay"),
      computedPosition: window.getComputedStyle(card).position,
      computedTop: window.getComputedStyle(card).top,
    });
  });

  const initializeAnimations = () => {
    // Kill any existing ScrollTriggers for these cards
    killCardTriggers();

    // Ensure all overlays start at opacity 0 (clear)
    cards.forEach((card) => {
      const overlay = card.querySelector<HTMLElement>(".sticky-card-overlay");
      if (overlay) {
        window.gsap.set(overlay, { opacity: 0 });
      }
    });

    cards.forEach((card, index) => {
      const prevCard = cards[index - 1];
      const prevPrevCard = cards[index - 2];

      // Ensure the active card's overlay stays at opacity 0
      const cardOverlay = card.querySelector<HTMLElement>(
        ".sticky-card-overlay",
      );
      if (cardOverlay) {
        window.gsap.set(cardOverlay, { opacity: 0 });
      }

      // Each card gets its own ScrollTrigger
      // The trigger is the card itself, which will stick as we scroll
      // Match reference HTML exactly: start: "top 70%", end: "top 30%"
      const tl = window.gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 70%",
          end: "top 30%",
          scrub: 2,
          markers: false,
          invalidateOnRefresh: true,
        },
      });

      // Animate the previous card (index - 1) — use fromTo so scrub has correct start state
      if (prevCard) {
        tl.fromTo(
          prevCard,
          {},
          { y: "-3em", scale: 0.92, ease: "power1.inOut" },
          0,
        );

        const prevCardOverlay = prevCard.querySelector<HTMLElement>(
          ".sticky-card-overlay",
        );
        if (prevCardOverlay) {
          window.gsap.set(prevCardOverlay, { opacity: 0 });
          tl.fromTo(
            prevCardOverlay,
            { opacity: 0 },
            { opacity: 0.6, ease: "power1.inOut" },
            0,
          );
        }
      }

      // Animate the card before the previous card (index - 2)
      if (prevPrevCard) {
        tl.fromTo(
          prevPrevCard,
          {},
          { y: "-6em", scale: 0.84, ease: "power1.inOut" },
          0,
        );

        const prevPrevCardOverlay = prevPrevCard.querySelector<HTMLElement>(
          ".sticky-card-overlay",
        );
        if (prevPrevCardOverlay) {
          window.gsap.set(prevPrevCardOverlay, { opacity: 0 });
          tl.fromTo(
            prevPrevCardOverlay,
            { opacity: 0 },
            { opacity: 1, ease: "power1.inOut" },
            0,
          );
        }
      }
    });
  };

  const isDesktop = window.matchMedia(BREAKPOINT_QUERIES.desktop);

  if (isDesktop.matches) {
    initializeAnimations();
  }

  isDesktop.addEventListener("change", (e) => {
    if (e.matches) {
      initializeAnimations();
    } else {
      window.ScrollTrigger.getAll().forEach((trigger: any) => {
        trigger.kill();
      });
    }
  });
}
