import { test, expect } from "@playwright/test";

// User story tests run on chromium, mobile-chrome, and tablet for cross-device coverage
test.describe("User story flows", () => {
  test("browse products from home CTA", async ({ page, browserName }) => {
    const shouldRun = ["chromium", "mobile-chrome", "tablet"].includes(
      browserName,
    );
    test.skip(
      !shouldRun,
      "User story tests run on chromium, mobile-chrome, and tablet",
    );

    await page.goto("/");
    await page.getByRole("link", { name: "Browse Products" }).click();
    await expect(page).toHaveURL(/\/services/);
  });

  test("contact page has a contact form", async ({ page, browserName }) => {
    const shouldRun = ["chromium", "mobile-chrome", "tablet"].includes(
      browserName,
    );
    test.skip(
      !shouldRun,
      "User story tests run on chromium, mobile-chrome, and tablet",
    );

    await page.goto("/contact");
    await expect(page.locator("#wf-form-Contact-Form")).toBeVisible();
  });
});
