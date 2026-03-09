/**
 * Text Animations using SplitType
 * Handles letters-slide-up and line-slide-up animations
 */

import { logger } from "@utils/logger";
import { ANIMATION_DURATIONS } from "@constants/animations";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    CustomEase: any;
    SplitType: any;
  }
}

export function initTextAnimations(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    logger.warn("GSAP or ScrollTrigger not available for text animations");
    return;
  }

  if (typeof window.SplitType === "undefined") {
    logger.warn("SplitType not available. Text animations will be disabled.");
    return;
  }

  // Register ScrollTrigger
  window.gsap.registerPlugin(window.ScrollTrigger);
  if (window.CustomEase) {
    window.gsap.registerPlugin(window.CustomEase);
  }

  // Detect Safari (both desktop and iOS)
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  // Function to handle text splitting only when needed
  function splitText(element: HTMLElement, type: string) {
    return new window.SplitType(element, { types: type, tagName: "span" });
  }

  function createScrollTrigger(triggerElement: HTMLElement, timeline: any) {
    window.ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 90%",
      once: true,
      onEnter: () => {
        timeline.play();
        const triggerId = triggerElement.dataset.triggerId;
        if (triggerId) {
          window.ScrollTrigger.getById(triggerId)?.kill();
        }
      },
    });
  }

  // Animate elements with letters-slide-up (Words + Lines)
  container
    .querySelectorAll<HTMLElement>("[letters-slide-up]")
    .forEach((heading) => {
      if (isSafari) {
        heading.style.visibility = "visible"; // Fix visibility for Safari
        return; // Skip GSAP animation in Safari
      }

      splitText(heading, "lines, words"); // Only split when necessary
      const words = heading.querySelectorAll<HTMLElement>(".word");

      const tl = window.gsap
        .timeline({ paused: true })
        .set(heading, { visibility: "visible" }) // Ensure it's visible before animation
        .from(words, {
          y: "4em",
          opacity: 0,
          duration: ANIMATION_DURATIONS.slowest,
          ease: window.CustomEase
            ? window.CustomEase.create(
                "custom",
                "M0,0 C0.022,0.402 0.039,0.662 0.197,0.81 0.389,0.989 0.818,1.001 1,1 ",
              )
            : "power4.out",
          stagger: 0.06,
        });

      heading.dataset.triggerId = `trigger-${Math.random()}`;
      createScrollTrigger(heading, tl);
    });

  // Animate elements with line-slide-up (Lines Only)
  container
    .querySelectorAll<HTMLElement>("[line-slide-up]")
    .forEach((heading) => {
      if (isSafari) {
        heading.style.visibility = "visible"; // Fix visibility for Safari
        return; // Skip GSAP animation in Safari
      }

      splitText(heading, "lines"); // Only split when necessary
      const lines = heading.querySelectorAll<HTMLElement>(".line");

      const tl = window.gsap
        .timeline({ paused: true })
        .set(heading, { visibility: "visible" }) // Ensure it's visible before animation
        .from(lines, {
          y: "1.3em",
          opacity: 0,
          duration: ANIMATION_DURATIONS.slowest,
          ease: "power4.out",
          stagger: 0.05,
          delay: 0.15,
        });

      heading.dataset.triggerId = `trigger-${Math.random()}`;
      createScrollTrigger(heading, tl);
    });
}

// Export for use in global-scripts (alias to match reference HTML)
export function headingAnimation(
  container: Document | HTMLElement = document,
): void {
  initTextAnimations(container);
}

// Auto-initialize on DOMContentLoaded if this script is loaded directly
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initTextAnimations();
    });
  } else {
    // DOM already loaded
    initTextAnimations();
  }
}
