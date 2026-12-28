/**
 * 首页滚动视图，效果参考 rauno.me：
 * 起点处内容放大，离开起点时逐渐拉远到原尺寸；顶部小地图标出视口位置。
 */

import { isNative, reducedMotion } from './scroll-mode';

/** 起点处的最大放大倍数。 */
const ZOOM_MAX = 1.4;
/** 放大后的内容最多占视口高度的比例；宽度上以第一个面板不超出视口为限。 */
const ZOOM_HEIGHT = 0.82;
/** 拉远到原尺寸所需的滚动距离，以视口宽度计。 */
const ZOOM_DISTANCE = 0.6;
/** 缩放中心从内容左缘移到视口中心所需的滚动距离，以视口宽度计。 */
const CENTER_DISTANCE = 0.3;
const MINIMAP_TICKS = 21;
/** 方框两侧隐去刻度的范围，占小地图宽度的比例。 */
const MINIMAP_GAP = 0.02;

let render = () => {};

/** 按当前滚动位置更新视图；脚本改变滚动位置后调用，可省去等待 scroll 事件的一帧延迟。 */
export function renderScrollView(): void {
  render();
}

function smoothstep(value: number): number {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function createMinimap(): HTMLElement {
  const minimap = document.createElement('div');
  minimap.className = 'minimap';
  minimap.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < MINIMAP_TICKS; i++) minimap.append(document.createElement('i'));
  const view = document.createElement('div');
  view.className = 'view';
  minimap.append(view);
  document.body.append(minimap);
  return minimap;
}

/**
 * 视口右侧之外的面板抵消放大，留在原位。
 * 否则浏览器为焦点、页内查找等滚动时按放大后的位置计算，内容拉远后目标会偏出视口。
 */
function compensate(
  wrapper: HTMLElement,
  panels: HTMLElement[],
  scale: number,
  origin: number,
): void {
  const left = wrapper.offsetLeft - window.scrollX;
  for (const panel of panels) {
    const isAhead = scale !== 1 && left + panel.offsetLeft >= window.innerWidth;
    const shift = (panel.offsetLeft - origin) * (1 / scale - 1);
    panel.style.translate = isAhead ? `${shift}px` : '';
    panel.style.scale = isAhead ? String(1 / scale) : '';
  }
}

function renderZoom(wrapper: HTMLElement, panels: HTMLElement[]): void {
  const { innerWidth, innerHeight, scrollX } = window;
  const fit = Math.min(
    (innerHeight * ZOOM_HEIGHT) / wrapper.offsetHeight,
    (innerWidth - wrapper.offsetLeft) / (panels[0]?.offsetWidth ?? innerWidth),
  );
  const start = isNative() || reducedMotion.matches ? 1 : Math.max(1, Math.min(ZOOM_MAX, fit));
  const scale = start + (1 - start) * smoothstep(scrollX / (innerWidth * ZOOM_DISTANCE));
  const center = scrollX + innerWidth / 2 - wrapper.offsetLeft;
  const origin = center * smoothstep(scrollX / (innerWidth * CENTER_DISTANCE));
  wrapper.style.transformOrigin = `${origin}px 50%`;
  wrapper.style.scale = scale === 1 ? '' : String(scale);
  compensate(wrapper, panels, scale, origin);
}

function renderMinimap(minimap: HTMLElement): void {
  const { scrollWidth } = document.documentElement;
  const start = window.scrollX / scrollWidth;
  const size = window.innerWidth / scrollWidth;
  minimap.style.setProperty('--start', String(start));
  minimap.style.setProperty('--size', String(size));
  minimap.querySelectorAll('i').forEach((tick, index) => {
    const position = index / (MINIMAP_TICKS - 1);
    tick.hidden = position > start - MINIMAP_GAP && position < start + size + MINIMAP_GAP;
  });
}

export function initScrollView(wrapper: HTMLElement): void {
  const panels = [...wrapper.querySelectorAll<HTMLElement>('.panel')];
  const minimap = createMinimap();
  render = () => {
    renderZoom(wrapper, panels);
    renderMinimap(minimap);
  };
  render();
  window.addEventListener('scroll', render, { passive: true });
  window.addEventListener('resize', render);
  reducedMotion.addEventListener('change', render);
}
