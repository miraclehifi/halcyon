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

test('T25 发布的页面带有模板的署名与许可链接', () => {
  const pages = { 'index.html': 'Ethereal', 'user.html': 'Astral' };
  for (const [file, template] of Object.entries(pages)) {
    const html = readFileSync(`dist/${file}`, 'utf8');
    expect(html).toContain(`${template} by HTML5 UP`);
    expect(html).toContain('https://creativecommons.org/licenses/by/3.0/');
  }
});

for (const path of ['./', 'user.html', 'user.html#work']) {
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

for (const path of ['./', 'user.html']) {
  test(`T24 ${path} 的本站地址都在 /halcyon/ 下且可访问`, async ({ page, request }) => {
    await page.goto(path);
    const urls = await page.evaluate(() => {
      const found = [...document.querySelectorAll('[href], [src], [srcset]')].flatMap((el) => [
        el.getAttribute('href'),
        el.getAttribute('src'),
        ...(el.getAttribute('srcset') ?? '').split(',').map((item) => item.trim().split(' ')[0]),
      ]);
      return found
        .filter((url) => url)
        .map((url) => new URL(url!, document.baseURI))
        .filter((url) => url.origin === window.location.origin)
        .map((url) => url.origin + url.pathname);
    });
    const unique = [...new Set(urls)];
    expect(unique.length).toBeGreaterThan(1);
    expect(unique.filter((url) => !new URL(url).pathname.startsWith('/halcyon/'))).toEqual([]);
    const statuses = await Promise.all(
      unique.map(async (url) => `${(await request.get(url)).status()} ${url}`),
    );
    expect(statuses.filter((status) => !status.startsWith('200 '))).toEqual([]);
  });
}

test('T26 页面内嵌的 http 站外内容改用 https 加载', async ({ page }) => {
  await page.goto('./');
  const request = page.waitForRequest((candidate) => candidate.url().includes('player.test'));
  await page.evaluate(() => {
    const frame = document.createElement('iframe');
    frame.src = 'http://player.test/';
    document.body.append(frame);
  });
  expect((await request).url()).toBe('https://player.test/');
});
