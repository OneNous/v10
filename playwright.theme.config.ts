import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright config for Shopify theme tests.
 * Runs against the live/preview store – no main site server needed.
 *
 * Run: npm run test:theme
 * Or: PUBLIC_SHOP_URL=https://your-store.com npm run test:theme
 */
const STORE_URL = (
  process.env.PUBLIC_SHOP_URL ||
  process.env.SHOP_STORE_URL ||
  "https://shop.coil-shield.com"
).replace(/\/$/, "");

export default defineConfig({
  testDir: "tests/shopify-theme",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: "list",
  outputDir: "test-results/theme",
  use: {
    baseURL: STORE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  timeout: 30_000,
  expect: { timeout: 10_000 },
});
