// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import CTASection from "./CTASection.astro";

describe("CTASection", () => {
  it("renders CTA heading and link", async () => {
    const root = await renderAstro(CTASection);
    expect(getByText(root, "Prevention Beats Replacement.")).toBeTruthy();
    expect(getByRole(root, "link", { name: "Shop Systems" })).toBeTruthy();
  });
});
