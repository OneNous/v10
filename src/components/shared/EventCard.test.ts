// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import EventCard from "./EventCard.astro";

describe("EventCard", () => {
  it("renders event details", async () => {
    const root = await renderAstro(EventCard, {
      props: {
        title: "HVAC Summit",
        date: "May 10",
        location: "Dallas, TX",
        description: "Join us at the summit.",
        link: "/events/hvac-summit",
      },
    });
    expect(getByText(root, "HVAC Summit")).toBeTruthy();
    expect(getByText(root, "Dallas, TX")).toBeTruthy();
  });
});
