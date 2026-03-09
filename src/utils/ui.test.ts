// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { tooltip } from "./ui";

describe("ui utilities", () => {
  it("tooltip does not throw without gsap", () => {
    expect(() => tooltip()).not.toThrow();
  });
});
