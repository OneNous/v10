// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import AstroImage from "./AstroImage.astro";

describe("AstroImage", () => {
  it("renders a remote img when src is a string", async () => {
    const root = await renderAstro(AstroImage, {
      props: {
        src: "https://example.com/image.jpg",
        alt: "Remote image",
      },
    });
    const img = getByRole(root, "img", {
      name: "Remote image",
    }) as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.getAttribute("src")).toBe("https://example.com/image.jpg");
  });
});
