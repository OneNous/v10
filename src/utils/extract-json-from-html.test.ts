import { describe, it, expect } from "vitest";
import {
  extractJsonFromHtml,
  extractLdJsonFromHtml,
  extractAppJsonFromHtml,
} from "./extract-json-from-html";

describe("extractJsonFromHtml", () => {
  it("extracts application/ld+json script content", () => {
    const html = `
      <html><body>
        <script type="application/ld+json">
          {"@context":"https://schema.org","@type":"Product","name":"Test"}
        </script>
      </body></html>
    `;
    const { blocks, parseErrors } = extractJsonFromHtml(html);
    expect(parseErrors).toHaveLength(0);
    expect(blocks).toHaveLength(1);
    expect(blocks[0].type).toBe("application/ld+json");
    expect((blocks[0].data as { "@type": string; name: string }).name).toBe(
      "Test",
    );
  });

  it("extracts application/json script content", () => {
    const html = `
      <script type="application/json" id="product-json">
        {"id":123,"title":"Poster"}
      </script>
    `;
    const { blocks } = extractJsonFromHtml(html);
    expect(blocks).toHaveLength(1);
    expect(blocks[0].type).toBe("application/json");
    expect(blocks[0].id).toBe("product-json");
    expect((blocks[0].data as { id: number; title: string }).title).toBe(
      "Poster",
    );
  });

  it("returns parse errors for invalid JSON", () => {
    const html = `
      <script type="application/ld+json">
        { invalid json
      </script>
    `;
    const { blocks, parseErrors } = extractJsonFromHtml(html);
    expect(blocks).toHaveLength(0);
    expect(parseErrors).toHaveLength(1);
    expect(parseErrors[0].snippet).toContain("invalid");
  });

  it("extracts multiple ld+json blocks", () => {
    const html = `
      <script type="application/ld+json">{"@type":"Product"}</script>
      <script type="application/ld+json">{"@type":"ItemList","numberOfItems":2}</script>
    `;
    const arr = extractLdJsonFromHtml(html);
    expect(arr).toHaveLength(2);
    expect((arr[0] as { "@type": string })["@type"]).toBe("Product");
    expect(
      (arr[1] as { "@type": string; numberOfItems: number }).numberOfItems,
    ).toBe(2);
  });

  it("extractAppJsonFromHtml returns only application/json blocks", () => {
    const html = `
      <script type="application/ld+json">{"a":1}</script>
      <script type="application/json" id="meta">{"b":2}</script>
    `;
    const appOnly = extractAppJsonFromHtml(html);
    expect(appOnly).toHaveLength(1);
    expect(appOnly[0].id).toBe("meta");
    expect((appOnly[0].data as { b: number }).b).toBe(2);
  });
});
