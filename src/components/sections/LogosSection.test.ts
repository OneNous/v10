// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import LogosSection from "./LogosSection.astro";

describe("LogosSection", () => {
  it("renders client logo cards", async () => {
    const root = await renderAstro(LogosSection);
    const cards = root.querySelectorAll(".client__card");
    expect(cards.length).toBeGreaterThan(0);
  });
});
