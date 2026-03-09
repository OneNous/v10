// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import Nav from "./Nav.astro";

describe("Nav", () => {
  it("renders a navigation landmark", async () => {
    const root = await renderAstro(Nav);
    expect(getByRole(root, "navigation")).toBeTruthy();
  });
});
