// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import BlogContentSection from "./BlogContentSection.astro";

describe("BlogContentSection", () => {
  it("renders provided HTML content", async () => {
    const root = await renderAstro(BlogContentSection, {
      props: { content: "<p>Blog body</p>" },
    });
    expect(getByText(root, "Blog body")).toBeTruthy();
  });
});
