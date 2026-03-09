// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import OptimizedImage from "./OptimizedImage.astro";

describe("OptimizedImage", () => {
  it("renders an img with srcset and sizes", async () => {
    const root = await renderAstro(OptimizedImage, {
      props: {
        src: "/assets/images/hero.webp",
        alt: "Hero image",
        src2x: "/assets/images/hero@2x.webp",
        src3x: "/assets/images/hero@3x.webp",
      },
    });
    const img = getByRole(root, "img", {
      name: "Hero image",
    }) as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute("srcset")).toContain("2x");
    expect(img.getAttribute("sizes")).toContain("100vw");
  });
});
