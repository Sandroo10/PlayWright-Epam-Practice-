import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'module-2.feature',
  steps: ['steps/**/*.steps.js', 'fixtures/toolshop.fixtures.js'],
  tags: '@automated',
  outputDir: '.features-gen',
});

const browserOptions = {
  baseURL: 'https://practicesoftwaretesting.com/',
  headless: true,
  testIdAttribute: 'data-test',
  trace: 'retain-on-failure',
};

export default defineConfig({
  testDir,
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
