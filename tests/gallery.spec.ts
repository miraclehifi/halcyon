import { expect, scrollLeft, test } from './fixtures';

test('B09 点击作品显示大图', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: '樱花枝' }).click();
  const image = page.getByRole('dialog').getByRole('img');
  await expect(image).toBeVisible();
  await expect(image).toHaveAccessibleName('樱花枝');
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
    .toBeGreaterThan(1000);
});

test('B10 Esc 或点击关闭弹层，焦点回到作品', async ({ page }) => {
  await page.goto('./');
  const artwork = page.getByRole('link', { name: '樱花枝' });
  const dialog = page.locator('dialog');

  await artwork.click();
  await expect(dialog).toBeVisible();
  const before = await scrollLeft(page);
  await page.keyboard.press('ArrowRight');
  expect(await scrollLeft(page)).toBe(before);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(artwork).toBeFocused();

  await artwork.press('Enter');
  await expect(dialog).toBeVisible();
  await dialog.click({ position: { x: 200, y: 400 } });
  await expect(dialog).toBeHidden();
});

test.describe('未启用 JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('B11 作品链接直接指向图片', async ({ page, request }) => {
    await page.goto('./');
    const links = await page.locator('.gallery a').all();
    expect(links).toHaveLength(18);
    for (const link of links) {
      const response = await request.get((await link.getAttribute('href'))!);
      expect(response.headers()['content-type']).toContain('image/');
    }
  });
});
