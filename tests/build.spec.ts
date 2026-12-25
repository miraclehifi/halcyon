import { readdirSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { expect, test } from './fixtures';

const files = () => readdirSync('dist', { recursive: true, encoding: 'utf8' });

test('T15 构建产物不含旧依赖与小说文件', () => {
  expect(files().filter((file) => extname(file) === '.pdf')).toEqual([]);
  const text = files()
    .filter((file) => ['.html', '.js', '.css'].includes(extname(file)))
    .map((file) => readFileSync(`dist/${file}`, 'utf8'))
    .join('\n');
  expect(text).not.toMatch(/jquery/i);
  expect(text).not.toContain('localStorage');
});

for (const path of ['/', '/user.html', '/user.html#work']) {
  test(`T15 ${path} 没有失败的本站请求或脚本错误`, async ({ page }) => {
    const problems: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    page.on('pageerror', (error) => problems.push(error.message));
    await page.goto(path);
    for (const image of await page.locator('img[src]:visible').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
    expect(problems).toEqual([]);
  });
}
