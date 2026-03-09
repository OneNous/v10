// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import CaseStudyHero from "./CaseStudyHero.astro";

describe("CaseStudyHero", () => {
  it("renders case study hero details", async () => {
    const root = await renderAstro(CaseStudyHero, {
      props: {
        backLink: "/case-studies",
        backLinkText: "Back",
        title: "Case Study",
        readTime: "6",
        publishDate: "Jan 1, 2025",
        logoImage: "/assets/images/logo.svg",
        logoAlt: "Client logo",
      },
    });
    expect(getByRole(root, "link", { name: "Back" })).toBeTruthy();
    expect(getByText(root, "Case Study")).toBeTruthy();
  });
});
