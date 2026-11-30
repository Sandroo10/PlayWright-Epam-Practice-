import { defineConfig, devices } from '@playwright/test';

const browserOptions = {
  baseURL: 'https://practicesoftwaretesting.com/',
  headless: true,
  testIdAttribute: 'data-test',
  trace: 'retain-on-failure',
};

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  workers: 2,
  retries: 1,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], ...browserOptions, channel: 'chrome' } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...browserOptions } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], ...browserOptions } },
  ],
});
