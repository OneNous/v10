/**
 * @deprecated This file is maintained for backward compatibility only.
 * Please import from the new modular structure:
 * - animations: ../utils/animations
 * - forms: ../utils/forms
 * - navigation: ../utils/navigation
 * - ui: ../utils/ui
 * - content: ../utils/content
 *
 * Or use the index: ../utils
 */

// Re-export everything from the new modular structure
export * from "../utils";

import {
  BREAKPOINTS,
  BREAKPOINT_QUERIES,
  getBreakpointFromCSS,
} from "@constants/breakpoints";
// Import logger for console replacements
import { logger } from "@utils/logger";

// Import types
import type {
  ScrollTriggerInstance,
  GSAPAnimationVars,
  Timeline,
  BlockListConfig,
  CoilShieldContactGlobe,
  Draggable,
  WindowWithGSAP,
} from "../types/index";

// Note: speedOneTwo is in scroll-animations.ts, not utils

// 12 - Share
export function share(container: Document | HTMLElement = document): void {
  const shareButtons = container.querySelectorAll('[data-animate="share"]');
  if (!shareButtons.length) return;

  shareButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const url = window.location.href;
      const title = document.title;

      if (navigator.share) {
        navigator
          .share({ title, url })
          .catch((err) => logger.error("Share failed:", err));
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard
          .writeText(url)
          .catch((err) => logger.error("Copy failed:", err));
      }
    });
  });
}

// 13 - Update Tag Counts
export function updateTagCounts(
  container: Document | HTMLElement = document,
): void {
  const resourcesListItem = container.querySelectorAll<HTMLElement>(
    ".resources__list-item",
  );
  if (!resourcesListItem.length) return;

  resourcesListItem.forEach((post) => {
    const tags = post.querySelectorAll<HTMLElement>(".blog-tag");
    const tagCount = post.querySelector<HTMLElement>(".tag-count");
    const adjustedCount = Math.max(0, tags.length - 1);
    if (tagCount) {
      tagCount.textContent = adjustedCount.toString();
    }
  });
}

// 21 - Start Lenis
export function startLenis(container: Document | HTMLElement = document): void {
  const btns = container.querySelectorAll('[data-lenis="start"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        window.smoothScroll.start();
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 22 - Stop Lenis
export function stopLenis(container: Document | HTMLElement = document): void {
  const btns = container.querySelectorAll('[data-lenis="stop"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        window.smoothScroll.stop();
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 23 - Toggle Lenis
export function toggleLenis(
  container: Document | HTMLElement = document,
): void {
  const btns = container.querySelectorAll('[data-lenis="toggle"]');
  if (!btns.length) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.smoothScroll) {
        if (!window.smoothScroll.lenis.isStopped) {
          window.smoothScroll.stop();
        } else {
          window.smoothScroll.start();
        }
      } else {
        logger.warn("smoothScroll not available");
      }
    });
  });
}

// 24 - Progress Counter Blog
export function progressCounterBlog(
  container: Document | HTMLElement = document,
): void {
  const counter = container.querySelector<HTMLElement>(
    ".blog-progress-counter",
  );
  if (!counter) return;

  const richText = container.querySelector<HTMLElement>(".blog-rich");
  if (!richText) return;

  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;

  window.ScrollTrigger.create({
    trigger: richText,
    start: "top top",
    end: "bottom 60%",
    scrub: 1.5,
    onUpdate: (self: ScrollTriggerInstance) => {
      counter.textContent = (self.progress * 100).toFixed(0).padStart(2, "0");
    },
  });
}

// 25 - Copy Text
export function copyText(container: Document | HTMLElement = document): void {
  const copyButtons = container.querySelectorAll('[data-target="copy-text"]');
  if (!copyButtons.length) return;

  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const pageURL = window.location.href;
      navigator.clipboard.writeText(pageURL).catch((err) => {
        logger.error("Failed to copy URL:", err);
      });
    });
  });
}

// 26 - Cursor Animations (simplified - no jQuery)
export function cursorAnimations(
  container: Document | HTMLElement = document,
): void {
  const cursor = container.querySelector<HTMLElement>(".custom__cursor-img");
  const cursorWrap = container.querySelector<HTMLElement>(".cursor__wrap");
  if (!cursor || !cursorWrap) return;

  function handleHover(
    selector: string,
    hoverClasses: string | string[],
    blendMode = false,
  ) {
    const classes = Array.isArray(hoverClasses) ? hoverClasses : [hoverClasses];
    const elements = container.querySelectorAll<HTMLElement>(selector);

    elements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (cursor) {
          classes.forEach((cls) => cursor.classList.add(cls));
        }
        if (blendMode && cursorWrap) {
          cursorWrap.style.mixBlendMode = "difference";
        }
      });

      el.addEventListener("mouseleave", () => {
        if (cursor) {
          classes.forEach((cls) => cursor.classList.remove(cls));
        }
        if (blendMode && cursorWrap) {
          cursorWrap.style.mixBlendMode = "";
        }
      });
    });
  }

  // Hover settings
  handleHover(
    'a, button, .form__button, input[type="checkbox"], input[type="radio"]',
    ["is-circle"],
    true,
  );
  handleHover("[view]", ["is-view"], true);
  handleHover(
    'input[type="text"], input[type="email"], input[type="tel"], textarea, select',
    ["is-input"],
  );
  handleHover("[circle-close]", ["is-circle-close"]);
  handleHover('[color-mode="grey"]', ["is-grey"]);
  handleHover('[color-mode="blue"]', ["is-blue"]);
  handleHover('[color-mode="dark"]', ["is-dark"]);
  handleHover('[color-mode="light"]', ["is-light"]);
  handleHover('[no-cursor="true"]', ["hide-cursor"]);
}

// 27 - Cursor Fade In
export function cursorFadeIn(
  container: Document | HTMLElement = document,
): void {
  const cursor = container.querySelector<HTMLElement>(".custom__cursor-img");
  if (!cursor || typeof window.gsap === "undefined") return;

  window.addEventListener("mouseleave", () => {
    window.gsap.to(cursor, {
      width: "0em",
      height: "0em",
      duration: 0,
      ease: "power1.out",
    });
  });

  window.addEventListener("mouseenter", () => {
    window.gsap.to(cursor, {
      width: "1em",
      height: "1em",
      duration: 0,
      ease: "power1.out",
    });
  });
}

/**
 * Initialize the reference (Webflow) custom cursor: .cursor__wrap / .custom__cursor.
 * Uses GSAP to follow the mouse and wires up cursorAnimations + cursorFadeIn.
 * Desktop only; hides native cursor via body.has-reference-cursor.
 */
export function initReferenceCursor(
  container: Document | HTMLElement = document,
): void {
  if (typeof window === "undefined") return;
  if (window.innerWidth <= 1024) return;
  if (typeof (window as WindowWithGSAP).gsap === "undefined") return;

  const cursorWrap = container.querySelector<HTMLElement>(".cursor__wrap");
  const cursorEl = container.querySelector<HTMLElement>(".custom__cursor");
  if (!cursorWrap || !cursorEl) return;

  // Remove any motion cursor and its body class
  container.querySelectorAll(".motion-cursor").forEach((el) => el.remove());
  document.body.classList.remove("has-motion-cursor");

  document.body.classList.add("has-reference-cursor");
  (window as WindowWithGSAP).gsap.set(cursorEl, {
    opacity: 1,
    xPercent: -50,
    yPercent: -50,
  });

  const gsap = (window as WindowWithGSAP).gsap;
  const xTo = gsap.quickTo(cursorEl, "x", { ease: "power2.out" });
  const yTo = gsap.quickTo(cursorEl, "y", { ease: "power2.out" });

  const onMove = (e: MouseEvent) => {
    xTo(e.clientX);
    yTo(e.clientY);
  };
  window.addEventListener("mousemove", onMove, { passive: true });

  cursorAnimations(container);
  cursorFadeIn(container);
}

// 28 - QA Accordion
export function qa(container: Document | HTMLElement = document): void {
  const qaCards = container.querySelectorAll<HTMLElement>(".qa_card");
  if (!qaCards.length || typeof window.gsap === "undefined") return;

  const customEase = window.CustomEase
    ? window.CustomEase.create(
        "custom",
        "M0,0 C0.189,0.15 0.182,0.235 0.208,0.327 0.257,0.505 0.243,0.512 0.302,0.655 0.371,0.824 0.454,0.86 0.526,0.913 0.611,0.975 0.734,1 1,1 ",
      )
    : "power2.out";

  qaCards.forEach((qaCard) => {
    const card = qaCard.querySelector<HTMLElement>(".qa_card_btn");
    const hider = qaCard.querySelector<HTMLElement>(".qa__hider");
    const iconHolder = card?.querySelector<HTMLElement>(".qa__icon-holder");
    const hiddenText = qaCard.querySelector<HTMLElement>(".is__qa-hidden");
    const cardBg = qaCard.querySelector<HTMLElement>(".qa__bg");

    if (!card || !hider || !iconHolder || !cardBg) return;
    // hiddenText optional for OfficesSection (no is__qa-hidden)

    let isOpen = false;

    card.addEventListener("click", () => {
      if (!isOpen) {
        window.gsap.to(hider, {
          height: "auto",
          duration: 0.6,
          ease: customEase,
        });
        if (hiddenText) {
          window.gsap.to(hiddenText, {
            y: 0,
            duration: 0.6,
            ease: customEase,
          });
        }
        window.gsap.to(cardBg, {
          opacity: 0.55,
          duration: 0.4,
          ease: "power1.inOut",
        });
        window.gsap.to(iconHolder, {
          rotate: -135,
          duration: 1,
          color: "var(--color--index)",
          ease: customEase,
        });
      } else {
        window.gsap.to(hider, {
          height: 0,
          duration: 0.6,
          ease: customEase,
        });
        if (hiddenText) {
          window.gsap.to(hiddenText, {
            y: 30,
            duration: 0.6,
            ease: customEase,
          });
        }
        window.gsap.to(cardBg, {
          opacity: 1,
          duration: 0.4,
          ease: "power1.inOut",
        });
        window.gsap.to(iconHolder, {
          rotate: 0,
          duration: 1,
          color: "var(--color--accent)",
          ease: customEase,
        });
      }

      isOpen = !isOpen;
      card.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

// 29 - Button Tap
export function buttonTap(container: Document | HTMLElement = document): void {
  const sliderMainElements = container.querySelectorAll<HTMLElement>(
    ".slider-main__button-rel",
  );
  if (!sliderMainElements.length || typeof window.gsap === "undefined") return;

  sliderMainElements.forEach((element) => {
    element.addEventListener("click", () => {
      const arrowBg = element.querySelector<HTMLElement>(".arrow__bg");
      if (!arrowBg) return;

      window.gsap
        .to(arrowBg, {
          scale: 0.94,
          duration: 0.15,
          ease: "power1.out",
        })
        .then(() => {
          window.gsap.to(arrowBg, {
            scale: 1,
            duration: 0.15,
            ease: "power1.in",
          });
        });
    });
  });
}

// 30 - Open Slide
export function openSlide(container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined" || !window.CustomEase) return;

  const customEaseTwo = window.CustomEase.create(
    "custom",
    "M0,0 C0.189,0.15 0.182,0.235 0.208,0.327 0.257,0.505 0.243,0.512 0.302,0.655 0.371,0.824 0.454,0.86 0.526,0.913 0.611,0.975 0.734,1 1,1 ",
  );

  const slideScales = container.querySelectorAll<HTMLElement>(".slide-scale");
  if (!slideScales.length) return;

  slideScales.forEach((slideScale) => {
    const overlay = slideScale.querySelector<HTMLElement>(
      ".slider__overlay-outter",
    );
    const icon = slideScale.querySelector<HTMLElement>(".team__question-icon");
    const flexTeamSlide =
      slideScale.querySelector<HTMLElement>(".flex__team-slide");
    const bioHider = slideScale.querySelector<HTMLElement>(".bio__hider");
    const award = slideScale.querySelector<HTMLElement>(".award__outter");

    if (!overlay || !icon || !flexTeamSlide || !bioHider || !award) return;

    let isAnimating = false;

    slideScale.addEventListener("click", () => {
      if (isAnimating) return;

      isAnimating = true;
      const isOpen = overlay.style.display === "flex";

      const timeline = window.gsap.timeline({
        onComplete: () => {
          isAnimating = false;
        },
      });

      if (!isOpen) {
        timeline
          .set(overlay, { display: "flex" })
          .to(overlay, {
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          })
          .to(
            award,
            {
              opacity: 0.8,
              duration: 0.8,
              scale: 0.7,
              y: "-3em",
              ease: customEaseTwo,
            },
            0,
          )
          .to(
            icon,
            {
              rotate: -135,
              color: "#68d4e3",
              duration: 1,
              ease: customEaseTwo,
            },
            0,
          )
          .to(
            flexTeamSlide,
            { gap: "1.5em", duration: 0.6, ease: customEaseTwo },
            0,
          )
          .to(
            bioHider,
            { height: "auto", duration: 0.6, ease: customEaseTwo },
            0,
          );
      } else {
        timeline
          .to(overlay, {
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
          })
          .set(overlay, { display: "none" })
          .to(
            award,
            {
              opacity: 1,
              duration: 0.7,
              scale: 1,
              y: "-1em",
              ease: customEaseTwo,
            },
            0,
          )
          .to(
            icon,
            {
              rotate: 0,
              color: "#5f6f77",
              duration: 1,
              ease: customEaseTwo,
            },
            0,
          )
          .to(
            flexTeamSlide,
            { gap: "0.5em", duration: 0.6, ease: customEaseTwo },
            0,
          )
          .to(bioHider, { height: 0, duration: 0.6, ease: customEaseTwo }, 0);
      }
    });
  });
}

// 31 - Mobile Bounce
export function mobileBounce(
  container: Document | HTMLElement = document,
): void {
  const isMobile = window.matchMedia(BREAKPOINT_QUERIES.mobile).matches;
  if (!isMobile || typeof window.gsap === "undefined") return;

  const buttonMainElements =
    container.querySelectorAll<HTMLElement>(".button_main");
  if (!buttonMainElements.length) return;

  buttonMainElements.forEach((element) => {
    element.addEventListener("click", () => {
      const arrowWrap = element.querySelector<HTMLElement>(".arrow-wrap");
      if (arrowWrap) {
        window.gsap
          .to(arrowWrap, {
            scale: 0.85,
            duration: 0.15,
            ease: "power1.out",
          })
          .then(() => {
            window.gsap.to(arrowWrap, {
              scale: 1,
              duration: 0.15,
              ease: "power1.in",
            });
          });
      }
    });
  });
}

// 32 - Talent Count
export function talentCount(
  container: Document | HTMLElement = document,
): void {
  if (!container || typeof window.gsap === "undefined" || !window.ScrollTrigger)
    return;

  const animationSettings = {
    duration: 0.8,
    ease: "power3.inOut",
  };

  const baseTriggers = [
    {
      width: "34%",
      height: "28%",
      backgroundColor: "#66E8FA",
      counterY: "0em",
      yearY: "0em",
    },
    {
      width: "42%",
      height: "40%",
      backgroundColor: "#2EF5BD",
      counterY: "-2em",
      yearY: "-0.8em",
    },
    {
      width: "50%",
      height: "50%",
      backgroundColor: "#DCFC4C",
      counterY: "-4em",
      yearY: "-1.6em",
    },
    {
      width: "65%",
      height: "65%",
      backgroundColor: "#F8B430",
      counterY: "-6em",
      yearY: "-2.4em",
    },
    {
      width: "80%",
      height: "80%",
      backgroundColor: "#C38BFB",
      counterY: "-8em",
      yearY: "-3.2em",
    },
    {
      width: "100%",
      height: "100%",
      backgroundColor: "#66E8FA",
      counterY: "-10em",
      yearY: "-6em",
    },
  ];

  function getAdjustedTriggers() {
    const mobileBreakpoint = getBreakpointFromCSS("mobile");
    if (window.innerWidth <= mobileBreakpoint) {
      return baseTriggers.map((trigger) => ({
        ...trigger,
        width: "100%",
      }));
    }
    return baseTriggers;
  }

  const expandingWrapper = container.querySelector<HTMLElement>(
    ".expanding__wrapper",
  );
  const counterTrack = container.querySelector<HTMLElement>(
    ".talent__counter-track",
  );
  const yearTrack = container.querySelector<HTMLElement>(".talent__year-track");
  const children = container.querySelectorAll<HTMLElement>(
    ".flex-talent-count > *",
  );
  const teamSubtitle = container.querySelector<HTMLElement>(
    ".team-subtitle-hide",
  );

  if (
    !expandingWrapper ||
    !counterTrack ||
    !yearTrack ||
    children.length === 0 ||
    !teamSubtitle
  )
    return;

  window.gsap.set(teamSubtitle, { paddingTop: "1em" });

  function animateElement(
    target: HTMLElement | null,
    properties: GSAPAnimationVars,
  ) {
    if (!target) return;
    window.gsap.to(target, { ...animationSettings, ...properties });
  }

  let triggers: ScrollTriggerInstance[] = [];

  function initScrollTriggers() {
    triggers.forEach((t) => t.kill());
    triggers = [];

    const triggersConfig = getAdjustedTriggers();

    children.forEach((child, index) => {
      const trigger = window.ScrollTrigger.create({
        trigger: child,
        start: "top 70%",
        end: "bottom top",
        onEnter: () => {
          if (index === 0) {
            animateElement(teamSubtitle, {
              paddingTop: "0",
              delay: 0.3,
              duration: 0.6,
            });
          }

          animateElement(expandingWrapper, {
            width: triggersConfig[index]?.width,
            height: triggersConfig[index]?.height,
            backgroundColor: triggersConfig[index]?.backgroundColor,
          });
          animateElement(counterTrack, {
            y: triggersConfig[index]?.counterY,
          });
          animateElement(yearTrack, {
            y: triggersConfig[index]?.yearY,
          });
        },
        onLeaveBack: () => {
          if (index === 0) {
            animateElement(teamSubtitle, { paddingTop: "1em" });
            animateElement(expandingWrapper, {
              width: "0%",
              height: "0%",
              backgroundColor: "rgba(0, 0, 0, 0)",
            });
            animateElement(yearTrack, { y: "2em" });
          } else {
            const previousIndex = index > 0 ? index - 1 : 0;
            animateElement(expandingWrapper, {
              width: triggersConfig[previousIndex]?.width,
              height: triggersConfig[previousIndex]?.height,
              backgroundColor: triggersConfig[previousIndex]?.backgroundColor,
            });
            animateElement(counterTrack, {
              y: triggersConfig[previousIndex]?.counterY,
            });
            animateElement(yearTrack, {
              y: triggersConfig[previousIndex]?.yearY,
            });
          }
        },
      });

      triggers.push(trigger);
    });
  }

  let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
  window.addEventListener("resize", () => {
    if (resizeTimeout) clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initScrollTriggers();
    }, 150);
  });

  initScrollTriggers();
}

// 33 - Graph
export function graph(_container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;

  const pillarInner = document.querySelector<HTMLElement>(".pillar-inner");
  const revolutionWrapper = document.querySelector<HTMLElement>(
    ".revolution__wrapper",
  );

  if (pillarInner && revolutionWrapper) {
    window.gsap.fromTo(
      ".pillar-inner",
      { height: "0%" },
      {
        height: "100%",
        duration: 1.4,
        stagger: {
          each: 0.05,
          from: "end",
        },
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: ".revolution__wrapper",
          start: "top 80%",
        },
      },
    );
  }

  const revolutionMetric = document.querySelector<HTMLElement>(
    ".revolution__metric",
  );
  if (revolutionMetric && revolutionWrapper) {
    window.gsap.to(".revolution__metric", {
      y: "-0.5em",
      duration: 1.3,
      delay: 0.8,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".revolution__wrapper",
        start: "top 80%",
      },
    });
  }
}

// 34 - Key Insights
export function keyInsights(
  container: Document | HTMLElement = document,
): void {
  if (!container || typeof window.gsap === "undefined" || !window.ScrollTrigger)
    return;

  const isMobile = () => window.innerWidth <= BREAKPOINTS.mobile;

  container.querySelectorAll<HTMLElement>(".insights-card").forEach((card) => {
    window.ScrollTrigger.create({
      trigger: card,
      start: "top 55%",
      onEnter: () => {
        window.gsap
          .timeline()
          .to(card.querySelector<HTMLElement>(".key__graph"), {
            height: "100%",
            duration: 1.2,
            ease: "power4.out",
          })
          .to(
            card.querySelector<HTMLElement>(".key__number__wrap"),
            {
              y: "0%",
              duration: 1.2,
              ease: "power4.out",
            },
            "<",
          )
          .to(
            card.querySelector<HTMLElement>(".key__number"),
            {
              rotateZ: "0deg",
              duration: 1.2,
              ease: "power4.out",
            },
            "<",
          )
          .to(
            card.querySelector<HTMLElement>(".key__arrow-wrap"),
            {
              y: "0%",
              duration: 1.2,
              ease: "power4.out",
            },
            "<",
          );
      },
    });

    const moreInfoBtn = card.querySelector<HTMLElement>(".key__more-info");
    const closeBtn = card.querySelector<HTMLElement>(".key__close-wrap");
    const description = card.querySelector<HTMLElement>(".key__description");
    const descriptionText = card.querySelector<HTMLElement>(
      ".key__description-text",
    );

    let isOpen = false;

    const openDescription = () => {
      if (!description || !descriptionText || !closeBtn) return;
      window.gsap.set(description, { display: "flex" });

      window.gsap
        .timeline()
        .to(card.querySelector<HTMLElement>(".key_metric"), {
          y: "0em",
          duration: 0.35,
          ease: "power3.out",
        })
        .to(
          description,
          {
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          descriptionText,
          {
            y: "0em",
            duration: 0.5,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          closeBtn,
          {
            opacity: 1,
            duration: 0.5,
            y: "-2em",
            rotateZ: "0deg",
            ease: "power3.out",
          },
          "<",
        );

      isOpen = true;
    };

    const closeDescription = () => {
      if (!description || !descriptionText || !closeBtn) return;
      window.gsap
        .timeline()
        .to(card.querySelector<HTMLElement>(".key_metric"), {
          y: "1.5em",
          duration: 0.5,
          ease: "power3.in",
        })
        .to(
          description,
          {
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
            onComplete: () => {
              window.gsap.set(description, { display: "none" });
            },
          },
          "<",
        )
        .to(
          descriptionText,
          {
            y: "2em",
            duration: 0.5,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          closeBtn,
          {
            opacity: 0,
            duration: 0.5,
            y: "1.5em",
            rotateZ: "-45deg",
            ease: "power3.out",
          },
          "<",
        );

      isOpen = false;
    };

    if (moreInfoBtn) {
      moreInfoBtn.addEventListener("click", () => {
        if (isMobile() && !isOpen) {
          openDescription();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        if (isMobile() && isOpen) {
          closeDescription();
        }
      });
    }
  });
}

// 35 - Filter Mobile
export function filterMobile(
  container: Document | HTMLElement = document,
): void {
  if (
    !window.matchMedia(BREAKPOINT_QUERIES.mobile).matches ||
    typeof window.gsap === "undefined"
  )
    return;

  container
    .querySelectorAll<HTMLElement>(".resource__filter_outter")
    .forEach((outter) => {
      const button = outter.querySelector<HTMLElement>(
        ".resource__filter-button",
      );
      const filterWrap = outter.querySelector<HTMLElement>(
        ".resource__filter-wrap",
      );

      if (!button || !filterWrap) return;

      filterWrap.style.overflow = "hidden";
      filterWrap.style.height = "0";
      filterWrap.dataset.expanded = "false";

      button.addEventListener("click", () => {
        const isExpanded = filterWrap.dataset.expanded === "true";

        if (isExpanded) {
          window.gsap.to(filterWrap, {
            height: 0,
            duration: 0.7,
            ease: "power3.inOut",
            onComplete: () => {
              filterWrap.dataset.expanded = "false";
            },
          });
        } else {
          const fullHeight = filterWrap.scrollHeight;
          window.gsap.to(filterWrap, {
            height: fullHeight,
            duration: 0.7,
            ease: "power3.inOut",
            onComplete: () => {
              filterWrap.style.height = "auto";
              filterWrap.dataset.expanded = "true";
            },
          });
        }
      });
    });
}

// 36 - Share Resource
export function shareResource(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined") return;

  const urlBtns = container.querySelectorAll<HTMLElement>(".url__btn");
  urlBtns.forEach((urlBtn) => {
    urlBtn.addEventListener("click", () => {
      const shareMoveTrack =
        urlBtn.querySelector<HTMLElement>(".share__move-track");
      if (shareMoveTrack) {
        window.gsap
          .timeline()
          .to(shareMoveTrack, {
            y: "-50%",
            duration: 0.5,
            ease: "power4.inOut",
          })
          .to(shareMoveTrack, {
            y: "0%",
            duration: 0.5,
            ease: "power4.inOut",
            delay: 2,
          });
      }
    });
  });

  const shareLinks = container.querySelectorAll<HTMLElement>(".share__links");
  shareLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const shareMoveTrack =
        link.querySelector<HTMLElement>(".share__move-track");
      const shareButtonsWrap = link.closest<HTMLElement>(
        ".share__buttons-wrap",
      );

      if (shareMoveTrack && shareButtonsWrap) {
        const isActive = shareButtonsWrap.classList.contains("active");
        shareButtonsWrap.classList.toggle("active");

        const tl = window.gsap.timeline();

        if (isActive) {
          tl.to(shareMoveTrack, {
            y: "0%",
            duration: 0.5,
            ease: "power2.inOut",
          }).to(
            shareButtonsWrap,
            {
              width: "2.5em",
              duration: 0.5,
              ease: "power2.inOut",
            },
            0,
          );
        } else {
          tl.to(shareMoveTrack, {
            y: "-50%",
            duration: 0.5,
            ease: "power2.inOut",
          }).to(
            shareButtonsWrap,
            {
              width: "10.5em",
              duration: 0.5,
              ease: "power2.inOut",
            },
            0,
          );
        }
      }
    });
  });
}

// 37 - Reset HubSpot
export function resetHubSpot(
  container: Document | HTMLElement = document,
): void {
  let blockedDomains: string[] = [];
  fetch("https://hubspotonwebflow.com/assets/js/blockedDomains.json")
    .then((response) => response.json())
    .then((data) => {
      blockedDomains = data;
    })
    .catch((error) => logger.error("Error:", error));

  const updateFormData = (formData: FormData) => {
    for (const [name, _value] of formData.entries()) {
      switch (name) {
        case "hutk": {
          const cookies = document.cookie.split(";");
          const cookieMap: Record<string, string> = {};

          cookies.forEach((cookie) => {
            const [cookieName, cookieValue] = cookie.trim().split("=");
            cookieMap[cookieName] = cookieValue;
          });

          const hubspotCookie = cookieMap["hubspotutk"];
          if (hubspotCookie) {
            formData.set(name, hubspotCookie);
          }
          break;
        }
        case "pageUri":
          formData.set(name, window.location.href);
          break;
        case "pageName":
          formData.set(name, document.title);
          break;
        case "pageId":
          formData.set(name, window.location.pathname);
          break;
      }
    }
    return formData;
  };

  const webflowHubSpotForms =
    container.querySelectorAll<HTMLFormElement>("[data-hs-form]");
  if (webflowHubSpotForms.length > 0) {
    webflowHubSpotForms.forEach(async (form) => {
      const actionUrl = new URL(form.action);
      const pathParts = actionUrl.pathname.split("/");
      const id = pathParts[pathParts.length - 1];
      let blockList = false;

      try {
        const response = await fetch(
          `https://hubspotonwebflow.com/api/forms/blockList?id=${id}`,
        );
        const data = await response.json();
        blockList = data;
      } catch (error) {
        logger.error("Error:", error);
      }

      let isBlocked = false;
      const submitButton = form.querySelector<
        HTMLButtonElement | HTMLInputElement
      >('input[type="submit"], button[type="submit"]');

      if (
        blockList &&
        typeof blockList === "object" &&
        "enabled" in blockList
      ) {
        const blockListConfig = blockList as unknown as BlockListConfig;
        let additionalBlockedDomains: string[] = [];
        if (
          blockListConfig.additionalBlockedDomains &&
          Array.isArray(blockListConfig.additionalBlockedDomains) &&
          blockListConfig.additionalBlockedDomains.length > 0
        ) {
          additionalBlockedDomains = blockListConfig.additionalBlockedDomains;
          blockedDomains.push(...additionalBlockedDomains);
        }

        const emailInputs = form.querySelectorAll<HTMLInputElement>(
          'input[type="email"]',
        );
        emailInputs.forEach((input) => {
          input.addEventListener("input", () => {
            const email = input.value;
            const emailDomain = email.split("@")[1];

            const warningMessage = document.createElement("p");
            warningMessage.style.cssText =
              "color: red; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem; display: none;";
            const existingWarningMessage =
              input.parentNode?.querySelector(".warning-message");

            if (blockedDomains.includes(emailDomain)) {
              isBlocked = true;
              void isBlocked; // Set but not currently checked
              if (submitButton) {
                submitButton.disabled = true;
                submitButton.style.cursor = "not-allowed";
                submitButton.style.backgroundColor = "grey";
              }
              warningMessage.className = "warning-message";
              warningMessage.textContent =
                "This email domain is blocked. Please enter a different email.";
              warningMessage.style.display = "block";
              if (existingWarningMessage) {
                existingWarningMessage.remove();
              }
              input.parentNode?.appendChild(warningMessage);
            } else {
              isBlocked = false;
              void isBlocked; // Set but not currently checked
              if (submitButton) {
                submitButton.disabled = false;
                submitButton.style.cursor = "";
                submitButton.style.backgroundColor = "";
              }
              if (existingWarningMessage) {
                existingWarningMessage.remove();
              }
            }
          });
        });
      }

      const checkboxes = form.querySelectorAll<HTMLInputElement>(
        'input[type="checkbox"][required]',
      );
      const checkboxMap: Record<string, HTMLInputElement[]> = {};
      checkboxes.forEach((checkbox) => {
        const name = checkbox.name;
        if (!checkboxMap[name]) {
          checkboxMap[name] = [];
        }
        checkboxMap[name].push(checkbox);
      });

      let isCheckboxValidationFailed = false;
      Object.values(checkboxMap).forEach((checkboxGroup) => {
        if (checkboxGroup.length > 1) {
          const errorMessage = document.createElement("div");
          errorMessage.textContent = "At least one checkbox must be checked.";
          errorMessage.style.cssText =
            "color: red; display: none; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem;";

          checkboxGroup.forEach((checkbox) => {
            checkbox.required = false;
            checkbox.addEventListener("change", () => {
              if (checkbox.checked) {
                errorMessage.style.display = "none";
                isCheckboxValidationFailed = false;
              }
            });
          });

          form.appendChild(errorMessage);

          form.addEventListener("submit", (event) => {
            const isChecked = checkboxGroup.some(
              (checkbox) => checkbox.checked,
            );
            if (!isChecked) {
              event.preventDefault();
              errorMessage.style.display = "block";
              isCheckboxValidationFailed = true;
            } else {
              errorMessage.style.display = "none";
              isCheckboxValidationFailed = false;
            }
          });
        }
      });

      form.addEventListener("submit", async (event) => {
        if (isCheckboxValidationFailed) {
          return;
        }

        event.preventDefault();
        let formData = new FormData(form);
        formData = updateFormData(formData);

        try {
          const response = await fetch(form.action, {
            method: form.method,
            body: formData,
          });
          const data = await response.json();

          if ("redirectUri" in data) {
            window.location.href = data.redirectUri;
          }

          if ("inlineMessage" in data) {
            const message = document.createElement("div");
            message.textContent = data.inlineMessage;
            message.style.cssText =
              "color: green; margin-top: 1rem; margin-bottom: 1rem; font-size: 1rem;";
            form.appendChild(message);
          }
        } catch (error) {
          logger.error("Error submitting form:", error);
        }
      });
    });
  }
}

// 38 - Dynamic Accordion
export function dynamicAccordion(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.CustomEase) return;

  const customEaseTwo = window.CustomEase.create(
    "custom",
    "M0,0 C0.189,0.15 0.182,0.235 0.208,0.327 0.257,0.505 0.243,0.512 0.302,0.655 0.371,0.824 0.454,0.86 0.526,0.913 0.611,0.975 0.734,1 1,1 ",
  );

  const accordion = container.querySelector<HTMLElement>(".dynamic__accordion");
  if (!accordion) return;

  const columns = accordion.querySelectorAll<HTMLElement>(".col-dynamic");
  let isAnimating = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let activeIndex = 0;

  const isMobile = () => window.matchMedia(BREAKPOINT_QUERIES.mobile).matches;

  const startAutoCycle = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      activeIndex = (activeIndex + 1) % columns.length;
      columns[activeIndex].click();
      startAutoCycle();
    }, 8000);
  };

  const setInitialStyles = () => {
    columns.forEach((column, index) => {
      if (column.classList.contains("active")) {
        activeIndex = index;
        window.gsap.set(
          column,
          isMobile() ? { height: "25em", width: "100%" } : { width: "60%" },
        );
        window.gsap.set(
          column.querySelector<HTMLElement>(".dynamic__heading"),
          {
            opacity: 1,
            y: 0,
          },
        );
        window.gsap.set(
          column.querySelector<HTMLElement>(".card__visual-wrap.is-dynamic"),
          {
            opacity: 1,
            y: 0,
          },
        );
        window.gsap.set(column.querySelector<HTMLElement>("p"), {
          opacity: 1,
          y: 0,
        });
        window.gsap.set(column.querySelector<HTMLElement>(".dynamic-dot"), {
          opacity: 1,
        });
        window.gsap.set(
          column.querySelector<HTMLElement>(".dynamic__icon-holder"),
          {
            rotation: -135,
            y: "4em",
            opacity: 0,
          },
        );
      } else {
        window.gsap.set(
          column,
          isMobile() ? { height: "4.5em", width: "100%" } : { width: "20%" },
        );
        window.gsap.set(
          column.querySelector<HTMLElement>(".dynamic__heading"),
          {
            opacity: 0.6,
            y: 0,
          },
        );
        window.gsap.set(
          column.querySelector<HTMLElement>(".card__visual-wrap.is-dynamic"),
          {
            opacity: 0,
            y: "2em",
          },
        );
        window.gsap.set(column.querySelector<HTMLElement>("p"), {
          opacity: 0,
          y: "1em",
        });
        window.gsap.set(column.querySelector<HTMLElement>(".dynamic-dot"), {
          opacity: 0,
        });
        window.gsap.set(
          column.querySelector<HTMLElement>(".dynamic__icon-holder"),
          {
            rotation: 0,
            y: 0,
            opacity: 1,
          },
        );
      }
    });
  };

  columns.forEach((column, index) => {
    column.addEventListener("click", () => {
      if (isAnimating) return;

      if (!column.classList.contains("active")) {
        isAnimating = true;
        activeIndex = index;
        startAutoCycle();

        columns.forEach((col) => {
          if (col.classList.contains("active")) {
            window.gsap.to(
              col,
              isMobile()
                ? {
                    height: "4.5em",
                    duration: 0.8,
                    ease: customEaseTwo,
                  }
                : {
                    width: "20%",
                    duration: 0.8,
                    ease: customEaseTwo,
                  },
            );
            window.gsap.to(col.querySelector<HTMLElement>("p"), {
              opacity: 0,
              y: "1em",
              duration: 0.6,
              ease: "power3.inOut",
            });
            window.gsap.to(
              col.querySelector<HTMLElement>(".dynamic__heading"),
              {
                opacity: 0.6,
                y: 0,
                duration: 0.5,
                delay: 0.4,
                ease: "power3.Out",
              },
            );
            window.gsap.to(
              col.querySelector<HTMLElement>(".card__visual-wrap.is-dynamic"),
              {
                opacity: 0,
                y: "2em",
                duration: 0.2,
                ease: "power3.Out",
              },
            );
            window.gsap.to(col.querySelector<HTMLElement>(".dynamic-dot"), {
              opacity: 0,
              duration: 0.5,
              ease: "power1.Out",
            });
            window.gsap.to(
              col.querySelector<HTMLElement>(".dynamic__icon-holder"),
              {
                rotation: 0,
                y: 0,
                opacity: 1,
                duration: 1.3,
                delay: 0.2,
                ease: customEaseTwo,
              },
            );
            col.classList.remove("active");
          }
        });

        column.classList.add("active");
        window.gsap.to(
          column,
          isMobile()
            ? { height: "25em", duration: 0.8, ease: customEaseTwo }
            : { width: "60%", duration: 0.8, ease: customEaseTwo },
        );
        window.gsap.to(column.querySelector<HTMLElement>("p"), {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.4,
          ease: "power3.Out",
        });
        window.gsap.to(column.querySelector<HTMLElement>(".dynamic__heading"), {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: 0.4,
          ease: "power3.Out",
        });
        window.gsap.to(
          column.querySelector<HTMLElement>(".card__visual-wrap.is-dynamic"),
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: 0.4,
            ease: "power3.Out",
          },
        );
        window.gsap.to(column.querySelector<HTMLElement>(".dynamic-dot"), {
          opacity: 1,
          duration: 0.6,
          delay: 0.3,
          ease: "power3.inOut",
        });
        window.gsap.to(
          column.querySelector<HTMLElement>(".dynamic__icon-holder"),
          {
            rotation: -135,
            y: "4em",
            opacity: 0,
            duration: 0.8,
            ease: customEaseTwo,
            onComplete: () => {
              isAnimating = false;
            },
          },
        );
      }
    });
  });

  setInitialStyles();
  startAutoCycle();
  window.addEventListener("resize", setInitialStyles);
}

export function prettySlider(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) {
    logger.warn("GSAP or ScrollTrigger not available for prettySlider");
    return;
  }

  const prettyButtonsWrap = container.querySelector<HTMLElement>(
    ".pretty__buttons-wrap",
  );
  if (!prettyButtonsWrap) return;

  const buttons = prettyButtonsWrap.querySelectorAll<HTMLElement>(
    ".pretty__button-outter",
  );
  if (!buttons.length) return;

  let activeIndex = 0;
  let autoCycleInterval: ReturnType<typeof setInterval> | null = null;
  let isTransitioning = false;
  let timelineAnimation: Timeline | null = null;
  let opacityAnimation: GSAPAnimationVars | null = null;

  // Function to update active class and animate timeline and content
  function updateActiveButton() {
    buttons.forEach((button, index) => {
      const timeline = button.querySelector<HTMLElement>(".pretty__time-line");
      const contentWrap = button.querySelector<HTMLElement>(
        ".pretty__content-wrap",
      );
      const contentChildren = contentWrap
        ? Array.from(contentWrap.children)
        : [];

      if (index === activeIndex) {
        button.classList.add("active");
        if (timeline) {
          window.gsap.killTweensOf(timeline);
          window.gsap.set(timeline, { width: "0%", opacity: 1 });

          timelineAnimation = window.gsap.to(timeline, {
            width: "100%",
            duration: 8,
            ease: "linear",
            onComplete: () => {
              window.gsap.set(timeline, { width: "0%" });
              activeIndex = (activeIndex + 1) % buttons.length;
              updateActiveButton();
            },
          });
          void timelineAnimation; // Stored for potential cleanup

          opacityAnimation = window.gsap.to(timeline, {
            opacity: 0,
            delay: 7.9,
            duration: 0.1,
            ease: "power1.out",
          });
          void opacityAnimation; // Stored for potential cleanup
        }

        // Animate content children in
        window.gsap.set(contentChildren, { y: "1em", opacity: 0 });
        window.gsap.to(contentChildren, {
          y: "0em",
          opacity: 1,
          delay: 0.4,
          stagger: 0.15,
          duration: 0.4,
          ease: "power1.out",
        });
      } else {
        button.classList.remove("active");
        if (timeline) {
          window.gsap.killTweensOf(timeline);
          window.gsap.set(timeline, { opacity: 0, width: "0%" });
        }

        // Animate content children out
        window.gsap.to(contentChildren, {
          y: "1em",
          opacity: 0,
          stagger: 0,
          duration: 0.4,
          ease: "power1.inOut",
        });
      }
    });

    isTransitioning = true;
    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  }

  // Function to cycle through buttons automatically
  function startAutoCycle() {
    if (autoCycleInterval) clearInterval(autoCycleInterval);
    autoCycleInterval = setInterval(() => {
      if (!isTransitioning) {
        activeIndex = (activeIndex + 1) % buttons.length;
        updateActiveButton();
      }
    }, 8000);
  }

  // Add click event to each button
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      if (!isTransitioning && activeIndex !== index) {
        activeIndex = index;
        updateActiveButton();
        startAutoCycle();
      }
    });
  });

  // Initialize on scroll into view
  window.ScrollTrigger.create({
    trigger: ".pretty__slider",
    start: "top bottom",
    end: "top bottom",
    once: true,
    onEnter: () => {
      updateActiveButton();
      startAutoCycle();
    },
  });
}

// 40 - Tooltip
export function tooltip(container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined") return;

  const cursorItem = container.querySelector<HTMLElement>(".cursor");
  if (!cursorItem) return;

  const cursorParagraph = cursorItem.querySelector<HTMLElement>("p");
  if (!cursorParagraph) return;

  const htmlElement =
    container instanceof HTMLElement
      ? container.closest("html")
      : document.documentElement;
  const targets =
    htmlElement?.querySelectorAll<HTMLElement>("[data-cursor]") || [];
  let xOffset = 30;
  let yOffset = 80;
  let cursorIsOnRight = false;
  let currentTarget: HTMLElement | null = null;
  let lastText = "";

  window.gsap.set(cursorItem, { xPercent: xOffset, yPercent: yOffset });

  const xTo = window.gsap.quickTo(cursorItem, "x", { ease: "power3" });
  const yTo = window.gsap.quickTo(cursorItem, "y", { ease: "power3" });

  const scrambleText = async (el: HTMLElement, text: string) => {
    const DAMPING = 14;
    const DELAY = 2;

    function* shuffle(word: string) {
      const abc = "abcdefghijklmnopqrstuvwxyz";
      const w = [...word];
      const steps = (w.length + 1) * DAMPING;

      for (let step = 0; step < steps; step++) {
        for (let k = 0; k < w.length; k++) {
          if (step >= steps - w.length * DAMPING + k * DAMPING) {
            w[k] = word[k];
          } else {
            w[k] = abc[Math.floor(Math.random() * abc.length)];
          }
        }
        yield w.join("");
      }
    }

    const delay = (n: number) => new Promise((r) => setTimeout(r, n));

    for (const w of shuffle(text)) {
      el.textContent = w;
      await delay(DELAY);
    }
    el.textContent = text;
  };

  window.addEventListener("mousemove", (e) => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const scrollY = window.scrollY;
    const cursorX = e.clientX;
    const cursorY = e.clientY + scrollY;

    let xPercent = xOffset;
    let yPercent = yOffset;

    if (cursorX > windowWidth * 0.81) {
      cursorIsOnRight = true;
      xPercent = -100;
    } else {
      cursorIsOnRight = false;
    }

    if (cursorY > scrollY + windowHeight * 0.9) {
      yPercent = -120;
    }

    if (currentTarget) {
      let newText = currentTarget.getAttribute("data-cursor") || "";
      if (currentTarget.hasAttribute("data-easteregg") && cursorIsOnRight) {
        newText = currentTarget.getAttribute("data-easteregg") || "";
      }
      if (newText !== lastText) {
        scrambleText(cursorParagraph, newText);
        lastText = newText;
      }
    }

    window.gsap.to(cursorItem, {
      xPercent: xPercent,
      yPercent: yPercent,
      duration: 1.9,
      ease: "power3",
    });
    xTo(cursorX);
    yTo(cursorY - scrollY);

    const hasText =
      (e.target as HTMLElement)?.closest("[data-cursor]") ||
      (e.target as HTMLElement)?.hasAttribute("data-cursor");

    if (hasText) {
      const target = (e.target as HTMLElement)?.closest(
        "[data-cursor]",
      ) as HTMLElement;
      const text = target?.getAttribute("data-cursor") || "";
      cursorParagraph.textContent = text;
      cursorItem.setAttribute("data-show", "true");
    } else {
      cursorItem.setAttribute("data-show", "false");
    }
  });

  targets.forEach((target: HTMLElement) => {
    target.addEventListener("mouseenter", () => {
      currentTarget = target;
      let newText = target.hasAttribute("data-easteregg")
        ? target.getAttribute("data-easteregg") || ""
        : target.getAttribute("data-cursor") || "";
      if (newText !== lastText) {
        scrambleText(cursorParagraph, newText);
        lastText = newText;
      }
    });
  });
}

// 42 - Init Globe
export function initGlobe(container: Document | HTMLElement = document): void {
  const globe = container.querySelector<HTMLElement>(".globe");
  if (!globe) return;

  if ((window as WindowWithGSAP).coilshieldContactGlobe) {
    const globe = (window as WindowWithGSAP)
      .coilshieldContactGlobe as CoilShieldContactGlobe;
    globe.page = container;
    globe.init();
  }
}

// 43 - Init Calendly
export function initCalendly(
  _container: Document | HTMLElement = document,
): void {
  const form = document.querySelector<HTMLElement>('[data-form="calendly"]');
  if (!form) return;

  form.insertAdjacentHTML(
    "beforeend",
    `
    <div 
        class="calendly-inline-widget" 
        data-url="https://calendly.com/boris-raichman/coilshield-demo?background_color=A1B5BF&text_color=000000&primary_color=000000" 
        style="width:100%;height:50vh;max-height:50vh;"
    ></div>
  `,
  );

  const script = document.createElement("script");
  script.src = "https://assets.calendly.com/assets/external/widget.js";
  document.body.append(script);
}

// 44 - Dragable
export function dragable(_container: Document | HTMLElement = document): void {
  if (
    window.innerWidth < BREAKPOINTS.desktop ||
    typeof window.gsap === "undefined" ||
    !window.ScrollTrigger
  )
    return;

  const Draggable = window.gsap?.Draggable as Draggable | undefined;
  if (!Draggable) return;

  window.gsap.registerPlugin(Draggable, window.ScrollTrigger);

  window.gsap.to(".flex-inner", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  window.gsap.to(".progress-thumb", {
    x: window.innerWidth * 0.98,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });

  window.ScrollTrigger.create({
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self: ScrollTriggerInstance) => {
      const progressNum = Math.floor(self.progress * 99) + 1;
      const progressEl = document.querySelector<HTMLElement>(
        ".draggable__progress",
      );
      if (progressEl) {
        progressEl.textContent = progressNum.toString().padStart(2, "0");
      }
    },
  });

  Draggable.create(".progress-thumb", {
    type: "x",
    bounds: { minX: 0, maxX: window.innerWidth * 0.99 },
    inertia: true,
    onDrag: function (this: Draggable) {
      const progress = this.x / (window.innerWidth * 0.99);
      const scrollY =
        progress * (document.body.scrollHeight - window.innerHeight);
      window.scrollTo({ top: scrollY, behavior: "auto" });

      const progressNum = Math.floor(progress * 99) + 1;
      const progressEl = document.querySelector<HTMLElement>(
        ".draggable__progress",
      );
      if (progressEl) {
        progressEl.textContent = progressNum.toString().padStart(2, "0");
      }
    },
  });
}

// 45 - Preventer
export function preventer(_container: Document | HTMLElement = document): void {
  setTimeout(() => {
    const honeypotField =
      document.querySelector<HTMLInputElement>(".company_info");
    const submitButton = document.querySelector<
      HTMLButtonElement | HTMLInputElement
    >('form button[type="submit"]');

    if (honeypotField && submitButton) {
      honeypotField.addEventListener("input", function () {
        if (honeypotField.value.trim() !== "") {
          submitButton.disabled = true;
          submitButton.style.opacity = "0.5";
        } else {
          submitButton.disabled = false;
          submitButton.style.opacity = "1";
        }
      });
    }
  }, 2000);
}
