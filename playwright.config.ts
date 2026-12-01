import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "line",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "npm run dev",
    // Tests use sample listings by default. To test against the database, set
    // E2E_LISTINGS_SOURCE=supabase in your terminal first (see README or notes).
    env: { LISTINGS_SOURCE: process.env.E2E_LISTINGS_SOURCE ?? "sample" },
    url: "http://localhost:3000",
    // Always start a fresh server so the setting above is guaranteed to apply.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});