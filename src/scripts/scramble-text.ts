/**
 * Text Scramble Animation
 * Implements text scrambling effect on hover for buttons and links
 */

import { BREAKPOINT_QUERIES } from "@constants/breakpoints";

const DAMPING = 14;
const DELAY = 2;
const ANIMATION_RUNNING_ATTR = "data-animation-running";
const TARGET_SELECTORS = ".button__text, .button_dropdown, .subtitle";

function* shuffle(word: string): Generator<string, void, unknown> {
  const abc = "abcdefghijklmnopqrstuvwxyz";
  const w = [...word];
  const steps = (w.length + 1) * DAMPING;

  for (let step = 0; step < steps; step++) {
    for (let k = 0; k < w.length; k++) {
      if (step >= steps - w.length * DAMPING + k * DAMPING) {
        w[k] = word[k];
      } else {
        w[k] = abc[Math.floor(Math.random() * abc.length)];
      }
    }
    yield w.join("");
  }
}

async function delay(n: number): Promise<void> {
  return new Promise((r) => setTimeout(r, n));
}

async function animate(el: HTMLElement): Promise<void> {
  if (el.getAttribute(ANIMATION_RUNNING_ATTR) === "true") return;
  el.setAttribute(ANIMATION_RUNNING_ATTR, "true");

  // Find matching child elements based on the predefined selectors
  const targets = el.querySelectorAll<HTMLElement>(TARGET_SELECTORS);
  if (!targets.length) {
    el.setAttribute(ANIMATION_RUNNING_ATTR, "false");
    return; // Exit if no targets are found
  }

  // Scramble each target element
  for (const target of Array.from(targets)) {
    const word = target.textContent || "";
    for (const w of shuffle(word)) {
      target.textContent = w;
      await delay(DELAY);
    }
    target.textContent = word;
  }

  el.setAttribute(ANIMATION_RUNNING_ATTR, "false");
}

export function initScrambleText(
  container: Document | HTMLElement = document,
): void {
  // Media query check for desktop screens
  const isDesktop = window.matchMedia(BREAKPOINT_QUERIES.desktop).matches;

  if (!isDesktop) {
    return; // Only run on desktop
  }

  // Attach event listeners to elements with scramble attributes
  // Support both [data-scramble] and [scramble] attributes
  const scrambleElements = container.querySelectorAll<HTMLElement>(
    '[data-scramble="true"], [scramble="true"], [data-scramble], [scramble]',
  );

  scrambleElements.forEach((el) => {
    // Check if element should animate on hover
    const shouldAnimate =
      el.getAttribute("data-scramble") === "true" ||
      el.getAttribute("scramble") === "true" ||
      el.hasAttribute("data-scramble") ||
      el.hasAttribute("scramble");

    if (shouldAnimate) {
      el.addEventListener("mouseenter", () => animate(el));
    }
  });
}

// Auto-initialize on DOMContentLoaded if this script is loaded directly
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initScrambleText();
    });
  } else {
    // DOM already loaded
    initScrambleText();
  }
}
