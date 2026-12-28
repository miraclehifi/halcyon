import { expect, test } from './fixtures';

test('B12 从首页进入个人页', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: '个人页' }).click();
  await expect(page).toHaveURL(/\/halcyon\/user\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halcyon');
});

test('B13 切换面板并可用后退返回', async ({ page }) => {
  await page.goto('user.html');
  const home = page.locator('#home');
  const work = page.locator('#work');
  await expect(home).toBeVisible();
  await expect(work).toBeHidden();

  await page.getByRole('navigation').getByRole('link', { name: 'Work' }).click();
  await expect(work).toBeVisible();
  await expect(home).toBeHidden();
  await expect(page).toHaveURL(/#work$/);
  await expect(work.getByRole('img')).toHaveCount(12);

  await page.goBack();
  await expect(home).toBeVisible();
  await expect(work).toBeHidden();
});

test('B13 快速连续切换后停在最后一次选择', async ({ page }) => {
  await page.goto('user.html');
  const nav = page.getByRole('navigation');
  await nav.getByRole('link', { name: 'Work' }).click();
  await nav.getByRole('link', { name: 'Home' }).click();
  await page.waitForTimeout(1000);
  await expect(page.locator('#home')).toBeVisible();
  await expect(page.locator('#work')).toBeHidden();
  await expect(page.locator('#main')).not.toHaveAttribute('style', /height/);
});

test('B14 直接打开 #work', async ({ page }) => {
  await page.goto('user.html#work');
  await expect(page.locator('#work')).toBeVisible();
  await expect(page.locator('#home')).toBeHidden();
});
