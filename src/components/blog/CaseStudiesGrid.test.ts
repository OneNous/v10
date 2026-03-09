// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import CaseStudiesGrid from "./CaseStudiesGrid.astro";

describe("CaseStudiesGrid", () => {
  it("renders case study cards", async () => {
    const root = await renderAstro(CaseStudiesGrid, {
      props: {
        subtitle: "Case Studies",
        heading: "Results",
        caseStudies: [
          {
            title: "Facility A",
            metric: "35%",
            metricLabel: "Reduction",
            logoSrc: "/assets/images/logo.svg",
            logoAlt: "Facility A logo",
            link: "/clients/facility-a",
          },
        ],
      },
    });
    expect(getByText(root, "Facility A")).toBeTruthy();
    expect(getByText(root, "35%")).toBeTruthy();
  });
});
