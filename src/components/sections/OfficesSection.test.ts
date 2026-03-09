// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getAllByText, getByText } from "@testing-library/dom";
import OfficesSection from "./OfficesSection.astro";

describe("OfficesSection", () => {
  it("renders office list", async () => {
    const root = await renderAstro(OfficesSection);
    expect(getByText(root, "COILSHIELD GLOBALLY")).toBeTruthy();
    expect(getAllByText(root, "Bulgaria").length).toBeGreaterThan(0);
  });
});
