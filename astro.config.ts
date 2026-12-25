import { defineConfig } from 'astro/config';

export default defineConfig({
  // 输出 user.html 而不是 user/index.html，沿用旧站地址
  build: { format: 'file' },
});
