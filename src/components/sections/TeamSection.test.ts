// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import TeamSection from "./TeamSection.astro";

describe("TeamSection", () => {
  it("renders team members and header", async () => {
    const root = await renderAstro(TeamSection, {
      props: {
        subtitle: "Our Team",
        title: "Meet the Team",
        description: "The people behind CoilShield.",
        members: [
          {
            name: "Jordan",
            role: "Founder",
            bio: "Leads product strategy.",
            imageUrl: "/assets/images/team.jpg",
          },
        ],
      },
    });
    expect(getByText(root, "Our Team")).toBeTruthy();
    expect(getByText(root, "Jordan")).toBeTruthy();
  });
});
