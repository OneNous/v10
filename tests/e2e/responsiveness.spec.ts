import { test, expect } from "@playwright/test";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

const routes = ["/", "/contact", "/services"];

// Responsive tests only run on chromium (viewport testing doesn't need multiple browsers)
test.describe("Responsive layout", () => {
  for (const viewport of viewports) {
    for (const route of routes) {
      test(`${route} renders without horizontal overflow on ${viewport.name}`, async ({
        page,
        browserName,
      }) => {
        // Run on chromium, mobile-chrome, and tablet for comprehensive coverage
        const shouldRun = ["chromium", "mobile-chrome", "tablet"].includes(
          browserName,
        );
        test.skip(
          !shouldRun,
          "Responsive tests run on chromium, mobile-chrome, and tablet",
        );

        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        await page.goto(route, { waitUntil: "domcontentloaded" });

        const hasOverflow = await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth > window.innerWidth + 1;
        });

        expect(
          hasOverflow,
          `Overflow detected on ${route} (${viewport.name})`,
        ).toBeFalsy();
      });
    }
  }

  test("design tokens are present on home page", async ({
    page,
    browserName,
  }) => {
    // Run on chromium, mobile-chrome, and tablet
    const shouldRun = ["chromium", "mobile-chrome", "tablet"].includes(
      browserName,
    );
    test.skip(
      !shouldRun,
      "Design token test runs on chromium, mobile-chrome, and tablet",
    );

    await page.goto("/", { waitUntil: "domcontentloaded" });
    const backgroundToken = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue(
        "--color--background",
      ),
    );
    expect(backgroundToken.trim().length).toBeGreaterThan(0);
  });
});
