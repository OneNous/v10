/**
 * Global Scripts Wrapper
 * Matches the reference HTML's globalScripts function
 * Calls all animation and interaction functions in the correct order
 */

import { heroAnimation } from "./hero-animation";
import {
  configureScrollTrigger,
  smallerStagger,
  staggerSubtitle,
  fadeSmall,
  clipIn,
  clipInNb,
  imageParalaxHero,
  imageParalaxPure,
  speedOneTwo,
} from "./scroll-animations";
import { headingAnimation } from "./text-animations";
import { initStickyCards } from "./sticky-cards";
import { initProductHeroTimelineScroll } from "@scripts/product-hero-timeline-scroll";
import { initReferenceCursor } from "./utils";
import {
  share,
  updateTagCounts,
  startLenis,
  stopLenis,
  toggleLenis,
  progressCounterBlog,
  copyText,
  qa,
  buttonTap,
  openSlide,
  mobileBounce,
  talentCount,
  graph,
  keyInsights,
  filterMobile,
  shareResource,
  resetHubSpot,
  dynamicAccordion,
  prettySlider,
  tooltip,
  dragable,
  preventer,
} from "../utils";
import { initGlobe } from "./globe";
import { initCalendly } from "./calendly";
import { logger } from "../utils/logger";
import { prefersReducedMotion } from "@utils/reducedMotion";
import "../scripts/logo-animation"; // Auto-initializes logo animations

// 18 - Modal
function modal(_container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined") return;

  const openButtons = document.querySelectorAll('[data-animate="demo-form"]');
  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      window.gsap.set(".modal", { display: "flex" });
      window.gsap.to(".modal__overlay", {
        opacity: 0.9,
        duration: 0.5,
        ease: "power3.out",
      });
      window.gsap.to(".modal-wrapper", {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      });
    });
  });

  const closeButtons = document.querySelectorAll(
    '[data-animate="demo-form-close"]',
  );
  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tl = window.gsap.timeline({
        onComplete: () => {
          window.gsap.set(".modal", { display: "none" });
        },
      });

      tl.to(
        ".modal-wrapper",
        { opacity: 0, y: 100, duration: 0.4, ease: "power3.out" },
        0,
      ).to(
        ".modal__overlay",
        { opacity: 0, duration: 0.3, ease: "power3.out" },
        0,
      );
    });
  });
}

// 19 - Modal Jobs
function modalJobs(container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;

  const jobWrappers = container.querySelectorAll<HTMLElement>(".is-job");
  jobWrappers.forEach((wrapper) => {
    const openButton = wrapper.querySelector('[data-animate="job-opening"]');
    const modal = wrapper.querySelector<HTMLElement>(".modal_job");

    if (openButton && modal) {
      openButton.addEventListener("click", () => {
        const floatingNav = document.querySelector<HTMLElement>(
          ".floating__nav-outter",
        );
        if (floatingNav) {
          window.gsap.to(floatingNav, {
            autoAlpha: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        }

        window.gsap.set(modal, { display: "flex", opacity: 1 });

        const scrollable = modal.querySelector<HTMLElement>(
          ".job__description-wrapper",
        );
        if (scrollable) {
          setTimeout(() => {
            scrollable.scrollTo({ top: 0, behavior: "auto" });
          }, 100);
        }

        const children = modal.querySelectorAll<HTMLElement>(
          ".job__description-wrapper > *",
        );
        children.forEach((child) => {
          window.gsap.set(child, {
            opacity: 0,
            y: "15em",
            scale: 0.7,
            rotateX: 24,
          });
        });

        const timeline = window.gsap.timeline({
          onComplete: () => {
            if (scrollable) {
              const stickyBg =
                modal.querySelector<HTMLElement>(".job__sticky-bg");
              const subtitles = modal.querySelectorAll<HTMLElement>(
                ".subtitle.color__text",
              );

              if (stickyBg && subtitles.length) {
                window.ScrollTrigger.create({
                  trigger: modal.querySelector<HTMLElement>(
                    ".job__description__item.is-first",
                  ),
                  start: "top 20%",
                  scroller: scrollable,
                  onEnter: () => {
                    window.gsap.to(stickyBg, { opacity: 1, duration: 0.3 });
                    subtitles.forEach((subtitle) => {
                      window.gsap.to(subtitle, {
                        color: "#000",
                        duration: 0.3,
                        ease: "power1.out",
                      });
                    });
                  },
                  onLeaveBack: () => {
                    window.gsap.to(stickyBg, { opacity: 0, duration: 0.3 });
                    subtitles.forEach((subtitle) => {
                      window.gsap.to(subtitle, {
                        color: "var(--color--text)",
                        duration: 0.3,
                        ease: "power1.out",
                      });
                    });
                  },
                });
              }
            }
          },
        });

        timeline
          .to(modal.querySelector<HTMLElement>(".modal__overlay"), {
            opacity: 0.9,
            duration: 0.7,
            ease: "power3.out",
          })
          .to(
            scrollable,
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            0,
          )
          .to(
            children,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.3,
          );
      });

      const closeButton = modal.querySelector('[data-animate="job-close"]');
      if (closeButton) {
        closeButton.addEventListener("click", () => {
          const floatingNav = document.querySelector<HTMLElement>(
            ".floating__nav-outter",
          );
          const tl = window.gsap.timeline({
            onComplete: () => {
              window.gsap.set(modal, { display: "none" });
              if (floatingNav) {
                window.gsap.to(floatingNav, {
                  autoAlpha: 1,
                  duration: 0.3,
                  ease: "power2.out",
                });
              }
            },
          });

          tl.to(modal.querySelector<HTMLElement>(".modal__overlay"), {
            opacity: 0,
            duration: 0.3,
            ease: "power3.out",
          }).to(
            modal.querySelector<HTMLElement>(".job__description-wrapper"),
            { opacity: 0, y: 50, duration: 0.4, ease: "power3.out" },
            0,
          );
        });
      }
    }
  });
}

// 10 - Search
function search(container: Document | HTMLElement = document): void {
  if (typeof window.gsap === "undefined") return;

  const input = container.querySelector<HTMLInputElement>(
    ".search__input-field",
  );
  const btnClose = container.querySelector<HTMLElement>(".search__clean-wrap");
  const modalOverlay = container.querySelector<HTMLElement>(".modal__overlay");
  const suggestions = container.querySelector<HTMLElement>(
    ".suggestion__collection",
  );
  const all = container.querySelector<HTMLElement>(".search__collection");
  const noResults = container.querySelector<HTMLElement>(".no-results");
  const fade = container.querySelector<HTMLElement>(".results__hider");

  if (!input) return;

  function setDefaults() {
    if (btnClose) {
      window.gsap.set(btnClose, {
        autoAlpha: 0,
        cursor: "pointer",
      });
    }
    if (noResults) {
      window.gsap.set(noResults, {
        display: "block",
        height: 0,
        overflow: "hidden",
        padding: 0,
      });
    }
    if (all) {
      window.gsap.set(all, {
        display: "flex",
        height: 0,
      });
    }
  }

  function hideNoResults() {
    if (noResults) window.gsap.set(noResults, { height: 0, padding: 0 });
  }

  function showNoResults() {
    if (noResults)
      window.gsap.set(noResults, { height: "8em", padding: "0.25em" });
  }

  function hideAll() {
    if (all) window.gsap.set(all, { height: 0 });
  }

  function showAll() {
    if (all) window.gsap.set(all, { height: "auto" });
  }

  function hideSuggestions() {
    if (suggestions) window.gsap.set(suggestions, { height: 0 });
  }

  function showSuggestions() {
    if (suggestions) window.gsap.set(suggestions, { height: "auto" });
  }

  function hideBtn() {
    if (btnClose) window.gsap.to(btnClose, { autoAlpha: 0, duration: 0.2 });
  }

  function showBtn() {
    if (btnClose) window.gsap.to(btnClose, { autoAlpha: 1, duration: 0.2 });
  }

  function hideFade() {
    if (fade) window.gsap.to(fade, { autoAlpha: 0, duration: 0.2 });
  }

  function showFade() {
    if (fade) window.gsap.to(fade, { autoAlpha: 1, duration: 0.2 });
  }

  function toggleFade(el: HTMLElement) {
    const scrollTop = el.scrollTop;
    const scrollHeight = el.scrollHeight;
    const clientHeight = el.clientHeight;

    if (scrollTop + clientHeight >= scrollHeight - 1) {
      hideFade();
    } else {
      showFade();
    }
  }

  function restartSearch() {
    if (input) input.value = "";
    if (suggestions) suggestions.scrollTop = 0;
    if (all) all.scrollTop = 0;

    hideBtn();
    showSuggestions();
    hideNoResults();
    hideAll();
    showFade();
  }

  setDefaults();

  input.addEventListener("input", function () {
    const founded: HTMLElement[] = [];

    setTimeout(() => {
      if (!input.value.startsWith(" ") && all) {
        const articles = all.querySelectorAll<HTMLElement>('[role="listitem"]');

        articles.forEach((article) => {
          if (input.value === "") return;

          const heading = article.querySelector<HTMLElement>(
            '[data-search="heading"]',
          );
          if (
            heading &&
            heading
              .getAttribute("data-content")
              ?.toLowerCase()
              .includes(input.value.toLowerCase())
          ) {
            founded.push(article);
            window.gsap.set(article, { display: "block" });
          } else {
            window.gsap.set(article, { display: "none" });
          }
        });

        if (!founded.length) {
          hideAll();
          showNoResults();
        } else {
          showAll();
          hideNoResults();
        }

        if (founded.length > 4) showFade();
        else hideFade();

        showBtn();
        hideSuggestions();
      } else {
        restartSearch();
      }

      if (input.value === "") restartSearch();
    }, 0);
  });

  if (btnClose) {
    btnClose.addEventListener("click", () => {
      restartSearch();
      input.focus();
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", () => {
      restartSearch();
      input.blur();
    });
  }

  if (suggestions) {
    suggestions.addEventListener("scroll", () => {
      toggleFade(suggestions);
    });
  }

  if (all) {
    all.addEventListener("scroll", () => {
      toggleFade(all);
    });
  }
}

// 9 - Table of Contents
function toc(container: Document | HTMLElement = document): void {
  if (!window.ScrollTrigger) return;

  const blogContent = container.querySelector<HTMLElement>(
    '[data-target="blog-content"]',
  );
  if (!blogContent) return;

  const h2 = blogContent.querySelectorAll("h2");
  const toc = container.querySelector<HTMLElement>('[data-target="blog-toc"]');
  if (!toc) return;

  h2.forEach((title, i) => {
    let setID = title.textContent?.toLowerCase().split(" ").join("-") || "";
    const gap = 0;

    title.id = setID;
    toc.insertAdjacentHTML(
      "beforeend",
      `
        <div>
          <a class="content__link" href="#${setID}">${title.textContent}</a>
        </div>
      `,
    );

    setID = "";

    window.ScrollTrigger.create({
      trigger: title,
      start: `top-=${gap} top`,
      end: "bottom top",
      onEnter: () => {
        const activeLink = toc.querySelector<HTMLElement>("[href].active");
        const link = document.querySelector<HTMLElement>(
          `[href="#${title.id}"]`,
        );

        if (activeLink) activeLink.classList.remove("active");
        if (link) link.classList.add("active");
      },
      onEnterBack: () => {
        const activeLink = toc.querySelector<HTMLElement>("[href].active");
        const link = document.querySelector<HTMLElement>(
          `[href="#${title.id}"]`,
        );

        if (activeLink) activeLink.classList.remove("active");
        if (link) link.classList.add("active");
      },
      onLeaveBack: () => {
        if (i === 0) {
          const activeLink = toc.querySelector<HTMLElement>("[href].active");
          if (activeLink) activeLink.classList.remove("active");
        }
      },
    });
  });
}

export function globalScripts(
  container: Document | HTMLElement = document,
): void {
  // Track performance like reference HTML
  const start = performance.now();

  try {
    // Animations respect prefers-reduced-motion for accessibility
    const shouldAnimate = !prefersReducedMotion();
    // ScrollTrigger config (batch updates; plugin already registered in lib-init-lazy)
    if (typeof window.ScrollTrigger !== "undefined") {
      configureScrollTrigger();
    }

    if (shouldAnimate) {
      // 00 - Hero animations (must be first to reveal [data-hero] elements)
      heroAnimation(container);

      // Fade In animations
      smallerStagger(container); // 01
      staggerSubtitle(container); // 02
      fadeSmall(container); // 03
      clipIn(container); // 04
      clipInNb(container); // 05
      imageParalaxHero(container); // 06
      imageParalaxPure(container); // 07

      // Text animations
      headingAnimation(container); // 08
    } else {
      // Reduced motion: ensure [data-hero] and [data-animate] elements are visible
      container
        .querySelectorAll<HTMLElement>("[data-hero]")
        .forEach((el) => el.classList.add("show"));
      container
        .querySelectorAll<HTMLElement>('[data-animate="fade-in-small"]')
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
    }

    if (shouldAnimate) {
      speedOneTwo(container); // 11
    }

    // Blog Animations (may not be needed for home page)
    toc(container); // 09
    search(container); // 10

    // Other
    share(container); // 12
    updateTagCounts(container); // 13
    // Sliders (14-17) are initialized separately in BaseLayout via initSliders()
    modal(container); // 18
    modalJobs(container); // 19
    // scrambleText (20) is initialized separately in BaseLayout via initScrambleText()
    startLenis(container); // 21
    stopLenis(container); // 22
    toggleLenis(container); // 23
    progressCounterBlog(container); // 24
    copyText(container); // 25
    // 26–27: reference cursor (cursorAnimations + cursorFadeIn called inside initReferenceCursor)
    initReferenceCursor(container);

    // NEW FUNCTIONS
    qa(container); // 28
    buttonTap(container); // 29
    openSlide(container); // 30
    mobileBounce(container); // 31
    talentCount(container); // 32
    graph(container); // 33
    keyInsights(container); // 34
    filterMobile(container); // 35
    shareResource(container); // 36
    resetHubSpot(container); // 37
    dynamicAccordion(container); // 38
    prettySlider(container); // 39 - required for slider functionality (tab switching)
    tooltip(container); // 40
    initStickyCards(container); // 41 (cardsStack)
    initProductHeroTimelineScroll(container); // Product hero timeline scroll (ICCP, Anode, MVNO pages)
    initGlobe(container); // 42
    initCalendly(container); // 43
    dragable(container); // 44
    preventer(container); // 45

    const end = performance.now();
    logger.log(
      `✅ Global scripts initialized in ${Math.round(end - start)}ms 🚀`,
    );
  } catch (error) {
    logger.error("❌ Error in globalScripts:", error);
  }
}
