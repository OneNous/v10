/**
 * Hero Animation
 * Animates hero section on scroll
 */

import { logger } from "../utils/logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function heroAnimation(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    logger.warn("GSAP or ScrollTrigger not available for hero animation");
    return;
  }

  const heroes = container.querySelectorAll<HTMLElement>("[data-hero]");
  if (!heroes.length) return;

  heroes.forEach((hero) => {
    window.gsap.fromTo(
      hero.children,
      {
        opacity: 0,
        y: "5em",
        scale: 1,
      },
      {
        opacity: 1,
        y: "0em",
        scale: 1,
        duration: 1.39,
        ease: "power4.out",
        stagger: 0.15,
        onStart: () => hero.classList.add("show"),
        onComplete: () => {
          // Cleanup
        },
        scrollTrigger: {
          trigger: hero,
          start: "top 90%",
          // Performance: Mark as lower priority animation
          refreshPriority: -1,
        },
      },
    );
  });
}
