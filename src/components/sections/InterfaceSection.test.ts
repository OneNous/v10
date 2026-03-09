// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import InterfaceSection from "./InterfaceSection.astro";

describe("InterfaceSection", () => {
  it("renders value proposition heading", async () => {
    const root = await renderAstro(InterfaceSection);
    expect(getByText(root, "The CoilShield Value Proposition")).toBeTruthy();
  });
});
