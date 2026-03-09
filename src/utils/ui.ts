/**
 * UI component utilities
 * Tooltips, accordions, sliders
 */

import { BREAKPOINTS, BREAKPOINT_QUERIES } from "@constants/breakpoints";
import { logger } from "./logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
    CustomEase: any;
  }
}

// 44 - Dragable (for completeness, though it might be in a different location)
export function dragable(_container: Document | HTMLElement = document): void {
  if (
    window.innerWidth < BREAKPOINTS.desktop ||
    typeof window.gsap === "undefined" ||
    !window.ScrollTrigger
  )
    return;

  const Draggable = (window.gsap as any).Draggable;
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
    onUpdate: (self: any) => {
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
    onDrag: function (this: any) {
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
  let timer: any;
  let activeIndex = 0;

  const isMobile = () => window.matchMedia(BREAKPOINT_QUERIES.mobile).matches;

  const startAutoCycle = () => {
    clearTimeout(timer);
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
  let autoCycleInterval: any;
  let isTransitioning = false;
  let timelineAnimation: any;
  let opacityAnimation: any;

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
    clearInterval(autoCycleInterval);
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
