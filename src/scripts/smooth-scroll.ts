/**
 * SmoothScroll Class
 * Wraps Lenis smooth scrolling functionality
 * Matches the reference HTML's SmoothScroll class
 */

import { logger } from "../utils/logger";

declare global {
  interface Window {
    Lenis: any;
    gsap: any;
    ScrollTrigger: any;
    smoothScroll?: any;
  }
}

export class SmoothScroll {
  public lenis: any;
  private config: any;

  constructor(config: any = null) {
    // Match reference HTML config + add autoRaf: false (best practice when using GSAP ticker)
    // Docs recommend autoRaf: false when using GSAP ticker to prevent double RAF loops
    this.config = config
      ? config
      : {
          duration: 1, // Reference uses 1, not 1.2
          touchMultiplier: 1.5,
          easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
          autoRaf: false, // Required when using GSAP ticker (prevents Lenis from running its own RAF loop)
        };

    if (typeof window.Lenis === "undefined") {
      logger.warn("Lenis not available");
      return;
    }

    this.lenis = new window.Lenis(this.config);
    this.init();
  }

  stop() {
    if (this.lenis) {
      this.lenis.stop();
    }
  }

  start() {
    if (this.lenis) {
      this.lenis.start();
    }
  }

  destroy() {
    if (this.lenis) {
      this.lenis.destroy();
    }
  }

  init() {
    if (
      !this.lenis ||
      typeof window.gsap === "undefined" ||
      !window.ScrollTrigger
    ) {
      return;
    }

    this.lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add((time: number) => this.lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);
  }
}
