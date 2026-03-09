import { describe, expect, it } from "vitest";
import { getImageSizes, getImageSrcset, getOptimizedImagePath } from "./images";

describe("getImageSrcset", () => {
  it("builds a srcset string with default widths", () => {
    const srcset = getImageSrcset("/assets/images/hero.webp");
    expect(srcset).toContain("/assets/images/hero-p-500.webp 500w");
    expect(srcset).toContain("/assets/images/hero-p-1600.webp 1600w");
    expect(srcset).toContain("/assets/images/hero.webp 1800w");
  });

  it("builds a srcset string with custom widths", () => {
    const srcset = getImageSrcset("/assets/images/hero.jpg", [300, 900]);
    expect(srcset).toContain("/assets/images/hero-p-300.jpg 300w");
    expect(srcset).toContain("/assets/images/hero-p-900.jpg 900w");
    expect(srcset).toContain("/assets/images/hero.jpg 1100w");
  });
});

describe("getImageSizes", () => {
  it("returns a responsive sizes string", () => {
    const sizes = getImageSizes({
      mobile: "100vw",
      tablet: "90vw",
      desktop: "80vw",
      large: "1200px",
    });
    expect(sizes).toBe(
      "100vw, (min-width: 768px) 90vw, (min-width: 1024px) 80vw, (min-width: 1440px) 1200px",
    );
  });
});

describe("getOptimizedImagePath", () => {
  it("returns the same path when format matches", () => {
    expect(getOptimizedImagePath("/assets/images/hero.webp", "webp")).toBe(
      "/assets/images/hero.webp",
    );
  });

  it("replaces the extension when format differs", () => {
    expect(getOptimizedImagePath("/assets/images/hero.jpg", "webp")).toBe(
      "/assets/images/hero.webp",
    );
  });
});
