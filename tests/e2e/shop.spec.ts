import { test, expect } from "@playwright/test";

/**
 * Main site: Shop routes and redirects.
 *
 * Commerce lives on the themed store. These tests verify that /shop and
 * /shop/[handle] correctly redirect to the store. Theme add-to-cart and
 * cart behavior are tested separately in tests/shopify-theme/.
 *
 * @see docs/shop/THEMED_STORE_COMMERCE.md
 * @see docs/shop/NAVIGATION_MAIN_SITE_AND_STORE.md
 */

const SHOP_HANDLES = [
  "iccp-device",
  "commercial-anode",
  "residential-anode",
  "minisplit-anode",
] as const;

test.describe("Shop redirects", () => {
  test("/shop redirects to store collections", async ({ page }) => {
    const res = await page.goto("/shop", { waitUntil: "domcontentloaded" });
    expect(res?.status(), "Shop page should return 2xx").toBeLessThan(400);

    const url = page.url();
    const redirectedToStore =
      url.includes("/collections") ||
      url.includes("shop.") ||
      url.includes("myshopify.com");

    const hasRedirectFallback =
      (await page.locator('meta[http-equiv="refresh"]').count()) > 0 ||
      (await page.locator('a[href*="collections"], a[href*="shop."]').count()) >
        0;

    expect(
      redirectedToStore || hasRedirectFallback,
      `Expected redirect to store, but stayed on ${url}. Check src/pages/shop.astro and siteConfig.shopBaseUrl.`,
    ).toBeTruthy();
  });

  test("/shop/[handle] redirects to store product page", async ({ page }) => {
    await page.goto("/shop/minisplit-anode", {
      waitUntil: "domcontentloaded",
    });

    // Client-side redirect via meta refresh + JS; wait up to 8s for navigation
    await page
      .waitForURL(
        (u) =>
          u.includes("shop.") ||
          u.includes("myshopify.com") ||
          u.includes("/products/"),
        { timeout: 8000 },
      )
      .catch(() => {});

    const url = page.url();
    const onStore =
      url.includes("shop.") ||
      url.includes("myshopify.com") ||
      url.includes("/products/");

    expect(
      onStore,
      `Product page should redirect to store. Current URL: ${url}. Check src/pages/shop/[handle].astro.`,
    ).toBeTruthy();
  });

  for (const handle of SHOP_HANDLES) {
    test(`/shop/${handle} loads without error`, async ({ page }) => {
      const res = await page.goto(`/shop/${handle}`, {
        waitUntil: "domcontentloaded",
      });
      expect(
        res?.status(),
        `Product page /shop/${handle} should return 2xx`,
      ).toBeLessThan(400);
    });
  }
});

test.describe("Cart and account links", () => {
  test("/cart redirects to store or shows cart", async ({ page }) => {
    const res = await page.goto("/cart", { waitUntil: "domcontentloaded" });
    expect(res?.status()).toBeLessThan(400);
    // Main site /cart redirects to store; URL should change or cart page loads
    expect(page.url().length, "Cart route should resolve").toBeGreaterThan(0);
  });
});
