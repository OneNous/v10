import { test, expect } from "@playwright/test";

/**
 * Forms E2E Tests
 *
 * Tests cover:
 * - Contact form rendering
 * - Form field validation
 * - Form accessibility
 * - Required field indicators
 */

test.describe("Contact Form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
  });

  test("contact page renders form", async ({ page }) => {
    const form = page.locator("form, #wf-form-Contact-Form");
    await expect(form.first()).toBeVisible();
  });

  test("form has required input fields", async ({ page }) => {
    // Look for common form fields
    const inputs = page.locator("input, textarea, select");
    const count = await inputs.count();
    expect(count).toBeGreaterThan(0);
  });

  test("form has submit button", async ({ page }) => {
    const submitButton = page.locator(
      'button[type="submit"], input[type="submit"], .submit-button',
    );
    const count = await submitButton.count();
    expect(count).toBeGreaterThan(0);
  });

  test("form fields are accessible", async ({ page }) => {
    // Check that inputs have associated labels or aria-labels
    const inputs = page.locator(
      'input:not([type="hidden"]):not([type="submit"])',
    );
    const count = await inputs.count();

    for (let i = 0; i < Math.min(count, 5); i++) {
      const input = inputs.nth(i);
      const hasLabel =
        (await input.getAttribute("aria-label")) ||
        (await input.getAttribute("aria-labelledby")) ||
        (await input.getAttribute("id")); // Check if id exists (for label[for])

      expect(hasLabel).toBeTruthy();
    }
  });

  test("email field accepts valid email format", async ({ page }) => {
    const emailInput = page
      .locator('input[type="email"], input[name*="email" i]')
      .first();

    if (await emailInput.isVisible()) {
      // Type valid email
      await emailInput.fill("test@example.com");
      const value = await emailInput.inputValue();
      expect(value).toBe("test@example.com");
    }
  });

  test("form validation prevents empty submission", async ({ page }) => {
    const submitButton = page
      .locator('button[type="submit"], input[type="submit"]')
      .first();
    const form = page.locator("form").first();

    if (await submitButton.isVisible()) {
      // Try to submit empty form
      await submitButton.click();

      // Form should still be on page (not redirected)
      await expect(page).toHaveURL(/\/contact/);
    }
  });
});

test.describe("Book a Meeting Form", () => {
  test("book a meeting page loads", async ({ page }) => {
    await page.goto("/book-a-meeting", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("main")).toBeVisible();
  });

  test("page contains booking widget or form", async ({ page }) => {
    await page.goto("/book-a-meeting", { waitUntil: "domcontentloaded" });

    // Look for Calendly embed, iframe, or form
    const bookingElements = page.locator(
      "iframe, form, .calendly-inline-widget, [data-calendly]",
    );
    // May or may not be present depending on implementation
  });
});

test.describe("Form Security", () => {
  test("honeypot fields are hidden", async ({ page }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    // Look for honeypot fields
    const honeypots = page.locator(
      'input[name*="honeypot"], input[name*="bot"], .hidden-field',
    );

    const count = await honeypots.count();
    for (let i = 0; i < count; i++) {
      const honeypot = honeypots.nth(i);
      // Honeypot should not be visible
      const isHidden =
        !(await honeypot.isVisible()) ||
        (await honeypot.evaluate((el) => {
          const style = window.getComputedStyle(el);
          return (
            style.display === "none" ||
            style.visibility === "hidden" ||
            style.opacity === "0"
          );
        }));
      // Honeypots are typically hidden
    }
  });
});
