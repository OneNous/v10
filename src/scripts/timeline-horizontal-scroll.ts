/**
 * MVNO Timeline Horizontal Scroll
 * EXACT GSAP implementation from reference HTML
 * Implements sticky horizontal scroll for anode and iccp pages
 *
 * Structure:
 * - .sticky__trigger (pinned container, height: 160vw)
 * - .sticky__track (absolute positioned track)
 * - .cards__sticky-wapper (sticky wrapper, height: 100vh, top: 0)
 * - .sticky__holder (flex container)
 * - .cards__wrapper.is--sticky-track (left column, stays fixed)
 * - .cards__wrapper.is-items-holder (right column, scrolls horizontally)
 * - .mvno__timeline (progress indicator)
 */

import { BREAKPOINT_QUERIES } from "@constants/breakpoints";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

export function initTimelineHorizontalScroll(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    console.warn("GSAP or ScrollTrigger not available");
    return;
  }

  // Find the sticky trigger element
  const stickyTrigger =
    container.querySelector<HTMLElement>(".sticky__trigger");
  if (!stickyTrigger) return;

  // Mobile check - disable on mobile/tablet (matches reference behavior)
  const isMobile = window.matchMedia(BREAKPOINT_QUERIES.tabletAndDown).matches;
  if (isMobile) return;

  // Get the items holder (the element that scrolls horizontally)
  const itemsHolder = stickyTrigger.querySelector<HTMLElement>(
    ".cards__wrapper.is-items-holder",
  );
  if (!itemsHolder) return;

  // Get all cards to calculate scroll distance
  const cards = itemsHolder.querySelectorAll<HTMLElement>(
    ".is_sticky-card, .et__card, .cs__card",
  );
  if (!cards.length) return;

  // Get timeline progress indicator
  const timeline = stickyTrigger.querySelector<HTMLElement>(".mvno__timeline");
  const progressIndicator = timeline?.querySelector<HTMLElement>(
    ".timeline__progess-indiator",
  );

  // Calculate the total scroll distance
  // Based on reference: cards scroll horizontally as page scrolls through 160vw height
  const getScrollDistance = (): number => {
    // Get the container width (visible area)
    const containerWidth = itemsHolder.offsetWidth || itemsHolder.clientWidth;

    // Calculate total width of all cards
    // Cards are in a flex container, so we need to measure their total width
    let totalCardsWidth = 0;

    // Temporarily remove transform to measure natural width
    const currentTransform = window.gsap.getProperty(itemsHolder, "x") || 0;
    window.gsap.set(itemsHolder, { x: 0, clearProps: "transform" });

    // Measure each card's width
    cards.forEach((card) => {
      const cardStyle = window.getComputedStyle(card);
      const cardWidth = card.offsetWidth;
      const marginLeft = parseFloat(cardStyle.marginLeft) || 0;
      const marginRight = parseFloat(cardStyle.marginRight) || 0;
      totalCardsWidth += cardWidth + marginLeft + marginRight;
    });

    // Get gap between cards (flexbox gap)
    const computedStyle = window.getComputedStyle(itemsHolder);
    const gap =
      parseFloat(computedStyle.gap) || parseFloat(computedStyle.columnGap) || 0;
    const totalGap = gap * (cards.length - 1);

    // Total width of all cards
    const totalWidth = totalCardsWidth + totalGap;

    // Scroll distance: how far we need to scroll to show all cards
    // We scroll from 0 (first card visible) to -(totalWidth - containerWidth) (last card visible)
    const scrollDistance = Math.max(0, totalWidth - containerWidth);

    // Restore transform
    if (currentTransform) {
      window.gsap.set(itemsHolder, { x: currentTransform });
    }

    return scrollDistance;
  };

  // Set initial state for timeline opacity
  if (timeline) {
    window.gsap.set(timeline, { opacity: 0 });
  }

  // Animate timeline opacity on scroll in
  if (timeline) {
    window.ScrollTrigger.create({
      trigger: stickyTrigger,
      start: "top 80%",
      onEnter: () => {
        window.gsap.to(timeline, {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        window.gsap.to(timeline, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      },
    });
  }

  // Main horizontal scroll animation
  // EXACT implementation from reference HTML
  // Pin the sticky trigger and scroll the items holder horizontally
  const scrollDistance = getScrollDistance();

  if (scrollDistance > 0) {
    // Set initial position
    window.gsap.set(itemsHolder, { x: 0 });

    // Create the horizontal scroll animation
    // The items holder scrolls from x: 0 to x: -scrollDistance
    // This matches the reference behavior exactly
    window.gsap.to(itemsHolder, {
      x: () => -scrollDistance,
      ease: "none", // Linear easing - required for scroll-linked animations
      scrollTrigger: {
        trigger: stickyTrigger,
        start: "top top", // Start when top of trigger hits top of viewport
        end: () => {
          // End distance matches the height of sticky__trigger
          // Reference HTML: .sticky__trigger has height: 160vw
          // This creates the scroll distance that matches the visual height
          const triggerHeight =
            stickyTrigger.offsetHeight || window.innerHeight * 1.6;
          return `+=${triggerHeight}`;
        },
        scrub: true, // Smooth scrubbing - exactly matches scroll position
        pin: true, // Pin the trigger element during scroll
        anticipatePin: 1, // Optimize pin performance
        invalidateOnRefresh: true, // Recalculate on resize
        markers: false, // Set to true for debugging
        onUpdate: (self: any) => {
          // Update progress indicator - exact match to reference
          if (progressIndicator) {
            const progress = self.progress; // 0 to 1
            // Scale the progress indicator from 0 to 1
            window.gsap.set(progressIndicator, {
              scaleX: progress,
              transformOrigin: "left center", // Scale from left (matches reference)
            });
          }
        },
      },
    });
  }

  // Handle window resize - recalculate scroll distance
  let resizeTimeout: NodeJS.Timeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      // Kill existing ScrollTrigger
      const triggers = window.ScrollTrigger.getAll();
      triggers.forEach((trigger: any) => {
        if (trigger.vars?.trigger === stickyTrigger) {
          trigger.kill();
        }
      });

      // Reinitialize
      initTimelineHorizontalScroll(container);
    }, 150);
  });
}
