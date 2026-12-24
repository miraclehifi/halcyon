import { test as base, expect, type Page } from '@playwright/test';

/** 屏蔽站外请求（网易云播放器），让用例不依赖网络。 */
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(
      (url) => url.hostname !== 'localhost',
      (route) => route.fulfill({ contentType: 'text/html', body: '' }),
    );
    await use(context);
  },
});

export const scrollLeft = (page: Page) => page.evaluate(() => window.scrollX);

export const maxScrollLeft = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

/** 首页内容当前的缩放倍数。 */
export const zoom = (page: Page) =>
  page.locator('#wrapper').evaluate((el) => Number(getComputedStyle(el).scale) || 1);

interface Frame {
  left: number;
  zoom: number;
}

/** 从现在起逐帧记录滚动位置与缩放。 */
export const recordFrames = (page: Page) =>
  page.evaluate(() => {
    const frames: Frame[] = [];
    Object.assign(window, { frames });
    const wrapper = document.getElementById('wrapper')!;
    const record = () => {
      frames.push({ left: window.scrollX, zoom: Number(getComputedStyle(wrapper).scale) || 1 });
      requestAnimationFrame(record);
    };
    record();
  });

export const recordedFrames = (page: Page) =>
  page.evaluate(() => (window as unknown as { frames: Frame[] }).frames);

/** 等待横向滚动停止，返回最终位置。 */
export async function settledScrollLeft(page: Page): Promise<number> {
  let previous = Number.NaN;
  await expect
    .poll(
      async () => {
        const current = await scrollLeft(page);
        const settled = current === previous;
        previous = current;
        return settled;
      },
      { intervals: [150] },
    )
    .toBe(true);
  return previous;
}

export { expect };
