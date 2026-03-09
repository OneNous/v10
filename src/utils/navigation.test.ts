// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { copyText } from "./navigation";

describe("copyText", () => {
  it("copies current URL when clicked", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    document.body.innerHTML = `
      <button data-target="copy-text">Copy</button>
    `;

    copyText();
    document
      .querySelector<HTMLButtonElement>('[data-target="copy-text"]')
      ?.click();

    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });
});
