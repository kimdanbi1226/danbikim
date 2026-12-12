// Home only: immediately advance from the cover on the first downward wheel.
const cover = document.querySelector('body[data-page="home"] .quiet-cover');
const next = document.querySelector('body[data-page="home"] .home-hero');
const header = document.querySelector('body[data-page="home"] .site-header');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (cover && next) {
  let frame = 0, locked = false, lastWheel = 0, started = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
    locked = false;
  }
  function advance() {
    const from = window.scrollY;
    const offset = (header?.getBoundingClientRect().height || 0) + 24;
    const to = Math.max(0, next.getBoundingClientRect().top + from - offset);
    if (reducedMotion.matches) {
      window.scrollTo({top: to, behavior: 'instant'});
      return;
    }
    const begin = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - begin) / 280);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo({top: from + (to - from) * eased, behavior: 'instant'});
      frame = t < 1 ? requestAnimationFrame(tick) : 0;
    }
    frame = requestAnimationFrame(tick);
  }
  window.addEventListener('wheel', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    if (event.deltaY < 0) { cancel(); return; }
    if (event.deltaY <= 0) return;
    const now = performance.now();
    if (locked && !frame && now - lastWheel > 140 && now - started > 320) locked = false;
    if (locked) {
      if (event.cancelable) event.preventDefault();
      lastWheel = now;
      return;
    }
    const rect = cover.getBoundingClientRect();
    const visible = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
    if (visible < innerHeight * 0.45) return;
    if (!event.cancelable) return;
    event.preventDefault();
    locked = true;
    started = lastWheel = now;
    advance();
  }, {passive: false, capture: true});
  window.addEventListener('pointerdown', cancel, {passive: true});
  window.addEventListener('touchstart', cancel, {passive: true});
  window.addEventListener('keydown', cancel);
}

if (cover && header) {
  function syncHeader() {
    const height = header.getBoundingClientRect().height;
    document.body.style.setProperty('--home-header-height', height + 'px');
    header.classList.toggle('is-past-cover', cover.getBoundingClientRect().bottom <= height + 1);
  }
  let pending = false;
  function scheduleHeader() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; syncHeader(); });
  }
  window.addEventListener('scroll', scheduleHeader, {passive:true});
  window.addEventListener('resize', scheduleHeader, {passive:true});
  window.addEventListener('pageshow', scheduleHeader);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleHeader).observe(header);
  syncHeader();
}
