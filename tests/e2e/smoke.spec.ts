import { test, expect } from "@playwright/test";

const smokeRoutes = [
  "/",
  "/about",
  "/contact",
  "/shop",
  "/solutions/sacrificial-anode",
];

// Smoke tests run on ALL browsers to ensure critical routes work everywhere
test.describe("Smoke tests", () => {
  for (const route of smokeRoutes) {
    test(`critical route loads: ${route}`, async ({ page }) => {
      const response = await page.goto(route, {
        waitUntil: "domcontentloaded",
      });
      expect(response, `No response for ${route}`).not.toBeNull();
      expect(response?.status(), `Bad status for ${route}`).toBeLessThan(400);
      // /shop is a redirect-only page with no main content
      if (route !== "/shop") {
        await expect(page.getByRole("main")).toBeVisible();
      } else {
        await expect(page.locator("body")).toBeVisible();
      }
    });
  }

  test("shop page loads", async ({ page }) => {
    const response = await page.goto("/shop", {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status(), "Bad status for shop").toBeLessThan(400);
    // Shop either shows redirect fallback (body with link) or redirects to store
    await expect(page.locator("body")).toBeVisible({ timeout: 5000 });
  });
});
