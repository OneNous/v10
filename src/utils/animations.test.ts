// @vitest-environment jsdom
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

/**
 * Animation Utilities Tests
 *
 * Tests cover:
 * - QA Accordion functionality
 * - Button tap animations
 * - Slide open/close animations
 * - Mobile bounce effects
 * - Talent count scroll animations
 * - Graph animations
 * - Key insights animations
 * - Graceful degradation when GSAP is unavailable
 */

// Mock GSAP and ScrollTrigger
const mockGsapTo = vi
  .fn()
  .mockReturnValue({ then: vi.fn((cb: Function) => cb()) });
const mockGsapSet = vi.fn();
const mockGsapFromTo = vi.fn();
const mockGsapTimeline = vi.fn(() => ({
  to: vi.fn().mockReturnThis(),
  set: vi.fn().mockReturnThis(),
  fromTo: vi.fn().mockReturnThis(),
}));
const mockGsapGetProperty = vi.fn();

const mockScrollTriggerCreate = vi.fn();

const mockCustomEaseCreate = vi.fn().mockReturnValue("custom-ease");

describe("animation utilities", () => {
  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = "";

    // Setup GSAP mocks on window
    (window as any).gsap = {
      to: mockGsapTo,
      set: mockGsapSet,
      fromTo: mockGsapFromTo,
      timeline: mockGsapTimeline,
      getProperty: mockGsapGetProperty,
    };

    (window as any).ScrollTrigger = {
      create: mockScrollTriggerCreate,
    };

    (window as any).CustomEase = {
      create: mockCustomEaseCreate,
    };

    vi.resetModules();
  });

  afterEach(() => {
    vi.clearAllMocks();
    delete (window as any).gsap;
    delete (window as any).ScrollTrigger;
    delete (window as any).CustomEase;
  });

  describe("qa (accordion)", () => {
    it("sets up click handlers on qa cards", async () => {
      document.body.innerHTML = `
        <div class="qa_card">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <div class="qa__icon-holder"></div>
            <div class="qa__bg"></div>
          </div>
          <div class="is__qa-hidden"></div>
        </div>
      `;

      const { qa } = await import("./animations");
      qa();

      const card = document.querySelector(".qa_card_btn") as HTMLElement;
      expect(card).not.toBeNull();

      // Simulate click to open
      card.click();

      expect(mockGsapTo).toHaveBeenCalled();
      expect(card.getAttribute("aria-expanded")).toBe("true");
    });

    it("toggles accordion open and closed", async () => {
      document.body.innerHTML = `
        <div class="qa_card">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <div class="qa__icon-holder"></div>
            <div class="qa__bg"></div>
          </div>
          <div class="is__qa-hidden"></div>
        </div>
      `;

      const { qa } = await import("./animations");
      qa();

      const card = document.querySelector(".qa_card_btn") as HTMLElement;

      // First click - open
      card.click();
      expect(card.getAttribute("aria-expanded")).toBe("true");

      // Second click - close
      card.click();
      expect(card.getAttribute("aria-expanded")).toBe("false");
    });

    it("does nothing when GSAP is not available", async () => {
      delete (window as any).gsap;

      document.body.innerHTML = `
        <div class="qa_card">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <div class="qa__icon-holder"></div>
            <div class="qa__bg"></div>
          </div>
          <div class="is__qa-hidden"></div>
        </div>
      `;

      const { qa } = await import("./animations");
      qa();

      // Should not throw
      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("does nothing when no qa cards exist", async () => {
      document.body.innerHTML = '<div class="other-content"></div>';

      const { qa } = await import("./animations");
      qa();

      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("skips cards with missing required elements", async () => {
      document.body.innerHTML = `
        <div class="qa_card">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <!-- Missing other required elements -->
          </div>
        </div>
      `;

      const { qa } = await import("./animations");
      qa();

      const card = document.querySelector(".qa_card_btn") as HTMLElement;
      card.click();

      // Should not call gsap.to because elements are missing
      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("uses fallback ease when CustomEase is not available", async () => {
      delete (window as any).CustomEase;

      document.body.innerHTML = `
        <div class="qa_card">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <div class="qa__icon-holder"></div>
            <div class="qa__bg"></div>
          </div>
          <div class="is__qa-hidden"></div>
        </div>
      `;

      const { qa } = await import("./animations");
      qa();

      const card = document.querySelector(".qa_card_btn") as HTMLElement;
      card.click();

      // Should still work with fallback ease
      expect(mockGsapTo).toHaveBeenCalled();
    });

    it("accepts custom container parameter", async () => {
      document.body.innerHTML = `
        <div id="container">
          <div class="qa_card">
            <div class="qa_card_btn">
              <div class="qa__hider"></div>
              <div class="qa__icon-holder"></div>
              <div class="qa__bg"></div>
            </div>
            <div class="is__qa-hidden"></div>
          </div>
        </div>
        <div class="qa_card" id="outside">
          <div class="qa_card_btn">
            <div class="qa__hider"></div>
            <div class="qa__icon-holder"></div>
            <div class="qa__bg"></div>
          </div>
          <div class="is__qa-hidden"></div>
        </div>
      `;

      const { qa } = await import("./animations");
      const container = document.getElementById("container") as HTMLElement;
      qa(container);

      // Click card inside container
      const insideCard = container.querySelector(".qa_card_btn") as HTMLElement;
      insideCard.click();
      expect(insideCard.getAttribute("aria-expanded")).toBe("true");

      // Card outside container should not be initialized
      const outsideBtn = document
        .getElementById("outside")
        ?.querySelector(".qa_card_btn") as HTMLElement;
      expect(outsideBtn?.getAttribute("aria-expanded")).toBeNull();
    });
  });

  describe("buttonTap", () => {
    it("animates button on click", async () => {
      document.body.innerHTML = `
        <div class="slider-main__button-rel">
          <div class="arrow__bg"></div>
        </div>
      `;

      const { buttonTap } = await import("./animations");
      buttonTap();

      const button = document.querySelector(
        ".slider-main__button-rel",
      ) as HTMLElement;
      button.click();

      expect(mockGsapTo).toHaveBeenCalled();
    });

    it("does nothing when GSAP is not available", async () => {
      delete (window as any).gsap;

      document.body.innerHTML = `
        <div class="slider-main__button-rel">
          <div class="arrow__bg"></div>
        </div>
      `;

      const { buttonTap } = await import("./animations");
      buttonTap();

      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("does nothing when no buttons exist", async () => {
      document.body.innerHTML = '<div class="other-content"></div>';

      const { buttonTap } = await import("./animations");
      buttonTap();

      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("handles missing arrow__bg element", async () => {
      document.body.innerHTML = `
        <div class="slider-main__button-rel">
          <!-- Missing arrow__bg -->
        </div>
      `;

      const { buttonTap } = await import("./animations");
      buttonTap();

      const button = document.querySelector(
        ".slider-main__button-rel",
      ) as HTMLElement;
      button.click();

      // Should not throw, should not animate
      expect(mockGsapTo).not.toHaveBeenCalled();
    });
  });

  describe("openSlide", () => {
    it("sets up slide toggle functionality", async () => {
      (window as any).gsap.getProperty = vi.fn().mockReturnValue("none");

      document.body.innerHTML = `
        <div class="slide-scale">
          <div class="slider__overlay-outter" style="display: none;"></div>
          <div class="team__question-icon"></div>
          <div class="flex__team-slide"></div>
          <div class="bio__hider"></div>
          <div class="award__outter"></div>
        </div>
      `;

      const { openSlide } = await import("./animations");
      openSlide();

      const slide = document.querySelector(".slide-scale") as HTMLElement;
      slide.click();

      expect(mockGsapTimeline).toHaveBeenCalled();
    });

    it("does nothing when GSAP or CustomEase is not available", async () => {
      delete (window as any).CustomEase;

      document.body.innerHTML = `
        <div class="slide-scale">
          <div class="slider__overlay-outter"></div>
          <div class="team__question-icon"></div>
          <div class="flex__team-slide"></div>
          <div class="bio__hider"></div>
          <div class="award__outter"></div>
        </div>
      `;

      const { openSlide } = await import("./animations");
      openSlide();

      expect(mockGsapTimeline).not.toHaveBeenCalled();
    });

    it("skips slides with missing elements", async () => {
      document.body.innerHTML = `
        <div class="slide-scale">
          <div class="slider__overlay-outter"></div>
          <!-- Missing other required elements -->
        </div>
      `;

      const { openSlide } = await import("./animations");
      openSlide();

      const slide = document.querySelector(".slide-scale") as HTMLElement;
      slide.click();

      expect(mockGsapTimeline).not.toHaveBeenCalled();
    });
  });

  describe("mobileBounce", () => {
    it("only activates on mobile viewport", async () => {
      // Mock mobile viewport
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: vi.fn().mockImplementation((query: string) => ({
          matches: query.includes("max-width: 767px"),
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        })),
      });

      document.body.innerHTML = `
        <div class="button_main">
          <div class="arrow-wrap"></div>
        </div>
      `;

      const { mobileBounce } = await import("./animations");
      mobileBounce();

      const button = document.querySelector(".button_main") as HTMLElement;
      button.click();

      expect(mockGsapTo).toHaveBeenCalled();
    });

    it("does nothing on desktop viewport", async () => {
      // Mock desktop viewport
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: vi.fn().mockImplementation((query: string) => ({
          matches: false,
          media: query,
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        })),
      });

      document.body.innerHTML = `
        <div class="button_main">
          <div class="arrow-wrap"></div>
        </div>
      `;

      const { mobileBounce } = await import("./animations");
      mobileBounce();

      const button = document.querySelector(".button_main") as HTMLElement;
      button.click();

      expect(mockGsapTo).not.toHaveBeenCalled();
    });

    it("does nothing when GSAP is not available", async () => {
      delete (window as any).gsap;

      Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: vi.fn().mockImplementation(() => ({
          matches: true,
          media: "",
          onchange: null,
          addListener: vi.fn(),
          removeListener: vi.fn(),
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          dispatchEvent: vi.fn(),
        })),
      });

      document.body.innerHTML = `
        <div class="button_main">
          <div class="arrow-wrap"></div>
        </div>
      `;

      const { mobileBounce } = await import("./animations");
      mobileBounce();

      expect(mockGsapTo).not.toHaveBeenCalled();
    });
  });

  describe("talentCount", () => {
    it("sets up scroll triggers for talent count animation", async () => {
      mockGsapGetProperty.mockReturnValue("768");

      document.body.innerHTML = `
        <div class="expanding__wrapper"></div>
        <div class="talent__counter-track"></div>
        <div class="talent__year-track"></div>
        <div class="flex-talent-count">
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </div>
        <div class="team-subtitle-hide"></div>
      `;

      const { talentCount } = await import("./animations");
      talentCount();

      expect(mockGsapSet).toHaveBeenCalled();
      expect(mockScrollTriggerCreate).toHaveBeenCalled();
    });

    it("does nothing when GSAP or ScrollTrigger is not available", async () => {
      delete (window as any).ScrollTrigger;

      document.body.innerHTML = `
        <div class="expanding__wrapper"></div>
        <div class="talent__counter-track"></div>
        <div class="talent__year-track"></div>
        <div class="flex-talent-count">
          <div>Item 1</div>
        </div>
        <div class="team-subtitle-hide"></div>
      `;

      const { talentCount } = await import("./animations");
      talentCount();

      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });

    it("does nothing when required elements are missing", async () => {
      document.body.innerHTML = `
        <div class="expanding__wrapper"></div>
        <!-- Missing other required elements -->
      `;

      const { talentCount } = await import("./animations");
      talentCount();

      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });

    it("handles resize events", async () => {
      vi.useFakeTimers();
      mockGsapGetProperty.mockReturnValue("768");

      document.body.innerHTML = `
        <div class="expanding__wrapper"></div>
        <div class="talent__counter-track"></div>
        <div class="talent__year-track"></div>
        <div class="flex-talent-count">
          <div>Item 1</div>
        </div>
        <div class="team-subtitle-hide"></div>
      `;

      const { talentCount } = await import("./animations");
      talentCount();

      // Trigger resize
      window.dispatchEvent(new Event("resize"));

      // Wait for debounce
      await vi.advanceTimersByTimeAsync(200);

      // ScrollTrigger should be recreated
      expect(mockScrollTriggerCreate).toHaveBeenCalled();

      vi.useRealTimers();
    });
  });

  describe("graph", () => {
    it("animates graph pillars on scroll", async () => {
      document.body.innerHTML = `
        <div class="revolution__wrapper">
          <div class="pillar-inner"></div>
          <div class="revolution__metric"></div>
        </div>
      `;

      const { graph } = await import("./animations");
      graph();

      expect(mockGsapFromTo).toHaveBeenCalled();
      expect(mockGsapTo).toHaveBeenCalled();
    });

    it("does nothing when GSAP or ScrollTrigger is not available", async () => {
      delete (window as any).ScrollTrigger;

      document.body.innerHTML = `
        <div class="revolution__wrapper">
          <div class="pillar-inner"></div>
        </div>
      `;

      const { graph } = await import("./animations");
      graph();

      expect(mockGsapFromTo).not.toHaveBeenCalled();
    });

    it("handles missing elements gracefully", async () => {
      document.body.innerHTML = '<div class="other-content"></div>';

      const { graph } = await import("./animations");
      graph();

      // Should not throw
      expect(mockGsapFromTo).not.toHaveBeenCalled();
    });
  });

  describe("keyInsights", () => {
    it("sets up scroll triggers for insight cards", async () => {
      document.body.innerHTML = `
        <div class="insights-card">
          <div class="key__graph"></div>
          <div class="key__number__wrap"></div>
          <div class="key__number"></div>
          <div class="key__arrow-wrap"></div>
          <div class="key__more-info"></div>
          <div class="key__close-wrap"></div>
          <div class="key__description"></div>
          <div class="key__description-text"></div>
          <div class="key_metric"></div>
        </div>
      `;

      const { keyInsights } = await import("./animations");
      keyInsights();

      expect(mockScrollTriggerCreate).toHaveBeenCalled();
    });

    it("opens description on mobile when more info is clicked", async () => {
      // Mock mobile viewport
      Object.defineProperty(window, "innerWidth", {
        value: 500,
        writable: true,
      });

      document.body.innerHTML = `
        <div class="insights-card">
          <div class="key__graph"></div>
          <div class="key__number__wrap"></div>
          <div class="key__number"></div>
          <div class="key__arrow-wrap"></div>
          <div class="key__more-info"></div>
          <div class="key__close-wrap"></div>
          <div class="key__description"></div>
          <div class="key__description-text"></div>
          <div class="key_metric"></div>
        </div>
      `;

      const { keyInsights } = await import("./animations");
      keyInsights();

      const moreInfoBtn = document.querySelector(
        ".key__more-info",
      ) as HTMLElement;
      moreInfoBtn.click();

      expect(mockGsapSet).toHaveBeenCalled();
      expect(mockGsapTimeline).toHaveBeenCalled();
    });

    it("closes description on mobile when close is clicked", async () => {
      Object.defineProperty(window, "innerWidth", {
        value: 500,
        writable: true,
      });

      document.body.innerHTML = `
        <div class="insights-card">
          <div class="key__graph"></div>
          <div class="key__number__wrap"></div>
          <div class="key__number"></div>
          <div class="key__arrow-wrap"></div>
          <div class="key__more-info"></div>
          <div class="key__close-wrap"></div>
          <div class="key__description"></div>
          <div class="key__description-text"></div>
          <div class="key_metric"></div>
        </div>
      `;

      const { keyInsights } = await import("./animations");
      keyInsights();

      // First open
      const moreInfoBtn = document.querySelector(
        ".key__more-info",
      ) as HTMLElement;
      moreInfoBtn.click();

      // Then close
      const closeBtn = document.querySelector(
        ".key__close-wrap",
      ) as HTMLElement;
      closeBtn.click();

      expect(mockGsapTimeline).toHaveBeenCalled();
    });

    it("does nothing when GSAP or ScrollTrigger is not available", async () => {
      delete (window as any).ScrollTrigger;

      document.body.innerHTML = `
        <div class="insights-card">
          <div class="key__graph"></div>
        </div>
      `;

      const { keyInsights } = await import("./animations");
      keyInsights();

      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });

    it("does nothing with null container", async () => {
      const { keyInsights } = await import("./animations");
      keyInsights(null as any);

      expect(mockScrollTriggerCreate).not.toHaveBeenCalled();
    });
  });

  describe("integration", () => {
    it("all functions handle empty document gracefully", async () => {
      document.body.innerHTML = "";

      const {
        qa,
        buttonTap,
        openSlide,
        mobileBounce,
        talentCount,
        graph,
        keyInsights,
      } = await import("./animations");

      // None should throw
      expect(() => qa()).not.toThrow();
      expect(() => buttonTap()).not.toThrow();
      expect(() => openSlide()).not.toThrow();
      expect(() => mobileBounce()).not.toThrow();
      expect(() => talentCount()).not.toThrow();
      expect(() => graph()).not.toThrow();
      expect(() => keyInsights()).not.toThrow();
    });

    it("all functions work without GSAP", async () => {
      delete (window as any).gsap;
      delete (window as any).ScrollTrigger;
      delete (window as any).CustomEase;

      document.body.innerHTML = `
        <div class="qa_card"><div class="qa_card_btn"><div class="qa__hider"></div></div></div>
        <div class="slider-main__button-rel"></div>
        <div class="slide-scale"></div>
        <div class="button_main"></div>
        <div class="expanding__wrapper"></div>
        <div class="revolution__wrapper"></div>
        <div class="insights-card"></div>
      `;

      const {
        qa,
        buttonTap,
        openSlide,
        mobileBounce,
        talentCount,
        graph,
        keyInsights,
      } = await import("./animations");

      // None should throw
      expect(() => qa()).not.toThrow();
      expect(() => buttonTap()).not.toThrow();
      expect(() => openSlide()).not.toThrow();
      expect(() => mobileBounce()).not.toThrow();
      expect(() => talentCount()).not.toThrow();
      expect(() => graph()).not.toThrow();
      expect(() => keyInsights()).not.toThrow();
    });
  });
});
