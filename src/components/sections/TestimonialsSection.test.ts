// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import TestimonialsSection from "./TestimonialsSection.astro";

describe("TestimonialsSection", () => {
  it("renders testimonial cards", async () => {
    const root = await renderAstro(TestimonialsSection, {
      props: {
        title: "What People Say",
        testimonials: [
          {
            text: "Excellent results.",
            name: "Alex",
            role: "Facility Manager",
            company: "Example Co",
            companyLogo: "/assets/images/logo.svg",
            profilePhoto: "/assets/images/profile.jpg",
          },
        ],
      },
    });
    expect(getByText(root, "What People Say")).toBeTruthy();
    expect(getByText(root, "Excellent results.")).toBeTruthy();
    expect(getByText(root, "Alex")).toBeTruthy();
  });
});
