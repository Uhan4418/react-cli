import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright E2E 测试配置
 *
 * webServer 自动启动 dev server，测试结束后自动关闭。
 * 仅在 CI 环境中复用已有 server（通过 CI 环境变量判断）。
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  expect: { timeout: 5000 },

  /* 失败时自动重试（CI 环境） */
  retries: process.env.CI ? 2 : 0,

  /* 并行 worker 数 */
  workers: process.env.CI ? 2 : 1,

  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        /**
         * 本地开发: 使用系统 Chrome (channel: 'chrome')，无需下载 Playwright 浏览器
         * CI 环境: 使用 Playwright 内置 Chromium，由 CI job 通过 playwright install 安装
         */
        ...(process.env.CI ? {} : { channel: 'chrome' }),
      },
    },
  ],

  /** 自动启动 dev server */
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
