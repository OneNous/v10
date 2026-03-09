// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderAstro } from "@/test/renderAstro";
import { getAllByRole, getByText } from "@testing-library/dom";
import PartnerLogosSection from "./PartnerLogosSection.astro";

describe("PartnerLogosSection", () => {
  it("renders partner logos and copy", async () => {
    const root = await renderAstro(PartnerLogosSection, {
      props: {
        heading: "Trusted Partners",
        description: "Partners we work with.",
        partnerLogos: [
          { logoSrc: "/assets/images/logo.svg", logoAlt: "Partner logo" },
        ],
      },
    });
    expect(getByText(root, "Trusted Partners")).toBeTruthy();
    expect(
      getAllByRole(root, "img", { name: "Partner logo" }).length,
    ).toBeGreaterThan(0);
  });
});
