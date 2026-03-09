// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import AwardsSection from "./AwardsSection.astro";

describe("AwardsSection", () => {
  it("renders awards section heading", async () => {
    const root = await renderAstro(AwardsSection);
    expect(getByText(root, "Industry Recognition and Awards")).toBeTruthy();
  });
});
