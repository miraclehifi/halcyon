import { defineConfig } from 'astro/config';

export default defineConfig({
  // 线上地址为 https://miraclehifi.github.io/halcyon/，开发与测试使用同一路径
  base: '/halcyon',
  // 输出 user.html 而不是 user/index.html，沿用旧站地址
  build: { format: 'file' },
});
