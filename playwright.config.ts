import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 3,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: process.env.TEST_URL || 'http://localhost:3000', trace: 'retain-on-failure' },
  webServer: process.env.TEST_URL ? undefined : { command: 'npm run preview', url: 'http://localhost:3000', reuseExistingServer: true },
});
