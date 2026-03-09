// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import Logo from "./Logo.astro";

describe("Logo", () => {
  it("renders a labeled logo SVG and brand text", async () => {
    const root = await renderAstro(Logo, {
      props: { size: 48 },
    });
    expect(getByRole(root, "img", { name: "CoilShield logo" })).toBeTruthy();
    expect(getByText(root, "CoilShield")).toBeTruthy();
  });
});
