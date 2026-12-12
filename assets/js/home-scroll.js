// Home cover: one downward wheel gesture advances to the introduction.
const cover = document.querySelector('body[data-page="home"] .quiet-cover');
const next = document.querySelector('body[data-page="home"] .home-hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (cover && next) {
  let started = 0;
  let lastWheel = 0;
  let locked = false;
  window.addEventListener('wheel', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const now = performance.now();
    if (locked && now - started > 800 && now - lastWheel > 160) locked = false;
    if (event.deltaY < 0) {
      if (locked) window.scrollTo({top: window.scrollY, behavior: 'instant'});
      locked = false;
      return;
    }
    if (event.deltaY <= 0 || !event.cancelable) return;
    if (locked) {
      event.preventDefault();
      lastWheel = now;
      return;
    }
    const rect = cover.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.25 || rect.bottom < window.innerHeight * 0.5) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    locked = true;
    started = lastWheel = now;
    const top = next.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({top, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }, {passive: false});
  // Other input methods remain native and can interrupt the transition.
  window.addEventListener('pointerdown', () => { locked = false; }, {passive: true});
  window.addEventListener('keydown', () => { locked = false; });
}
