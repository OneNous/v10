/**
 * Scroll-Triggered Animations
 * Implements various scroll-triggered animations using GSAP ScrollTrigger
 * Respects prefers-reduced-motion for accessibility
 */

import { logger } from "@utils/logger";
import { prefersReducedMotion } from "@utils/reducedMotion";
import { ANIMATION_DURATIONS } from "@constants/animations";
import { BREAKPOINTS } from "@constants/breakpoints";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

/**
 * Configure ScrollTrigger once (batch updates, lower priority).
 * ScrollTrigger is already registered in lib-init-lazy when GSAP loads.
 */
export function configureScrollTrigger(): void {
  if (typeof window.ScrollTrigger === "undefined") return;
  try {
    window.ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
      refreshPriority: -1,
    });
  } catch (_) {
    // no-op
  }
}

export function initScrollAnimations(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    logger.warn("❌ GSAP or ScrollTrigger not available", {
      gsap: typeof window.gsap,
      scrollTrigger: typeof window.ScrollTrigger,
    });
    return;
  }

  // Skip scroll animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    logger.log("⚠️ Skipping scroll animations (prefers-reduced-motion)");
    return;
  }
  configureScrollTrigger();
  smallerStagger(container);
  staggerSubtitle(container);
  fadeSmall(container);
  clipIn(container);
  clipInNb(container);
  imageParalaxHero(container);
  imageParalaxPure(container);
  speedOneTwo(container);

  requestAnimationFrame(() => {
    window.ScrollTrigger.refresh();
    logger.log("✅ Scroll animations initialized");
  });
}

// Export individual functions for use in global-scripts
export {
  smallerStagger,
  staggerSubtitle,
  fadeSmall,
  clipIn,
  clipInNb,
  imageParalaxHero,
  imageParalaxPure,
  speedOneTwo,
};

// 01 - Smaller Stagger
function smallerStagger(container: Document | HTMLElement): void {
  const parentElements = container.querySelectorAll<HTMLElement>(
    "[data-animate='stagger-smaller']",
  );
  logger.log("📊 smallerStagger found", parentElements.length, "elements");
  if (!parentElements.length) return;

  parentElements.forEach((parentElement) => {
    window.gsap.from(parentElement.children, {
      opacity: 0,
      y: 80,
      scale: 1,
      duration: ANIMATION_DURATIONS.extraSlow,
      delay: 0,
      ease: "power4.out",
      stagger: 0.13,
      scrollTrigger: {
        trigger: parentElement,
        start: "30% bottom",
      },
    });
  });
}

// 02 - Stagger Subtitle
function staggerSubtitle(container: Document | HTMLElement): void {
  const parentElements = container.querySelectorAll<HTMLElement>(
    "[data-animate='stagger-subtitle']",
  );
  if (!parentElements.length) return;

  parentElements.forEach((parentElement) => {
    const children = Array.from(parentElement.children) as HTMLElement[];

    if (children.length >= 3) {
      // Animate the second child (opacity change) with scrollTrigger
      window.gsap.fromTo(
        children[1],
        { opacity: 0 },
        {
          opacity: 1,
          duration: ANIMATION_DURATIONS.slowest,
          scrollTrigger: {
            trigger: parentElement,
            start: "30% bottom",
          },
        },
      );

      // Animate the first and third child together with a delay
      window.gsap.fromTo(
        [children[0], children[2]],
        {
          opacity: 0,
          x: (index: number) => (index === 0 ? "-0.6em" : "0.6em"),
        },
        {
          opacity: 0.6,
          x: 0,
          duration: 1,
          delay: 0.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: parentElement,
            start: "30% bottom",
          },
        },
      );
    }
  });
}

// 03 - Fade Small
function fadeSmall(container: Document | HTMLElement): void {
  const elements = container.querySelectorAll<HTMLElement>(
    "[data-animate='fade-in-small']",
  );
  logger.log("📊 fadeSmall found", elements.length, "elements");
  if (!elements.length) return;

  elements.forEach((heading) => {
    window.gsap.set(heading, { autoAlpha: 0, y: 80, scale: 1.1 });
  });

  elements.forEach((element) => {
    window.gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
      },
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 1.8,
      ease: "power4.out",
    });
  });
}

// 04 - Clip In (skip when prefers-reduced-motion)
function clipIn(container: Document | HTMLElement): void {
  const elements = container.querySelectorAll<HTMLElement>(
    "[data-animate='clip-in']",
  );
  if (!elements.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  elements.forEach((element) => {
    window.gsap.fromTo(
      element,
      {
        scale: 1.4,
        rotate: 5,
        clipPath: "inset(50% round 36px)",
        filter: "blur(50px) saturate(0%)",
      },
      {
        scale: 1,
        rotate: 0,
        filter: "blur(0px) saturate(100%)",
        clipPath: "inset(0% round 0.75em)",
        ease: "power1.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          end: "center center",
          scrub: 2,
        },
      },
    );
  });
}

// 05 - Clip In No Blur (skip when prefers-reduced-motion)
function clipInNb(container: Document | HTMLElement): void {
  const elements = container.querySelectorAll<HTMLElement>(
    "[data-animate='clip-in-nb']",
  );
  if (!elements.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  elements.forEach((element) => {
    window.gsap.fromTo(
      element,
      {
        scale: 1.4,
        rotate: 5,
        clipPath: "inset(50% round 36px)",
      },
      {
        scale: 1,
        rotate: 0,
        clipPath: "inset(0% round 0.75em)",
        ease: "power1.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          end: "center center",
          scrub: 2,
        },
      },
    );
  });
}

// 06 - Image Parallax Hero (supports [parallax-hero] or [data-animate="parallax-hero"])
function imageParalaxHero(container: Document | HTMLElement): void {
  const parallaxHeroImages = container.querySelectorAll<HTMLElement>(
    '[parallax-hero], [data-animate="parallax-hero"]',
  );
  if (!parallaxHeroImages.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  parallaxHeroImages.forEach((image) => {
    window.gsap.to(image, {
      yPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: image,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });
}

// 07 - Image Parallax Pure (supports [parallax-pure] or [data-animate="parallax-pure"])
function imageParalaxPure(container: Document | HTMLElement): void {
  const parallaxImages = container.querySelectorAll<HTMLElement>(
    '[parallax-pure], [data-animate="parallax-pure"]',
  );
  if (!parallaxImages.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  parallaxImages.forEach((image) => {
    window.gsap.to(image, {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: image,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });
}

// 11 - Speed One Two (desktop only; respects reduced motion)
function speedOneTwo(container: Document | HTMLElement): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth < BREAKPOINTS.desktop) return;
  // Animation for elements with [speed-one]
  container.querySelectorAll<HTMLElement>("[speed-one]").forEach((element) => {
    window.gsap.fromTo(
      element,
      { y: "1em" },
      {
        y: "-1em",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1, // Reduced from 2 for better performance
        },
      },
    );
  });

  // Animation for elements with [speed-two]
  container.querySelectorAll<HTMLElement>("[speed-two]").forEach((element) => {
    window.gsap.fromTo(
      element,
      { y: "2.5em" },
      {
        y: "-2.5em",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 1, // Reduced from 2 for better performance
        },
      },
    );
  });

  // Animation for elements with [speed-three]
  container
    .querySelectorAll<HTMLElement>("[speed-three]")
    .forEach((element) => {
      window.gsap.fromTo(
        element,
        { y: "4em" },
        {
          y: "-4em",
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1, // Reduced from 2 for better performance
          },
        },
      );
    });
}
