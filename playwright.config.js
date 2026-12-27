import { defineConfig, devices } from "@playwright/test";

const PORT = 3123;

// Chrome and Edge are the copies installed on this machine.
// Firefox and WebKit come from `npx playwright install firefox webkit`.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    // Rules, links and layout do not differ between engines enough to repeat them.
    ...[
      ["edge", { ...devices["Desktop Edge"], channel: "msedge" }],
      ["firefox", devices["Desktop Firefox"]],
      ["webkit", devices["Desktop Safari"]],
      ["android", { ...devices["Pixel 7"], channel: "chrome" }],
      ["iphone", devices["iPhone 14"]],
    ].map(([name, use]) => ({ name, use, testMatch: "journeys.spec.js" })),
  ],
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    env: { NEXT_PUBLIC_SITE_MODE: "demo" },
    timeout: 300_000,
    reuseExistingServer: false,
  },
});
