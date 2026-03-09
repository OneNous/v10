// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import Hero from "./Hero.astro";

describe("Hero", () => {
  it("renders main hero content and CTAs", async () => {
    const root = await renderAstro(Hero);
    expect(
      getByText(root, "Protect Your HVAC Coils from Corrosion"),
    ).toBeTruthy();
    expect(getByRole(root, "link", { name: "Browse Products" })).toBeTruthy();
    expect(
      getByRole(root, "link", { name: "Learn How It Works" }),
    ).toBeTruthy();
  });
});
