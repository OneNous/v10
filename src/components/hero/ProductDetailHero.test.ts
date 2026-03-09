// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByRole, getByText } from "@testing-library/dom";
import ProductDetailHero from "./ProductDetailHero.astro";

describe("ProductDetailHero", () => {
  it("renders product detail hero content", async () => {
    const root = await renderAstro(ProductDetailHero, {
      props: {
        backLink: "/products/ems",
        backLinkText: "Back",
        title: "Product Title",
        description: "Product description",
        desktopImage: "/assets/images/product.jpg",
        mobileImage: "/assets/images/product-mobile.jpg",
        imageAlt: "Product image",
      },
    });
    expect(getByRole(root, "link", { name: "Back" })).toBeTruthy();
    expect(getByText(root, "Product Title")).toBeTruthy();
    expect(getByText(root, "Product description")).toBeTruthy();
  });
});
