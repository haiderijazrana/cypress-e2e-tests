import { defineConfig } from 'cypress';

export default defineConfig({
  allowCypressEnv: false,
  e2e: {
    baseUrl: 'https://www.demoblaze.com',
    defaultCommandTimeout: 15000,
    retries: process.env.CI ? 1 : 0,
  },
});
