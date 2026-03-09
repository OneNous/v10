// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import EventCardGrid from "./EventCardGrid.astro";

describe("EventCardGrid", () => {
  it("renders event cards with titles and descriptions", async () => {
    const root = await renderAstro(EventCardGrid, {
      props: {
        events: [
          {
            title: "HVAC Expo",
            description: "Meet the team and see CoilShield demos.",
            date: "June 10",
            location: "Houston, TX",
            link: "/events/hvac-expo",
          },
        ],
      },
    });
    expect(getByText(root, "HVAC Expo")).toBeTruthy();
    expect(
      getByText(root, "Meet the team and see CoilShield demos."),
    ).toBeTruthy();
    expect(getByText(root, "June 10")).toBeTruthy();
    expect(getByText(root, "Houston, TX")).toBeTruthy();
  });
});
