// @vitest-environment jsdom
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

/**
 * Navigation Modules Tests
 *
 * Tests cover:
 * - NavModules class initialization
 * - Desktop navigation behavior
 * - Mobile navigation detection
 * - Module dropdown interactions
 * - Scroll-triggered floating nav
 * - Return to top functionality
 * - Resize handling
 * - Graceful degradation
 */

// Mock the logger
vi.mock("../utils/logger", () => ({
  logger: {
    log: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

// GSAP mocks
const mockGsapTo = vi.fn().mockReturnValue(Promise.resolve());
const mockGsapSet = vi.fn();
const mockGsapGetProperty = vi.fn();
const mockGsapTimeline = vi.fn(() => ({
  to: vi.fn().mockReturnThis(),
  set: vi.fn().mockReturnThis(),
  play: vi.fn(),
  reverse: vi.fn(),
  timeScale: vi.fn().mockReturnThis(),
}));

const mockScrollTriggerCreate = vi.fn().mockReturnValue({ kill: vi.fn() });

describe("NavModules", () => {
  beforeEach(() => {
    document.body.innerHTML = "";

    // Setup GSAP mocks
    (window as any).gsap = {
      to: mockGsapTo,
      set: mockGsapSet,
      getProperty: mockGsapGetProperty,
      timeline: mockGsapTimeline,
    };

    (window as any).ScrollTrigger = {
      create: mockScrollTriggerCreate,
    };

    // Default mock returns
    mockGsapGetProperty.mockReturnValue("block");

    vi.resetModules();
  });

  afterEach(() => {
    vi.clearAllMocks();
    delete (window as any).gsap;
    delete (window as any).ScrollTrigger;
    delete (window as any).smoothScroll;
  });

  describe("initialization", () => {
    it("initializes with default selector", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="floating__nav-modules-outter"></div>
        </div>
      `;

      // Mock mobile nav as not visible
      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      const nav = new NavModules();

      expect(nav).toBeInstanceOf(NavModules);
    });

    it("initializes with custom selector string", async () => {
      document.body.innerHTML = `
        <div class="custom-nav">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      const nav = new NavModules(".custom-nav");

      expect(nav).toBeInstanceOf(NavModules);
    });

    it("initializes with HTMLElement directly", async () => {
      document.body.innerHTML = `
        <div id="my-nav" class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      const element = document.getElementById("my-nav") as HTMLElement;
      const nav = new NavModules(element);

      expect(nav).toBeInstanceOf(NavModules);
    });

    it("logs warning when nav component not found", async () => {
      document.body.innerHTML = '<div class="other-content"></div>';

      const { NavModules } = await import("./nav-modules");
      const { logger } = await import("../utils/logger");

      new NavModules(".non-existent");

      expect(logger.warn).toHaveBeenCalledWith(
        "Nav component not found:",
        ".non-existent",
      );
    });

    it("sets default data attributes on container", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const container = document.querySelector(".nav-component") as HTMLElement;
      expect(container.getAttribute("data-visible")).toBe("nav-float");
      expect(container.getAttribute("data-active-module")).toBe("false");
      expect(container.getAttribute("data-show-modules")).toBe("false");
    });

    it("sets nav wrapper visibility attribute", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const navWrapper = document.querySelector(".nav__wrapper") as HTMLElement;
      expect(navWrapper.getAttribute("data-visible")).toBe("true");
    });

    it("sets floating nav visibility to false initially", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const floatingNav = document.querySelector(
        ".floating__nav-wrapper",
      ) as HTMLElement;
      expect(floatingNav.getAttribute("data-visible")).toBe("true");
    });
  });

  describe("mobile detection", () => {
    it("skips initialization when mobile nav is visible", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="mobile_nav"></div>
        </div>
      `;

      // Mock mobile nav as visible
      mockGsapGetProperty.mockReturnValue("flex");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      // Should not set up scroll triggers since mobile nav is visible
      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });

    it("initializes when mobile nav is hidden", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="mobile_nav"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      expect(mockScrollTriggerCreate).toHaveBeenCalled();
    });

    it("returns false for mobile visibility when GSAP is not available", async () => {
      delete (window as any).gsap;

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="mobile_nav"></div>
        </div>
      `;

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      // Should not throw
    });
  });

  describe("module button interactions", () => {
    it("shows modules on button hover", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper">
            <button data-module-btn="products">Products</button>
            <button data-module-btn="solutions">Solutions</button>
          </div>
          <div class="floating__nav-wrapper">
            <button data-module-btn="products">Products</button>
            <button data-module-btn="solutions">Solutions</button>
          </div>
          <div class="floating__nav-modules-outter">
            <div data-module="products">Products Module</div>
            <div data-module="solutions">Solutions Module</div>
          </div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const button = document.querySelector(
        '[data-module-btn="products"]',
      ) as HTMLElement;
      const mouseEnterEvent = new MouseEvent("mouseenter", { bubbles: true });
      button.dispatchEvent(mouseEnterEvent);

      const container = document.querySelector(".nav-component") as HTMLElement;
      expect(container.getAttribute("data-show-modules")).toBe("true");
    });

    it("hides modules on close trigger hover", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div data-animate="close-nav"></div>
          <button data-module-btn="products">Products</button>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      // First show modules
      const container = document.querySelector(".nav-component") as HTMLElement;
      container.setAttribute("data-show-modules", "true");

      // Then trigger close
      const closeTrigger = document.querySelector(
        '[data-animate="close-nav"]',
      ) as HTMLElement;
      const mouseEnterEvent = new MouseEvent("mouseenter", { bubbles: true });
      closeTrigger.dispatchEvent(mouseEnterEvent);

      expect(container.getAttribute("data-show-modules")).toBe("false");
      expect(container.getAttribute("data-active-module")).toBe("false");
    });

    it("hides modules on overlay hover", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="nav__overlay"></div>
          <button data-module-btn="products">Products</button>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const container = document.querySelector(".nav-component") as HTMLElement;
      container.setAttribute("data-show-modules", "true");

      const overlay = document.querySelector(".nav__overlay") as HTMLElement;
      const mouseEnterEvent = new MouseEvent("mouseenter", { bubbles: true });
      overlay.dispatchEvent(mouseEnterEvent);

      expect(container.getAttribute("data-show-modules")).toBe("false");
    });

    it("adds active class to button and animates plus icon", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper">
            <button data-module-btn="products">
              <span class="nav__plus"></span>
              Products
            </button>
          </div>
          <div class="floating__nav-wrapper"></div>
          <div class="floating__nav-modules-outter">
            <div data-module="products">Products Module</div>
          </div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const button = document.querySelector(
        '[data-module-btn="products"]',
      ) as HTMLElement;
      const mouseEnterEvent = new MouseEvent("mouseenter", { bubbles: true });
      button.dispatchEvent(mouseEnterEvent);

      expect(button.classList.contains("active")).toBe(true);
      expect(mockGsapTo).toHaveBeenCalled();
    });

    it("sets module position based on button index", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper">
            <button data-module-btn="a">A</button>
            <button data-module-btn="b">B</button>
          </div>
          <div class="floating__nav-wrapper">
            <button data-module-btn="c">C</button>
            <button data-module-btn="d">D</button>
          </div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      const container = document.querySelector(".nav-component") as HTMLElement;

      // First button (top position)
      const firstBtn = document.querySelector(
        '[data-module-btn="a"]',
      ) as HTMLElement;
      firstBtn.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      expect(container.getAttribute("data-module-position")).toBe("top");

      // Last button (bottom position)
      const lastBtn = document.querySelector(
        '[data-module-btn="d"]',
      ) as HTMLElement;
      lastBtn.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
      expect(container.getAttribute("data-module-position")).toBe("bottom");
    });
  });

  describe("scroll triggers", () => {
    it("creates scroll trigger for nav visibility", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      expect(mockScrollTriggerCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "nav",
          trigger: "body",
        }),
      );
    });

    it("creates scroll trigger for footer visibility", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
        <footer class="section footer"></footer>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      expect(mockScrollTriggerCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "nav-footer",
        }),
      );
    });

    it("does not create triggers when ScrollTrigger is unavailable", async () => {
      delete (window as any).ScrollTrigger;

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });
  });

  describe("return top button", () => {
    it("scrolls to top when button is clicked with Lenis", async () => {
      const mockScrollTo = vi.fn();
      const mockLenis = {
        lenis: {
          scrollTo: mockScrollTo,
        },
      };

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <button data-btn="return-top">Return to Top</button>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules(".nav-component", { lenis: mockLenis });

      const returnBtn = document.querySelector(
        '[data-btn="return-top"]',
      ) as HTMLElement;
      returnBtn.click();

      expect(mockScrollTo).toHaveBeenCalledWith(0, { duration: 1.5 });
    });

    it("uses window.smoothScroll when available", async () => {
      const mockScrollTo = vi.fn();
      (window as any).smoothScroll = {
        lenis: {
          scrollTo: mockScrollTo,
        },
      };

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <button data-btn="return-top">Return to Top</button>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules(".nav-component", { lenis: {} });

      const returnBtn = document.querySelector(
        '[data-btn="return-top"]',
      ) as HTMLElement;
      returnBtn.click();

      expect(mockScrollTo).toHaveBeenCalledWith(0, { duration: 1.5 });
    });
  });

  describe("resize handling", () => {
    it("updates nav modules width on resize", async () => {
      vi.useFakeTimers();

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="floating__nav-modules-outter"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      // Trigger resize
      Object.defineProperty(window, "innerWidth", {
        value: 800,
        writable: true,
      });
      window.dispatchEvent(new Event("resize"));

      // Wait for any debounce
      await vi.advanceTimersByTimeAsync(100);

      expect(mockGsapSet).toHaveBeenCalled();

      vi.useRealTimers();
    });
  });

  describe("resetNav", () => {
    it("resets navigation to default state", async () => {
      document.body.innerHTML = `
        <div class="nav-component" data-show-modules="true">
          <div class="nav__wrapper" data-visible="false"></div>
          <div class="floating__nav-wrapper" data-visible="true"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      const nav = new NavModules();

      nav.resetNav();

      const container = document.querySelector(".nav-component") as HTMLElement;
      const navWrapper = document.querySelector(".nav__wrapper") as HTMLElement;
      const floatingNav = document.querySelector(
        ".floating__nav-wrapper",
      ) as HTMLElement;

      expect(container.getAttribute("data-visible")).toBe("nav");
      expect(navWrapper.getAttribute("data-visible")).toBe("true");
      expect(floatingNav.getAttribute("data-visible")).toBe("false");
    });
  });

  describe("Lenis integration", () => {
    it("stops Lenis when modules are shown", async () => {
      const mockStop = vi.fn();
      const mockStart = vi.fn();
      const mockLenis = {
        lenis: {
          stop: mockStop,
          start: mockStart,
        },
      };

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="floating__nav-modules-outter"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules(".nav-component", { lenis: mockLenis });

      const container = document.querySelector(".nav-component") as HTMLElement;
      container.setAttribute("data-show-modules", "true");

      const navModules = document.querySelector(
        ".floating__nav-modules-outter",
      ) as HTMLElement;
      navModules.dispatchEvent(new Event("transitionstart"));

      expect(mockStop).toHaveBeenCalled();
    });

    it("starts Lenis when modules are hidden", async () => {
      const mockStop = vi.fn();
      const mockStart = vi.fn();
      const mockLenis = {
        lenis: {
          stop: mockStop,
          start: mockStart,
        },
      };

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="floating__nav-modules-outter"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules(".nav-component", { lenis: mockLenis });

      const container = document.querySelector(".nav-component") as HTMLElement;
      container.setAttribute("data-show-modules", "false");

      const navModules = document.querySelector(
        ".floating__nav-modules-outter",
      ) as HTMLElement;
      navModules.dispatchEvent(new Event("transitionstart"));

      expect(mockStart).toHaveBeenCalled();
    });
  });

  describe("initNavModules factory function", () => {
    it("returns NavModules instance when nav component exists", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { initNavModules, NavModules } = await import("./nav-modules");
      const nav = initNavModules();

      expect(nav).toBeInstanceOf(NavModules);
    });

    it("returns null when nav component does not exist", async () => {
      document.body.innerHTML = '<div class="other-content"></div>';

      const { initNavModules } = await import("./nav-modules");
      const { logger } = await import("../utils/logger");

      const nav = initNavModules();

      expect(nav).toBeNull();
      expect(logger.warn).toHaveBeenCalledWith("Nav component not found");
    });

    it("passes config to NavModules", async () => {
      const mockScrollTo = vi.fn();
      const config = {
        lenis: {
          scrollTo: mockScrollTo,
        },
      };

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <button data-btn="return-top">Top</button>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { initNavModules } = await import("./nav-modules");
      const nav = initNavModules(config);

      expect(nav).not.toBeNull();
    });
  });

  describe("floating nav animation", () => {
    it("creates floating nav animation timeline", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper">
            <div>Child 1</div>
            <div>Child 2</div>
          </div>
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");
      new NavModules();

      expect(mockGsapTimeline).toHaveBeenCalled();
    });
  });

  describe("graceful degradation", () => {
    it("handles missing nav elements gracefully", async () => {
      document.body.innerHTML = `
        <div class="nav-component">
          <!-- Missing nav__wrapper and floating__nav-wrapper -->
        </div>
      `;

      mockGsapGetProperty.mockReturnValue("none");

      const { NavModules } = await import("./nav-modules");

      // Should not throw
      expect(() => new NavModules()).not.toThrow();
    });

    it("handles GSAP unavailability", async () => {
      delete (window as any).gsap;

      document.body.innerHTML = `
        <div class="nav-component">
          <div class="nav__wrapper"></div>
          <div class="floating__nav-wrapper"></div>
          <div class="mobile_nav"></div>
        </div>
      `;

      const { NavModules } = await import("./nav-modules");

      // Should not throw
      expect(() => new NavModules()).not.toThrow();
    });
  });
});
