import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './api-tests',
  outputDir: './test-results/api',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report-api', open: 'never' }]],
  use: { baseURL: process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com' },
});
