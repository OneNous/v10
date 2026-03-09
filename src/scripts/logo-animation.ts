/**
 * CoilShield Logo Animation
 * Animated logo with staggered ellipse ring reveals and hover effects
 */

interface LogoConfig {
  logoId: string;
  autoPlay: boolean;
  linkTo?: string | null;
}

function getEllipseCircumference(rx: number, ry: number): number {
  const a = Math.max(rx, ry);
  const b = Math.min(rx, ry);
  return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
}

let gsapWaitAttempts = 0;
const MAX_GSAP_WAIT_ATTEMPTS = 100; // 5 seconds max wait (100 * 50ms)

export function initLogoAnimation(config: LogoConfig): void {
  const { logoId, autoPlay, linkTo } = config;

  // Wait for GSAP to be available, but with timeout
  if (typeof window.gsap === "undefined") {
    gsapWaitAttempts++;
    if (gsapWaitAttempts < MAX_GSAP_WAIT_ATTEMPTS) {
      setTimeout(() => initLogoAnimation(config), 50);
    } else {
      // GSAP not available after timeout - show logo without animation
      const container = document.querySelector(
        `[data-logo-id="${logoId}"]`,
      ) as HTMLElement;
      if (container) {
        const ring1 = container.querySelector(
          `#${logoId}-ring-0`,
        ) as SVGElement;
        const ring2 = container.querySelector(
          `#${logoId}-ring-1`,
        ) as SVGElement;
        const ring3 = container.querySelector(
          `#${logoId}-ring-2`,
        ) as SVGElement;
        if (ring1 && ring2 && ring3) {
          ring1.style.strokeDashoffset = "0";
          ring2.style.strokeDashoffset = "0";
          ring3.style.strokeDashoffset = "0";
          ring1.style.opacity = "1";
          ring2.style.opacity = "1";
          ring3.style.opacity = "1";
        }
      }
    }
    return;
  }

  // Reset counter when GSAP is found
  gsapWaitAttempts = 0;

  const container = document.querySelector(
    `[data-logo-id="${logoId}"]`,
  ) as HTMLElement;
  if (!container) return;

  // Mark as animated so CSS knows JS is running
  container.setAttribute("data-animated", "true");

  const gsap = window.gsap;

  const ring1 = container.querySelector(`#${logoId}-ring-0`) as SVGElement;
  const ring2 = container.querySelector(`#${logoId}-ring-1`) as SVGElement;
  const ring3 = container.querySelector(`#${logoId}-ring-2`) as SVGElement;

  if (!ring1 || !ring2 || !ring3) return;

  // Calculate actual circumferences
  const circ1 = getEllipseCircumference(90, 42);
  const circ2 = getEllipseCircumference(42, 90);
  const circ3 = getEllipseCircumference(42, 90);

  // Set stroke-dasharray based on actual circumference
  // Only set strokeDashoffset if GSAP is available, otherwise leave at 0 for visibility
  ring1.style.strokeDasharray = `${circ1}`;
  ring2.style.strokeDasharray = `${circ2}`;
  ring3.style.strokeDasharray = `${circ3}`;

  // Initialize strokeDashoffset for animation
  ring1.style.strokeDashoffset = `${circ1}`;
  ring2.style.strokeDashoffset = `${circ2}`;
  ring3.style.strokeDashoffset = `${circ3}`;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Set initial fill opacity to 0 for animation
  ring1.style.fillOpacity = "0";
  ring2.style.fillOpacity = "0";
  ring3.style.fillOpacity = "0";

  // Ensure logos are visible by default (opacity: 1), animation will handle dash offset
  ring1.style.opacity = "1";
  ring2.style.opacity = "1";
  ring3.style.opacity = "1";

  if (prefersReducedMotion) {
    ring1.style.strokeDashoffset = "0";
    ring2.style.strokeDashoffset = "0";
    ring3.style.strokeDashoffset = "0";
    return;
  }

  const duration = 0.8;
  let hasPlayedInitial = false;
  let hoverTimeline: gsap.core.Timeline | null = null;

  // Initial animation on load
  if (autoPlay) {
    const timeline = gsap.timeline({
      onComplete: () => {
        hasPlayedInitial = true;
      },
    });

    timeline
      .to(ring1, {
        strokeDashoffset: 0,
        opacity: 1,
        fillOpacity: 1,
        duration: duration,
        ease: "power2.out",
      })
      .to(
        ring2,
        {
          strokeDashoffset: 0,
          opacity: 1,
          fillOpacity: 1,
          duration: duration,
          ease: "power2.out",
        },
        "-=0.2",
      )
      .to(
        ring3,
        {
          strokeDashoffset: 0,
          opacity: 1,
          fillOpacity: 1,
          duration: duration,
          ease: "power2.out",
        },
        "-=0.2",
      );
  }

  // Hover animation loop
  const startHoverAnimation = (): void => {
    if (!hasPlayedInitial || hoverTimeline) return;

    const timeline = gsap.timeline({ repeat: -1 });
    hoverTimeline = timeline;

    // Ring 3 (reverse stagger - starts first)
    timeline
      .to(
        ring3,
        {
          strokeDashoffset: circ3,
          opacity: 0,
          fillOpacity: 0,
          duration: duration,
          ease: "power2.out",
        },
        0,
      )
      .to(ring3, { duration: 0.4 }, duration)
      .to(
        ring3,
        {
          strokeDashoffset: 0,
          opacity: 1,
          fillOpacity: 1,
          duration: duration,
          ease: "power2.out",
        },
        duration + 0.4,
      )
      .to(ring3, { duration: 0.4 }, duration * 2 + 0.4);

    // Ring 1
    timeline
      .to(
        ring1,
        {
          strokeDashoffset: circ1,
          opacity: 0,
          fillOpacity: 0,
          duration: duration,
          ease: "power2.out",
        },
        1.2,
      )
      .to(ring1, { duration: 0.4 }, 1.2 + duration)
      .to(
        ring1,
        {
          strokeDashoffset: 0,
          opacity: 1,
          fillOpacity: 1,
          duration: duration,
          ease: "power2.out",
        },
        1.2 + duration + 0.4,
      )
      .to(ring1, { duration: 0.4 }, 1.2 + duration * 2 + 0.4);

    // Ring 2
    timeline
      .to(
        ring2,
        {
          strokeDashoffset: circ2,
          opacity: 0,
          fillOpacity: 0,
          duration: duration,
          ease: "power2.out",
        },
        0.6,
      )
      .to(ring2, { duration: 0.4 }, 0.6 + duration)
      .to(
        ring2,
        {
          strokeDashoffset: 0,
          opacity: 1,
          fillOpacity: 1,
          duration: duration,
          ease: "power2.out",
        },
        0.6 + duration + 0.4,
      )
      .to(ring2, { duration: 0.4 }, 0.6 + duration * 2 + 0.4);
  };

  const stopHoverAnimation = (): void => {
    if (hoverTimeline) {
      hoverTimeline.kill();
      hoverTimeline = null;
    }

    gsap.to([ring1, ring2, ring3], {
      strokeDashoffset: 0,
      opacity: 1,
      fillOpacity: 1,
      duration: 0.3,
    });
  };

  container.addEventListener("mouseenter", startHoverAnimation);
  container.addEventListener("mouseleave", stopHoverAnimation);

  if (linkTo) {
    container.style.cursor = "pointer";
    container.addEventListener("click", () => {
      window.location.href = linkTo;
    });
  }
}

// Auto-initialize logos on page load
if (typeof document !== "undefined") {
  const initAllLogos = (): void => {
    const logos = document.querySelectorAll("[data-logo-id]");
    logos.forEach((logo) => {
      const logoId = logo.getAttribute("data-logo-id");
      if (!logoId) return;

      const autoPlay = logo.getAttribute("data-auto-play") !== "false";
      const linkTo = logo.getAttribute("data-link-to");

      initLogoAnimation({
        logoId,
        autoPlay,
        linkTo,
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAllLogos);
  } else {
    initAllLogos();
  }
}
