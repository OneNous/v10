/**
 * Product Hero Timeline Horizontal Scroll
 * Reference pattern: one pinned ScrollTrigger, one horizontal tween.
 * Vertical scroll distance = scrollWidth of the horizontal content (1:1 mapping).
 * Used by: ICCP Device page, Sacrificial Anode page
 */

import { BREAKPOINTS } from "@constants/breakpoints";
import { logger } from "../utils/logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function initProductHeroTimelineScroll(
  container: Document | HTMLElement = document,
): void {
  // Mobile check - disable on mobile
  if (window.innerWidth <= BREAKPOINTS.tabletMax) {
    logger.log("Hero Timeline: Disabled on mobile");
    return;
  }

  // Wait for DOM to be ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(() => initProductHeroTimelineScroll(container), 100);
    });
    return;
  }

  const heroSections = Array.from(
    container.querySelectorAll<HTMLElement>(".section.mvno_hero"),
  );
  if (!heroSections.length) {
    logger.warn("Hero Timeline: Hero sections (.section.mvno_hero) not found");
    return;
  }

  const initHeroTimeline = (heroSection: HTMLElement) => {
    const stickyTrigger =
      heroSection.querySelector<HTMLElement>(".sticky__trigger");
    const stickyWrapper = heroSection.querySelector<HTMLElement>(
      ".cards__sticky-wapper",
    );
    const stickyHolder =
      heroSection.querySelector<HTMLElement>(".sticky__holder");
    const cardsWrapper = heroSection.querySelector<HTMLElement>(
      ".cards__wrapper.is-items-holder",
    );
    const timelineEl =
      heroSection.querySelector<HTMLElement>(".mvno__timeline");
    const floatingNav = document.querySelector<HTMLElement>(
      ".floating__nav-wrapper",
    );

    if (!stickyTrigger || !stickyWrapper || !stickyHolder || !cardsWrapper) {
      logger.warn("Hero Timeline: Required elements not found", {
        stickyTrigger: !!stickyTrigger,
        stickyWrapper: !!stickyWrapper,
        stickyHolder: !!stickyHolder,
        cardsWrapper: !!cardsWrapper,
      });
      return;
    }

    const initScroll = () => {
      // Check if GSAP and ScrollTrigger are available
      if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
        logger.warn(
          "Hero Timeline: GSAP or ScrollTrigger not available, retrying...",
        );
        setTimeout(initScroll, 200);
        return;
      }

      // Kill any existing ScrollTriggers on these elements to prevent conflicts
      const existingTriggers = window.ScrollTrigger.getAll().filter(
        (st: any) => {
          const t = st.trigger;
          const v = st.vars;
          return (
            t === stickyTrigger ||
            t === heroSection ||
            (v &&
              (v.trigger === stickyTrigger ||
                v.trigger === stickyHolder ||
                v.trigger === heroSection))
          );
        },
      );
      existingTriggers.forEach((st: any) => st.kill());

      const timelineCards = cardsWrapper.querySelectorAll<HTMLElement>(
        ".cs__card.is_sticky-card, .et__card.is_sticky-card",
      );
      if (!timelineCards.length) {
        logger.warn("Hero Timeline: No cards found");
        return;
      }

      // CRITICAL: Reset all positioning before pinning to prevent conflicts
      if (stickyWrapper) {
        const wrapperComputed = window.getComputedStyle(stickyWrapper);
        if (wrapperComputed.position === "sticky") {
          window.gsap.set(stickyWrapper, {
            position: "relative",
            top: "auto",
            clearProps: "top",
          });
        }
      }

      const triggerComputed = window.getComputedStyle(stickyTrigger);
      if (
        triggerComputed.position === "absolute" ||
        triggerComputed.position === "fixed"
      ) {
        window.gsap.set(stickyTrigger, {
          position: "relative",
          clearProps: "top,left,right,bottom,transform",
        });
      }

      window.gsap.set(stickyTrigger, {
        clearProps: "transform,translate,translate3d",
      });

      const stickyTrack =
        stickyTrigger.querySelector<HTMLElement>(".sticky__track");
      if (stickyTrack) {
        window.gsap.set(stickyTrack, {
          clearProps: "transform,translate,translate3d,top,left,right,bottom",
        });
      }

      // Track = full hero row that moves (left hero + cards together).
      const track = stickyHolder;
      window.gsap.set(track, { x: 0, clearProps: "transform" });

      // Timeline/progress indicator intentionally removed per UX request
      if (timelineEl) {
        window.gsap.set(timelineEl, { display: "none", opacity: 0 });
      }

      const section = heroSection;
      const EXTRA_GAP = 300; // visual breathing room after last card
      const PIN_MULTIPLIER = 2.5; // higher = slower horizontal motion

      function getHorizontalTravel() {
        const totalTrackWidth = track.scrollWidth;
        const visibleWidth = stickyTrigger?.clientWidth || window.innerWidth;
        return Math.max(totalTrackWidth - visibleWidth + EXTRA_GAP, 0);
      }

      function getPinDistance() {
        return getHorizontalTravel() * PIN_MULTIPLIER;
      }

      // Store nav original bg for restore when showing nav at end of timeline
      let floatingNavOriginalBg: string | null = null;
      const showFloatingNav = () => {
        if (!floatingNav) return;
        const navWrapper = floatingNav.querySelector<HTMLElement>(
          ".floating__nav-wrapper",
        );
        if (navWrapper && floatingNavOriginalBg) {
          window.gsap.set(navWrapper, {
            backgroundColor: floatingNavOriginalBg,
            clearProps: "backdropFilter,WebkitBackdropFilter",
          });
        }
        window.gsap.to(floatingNav, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform",
        });
      };
      if (floatingNav) {
        const navWrapper = floatingNav.querySelector<HTMLElement>(
          ".floating__nav-wrapper",
        );
        floatingNavOriginalBg = navWrapper
          ? window.getComputedStyle(navWrapper).backgroundColor
          : null;

        window.ScrollTrigger.create({
          trigger: stickyTrigger,
          start: "top top",
          onEnter: () => {
            window.gsap.to(floatingNav, {
              opacity: 0,
              y: -20,
              duration: 0.3,
              ease: "power2.out",
            });
          },
          onEnterBack: () => {
            window.gsap.to(floatingNav, {
              opacity: 0,
              y: -20,
              duration: 0.3,
              ease: "power2.out",
            });
          },
        });
      }

      // Horizontal scroll: ScrollTrigger drives the tween (no manual x in onUpdate)
      const horizontalTween = window.gsap.to(track, {
        x: () => -getHorizontalTravel(),
        ease: "none",
        paused: true,
      });

      window.ScrollTrigger.create({
        animation: horizontalTween,
        trigger: section,
        start: "top top",
        end: () => "+=" + getPinDistance(),
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        pinSpacing: true,
        onEnter: () => heroSection.classList.add("is-timeline-pinned"),
        onLeaveBack: () => {
          heroSection.classList.remove("is-timeline-pinned");
          showFloatingNav();
        },
        onLeave: () => {
          heroSection.classList.remove("is-timeline-pinned");
          showFloatingNav();
        },
        onEnterBack: () => heroSection.classList.add("is-timeline-pinned"),
        onRefresh: () => {
          window.gsap.set(track, { x: 0 });
          heroSection.classList.remove("is-timeline-pinned");
        },
      });

      window.ScrollTrigger.refresh();

      logger.log(
        "✅ Hero Timeline horizontal scroll initialized (stable setup)",
        {
          cardCount: timelineCards.length,
          horizontalTravel: getHorizontalTravel(),
          pinDistance: getPinDistance(),
          hasProgressIndicator: false,
          hasFloatingNav: !!floatingNav,
        },
      );
    };

    const tryInit = () => {
      if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
        setTimeout(tryInit, 100);
        return;
      }

      // Let Lenis + scrollerProxy settle so pin/scrub use correct scroll position
      const waitTime = window.smoothScroll ? 400 : 150;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            window.ScrollTrigger.refresh();
            initScroll();
            // Second refresh after hero triggers exist so pin spacing is correct
            setTimeout(() => window.ScrollTrigger.refresh(), 100);
          }, waitTime);
        });
      });
    };

    // Refresh after layout settles (images, fonts, etc.)
    window.addEventListener("load", () => {
      window.ScrollTrigger.refresh();
    });

    // Start trying to initialize
    tryInit();
  };

  heroSections.forEach((heroSection) => initHeroTimeline(heroSection));
}
