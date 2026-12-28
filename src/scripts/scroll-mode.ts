export const small = window.matchMedia('(max-width: 736px)');
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const touch = window.matchMedia('(hover: none) and (pointer: coarse)');

/** 窄屏和触屏设备使用浏览器原生滚动。 */
export const isNative = () => small.matches || touch.matches;
