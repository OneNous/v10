// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import ManufacturerValidationSection from "./ManufacturerValidationSection.astro";

describe("ManufacturerValidationSection", () => {
  it("renders validation copy", async () => {
    const root = await renderAstro(ManufacturerValidationSection);
    expect(getByText(root, "Third-Party Validation")).toBeTruthy();
    expect(getByText(root, "Warranty Exclusions")).toBeTruthy();
  });
});
