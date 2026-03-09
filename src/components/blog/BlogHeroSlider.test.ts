// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import BlogHeroSlider from "./BlogHeroSlider.astro";

describe("BlogHeroSlider", () => {
  it("renders featured posts", async () => {
    const root = await renderAstro(BlogHeroSlider, {
      props: {
        featuredPosts: [
          {
            slug: "post-1",
            title: "Post One",
            thumbnail: "/assets/images/post-1.jpg",
            primaryTag: "News",
            readTime: "5",
            publishDate: "Jan 1, 2025",
          },
        ],
      },
    });
    expect(getByText(root, "Insights & Trends")).toBeTruthy();
    expect(getByText(root, "Post One")).toBeTruthy();
  });
});
