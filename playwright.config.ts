import { defineConfig, devices } from "@playwright/test";

const puerto = 3100;
const urlBase = `http://127.0.0.1:${puerto}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: urlBase,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "movil-360",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 360, height: 740 },
      },
    },
    {
      name: "escritorio",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: {
    command: `npm run dev -- --hostname 127.0.0.1 --port ${puerto}`,
    url: urlBase,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
