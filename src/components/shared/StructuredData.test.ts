// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import StructuredData from "./StructuredData.astro";

describe("StructuredData", () => {
  it("renders JSON-LD for Organization by default", async () => {
    const root = await renderAstro(StructuredData);
    const script = root.querySelector('script[type="application/ld+json"]');
    expect(script).toBeTruthy();

    const data = JSON.parse(script?.textContent || "{}");
    expect(data["@type"]).toBe("Organization");
    expect(data["@context"]).toBe("https://schema.org");
  });

  it("renders JSON-LD with custom type", async () => {
    const root = await renderAstro(StructuredData, {
      props: { type: "WebSite" },
    });
    const script = root.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script?.textContent || "{}");
    expect(data["@type"]).toBe("WebSite");
  });
});
