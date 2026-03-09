// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as loader from "./scriptLoader";

describe("scriptLoader", () => {
  it("resolves when a script is already present", async () => {
    const script = document.createElement("script");
    script.src = "https://example.com/script.js";
    document.head.appendChild(script);

    await expect(
      loader.loadScript("https://example.com/script.js"),
    ).resolves.toBeUndefined();
  });

  it("loads a script and resolves on load", async () => {
    const promise = loader.loadScript("https://example.com/new-script.js");
    const added = document.querySelector(
      'script[src="https://example.com/new-script.js"]',
    ) as HTMLScriptElement;
    expect(added).toBeTruthy();
    added.onload?.(new Event("load"));
    await expect(promise).resolves.toBeUndefined();
  });

  it("loads scripts in sequence", async () => {
    const appendSpy = vi
      .spyOn(document.head, "appendChild")
      .mockImplementation((node: Node) => {
        const script = node as HTMLScriptElement;
        if (script.tagName === "SCRIPT") {
          script.onload?.(new Event("load"));
        }
        return node;
      });

    await loader.loadScripts([
      "https://example.com/a.js",
      "https://example.com/b.js",
    ]);
    expect(appendSpy).toHaveBeenCalledTimes(2);
    appendSpy.mockRestore();
  });

  it("loads scripts in parallel", async () => {
    const appendSpy = vi
      .spyOn(document.head, "appendChild")
      .mockImplementation((node: Node) => {
        const script = node as HTMLScriptElement;
        if (script.tagName === "SCRIPT") {
          script.onload?.(new Event("load"));
        }
        return node;
      });

    await loader.loadScriptsParallel([
      "https://example.com/c.js",
      "https://example.com/d.js",
    ]);
    expect(appendSpy).toHaveBeenCalledTimes(2);
    appendSpy.mockRestore();
  });

  it("detects global variables", () => {
    (window as any).__loaded = true;
    expect(loader.isScriptLoaded("__loaded")).toBe(true);
  });

  it("waits for a global variable", async () => {
    setTimeout(() => {
      (window as any).__waitLoaded = true;
    }, 10);
    await expect(
      loader.waitForScript("__waitLoaded", 500, 5),
    ).resolves.toBeUndefined();
  });
});
