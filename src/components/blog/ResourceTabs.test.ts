// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import ResourceTabs from "./ResourceTabs.astro";

describe("ResourceTabs", () => {
  it("marks the current tab as active", async () => {
    const root = await renderAstro(ResourceTabs, {
      props: { currentTab: "blog" },
    });
    const blogLink = getByRole(root, "link", { name: "Blog" });
    expect(blogLink.className).toContain("w--current");
  });
});
