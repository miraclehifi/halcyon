/**
 * 首页横向滚动：键盘、滚轮、拖拽惯性、边缘滚动与锚点跳转。
 * 窄屏和触屏设备使用浏览器原生滚动。
 */

import { isNative, reducedMotion, small } from './scroll-mode';
import { initScrollView, renderScrollView } from './scroll-view';

const KEY_STEP = 50;
/** 翻页时保留的重叠宽度。 */
const PAGE_OVERLAP = 100;
const WHEEL_LINE = 40;
const WHEEL_PAGE = 800;
const WHEEL_MAX = 150;
/** 滑行的时间常数（毫秒）：每经过这么久，剩余距离缩小到约 37%。 */
const GLIDE_TIME = 120;
/** 边缘滚动速度，像素/毫秒。 */
const EDGE_SPEED = 0.6;
/** 拖拽结束后暂停边缘滚动的时长，避免松手时误触发。 */
const EDGE_PAUSE = 500;
const DRAG_THRESHOLD = 10;
/** 拖拽速度的采样窗口，也是惯性速度的计量单位（毫秒）。 */
const VELOCITY_WINDOW = 50;
const MOMENTUM_DECAY = 0.875;
/** 惯性每衰减一次对应的时长。 */
const MOMENTUM_STEP = 15;

const isLightboxOpen = () => document.querySelector('dialog[open]') !== null;

/** 单帧计入的最长时间（毫秒），避免页面卡顿或切换标签页后一步跳出很远。 */
const FRAME_MAX = 50;

let frame = 0;
/** 脚本最近一次写入后的滚动位置。 */
let written = 0;
/** 同一次写入取整前的位置；浏览器会把滚动位置对齐到物理像素。 */
let exact = 0;
/** 滑行的目标位置；没有滑行时为 null。 */
let glideTarget: number | null = null;

function stopMotion(): void {
  cancelAnimationFrame(frame);
  glideTarget = null;
}

/**
 * 逐帧调用 step，直到它返回 false；同一时间只有一个动画。
 * 浏览器自行滚动（移动焦点、页内查找）时动画让位，否则会把目标拉出视口。
 */
function animate(step: (elapsed: number) => boolean): void {
  stopMotion();
  jumpTo(window.scrollX);
  let previous = performance.now();
  const tick = (now: number) => {
    if (Math.abs(window.scrollX - written) > 1) {
      stopMotion();
      return;
    }
    const elapsed = Math.max(0, Math.min(FRAME_MAX, now - previous));
    previous = now;
    if (step(elapsed)) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

/** 立即滚动；同时会打断进行中的平滑滚动。 */
function jumpTo(left: number): void {
  window.scrollTo({ left, behavior: 'instant' });
  written = window.scrollX;
  exact = left;
  renderScrollView();
}

/** 滑行到指定位置；滑行途中再次调用只更新目标，不打断动画。 */
function glideTo(left: number): void {
  const max = document.documentElement.scrollWidth - window.innerWidth;
  const target = Math.max(0, Math.min(max, left));
  if (reducedMotion.matches) {
    stopMotion();
    jumpTo(target);
    return;
  }
  if (glideTarget !== null) {
    glideTarget = target;
    return;
  }

  let position = window.scrollX;
  animate((elapsed) => {
    if (glideTarget === null) return false;
    position += (glideTarget - position) * (1 - Math.exp(-elapsed / GLIDE_TIME));
    if (Math.abs(glideTarget - position) >= 0.5) {
      jumpTo(position);
      return true;
    }
    jumpTo(glideTarget);
    glideTarget = null;
    return false;
  });
  glideTarget = target;
}

/**
 * 连续操作时从滑行目标继续累加，而不是从途中的位置。
 * 滑行结束后从取整前的位置累加，否则缓慢滚动的零头会被逐次丢掉。
 */
function destination(): number {
  if (glideTarget !== null) return glideTarget;
  return Math.abs(window.scrollX - exact) < 1 ? exact : window.scrollX;
}

function initKeyboard(): void {
  window.addEventListener('keydown', (event) => {
    if (isNative() || isLightboxOpen()) return;
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;

    const page = window.innerWidth - PAGE_OVERLAP;
    const from = destination();
    const targets: Record<string, number> = {
      ArrowLeft: from - KEY_STEP,
      ArrowRight: from + KEY_STEP,
      PageUp: from - page,
      PageDown: from + page,
      ' ': from + page,
      Home: 0,
      End: document.documentElement.scrollWidth,
    };
    const target = targets[event.key];
    if (target === undefined) return;

    event.preventDefault();
    glideTo(target);
  });
}

function initWheel(): void {
  const units: Record<number, number> = {
    [WheelEvent.DOM_DELTA_LINE]: WHEEL_LINE,
    [WheelEvent.DOM_DELTA_PAGE]: WHEEL_PAGE,
  };

  document.body.addEventListener(
    'wheel',
    (event) => {
      // Ctrl + 滚轮是浏览器缩放
      if (isNative() || event.ctrlKey) return;
      event.preventDefault();
      if (isLightboxOpen()) return;

      const { deltaX, deltaY } = event;
      const main = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
      const delta = main * (units[event.deltaMode] ?? 1);
      glideTo(destination() + Math.max(-WHEEL_MAX, Math.min(WHEEL_MAX, delta)));
    },
    { passive: false },
  );
}

/** 返回一个函数，用于暂停边缘滚动。 */
function initEdges(page: HTMLElement): () => void {
  let pausedUntil = 0;

  for (const [side, direction] of [
    ['left', -1],
    ['right', 1],
  ] as const) {
    const zone = document.createElement('div');
    zone.className = `scroll-zone ${side}`;
    zone.addEventListener('pointerenter', () => {
      if (isNative() || performance.now() < pausedUntil) return;
      let position = window.scrollX;
      animate((elapsed) => {
        position += EDGE_SPEED * elapsed * direction;
        jumpTo(position);
        return true;
      });
    });
    zone.addEventListener('pointerleave', () => {
      // 滑行由滚轮或键盘发起，与边缘滚动无关
      if (glideTarget === null && performance.now() >= pausedUntil) stopMotion();
    });
    page.append(zone);
  }

  return () => {
    pausedUntil = performance.now() + EDGE_PAUSE;
  };
}

function initDrag(page: HTMLElement, pauseEdges: () => void): void {
  let pointer: number | null = null;
  let startX = 0;
  let startScroll = 0;
  let dragged = false;
  let samples: { x: number; time: number }[] = [];

  const sample = (event: PointerEvent) => {
    samples = samples.filter(({ time }) => event.timeStamp - time <= VELOCITY_WINDOW);
    samples.push({ x: event.clientX, time: event.timeStamp });
  };

  page.addEventListener('dragstart', (event) => event.preventDefault());

  page.addEventListener('pointerdown', (event) => {
    if (isNative() || event.pointerType !== 'mouse' || event.button !== 0) return;
    stopMotion();
    jumpTo(window.scrollX);
    pointer = event.pointerId;
    startX = event.clientX;
    startScroll = window.scrollX;
    dragged = false;
    samples = [];
    sample(event);
    page.classList.add('is-dragging');
  });

  page.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    sample(event);
    stopMotion();
    jumpTo(startScroll + startX - event.clientX);
    if (!dragged && Math.abs(event.clientX - startX) > DRAG_THRESHOLD) {
      dragged = true;
      page.setPointerCapture(event.pointerId);
    }
  });

  const finish = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    page.classList.remove('is-dragging');
    pauseEdges();
    if (!dragged) return;

    // click 紧跟在 pointerup 之后派发，下一个任务再恢复
    setTimeout(() => {
      dragged = false;
    });

    const first = samples.find(({ time }) => event.timeStamp - time <= VELOCITY_WINDOW);
    if (!first || reducedMotion.matches) return;
    let velocity = first.x - event.clientX;
    let position = window.scrollX;
    animate((elapsed) => {
      const steps = elapsed / MOMENTUM_STEP;
      position += velocity * steps;
      velocity *= MOMENTUM_DECAY ** steps;
      jumpTo(position);
      return Math.abs(velocity) >= 1;
    });
  };
  page.addEventListener('pointerup', finish);
  page.addEventListener('pointercancel', finish);
  // 未超过阈值时没有捕获指针，移出范围即视为结束
  page.addEventListener('pointerleave', finish);

  page.addEventListener(
    'click',
    (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true },
  );
}

/** 元素在页面中的位置；不受入场动画的位移影响。 */
function pagePosition(element: HTMLElement): { left: number; top: number } {
  let left = 0;
  let top = 0;
  for (
    let node: Element | null = element;
    node instanceof HTMLElement;
    node = node.offsetParent
  ) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top };
}

function initAnchors(page: HTMLElement): void {
  page.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    stopMotion();
    const { left, top } = pagePosition(target);
    const behavior = reducedMotion.matches ? 'instant' : 'smooth';
    if (small.matches) {
      const margin = Math.max(0, window.innerHeight - target.offsetHeight) / 2;
      window.scrollTo({ top: top - margin, behavior });
    } else {
      const margin = Math.max(0, window.innerWidth - target.offsetWidth) / 2;
      window.scrollTo({ left: left - margin, behavior });
    }
  });
}

export function initSideScroll(): void {
  const page = document.getElementById('page-wrapper');
  const wrapper = document.getElementById('wrapper');
  if (!page || !wrapper) return;

  initScrollView(wrapper);
  initKeyboard();
  initWheel();
  // 内容会缩放，边缘区域须放在它之外才能相对视口固定
  initDrag(page, initEdges(page));
  initAnchors(page);
}
