/** 个人页面板切换：地址中的 # 决定显示哪个面板。 */

/** 与 styles/user.css 中 .panel 和 #main 的过渡时长一致。 */
const FADE = 250;
const RESIZE = 500;

const wait = (duration: number) => new Promise((resolve) => setTimeout(resolve, duration));

export function initPanels(): void {
  const main = document.getElementById('main');
  const panels = [...document.querySelectorAll<HTMLElement>('#main > .panel')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('#nav > a')];
  if (!main || !panels[0]) return;

  const fallback = panels[0];
  const small = window.matchMedia('(max-width: 736px)');
  let latest = 0;

  const activePanel = () =>
    panels.find((panel) => `#${panel.id}` === window.location.hash) ?? fallback;

  const show = (active: HTMLElement) => {
    for (const panel of panels) panel.hidden = panel !== active;
    window.scrollTo(0, 0);
  };

  const markLink = (active: HTMLElement) => {
    for (const link of links) {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  const switchPanel = async () => {
    const run = ++latest;
    const active = activePanel();
    markLink(active);
    for (const panel of panels) panel.classList.add('is-inactive');
    main.style.height = `${main.offsetHeight}px`;

    await wait(FADE);
    if (run !== latest) return;
    show(active);
    main.style.height = `${active.offsetHeight}px`;

    await wait(small.matches ? 0 : RESIZE);
    if (run !== latest) return;
    active.classList.remove('is-inactive');
    main.style.removeProperty('height');
  };

  markLink(activePanel());
  show(activePanel());
  main.classList.add('is-ready');
  window.addEventListener('hashchange', () => void switchPanel());
}
