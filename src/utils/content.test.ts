// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { updateTagCounts } from "./content";

describe("updateTagCounts", () => {
  it("updates tag count text based on blog tags", () => {
    document.body.innerHTML = `
      <div class="resources__list-item">
        <span class="blog-tag">Tag 1</span>
        <span class="blog-tag">Tag 2</span>
        <span class="blog-tag">Tag 3</span>
        <span class="tag-count"></span>
      </div>
    `;

    updateTagCounts();

    const tagCount = document.querySelector(".tag-count");
    expect(tagCount?.textContent).toBe("2");
  });

  it("handles missing tag count element", () => {
    document.body.innerHTML = `
      <div class="resources__list-item">
        <span class="blog-tag">Tag 1</span>
        <span class="blog-tag">Tag 2</span>
      </div>
    `;

    expect(() => updateTagCounts()).not.toThrow();
  });
});
