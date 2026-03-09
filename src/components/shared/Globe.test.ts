// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import Globe from "./Globe.astro";

describe("Globe", () => {
  it("renders the world map and location labels", async () => {
    const root = await renderAstro(Globe);
    expect(
      getByRole(root, "img", {
        name: "World map showing CoilShield office locations",
      }),
    ).toBeTruthy();
    expect(getByText(root, "Bulgaria")).toBeTruthy();
  });
});
