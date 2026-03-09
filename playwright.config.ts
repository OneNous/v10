import { defineConfig, devices } from "@playwright/test";

// Determine which projects to run based on environment
const isCI = !!process.env.CI;
const isFullTest = process.env.FULL_TEST === "true";

// Base projects - run comprehensive tests on desktop, mobile, and tablet
const baseProjects = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "mobile-chrome", use: { ...devices["Pixel 7"] } },
  { name: "tablet", use: { ...devices["iPad (gen 7)"] } },
];

// Additional browser projects - only for smoke tests and critical paths
const additionalProjects = [
  { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  { name: "webkit", use: { ...devices["Desktop Safari"] } },
  { name: "mobile-safari", use: { ...devices["iPhone 14"] } },
];

// In CI or when FULL_TEST=true, run all browsers
// Otherwise, only run chromium for comprehensive tests
const projects =
  isCI || isFullTest ? [...baseProjects, ...additionalProjects] : baseProjects;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: "http://127.0.0.1:4321",
    trace: "on-first-retry",
  },
  projects,
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4321",
    url: "http://127.0.0.1:4321",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
