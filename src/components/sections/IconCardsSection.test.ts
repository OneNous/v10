// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import IconCardsSection from "./IconCardsSection.astro";

describe("IconCardsSection", () => {
  it("renders icon cards content", async () => {
    const root = await renderAstro(IconCardsSection, {
      props: {
        heading: "Why Choose CoilShield",
        description: "Key reasons to choose CoilShield.",
        iconCardItems: [
          {
            iconSrc: "/assets/images/icons/icon.svg",
            heading: "Fast install",
            description: "Install in minutes.",
          },
          {
            iconSrc: "/assets/images/icons/icon-2.svg",
            heading: "Long protection",
            description: "Protects for years.",
          },
        ],
      },
    });
    expect(getByText(root, "Why Choose CoilShield")).toBeTruthy();
    expect(getByText(root, "Fast install")).toBeTruthy();
    expect(getByText(root, "Long protection")).toBeTruthy();
  });
});
