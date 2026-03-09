// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getAllByText, getByText } from "@testing-library/dom";
import TimelineSection from "./TimelineSection.astro";

describe("TimelineSection", () => {
  it("renders timeline years and content", async () => {
    const root = await renderAstro(TimelineSection, {
      props: {
        startYear: "2000",
        endYear: "2020",
        items: [
          { year: "2000", content: "Launch" },
          { year: "2010", content: "Growth" },
        ],
      },
    });
    expect(getAllByText(root, "2000").length).toBeGreaterThan(0);
    expect(getAllByText(root, "2010").length).toBeGreaterThan(0);
    expect(getByText(root, "Launch")).toBeTruthy();
    expect(getByText(root, "Growth")).toBeTruthy();
  });
});
