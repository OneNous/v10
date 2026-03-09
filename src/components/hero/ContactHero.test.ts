// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import ContactHero from "./ContactHero.astro";

describe("ContactHero", () => {
  it("renders contact hero heading", async () => {
    const root = await renderAstro(ContactHero);
    expect(
      getByText(root, "Protect Your HVAC Investment with CoilShield"),
    ).toBeTruthy();
  });
});
