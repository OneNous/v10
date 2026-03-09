// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText, queryByText } from "@testing-library/dom";
import SectionHeader from "./SectionHeader.astro";

describe("SectionHeader", () => {
  it("renders subtitle, heading, and description", async () => {
    const root = await renderAstro(SectionHeader, {
      props: {
        subtitle: "Overview",
        heading: "Why CoilShield",
        description: "Short description text.",
      },
    });
    expect(getByText(root, "Overview")).toBeTruthy();
    expect(getByText(root, "Why CoilShield")).toBeTruthy();
    expect(getByText(root, "Short description text.")).toBeTruthy();
  });

  it("hides subtitle when configured", async () => {
    const root = await renderAstro(SectionHeader, {
      props: {
        subtitle: "Hidden",
        heading: "Title",
        showSubtitle: false,
      },
    });
    expect(queryByText(root, "Hidden")).toBeNull();
    expect(getByText(root, "Title")).toBeTruthy();
  });
});
