/**
 * Globe Class - Interactive world map with country pins
 * Handles positioning, hover effects, and location popups
 */

import { logger } from "../utils/logger";

declare global {
  interface Window {
    gsap: any;
    coilshieldContactGlobe?: Globe;
  }
}

export class Globe {
  page: Document | HTMLElement;
  globe: HTMLElement | null = null;
  container: HTMLElement | null = null;
  imgs: NodeListOf<HTMLElement> | null = null;
  svg: SVGElement | null = null;
  windowWidth: number = 0;
  mapInfo: HTMLElement | null = null;
  mapInfoClose: NodeListOf<HTMLElement> | null = null;
  mapInfoOverlay: HTMLElement | null = null;
  startingPosition: number = 0;
  move: { x: number; y: number } = { x: 0, y: 0 };
  tlLocation: any = null;

  constructor() {
    this.page = document;
  }

  getRect(el: HTMLElement | null) {
    if (!el)
      return { top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0 };

    const rect = el.getBoundingClientRect();

    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      bottom: rect.bottom + window.scrollY,
      right: rect.right + window.scrollX,
      width: rect.width,
      height: rect.height,
    };
  }

  setPosition() {
    if (!this.imgs || !this.svg || !this.container) return;

    this.imgs.forEach((img) => {
      const countryId = img.getAttribute("data-country");
      if (!countryId || !this.svg) return;

      const rect =
        (this.svg as any).getElementById?.(countryId) ||
        this.svg.querySelector(`#${countryId}`);
      if (!rect) return;

      img.setAttribute("data-show", "true");
      img.style.position = "absolute";
      img.style.top =
        Math.abs(this.getRect(rect).top - this.getRect(this.container).top) +
        "px";
      img.style.left =
        Math.abs(this.getRect(rect).left - this.getRect(this.container).left) +
        "px";
      img.style.width = this.getRect(rect).width + "px";
      img.style.height = this.getRect(rect).height + "px";
      img.style.zIndex = "1";
    });
  }

  mapMove() {
    if (!this.svg || !this.globe || !this.container) return;

    this.svg.addEventListener("mousemove", (e: MouseEvent) => {
      if (!this.globe || !this.container) return;

      this.globe.setAttribute("data-enter", "true");

      const centerX =
        this.getRect(this.globe).left + this.getRect(this.globe).width / 2;
      let scaleYFactor = 1;
      let scaleXFactorLeft = 1;
      let scaleXFactorRight = 1;

      if (window.innerWidth >= 1920) {
        scaleYFactor = 14;
        scaleXFactorLeft = 3;
        scaleXFactorRight = 8;
      } else {
        scaleYFactor = 14;
        scaleXFactorLeft = 12;
        scaleXFactorRight = 4;
      }

      this.move.x = -1 * (e.clientX - centerX);
      this.move.y =
        (this.getRect(this.globe).height / 2 - (e.offsetY || 0)) / scaleYFactor;

      if (this.move.x >= 0)
        this.move.x = this.move.x / scaleXFactorLeft + this.startingPosition;
      else
        this.move.x = this.move.x / scaleXFactorRight + this.startingPosition;

      this.container.style.setProperty("--move-x", this.move.x + "px");
      this.container.style.setProperty("--move-y", this.move.y + "px");
    });
  }

  resize() {
    window.addEventListener("resize", () => {
      if (this.windowWidth !== window.innerWidth) {
        this.windowWidth = window.innerWidth;
        this.setPosition();
        if (this.globe) {
          this.globe.setAttribute("data-enter", "false");
        }
        if (window.gsap && this.container) {
          window.gsap.set(this.container, { clearProps: "all" });
        }
      }
    });
  }

  openLocation() {
    if (!this.imgs || !this.mapInfo || !this.mapInfoOverlay || !this.tlLocation)
      return;

    this.imgs.forEach((img) => {
      img.addEventListener("click", () => {
        if (!this.globe || !this.mapInfo) return;

        this.globe.setAttribute("data-enter", "true");

        const country = img.getAttribute("data-country")?.toLowerCase();
        if (!country) return;

        const location = document.querySelector(
          `[data-location='${country}']`,
        ) as HTMLElement;
        if (!location) return;

        this.mapInfo.setAttribute("data-show", "true");
        location.setAttribute("data-show", "true");

        if (window.gsap) {
          window.gsap.set(this.mapInfo, { display: "block" });
          this.tlLocation
            .fromTo(
              this.mapInfoOverlay,
              { autoAlpha: 0 },
              { autoAlpha: 1, ease: "power4.inOut", duration: 0.8 },
            )
            .fromTo(
              location,
              { x: "101%" },
              {
                x: 0,
                ease: "power4.inOut",
                duration: 0.8,
                onReverseComplete: () => {
                  if (window.gsap && this.mapInfo) {
                    window.gsap.set(this.mapInfo, { display: "none" });
                  }
                  this.tlLocation.kill();
                  this.tlLocation = window.gsap ? window.gsap.timeline() : null;
                },
              },
              0,
            );
        }
      });
    });
  }

  closeLocation() {
    if (!this.mapInfoClose || !this.mapInfo || !this.tlLocation) return;

    this.mapInfoClose.forEach((infoClose) => {
      infoClose.addEventListener("click", () => {
        const location = document.querySelector(
          `[data-location][data-show="true"]`,
        ) as HTMLElement;

        if (location) {
          this.mapInfo?.setAttribute("data-show", "false");
          location.setAttribute("data-show", "false");
          this.tlLocation.reverse();
        }
      });
    });
  }

  events() {
    this.mapMove();
    this.resize();
    this.openLocation();
    this.closeLocation();
  }

  init() {
    this.globe = (this.page as Document).querySelector(".globe") as HTMLElement;
    if (!this.globe) {
      logger.warn("Globe element not found");
      return;
    }

    this.container = this.globe.querySelector(
      ".globe__container",
    ) as HTMLElement;
    if (!this.container) {
      logger.warn("Globe container not found");
      return;
    }

    this.imgs = this.globe.querySelectorAll(".globe__countries [data-country]");
    this.svg = this.globe.querySelector(".globe__tooltips svg") as SVGElement;
    this.windowWidth = window.innerWidth;

    this.mapInfo = (this.page as Document).querySelector(
      ".map__info-wrapper",
    ) as HTMLElement;
    if (this.mapInfo) {
      this.mapInfoClose = this.mapInfo.querySelectorAll(
        "[data-close='map-info']",
      );
      this.mapInfoOverlay = (this.page as Document).querySelector(
        ".map__overlay",
      ) as HTMLElement;
    }

    this.startingPosition = this.getRect(this.container).left;

    this.move = {
      x: 0,
      y: 0,
    };

    if (window.gsap) {
      this.tlLocation = window.gsap.timeline();
    }

    this.setPosition();
    this.events();
  }
}

// Export init function for globalScripts
export function initGlobe(container: Document | HTMLElement = document): void {
  const globe = container.querySelector(".globe");
  if (!globe) return;

  // Create global instance if it doesn't exist
  if (!window.coilshieldContactGlobe) {
    window.coilshieldContactGlobe = new Globe();
  }

  window.coilshieldContactGlobe.page = container;
  window.coilshieldContactGlobe.init();
}
