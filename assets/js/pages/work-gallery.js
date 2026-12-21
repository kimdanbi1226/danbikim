// Shared progressive enhancement for Works galleries; links work without JS.
for (const gallery of document.querySelectorAll('.work-gallery')) {
  const links = Array.from(gallery.querySelectorAll('a[data-work-image]'));
  if (!links.length || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) continue;
  const dialog = document.createElement('dialog');
  dialog.className = 'work-viewer';
  dialog.setAttribute('aria-label','작업물 확대 보기');
  dialog.innerHTML = '<div class="work-viewer-bar"><a target="_blank" rel="noopener">원본 이미지 열기 ↗</a><button type="button" data-close autofocus>닫기 ×</button></div><img alt=""><div class="work-viewer-nav"><button type="button" data-prev aria-label="이전 이미지">← 이전</button><span aria-live="polite"></span><button type="button" data-next aria-label="다음 이미지">다음 →</button></div>';
  document.body.append(dialog);
  const image = dialog.querySelector('img'), original = dialog.querySelector('a'), status = dialog.querySelector('[aria-live]'), prev = dialog.querySelector('[data-prev]'), next = dialog.querySelector('[data-next]');
  let active = 0, opener;
  function show(index) {
    active = Math.max(0, Math.min(links.length - 1, index));
    const link = links[active];
    image.src = link.href;
    image.alt = link.querySelector('img')?.alt || '';
    original.href = link.href;
    status.textContent = (active + 1) + ' / ' + links.length;
    prev.disabled = active === 0;
    next.disabled = active === links.length - 1;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(index);
    dialog.showModal();
  }));
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
}
