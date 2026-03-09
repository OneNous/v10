// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { preventer, resetHubSpot } from "./forms";

describe("forms utilities", () => {
  it("resetHubSpot does not throw when no forms are present", () => {
    global.fetch = vi.fn().mockResolvedValue({
      json: async () => [],
    } as Response);

    expect(() => resetHubSpot()).not.toThrow();
  });

  it("preventer does not throw when honeypot is missing", () => {
    expect(() => preventer()).not.toThrow();
  });
});
