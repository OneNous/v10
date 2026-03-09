// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getAllByText } from "@testing-library/dom";
import CorrosionTypesSection from "./CorrosionTypesSection.astro";

describe("CorrosionTypesSection", () => {
  it("renders corrosion type content", async () => {
    const root = await renderAstro(CorrosionTypesSection);
    expect(getAllByText(root, "Galvanic Corrosion").length).toBeGreaterThan(0);
  });
});
