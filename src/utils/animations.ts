/**
 * Animation utilities
 * GSAP-based animations for UI interactions
 */

import {
  BREAKPOINT_QUERIES,
  getBreakpointFromCSS,
} from "@constants/breakpoints";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    CustomEase: any;
    smoothScroll?: any;
  }
}

// import { logger } from './logger'; // Unused import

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
      card.setAttribute("aria-expanded", isOpen ? "true" : "false");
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

  function animateElement(target: HTMLElement | null, properties: any) {
    if (!target) return;
    window.gsap.to(target, { ...animationSettings, ...properties });
  }

  let triggers: any[] = [];

  function initScrollTriggers() {
    triggers.forEach((t) => t?.kill?.());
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

  let resizeTimeout: any;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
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

  const isMobile = () => window.innerWidth <= 768;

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
