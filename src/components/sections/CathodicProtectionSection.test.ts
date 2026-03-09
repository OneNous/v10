// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import CathodicProtectionSection from "./CathodicProtectionSection.astro";

describe("CathodicProtectionSection", () => {
  it("renders the section heading and content", async () => {
    const root = await renderAstro(CathodicProtectionSection);
    expect(
      getByText(root, "The Science That Stops Corrosion Cold"),
    ).toBeTruthy();
    expect(getByText(root, "200 Years of")).toBeTruthy();
  });
});
