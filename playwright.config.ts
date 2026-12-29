import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: false,
  workers: 1,
  use: { baseURL: "http://127.0.0.1:10000", headless: true },
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "npm start",
    url: "http://127.0.0.1:10000/api/health/",
    reuseExistingServer: true,
    env: { PORT: "10000" },
    timeout: 60000,
  },
});
