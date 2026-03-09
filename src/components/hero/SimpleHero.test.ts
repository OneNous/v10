// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText, getByRole } from "@testing-library/dom";
import SimpleHero from "./SimpleHero.astro";

describe("SimpleHero", () => {
  it("renders title, subtitle, description, and image", async () => {
    const root = await renderAstro(SimpleHero, {
      props: {
        subtitle: "Subtitle",
        title: "Hero Title",
        description: "Hero description copy.",
        imageUrl: "/assets/images/hero.jpg",
        imageAlt: "Hero image",
      },
    });
    expect(getByText(root, "Subtitle")).toBeTruthy();
    expect(getByText(root, "Hero Title")).toBeTruthy();
    expect(getByText(root, "Hero description copy.")).toBeTruthy();
    expect(getByRole(root, "img", { name: "Hero image" })).toBeTruthy();
  });
});
