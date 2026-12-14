// Home only: snap from the cover once; never intercept scrolling in About or later.
const cover = document.querySelector('body[data-page="home"] .quiet-cover');
const next = document.querySelector('body[data-page="home"] .home-hero');
const header = document.querySelector('body[data-page="home"] .site-header');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (cover && next) {
  let frame = 0, deadline = 0, consumed = false;
  function settled() { document.documentElement.removeAttribute('data-cover-scrolling'); document.dispatchEvent(new Event('home-cover-settled')); }
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
    deadline = 0;
    if (document.documentElement.hasAttribute('data-cover-scrolling')) settled();
  }
  function advance() {
    const from = window.scrollY;
    const offset = (header?.getBoundingClientRect().height || 0) + 24;
    const to = Math.max(from, next.getBoundingClientRect().top + from - offset);
    consumed = true;
    if (reducedMotion.matches || to <= from + 1) {
      window.scrollTo({top:to, behavior:'instant'});
      return;
    }
    document.documentElement.setAttribute('data-cover-scrolling','');
    document.dispatchEvent(new Event('home-cover-start'));
    const begin = performance.now();
    deadline = begin + 320;
    function tick(now) {
      const t = Math.min(1, (now-begin)/280);
      window.scrollTo({top:from+(to-from)*(1-Math.pow(1-t,3)),behavior:'instant'});
      if (t < 1) frame=requestAnimationFrame(tick);
      else { frame=0; deadline=0; settled(); }
    }
    frame=requestAnimationFrame(tick);
  }
  window.addEventListener('wheel', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX)>=Math.abs(event.deltaY)) return;
    if (event.deltaY<0) { cancel(); return; }
    if (event.deltaY<=0) return;
    if (frame && performance.now()<deadline) {
      if(event.cancelable) event.preventDefault();
      return;
    }
    if(frame) cancel();
    if(consumed || !event.cancelable) return;
    const rect=cover.getBoundingClientRect();
    const visible=Math.min(rect.bottom,innerHeight)-Math.max(rect.top,0);
    if(visible<innerHeight*.45) return;
    event.preventDefault();
    advance();
  },{passive:false,capture:true});
  window.addEventListener('scroll',()=>{
    if(!frame && window.scrollY<=8) consumed=false;
  },{passive:true});
  window.addEventListener('pointerdown',cancel,{passive:true});
  window.addEventListener('touchstart',cancel,{passive:true});
  window.addEventListener('keydown',cancel);
  window.addEventListener('blur',cancel);
  document.addEventListener('visibilitychange',()=>{if(document.hidden) cancel();});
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
