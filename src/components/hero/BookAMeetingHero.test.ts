// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getByText } from "@testing-library/dom";
import BookAMeetingHero from "./BookAMeetingHero.astro";

describe("BookAMeetingHero", () => {
  it("renders book a meeting hero heading", async () => {
    const root = await renderAstro(BookAMeetingHero);
    expect(
      getByText(root, "See How CoilShield Prevents Costly Coil Failures"),
    ).toBeTruthy();
  });
});
