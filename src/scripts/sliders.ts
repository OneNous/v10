/**
 * Slider Initialization
 * Initializes Swiper sliders throughout the site
 */

import { logger } from "../utils/logger";

declare global {
  interface Window {
    Swiper: any;
    gsap: any;
  }
}

export function initSliders(
  container: Document | HTMLElement = document,
): void {
  if (typeof window.Swiper === "undefined") {
    logger.warn("Swiper not available");
    return;
  }

  setupAnnouncementBarSwiper(container);
  setupMainComponentSlider(container);
  setupAwardsComponentSlider(container);
  setupSimpleSlider(container);
  setupTimelineSlider(container);
  setupICCPTimelineSlider(container);
  setupProductMediaGallerySwiper(container);
  setupRelatedProductsSwiper(container);
}

/** Shop announcement bar – single row, autoplay (ref: announcement-bar swiper) */
function setupAnnouncementBarSwiper(container: Document | HTMLElement): void {
  const wrapper = container.querySelector<HTMLElement>(
    "[data-announcement-swiper].swiper",
  );
  if (!wrapper || !wrapper.querySelector(".swiper-wrapper")) return;

  const speed = (() => {
    const section = wrapper.closest(".announcement-bar-section");
    const attr = section?.getAttribute("data-autoplay-speed");
    if (attr) {
      const n = parseInt(attr, 10);
      if (!isNaN(n) && n > 0) return n;
    }
    return 5;
  })();

  new window.Swiper(wrapper, {
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 500,
    loop: true,
    autoplay: {
      delay: speed * 1000,
      disableOnInteraction: false,
    },
    allowTouchMove: true,
  });
  logger.log("Announcement bar Swiper initialized");
}

// 14 - Main Component Slider
function setupMainComponentSlider(container: Document | HTMLElement): void {
  const mainComponentSliders = container.querySelectorAll<HTMLElement>(
    ".slider-main_component",
  );
  if (!mainComponentSliders.length) return;

  mainComponentSliders.forEach((slider) => {
    const swiperElement = slider.querySelector<HTMLElement>(".swiper");
    if (!swiperElement) return;

    const nextButton = slider.querySelector<HTMLElement>(".swiper-next");
    const prevButton = slider.querySelector<HTMLElement>(".swiper-prev");

    const swiperInstance = new window.Swiper(swiperElement, {
      slidesPerView: 1,
      speed: 700,
      keyboard: true,
      slideToClickedSlide: false,
      grabCursor: true,
      parallax: true,
      followFinger: false,
      spaceBetween: 4,
      breakpoints: {
        480: {
          slidesPerView: 1,
          spaceBetween: 4,
        },
        768: {
          slidesPerView: 1.5,
          spaceBetween: 4,
        },
        992: {
          slidesPerView: 3,
          spaceBetween: 4,
        },
      },
      navigation: {
        nextEl: nextButton,
        prevEl: prevButton,
        disabledClass: "is-disabled",
      },
      on: {
        init: function () {
          logger.log("swiper initialized");

          // Fallback: Manually attach click handlers to ensure buttons work
          if (nextButton && prevButton) {
            nextButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slideNext();
              },
              { passive: false },
            );

            prevButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slidePrev();
              },
              { passive: false },
            );
          }
        },
        touchStart: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale")
            .forEach((element) => {
              element.classList.add("scaled");
            });
        },
        touchEnd: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale")
            .forEach((element) => {
              element.classList.remove("scaled");
            });
        },
        sliderFirstMove: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale")
            .forEach((element) => {
              element.classList.add("scaled");
            });
        },
      },
    });
  });
}

// 15 - Awards Component Slider
function setupAwardsComponentSlider(container: Document | HTMLElement): void {
  const awardsComponentSliders = container.querySelectorAll<HTMLElement>(
    ".slider-awards_component",
  );
  if (!awardsComponentSliders.length) return;

  awardsComponentSliders.forEach((slider) => {
    const swiperElement = slider.querySelector<HTMLElement>(".swiper");
    if (!swiperElement) return;

    // Find navigation buttons
    const nextButton = slider.querySelector<HTMLElement>(".swiper-next");
    const prevButton = slider.querySelector<HTMLElement>(".swiper-prev");

    if (!nextButton || !prevButton) {
      logger.warn("Awards slider: Navigation buttons not found", {
        next: !!nextButton,
        prev: !!prevButton,
      });
    }

    const swiperInstance = new window.Swiper(swiperElement, {
      slidesPerView: 1,
      speed: 700,
      keyboard: true,
      slideToClickedSlide: false,
      grabCursor: true,
      parallax: true,
      followFinger: false,
      loop: true,
      loopedSlides: 8,
      loopAdditionalSlides: 1,
      spaceBetween: 4,
      centeredSlides: true,
      breakpoints: {
        480: {
          slidesPerView: 1,
          spaceBetween: 4,
        },
        768: {
          slidesPerView: 1.5,
          spaceBetween: 4,
        },
        992: {
          slidesPerView: 3,
          spaceBetween: 4,
        },
      },
      navigation: {
        nextEl: nextButton,
        prevEl: prevButton,
        disabledClass: "is-disabled",
      },
      on: {
        init: function () {
          logger.log("Awards swiper initialized");

          // Fallback: Manually attach click handlers to ensure buttons work
          if (nextButton && prevButton) {
            // Use once: false to allow multiple calls without issues
            nextButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slideNext();
              },
              { passive: false },
            );

            prevButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slidePrev();
              },
              { passive: false },
            );
          }
        },
        touchStart: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale-awards")
            .forEach((element) => {
              element.classList.add("scaled");
            });
        },
        touchEnd: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale-awards")
            .forEach((element) => {
              element.classList.remove("scaled");
            });
        },
        sliderFirstMove: function () {
          document
            .querySelectorAll<HTMLElement>(".slide-scale-awards")
            .forEach((element) => {
              element.classList.add("scaled");
            });
        },
      },
    });
  });
}

// 16 - Simple Slider
function setupSimpleSlider(container: Document | HTMLElement): void {
  const simpleSliders =
    container.querySelectorAll<HTMLElement>(".simple-slider");
  if (!simpleSliders.length) return;

  simpleSliders.forEach((slider) => {
    const swiperElement = slider.querySelector<HTMLElement>(".swiper");
    if (!swiperElement) return;

    const nextButton = slider.querySelector<HTMLElement>(".swiper-next");
    const prevButton = slider.querySelector<HTMLElement>(".swiper-prev");

    const swiperInstance = new window.Swiper(swiperElement, {
      slidesPerView: 1,
      speed: 1000,
      keyboard: true,
      slideToClickedSlide: false,
      grabCursor: true,
      spaceBetween: 16,
      navigation: {
        nextEl: nextButton,
        prevEl: prevButton,
        disabledClass: "is-disabled",
      },
      on: {
        init: function () {
          logger.log("Simple swiper initialized");

          // Fallback: Manually attach click handlers to ensure buttons work
          if (nextButton && prevButton) {
            nextButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slideNext();
              },
              { passive: false },
            );

            prevButton.addEventListener(
              "click",
              (e) => {
                e.preventDefault();
                e.stopPropagation();
                swiperInstance.slidePrev();
              },
              { passive: false },
            );
          }
        },
      },
    });
  });
}

// 17 - Timeline Slider
function setupTimelineSlider(container: Document | HTMLElement): void {
  const timelineSlider =
    container.querySelector<HTMLElement>(".timeline__slider");
  if (!timelineSlider) return;

  // Select both Swiper elements
  const swipers = timelineSlider.querySelectorAll<HTMLElement>(".swiper");
  if (!swipers.length) return;

  // Initialize both Swipers with the same settings
  const swiperInstances = Array.from(swipers).map((swiperElement) => {
    return new window.Swiper(swiperElement, {
      direction: "vertical",
      slidesPerView: 1,
      speed: 1000,
      loop: true,
      centeredSlides: true,
      grabCursor: false,
      allowTouchMove: false,
      followFinger: false,
      keyboard: false,
      pagination: {
        el: timelineSlider.querySelector<HTMLElement>(".swiper-pagination"),
        type: "progressbar",
        progressbarFillClass: "timeline__progess-indiator",
        progressbarOpposite: true,
      },
    });
  });

  // Link all Swipers to synchronize them
  swiperInstances.forEach((swiper) => {
    swiperInstances.forEach((otherSwiper) => {
      if (swiper !== otherSwiper) {
        swiper.controller.control = otherSwiper;
      }
    });
  });

  // Add navigation
  const nextButton = timelineSlider.querySelector<HTMLElement>(".swiper-next");
  const prevButton = timelineSlider.querySelector<HTMLElement>(".swiper-prev");

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      swiperInstances[0].slideNext();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      swiperInstances[0].slidePrev();
    });
  }
}

// ICCP Timeline Slider - Two synchronized horizontal Swipers
function setupICCPTimelineSlider(container: Document | HTMLElement): void {
  const timelineSection = container.querySelector<HTMLElement>(
    ".timeline__content-collection.swiper",
  );
  if (!timelineSection) return;

  const contentSwiper = timelineSection;
  const yearsSwiper = container.querySelector<HTMLElement>(
    ".timeline__years-collection.swiper",
  );

  if (!yearsSwiper) {
    logger.warn("ICCP Timeline: Years swiper not found");
    return;
  }

  const nextButton = container.querySelector<HTMLElement>(
    ".slider-related__button .swiper-next",
  );
  const prevButton = container.querySelector<HTMLElement>(
    ".slider-related__button .swiper-prev",
  );

  // Initialize content swiper
  const contentInstance = new window.Swiper(contentSwiper, {
    slidesPerView: 1,
    spaceBetween: 24,
    speed: 600,
    keyboard: true,
    grabCursor: true,
    navigation: {
      nextEl: nextButton,
      prevEl: prevButton,
      disabledClass: "is-disabled",
    },
    breakpoints: {
      768: {
        slidesPerView: 1.5,
      },
      992: {
        slidesPerView: 2,
      },
    },
    on: {
      init: function () {
        logger.log("ICCP Timeline content swiper initialized");
      },
    },
  });

  // Initialize years swiper
  const yearsInstance = new window.Swiper(yearsSwiper, {
    slidesPerView: "auto",
    spaceBetween: 16,
    speed: 600,
    centeredSlides: true,
    keyboard: true,
    grabCursor: true,
    navigation: {
      nextEl: nextButton,
      prevEl: prevButton,
      disabledClass: "is-disabled",
    },
    on: {
      init: function () {
        logger.log("ICCP Timeline years swiper initialized");
      },
    },
  });

  // Synchronize the two swipers
  contentInstance.controller.control = yearsInstance;
  yearsInstance.controller.control = contentInstance;

  // Ensure navigation buttons work
  if (nextButton) {
    nextButton.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        contentInstance.slideNext();
      },
      { passive: false },
    );
  }

  if (prevButton) {
    prevButton.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        contentInstance.slidePrev();
      },
      { passive: false },
    );
  }
}

/** Related products carousel – .section--related-products [data-related-swiper] */
function setupRelatedProductsSwiper(container: Document | HTMLElement): void {
  const section = container.querySelector<HTMLElement>(
    ".section--related-products [data-related-swiper]",
  );
  if (!section) return;

  const swiperEl = section.querySelector<HTMLElement>(".swiper");
  const nextBtn = section.querySelector<HTMLElement>(
    ".swiper-button-next, [data-related-swiper-next]",
  );
  const prevBtn = section.querySelector<HTMLElement>(
    ".swiper-button-prev, [data-related-swiper-prev]",
  );
  if (!swiperEl || !swiperEl.querySelector(".swiper-wrapper")) return;

  const relatedInstance = new window.Swiper(swiperEl, {
    slidesPerView: 2,
    spaceBetween: 16,
    speed: 400,
    loop: false,
    grabCursor: true,
    breakpoints: {
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
    },
    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
      disabledClass: "is-disabled",
    },
    on: {
      init: function () {
        if (nextBtn && prevBtn) {
          nextBtn.addEventListener(
            "click",
            (e) => {
              e.preventDefault();
              e.stopPropagation();
              relatedInstance.slideNext();
            },
            { passive: false },
          );
          prevBtn.addEventListener(
            "click",
            (e) => {
              e.preventDefault();
              e.stopPropagation();
              relatedInstance.slidePrev();
            },
            { passive: false },
          );
        }
      },
    },
  });
  logger.log("Related products Swiper initialized");
}

/**
 * Shop product media gallery – .product__media-gallery-viewer.swiper with .swiper-wrapper / .swiper-slide
 * Nav: [data-gallery-prev], [data-gallery-next] or .swiper-button-prev, .swiper-button-next
 */
function setupProductMediaGallerySwiper(
  container: Document | HTMLElement,
): void {
  const gallery = container.querySelector<HTMLElement>(
    "[data-product-gallery]",
  );
  if (!gallery) return;

  const swiperEl = gallery.querySelector<HTMLElement>(
    ".product__media-gallery-viewer.swiper",
  );
  if (!swiperEl || !swiperEl.querySelector(".swiper-wrapper")) return;

  const prevBtn = gallery.querySelector<HTMLElement>(
    "[data-gallery-prev], .swiper-button-prev",
  );
  const nextBtn = gallery.querySelector<HTMLElement>(
    "[data-gallery-next], .swiper-button-next",
  );

  const swiperInstance = new window.Swiper(swiperEl, {
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 400,
    keyboard: true,
    grabCursor: true,
    loop: false,
    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
      disabledClass: "swiper-button-disabled",
    },
    on: {
      init: function () {
        logger.log("Product media gallery Swiper initialized");
        if (prevBtn && nextBtn) {
          prevBtn.addEventListener(
            "click",
            (e) => {
              e.preventDefault();
              e.stopPropagation();
              swiperInstance.slidePrev();
            },
            { passive: false },
          );
          nextBtn.addEventListener(
            "click",
            (e) => {
              e.preventDefault();
              e.stopPropagation();
              swiperInstance.slideNext();
            },
            { passive: false },
          );
        }
      },
    },
  });
}

// Auto-initialize on DOMContentLoaded if this script is loaded directly
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initSliders();
    });
  } else {
    // DOM already loaded
    initSliders();
  }
}
