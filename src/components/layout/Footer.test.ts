// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import Footer from "./Footer.astro";

describe("Footer", () => {
  it("renders a contentinfo landmark", async () => {
    const root = await renderAstro(Footer);
    expect(getByRole(root, "contentinfo")).toBeTruthy();
  });
});
