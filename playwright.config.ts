import { defineConfig, devices } from '@playwright/test';

const port = 4329;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 6,
  forbidOnly: Boolean(process.env['CI']),
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${port}`,
    viewport: { width: 1440, height: 900 },
    screenshot: 'only-on-failure',
    // trace 快照会在鼠标动作之间插入停顿，使拖拽惯性用例失效
    trace: 'off',
  },
  webServer: {
    command: `npm run build && npm run preview -- --port ${port}`,
    port,
    reuseExistingServer: false,
    // 首次构建要生成全部 WebP，默认的 60 秒在 CI 上不够稳妥
    timeout: 180_000,
  },
});
