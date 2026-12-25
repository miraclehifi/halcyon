/** 作品大图弹层。没有 JavaScript 时，作品链接会直接打开图片文件。 */
export function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
  const image = dialog?.querySelector('img');
  if (!dialog || !image) return;

  image.addEventListener('load', () => dialog.classList.add('is-loaded'));

  document.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('.gallery a');
    if (!link) return;

    event.preventDefault();
    dialog.classList.remove('is-loaded');
    image.removeAttribute('src');
    image.alt = link.querySelector('img')?.alt ?? '';
    image.src = link.href;
    dialog.showModal();
  });

  // Esc 由 dialog 原生处理；点击任意位置（含关闭按钮）关闭
  dialog.addEventListener('click', () => dialog.close());
}
