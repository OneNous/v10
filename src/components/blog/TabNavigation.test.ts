// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole } from "@testing-library/dom";
import TabNavigation from "./TabNavigation.astro";

describe("TabNavigation", () => {
  it("renders tabs and highlights active tab", async () => {
    const root = await renderAstro(TabNavigation, {
      props: {
        tabs: [
          { label: "Overview", href: "/overview", isActive: true },
          { label: "Details", href: "/details" },
        ],
      },
    });
    const activeLink = getByRole(root, "link", { name: "Overview" });
    expect(activeLink.className).toContain("w--current");
  });
});
