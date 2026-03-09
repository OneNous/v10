/**
 * Navigation Modules System
 * Handles navigation dropdown modules on hover
 */

import { logger } from "../utils/logger";

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

interface NavConfig {
  lenis?: any; // Should be SmoothScroll instance, not raw Lenis
}

export class NavModules {
  private container: HTMLElement;
  private nav!: HTMLElement | null;
  private navFloating!: HTMLElement | null;
  private navBtns!: NodeListOf<HTMLElement>;
  private closeTriggers!: NodeListOf<HTMLElement>;
  private navOverlay!: HTMLElement | null;
  private navModules!: HTMLElement | null;
  private navMobile!: HTMLElement | null;
  private returnTopBtn!: HTMLElement | null;
  private footer!: HTMLElement | null;
  private lenis: any;
  private widthWindow!: number;
  private positionTrigger!: string;
  private tlNavFloating: any = null;
  private hasGsap = false;

  constructor(
    component: string | HTMLElement = ".nav-component",
    config: NavConfig = {},
  ) {
    this.container =
      typeof component === "object"
        ? component
        : (document.querySelector(component) as HTMLElement);

    if (!this.container) {
      logger.warn("Nav component not found:", component);
      return;
    }

    this.nav = this.container.querySelector(".nav__wrapper");
    this.navFloating = this.container.querySelector(".floating__nav-wrapper");
    this.navBtns =
      this.container.querySelectorAll<HTMLElement>("[data-module-btn]");
    this.closeTriggers = this.container.querySelectorAll<HTMLElement>(
      '[data-animate="close-nav"]',
    );
    this.navOverlay = this.container.querySelector(".nav__overlay");
    this.navModules = this.container.querySelector(
      ".floating__nav-modules-outter",
    );
    this.navMobile = this.container.querySelector(".mobile_nav");
    this.returnTopBtn = this.container.querySelector('[data-btn="return-top"]');
    this.footer = document.querySelector(".section.footer");
    this.lenis = config.lenis || null;
    this.widthWindow = window.innerWidth;
    this.positionTrigger =
      Math.max(Math.floor(window.innerHeight / 2), 100) + "px";
    this.hasGsap = typeof window.gsap !== "undefined";

    this.init();
  }

  private init(): void {
    // Check if mobile nav is visible - if so, don't initialize desktop nav
    if (this.navMobileVisible()) return;

    this.setDefaults();
    this.triggers();
    this.events();

    // Initialize floating nav animation
    if (this.hasGsap) {
      this.navFloatingAnimation();
    }
  }

  private triggers(): void {
    // Only set up scroll triggers if GSAP and ScrollTrigger are available
    if (typeof window.gsap !== "undefined" && window.ScrollTrigger) {
      this.triggersDesktop();
    }
  }

  private navMobileVisible(): boolean {
    if (!this.navMobile) return false;

    if (this.hasGsap) {
      const display = window.gsap.getProperty(this.navMobile, "display");
      return display !== "none";
    }

    return window.getComputedStyle(this.navMobile).display !== "none";
  }

  public resetNav(): void {
    this.setDefaults();
    this.showNav();
    this.hideNavFloating();
  }

  private setDefaults(): void {
    this.container.setAttribute("data-visible", "nav");
    this.container.setAttribute("data-active-module", "false");
    this.container.setAttribute("data-active-module-index", "");
    this.container.setAttribute("data-show-modules", "false");

    // Set nav visibility
    if (this.nav) {
      this.nav.setAttribute("data-visible", "true");
    }

    // Set floating nav visibility
    if (this.navFloating) {
      this.navFloating.setAttribute("data-visible", "false");
    }

    this.navBtns.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Hide modules and container if they exist
    if (this.navModules && this.hasGsap) {
      const dataModules = this.navModules.querySelectorAll("[data-module]");
      window.gsap.to(dataModules, {
        opacity: 0,
        pointerEvents: "none",
      });

      // Set nav modules width based on floating nav width
      if (this.navFloating) {
        window.gsap.set(this.navModules, {
          width: () => {
            const width = window.gsap.getProperty(this.navFloating, "width");
            return width ? `${width}px` : "auto";
          },
        });
      }
    }

    if (this.navModules && !this.hasGsap) {
      const dataModules =
        this.navModules.querySelectorAll<HTMLElement>("[data-module]");
      dataModules.forEach((moduleEl) => {
        this.setModuleVisibility(moduleEl, false);
      });
    }
  }

  private events(): void {
    // Show modules on button hover
    this.navBtns.forEach((btn, i) => {
      const activate = (event: Event) => {
        const isFloatBtn = i + 1 > this.navBtns.length / 2;
        this.container.setAttribute("data-show-modules", "true");
        this.setActiveButton(event, i);

        if (isFloatBtn) {
          this.container.setAttribute("data-module-position", "bottom");
        } else {
          this.container.setAttribute("data-module-position", "top");
        }
      };

      btn.addEventListener("mouseenter", activate);
      btn.addEventListener("focus", activate);
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        activate(event);
      });
    });

    // Hide modules on close trigger hover
    this.closeTriggers.forEach((trigger) => {
      const close = () => this.closeAllModules();
      trigger.addEventListener("mouseenter", close);
      trigger.addEventListener("focus", close);
      trigger.addEventListener("click", close);
    });

    // Hide on overlay mouseenter (if overlay exists)
    if (this.navOverlay) {
      const close = () => this.closeAllModules();
      this.navOverlay.addEventListener("mouseenter", close);
      this.navOverlay.addEventListener("click", close);
    }

    // Escape key closes modules for keyboard and reliability.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.closeAllModules();
      }
    });

    // Resize handler
    window.addEventListener("resize", () => {
      if (this.widthWindow !== window.innerWidth) {
        this.widthWindow = window.innerWidth;
        if (this.navModules && this.hasGsap && this.navFloating) {
          window.gsap.set(this.navModules, {
            width: () => {
              const width = window.gsap.getProperty(this.navFloating, "width");
              return width ? `${width}px` : "auto";
            },
          });
        }
      }
    });

    // Stop/start Lenis on module transition (if Lenis is available)
    if (this.navModules && this.lenis) {
      this.navModules.addEventListener("transitionstart", () => {
        const visibleModules =
          this.container.getAttribute("data-show-modules") === "true";
        if (visibleModules) {
          if (this.lenis.lenis && this.lenis.lenis.stop) {
            this.lenis.lenis.stop();
          } else if (this.lenis.stop) {
            this.lenis.stop();
          }
        } else {
          if (this.lenis.lenis && this.lenis.lenis.start) {
            this.lenis.lenis.start();
          } else if (this.lenis.start) {
            this.lenis.start();
          }
        }
      });
    }

    // Return top button handler
    if (this.returnTopBtn && this.lenis) {
      this.returnTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (this.lenis.lenis && this.lenis.lenis.scrollTo) {
          this.lenis.lenis.scrollTo(0, { duration: 1.5 });
        } else if (this.lenis.scrollTo) {
          this.lenis.scrollTo(0, { duration: 1.5 });
        } else if (window.smoothScroll && window.smoothScroll.lenis) {
          window.smoothScroll.lenis.scrollTo(0, { duration: 1.5 });
        }
      });
    }
  }

  private setActiveButton(e: Event, i: number): void {
    const btn =
      ((e.target as HTMLElement).closest("[data-module-btn]") as HTMLElement) ||
      (e.currentTarget as HTMLElement);
    const btnActive = btn.parentElement?.querySelector(
      "[data-module-btn].active",
    );
    const btns = btn.parentElement?.querySelectorAll("[data-module-btn]") || [];

    // Find the corresponding module if it exists
    const module = this.navModules?.querySelector(
      `[data-module="${btn.getAttribute("data-module-btn")}"]`,
    ) as HTMLElement;

    const hasActiveModule =
      this.container.getAttribute("data-active-module") === "false";

    const activeModuleIndex = Number(
      this.container.getAttribute("data-active-module-index") || "0",
    );

    if (btnActive === btn) return;

    if (hasActiveModule) {
      if (module) this.showModule(module);
    } else {
      if (btnActive) {
        const prevModule = this.navModules?.querySelector(
          `[data-module="${btnActive.getAttribute("data-module-btn")}"]`,
        ) as HTMLElement;

        if (activeModuleIndex > i && prevModule) {
          this.swapModule(module, prevModule, "prev");
        } else if (prevModule) {
          this.swapModule(module, prevModule, "next");
        }
      }
    }

    // Update button states
    btns.forEach((b) => {
      b.classList.remove("active");
    });

    this.container.setAttribute("data-active-module", "true");
    this.container.setAttribute("data-active-module-index", i.toString());
    btn.classList.add("active");

    // Update button styles - match reference: only call btnActiveStyles
    this.btnActiveStyles(btn);
  }

  // Unused methods - kept for potential future use
  // private btnDefaultStyles(btn: HTMLElement): void {
  //   const navPlus = btn.querySelector('.nav__plus');
  //   if (navPlus && typeof window.gsap !== 'undefined') {
  //     window.gsap.to(navPlus, {
  //       rotation: 0,
  //       opacity: 1,
  //       duration: 0.25,
  //       ease: 'power1.out',
  //     });
  //   }
  //   btn.classList.remove('active');
  // }

  // private btnInactiveStyles(btn: HTMLElement): void {
  //   const navPlus = btn.querySelector('.nav__plus');
  //   if (navPlus && typeof window.gsap !== 'undefined') {
  //     window.gsap.to(navPlus, {
  //       rotation: 0,
  //       opacity: 0.2,
  //       duration: 0.25,
  //       ease: 'power1.out',
  //     });
  //   }
  //   btn.classList.remove('active');
  // }

  private btnActiveStyles(btn: HTMLElement): void {
    const navPlus = btn.querySelector(".nav__plus");
    if (navPlus && typeof window.gsap !== "undefined") {
      window.gsap.to(navPlus, {
        rotation: 45,
        opacity: 1,
        duration: 0.25,
        ease: "power1.out",
      });
    }
  }

  private showModule(module: HTMLElement): void {
    if (!module || !this.navModules) return;

    if (!this.hasGsap) {
      this.setModuleVisibility(module, true);
      return;
    }

    // First, show the nav modules container
    window.gsap.set(this.navModules, {
      autoAlpha: 1,
      pointerEvents: "auto",
    });

    const tl = window.gsap.timeline();

    tl.set(module, {
      zIndex: 0,
      visibility: "visible",
      x: 0,
    }).to(module, {
      x: "0%",
      autoAlpha: 1,
      duration: 0.3,
      ease: "power3.inOut",
      pointerEvents: "auto",
      zIndex: 1,
    });

    return tl;
  }

  private hideModules(): void {
    if (!this.navModules) return;

    if (!this.hasGsap) {
      const modules =
        this.navModules.querySelectorAll<HTMLElement>("[data-module]");
      modules.forEach((moduleEl) => {
        this.setModuleVisibility(moduleEl, false);
      });
      return;
    }

    const tl = window.gsap.timeline();

    // Hide all modules
    tl.to("[data-module]", {
      autoAlpha: 0,
      duration: 0.3,
      onComplete: () => {
        window.gsap.set("[data-module]", {
          zIndex: 0,
          pointerEvents: "none",
        });
        // Hide the nav modules container after modules are hidden
        window.gsap.set(this.navModules, {
          autoAlpha: 0,
          pointerEvents: "none",
        });
      },
    });

    return tl;
  }

  private swapModule(
    module: HTMLElement,
    prevModule: HTMLElement,
    dir: "prev" | "next",
  ): void {
    if (!module || !prevModule) return;

    if (!this.hasGsap) {
      this.setModuleVisibility(prevModule, false);
      this.setModuleVisibility(module, true);
      return;
    }

    const tl = window.gsap.timeline();

    tl.set(module, {
      zIndex: 0,
      autoAlpha: 0,
      x: () => (dir === "next" ? "-6%" : "6%"),
    })
      .to(
        prevModule,
        {
          autoAlpha: 0,
          duration: 0.3,
          zIndex: 0,
          pointerEvents: "none",
        },
        0,
      )
      .to(
        module,
        {
          x: "0%",
          autoAlpha: 1,
          duration: 0.3,
          pointerEvents: "auto",
          ease: "power2.inOut",
        },
        0,
      );

    return tl;
  }

  private triggersDesktop(): void {
    if (typeof window.gsap === "undefined" || !window.ScrollTrigger) return;

    // On Page Scroll -> hide/show navs (main nav at top, floating nav after scroll)
    if (this.nav && this.navFloating) {
      window.ScrollTrigger.create({
        id: "nav",
        trigger: "body",
        start: () => `${this.positionTrigger} top`,
        end: "bottom top",
        onEnter: () => {
          this.hideNav();
          this.showNavFloating();
        },
        onLeaveBack: () => {
          this.showNav();
          this.hideNavFloating();
        },
      });
      // Ensure main nav is visible when page is at top (fixes wrong state after refresh or other scripts)
      const threshold = Math.max(Math.floor(window.innerHeight / 2), 100);
      if (typeof window !== "undefined" && window.scrollY < threshold) {
        this.showNav();
        this.hideNavFloating();
      }
    }

    // Footer -> hide floating nav only when footer actually enters viewport (keeps nav visible longer while scrolling)
    if (this.navFloating && this.footer) {
      window.ScrollTrigger.create({
        id: "nav-footer",
        trigger: this.footer,
        start: "top bottom",
        end: "top top",
        onEnter: () => {
          this.hideNavFloating();
        },
        onLeaveBack: () => {
          this.showNavFloating();
        },
      });
    }
  }

  private hideNav(): void {
    if (!this.nav || !this.hasGsap) return;

    this.nav.setAttribute("data-visible", "false");
    window.gsap.to(this.nav, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.6,
      ease: "power2.inOut",
    });
  }

  private showNav(): void {
    if (!this.nav || !this.hasGsap) return;

    this.nav.setAttribute("data-visible", "true");
    this.container.setAttribute("data-visible", "nav");
    window.gsap.to(this.nav, {
      clipPath: "inset(0 0 0% 0)",
      duration: 0.6,
      ease: "power2.inOut",
    });
  }

  private hideNavFloating(): void {
    if (!this.navFloating || !this.hasGsap) return;

    this.navFloating.setAttribute("data-visible", "false");

    // Reverse the floating nav animation if it exists
    if (this.tlNavFloating) {
      this.tlNavFloating.reverse();
    }
  }

  private showNavFloating(): void {
    if (!this.navFloating || !this.hasGsap) return;

    this.navFloating.setAttribute("data-visible", "true");
    this.container.setAttribute("data-visible", "nav-float");

    // Play the floating nav animation
    if (this.tlNavFloating) {
      this.tlNavFloating.timeScale(1);
      this.tlNavFloating.play();
    } else {
      this.navFloatingAnimation();
    }
  }

  private navFloatingAnimation(): void {
    if (!this.navFloating || !this.hasGsap) return;

    this.tlNavFloating = window.gsap.timeline({ paused: true });

    this.navFloating.setAttribute("data-visible", "true");
    this.container.setAttribute("data-visible", "nav-float");

    this.tlNavFloating
      .to(this.navFloating, {
        clipPath: "inset(0% round 0.63em)",
        duration: 1,
        rotation: 0,
        y: "0px",
        ease: "power2.inOut",
        startAt: {
          rotation: 3,
          y: "30px",
        },
      })
      .to(
        this.navFloating.children,
        {
          y: "0%",
          opacity: 1,
          duration: 0.3,
          stagger: {
            each: 0.05,
            from: "start",
          },
          ease: "power2.inOut",
        },
        0,
      );

    return this.tlNavFloating;
  }

  private closeAllModules(): void {
    this.container.setAttribute("data-show-modules", "false");
    this.container.setAttribute("data-active-module", "false");
    this.container.setAttribute("data-active-module-index", "");
    this.hideModules();
    this.navBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
  }

  private setModuleVisibility(module: HTMLElement, visible: boolean): void {
    module.style.opacity = visible ? "1" : "0";
    module.style.visibility = visible ? "visible" : "hidden";
    module.style.pointerEvents = visible ? "auto" : "none";
    module.style.transform = "translateX(0)";
    module.style.zIndex = visible ? "1" : "0";
  }
}

export function initNavModules(config: NavConfig = {}): NavModules | null {
  const navComponent = document.querySelector(".nav-component");
  if (!navComponent) {
    logger.warn("Nav component not found");
    return null;
  }

  return new NavModules(".nav-component", config);
}
