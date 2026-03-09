// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getAllByRole, getByText } from "@testing-library/dom";
import SplitHero from "./SplitHero.astro";

describe("SplitHero", () => {
  it("renders hero content and image", async () => {
    const root = await renderAstro(SplitHero, {
      props: {
        subtitle: "Split",
        title: "Split Hero",
        description: "Split hero description.",
        imageUrl: "/assets/images/split-hero.jpg",
        imageAlt: "Split hero image",
      },
    });
    expect(getByText(root, "Split")).toBeTruthy();
    expect(getByText(root, "Split Hero")).toBeTruthy();
    expect(getByText(root, "Split hero description.")).toBeTruthy();
    expect(
      getAllByRole(root, "img", { name: "Split hero image" }).length,
    ).toBeGreaterThan(0);
  });
});
