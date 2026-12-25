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

/**
 * 按住鼠标快速横向甩动后松手。
 * 惯性取决于松手前 50 毫秒内的移动，因此为事件指定时间戳，结果不受机器快慢影响。
 */
export async function flick(page: Page, from: number, to: number): Promise<void> {
  const steps = 10;
  const client = await page.context().newCDPSession(page);
  let timestamp = Date.now() / 1000;
  const send = (type: 'mouseMoved' | 'mousePressed' | 'mouseReleased', x: number, held: boolean) => {
    timestamp += 0.005;
    return client.send('Input.dispatchMouseEvent', {
      type,
      x,
      y: 450,
      timestamp,
      button: held || type === 'mouseReleased' ? 'left' : 'none',
      buttons: held ? 1 : 0,
      clickCount: type === 'mouseMoved' ? 0 : 1,
    });
  };
  await send('mouseMoved', from, false);
  await send('mousePressed', from, true);
  for (let i = 1; i <= steps; i++) {
    await send('mouseMoved', from + ((to - from) * i) / steps, true);
  }
  await send('mouseReleased', to, false);
  await client.detach();
}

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
