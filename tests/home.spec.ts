import type { Locator } from '@playwright/test';
import {
  expect,
  maxScrollLeft,
  recordedFrames,
  recordFrames,
  scrollLeft,
  settledScrollLeft,
  test,
  zoom,
} from './fixtures';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('B01 首页依次展示 7 个面板且没有表单', async ({ page }) => {
  await expect(page.locator('.panel')).toHaveCount(7);
  await expect(page.locator('.panel h1, .panel h2')).toHaveText([
    /Hello, my name\s*is Halcyon/,
    /音乐 & 绘画/,
    'Some Cloud Music',
    'literature',
    '绘画作品墙',
    '摄影作品墙',
    'Novel',
  ]);
  await expect(page.locator('form')).toHaveCount(0);
});

test('B02 键盘横向滚动', async ({ page }) => {
  const press = async (key: string, expected: number) => {
    await page.keyboard.press(key);
    await expect.poll(() => scrollLeft(page)).toBe(expected);
  };
  await press('ArrowRight', 50);
  await press('PageDown', 50 + 1440 - 100);
  await press('PageUp', 50);
  await press('End', await maxScrollLeft(page));
  await press('Home', 0);
});

test('B02 滑行途中继续按键，位移累加', async ({ page }) => {
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollLeft(page)).toBe(200);
});

test('B02 焦点在链接上时空格仍滚动，带修饰键的组合键不拦截', async ({ page }) => {
  await page.getByRole('link', { name: 'Next' }).focus();
  await page.keyboard.press('Space');
  await expect.poll(() => scrollLeft(page)).toBe(1340);
  await page.keyboard.press('Control+ArrowRight');
  expect(await settledScrollLeft(page)).toBe(1340);
});

test('B03 滚轮转为横向滚动，单次不超过 150', async ({ page }) => {
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 120);
  await expect.poll(() => scrollLeft(page)).toBe(120);
  await page.mouse.wheel(0, 1000);
  await expect.poll(() => scrollLeft(page)).toBe(270);
  await page.mouse.wheel(0, -1000);
  await expect.poll(() => scrollLeft(page)).toBe(120);
});

test('B03 滚轮滚动经过中间位置，平滑到达目标', async ({ page }) => {
  await recordFrames(page);
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 120);
  await expect.poll(() => scrollLeft(page)).toBe(120);
  const positions = (await recordedFrames(page)).map(({ left }) => left);
  expect(positions).toEqual([...positions].sort((a, b) => a - b));
  expect(new Set(positions).size).toBeGreaterThan(2);
});

test('B03 小于一像素的滚动量能够累积，斜向滑动取主方向', async ({ page }) => {
  const swipe = (deltaX: number, deltaY: number) =>
    page.evaluate(
      async ([deltaX, deltaY]) => {
        for (let i = 0; i < 40; i++) {
          document.body.dispatchEvent(new WheelEvent('wheel', { deltaX, deltaY, cancelable: true }));
          if (i % 4 === 0) await new Promise(requestAnimationFrame);
        }
      },
      [deltaX, deltaY] as const,
    );
  await swipe(0, 10);
  await expect.poll(() => scrollLeft(page)).toBe(400);
  await swipe(0, -0.5);
  await expect.poll(() => scrollLeft(page)).toBe(380);
  await swipe(-1, 10);
  await expect.poll(() => scrollLeft(page)).toBe(780);
});

test('B03 缓慢滚动时每次不足一像素也能前进', async ({ page }) => {
  await page.evaluate(async () => {
    for (let i = 0; i < 40; i++) {
      document.body.dispatchEvent(new WheelEvent('wheel', { deltaY: 0.3, cancelable: true }));
      // 等这次滑行结束，再发下一次
      for (let n = 0; n < 3; n++) await new Promise(requestAnimationFrame);
    }
  });
  await expect.poll(() => scrollLeft(page)).toBe(12);
});

test('B04 拖拽滚动，松手后有惯性且不触发点击', async ({ page }) => {
  await page.locator('#paint').evaluate((el) => window.scrollTo(el.getBoundingClientRect().left, 0));
  const start = await scrollLeft(page);
  await page.mouse.move(1000, 450);
  await page.mouse.down();
  await page.mouse.move(700, 450, { steps: 10 });
  await page.mouse.up();
  expect(await settledScrollLeft(page)).toBeGreaterThan(start + 300);
  await expect(page.locator('dialog')).toBeHidden();
});

test('B04 停住后再松手没有惯性', async ({ page }) => {
  await page.mouse.move(1000, 450);
  await page.mouse.down();
  await page.mouse.move(700, 450, { steps: 10 });
  await page.waitForTimeout(100);
  await page.mouse.up();
  expect(await settledScrollLeft(page)).toBe(300);
});

test('B05 悬停边缘时持续滚动，移开后停止', async ({ page }) => {
  await page.mouse.move(700, 450);
  await page.mouse.move(1430, 450);
  await expect.poll(() => scrollLeft(page)).toBeGreaterThan(100);
  await page.mouse.move(700, 450);
  const stopped = await settledScrollLeft(page);
  await page.waitForTimeout(200);
  expect(await scrollLeft(page)).toBe(stopped);
});

test('B05 移出边缘不打断键盘发起的滑行', async ({ page }) => {
  await page.mouse.move(1430, 450);
  await page.keyboard.press('End');
  await page.mouse.move(1200, 450);
  expect(await settledScrollLeft(page)).toBe(await maxScrollLeft(page));
});

test('B06 锚点链接滚动到目标面板', async ({ page }) => {
  await page.getByRole('link', { name: 'Next' }).click();
  // 点击时入场动画可能仍在播放，轮询到动画与滚动都结束
  await expect
    .poll(() =>
      page.locator('#first').evaluate((panel) => {
        const { left, width } = panel.getBoundingClientRect();
        return Math.abs(left + width / 2 - window.innerWidth / 2);
      }),
    )
    .toBeLessThan(2);
});

test('B07 窄屏改为纵向排列且无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const tops = await page
    .locator('.panel')
    .evaluateAll((panels) => panels.map((panel) => panel.getBoundingClientRect().top));
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
  expect(new Set(tops).size).toBe(7);
  expect(await maxScrollLeft(page)).toBe(0);
  expect(await zoom(page)).toBe(1);
  await expect(page.locator('.minimap')).toBeHidden();

  await page.mouse.move(195, 400);
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
});

test('B15 离开起点时拉远到原尺寸，回到起点时恢复', async ({ page }) => {
  const initial = await zoom(page);
  expect(initial).toBeGreaterThan(1.2);
  const range = await maxScrollLeft(page);

  await recordFrames(page);
  await page.keyboard.press('PageDown');
  await expect.poll(() => scrollLeft(page)).toBe(1340);
  const zooms = (await recordedFrames(page)).map(({ zoom }) => zoom);
  expect(zooms).toEqual([...zooms].sort((a, b) => b - a));
  expect(new Set(zooms).size).toBeGreaterThan(2);
  expect(await zoom(page)).toBe(1);
  expect(await maxScrollLeft(page)).toBe(range);

  await page.keyboard.press('Home');
  await expect.poll(() => zoom(page)).toBe(initial);
});

const isFocusVisible = (link: Locator) =>
  link.evaluate((el) => {
    const { left, right } = el.getBoundingClientRect();
    return document.activeElement === el && left >= 0 && right <= window.innerWidth;
  });

test('B16 从起点聚焦任一链接，链接都在视口内', async ({ page }) => {
  const links = await page.locator('#wrapper a').all();
  expect(links.length).toBeGreaterThan(20);
  for (const link of links) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => zoom(page)).toBeGreaterThan(1);
    await link.focus();
    await expect.poll(() => isFocusVisible(link)).toBe(true);
  }
});

test('B16 滑行途中按 Tab，滑行让位于焦点', async ({ page }) => {
  const links = page.locator('#wrapper a');
  await links.nth(5).focus();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 150);
  await expect.poll(() => scrollLeft(page)).toBeGreaterThan(0);
  await page.keyboard.press('Tab');
  await settledScrollLeft(page);
  expect(await isFocusVisible(links.nth(6))).toBe(true);
});

test('B17 小地图标出视口位置', async ({ page }) => {
  const gaps = () =>
    page.locator('.minimap').evaluate((map) => {
      const outer = map.getBoundingClientRect();
      const inner = map.querySelector('.view')!.getBoundingClientRect();
      return { left: inner.left - outer.left, right: outer.right - inner.right };
    });
  let { left, right } = await gaps();
  expect(left).toBeCloseTo(0, 0);
  expect(right).toBeGreaterThan(100);

  await page.keyboard.press('End');
  await expect.poll(() => scrollLeft(page)).toBe(await maxScrollLeft(page));
  ({ left, right } = await gaps());
  expect(left).toBeGreaterThan(100);
  expect(right).toBeCloseTo(0, 0);
});

test('B17 小地图不遮挡内容，放不下时隐藏', async ({ page }) => {
  for (const [width, height, visible] of [
    [1280, 720, true],
    [1280, 633, false],
    [1440, 600, false],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(page.locator('.minimap')).toBeVisible({ visible });
    if (!visible) continue;
    const map = (await page.locator('.minimap').boundingBox())!;
    const content = (await page.locator('#wrapper').boundingBox())!;
    expect(map.y + map.height).toBeLessThan(content.y);
  }
});

test('B18 减少动态效果时直接到达，没有滑行与缩放', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await zoom(page)).toBe(1);
  await recordFrames(page);
  await page.mouse.move(700, 450);
  await page.mouse.wheel(0, 120);
  await expect.poll(() => scrollLeft(page)).toBe(120);
  const frames = await recordedFrames(page);
  expect(new Set(frames.map(({ left }) => left))).toEqual(new Set([0, 120]));
  expect(new Set(frames.map(({ zoom }) => zoom))).toEqual(new Set([1]));
});

test('B08 小说只展示书目', async ({ page }) => {
  const books = page.getByRole('list', { name: '书目' }).getByRole('listitem');
  await expect(books).toHaveCount(8);
  await expect(books.first()).toContainText('未婚妻');
  await expect(books.first()).toContainText('玛格丽特·奥杜');
  await expect(page.locator('a[href*=".pdf"]')).toHaveCount(0);
});
