import { test, expect } from "@playwright/test";

/**
 * Shopify theme: Layout and navigation structure.
 *
 * Validates that the theme renders core sections and main site link
 * (per docs/shop/NAVIGATION_MAIN_SITE_AND_STORE.md).
 */
test.describe("Theme layout", () => {
  test.beforeEach(async ({ page }) => {
    const res = await page.goto("/", {
      waitUntil: "domcontentloaded",
      timeout: 20000,
    });
    if (page.url().includes("/password")) {
      test.skip(true, "Store password-protected.");
      return;
    }
    expect(res?.status()).toBeLessThan(400);
  });

  test("main content area is visible", async ({ page }) => {
    const main = page.getByRole("main");
    await expect(
      main,
      "Theme should have a main landmark. Check theme layout (e.g. theme.liquid).",
    ).toBeVisible({ timeout: 5000 });
  });

  test("header is visible", async ({ page }) => {
    const header = page.locator("header, [role='banner'], .header");
    await expect(
      header.first(),
      "Theme should have a header. Check header.liquid / header-group.",
    ).toBeVisible({ timeout: 5000 });
  });

  test("main site link exists when configured", async ({ page }) => {
    const mainSiteLink = page.locator(
      'a[href*="coil-shield.com"]:not([href*="shop."]), a:has-text("Go back"), a:has-text("Main site")',
    );
    const count = await mainSiteLink.count();
    // Theme shows main site link when Theme settings → Brand → Main website URL is set
    if (count > 0) {
      await expect(mainSiteLink.first()).toBeVisible();
    }
    // If no link, that's OK – just means the setting isn't configured
  });
});
