// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import BlogListingSection from "./BlogListingSection.astro";

describe("BlogListingSection", () => {
  it("renders listing headline and post titles", async () => {
    const root = await renderAstro(BlogListingSection, {
      props: {
        posts: [
          {
            slug: "post-1",
            title: "Post One",
            thumbnail: "/assets/images/post-1.jpg",
            primaryTag: "News",
            additionalTags: 1,
            readTime: "5 min",
            publishDate: "Jan 1, 2025",
          },
        ],
      },
    });
    expect(getByText(root, "All Articles")).toBeTruthy();
    expect(getByText(root, "Post One")).toBeTruthy();
  });
});
