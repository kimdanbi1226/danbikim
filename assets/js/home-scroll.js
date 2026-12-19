// Home only: snap from the cover once; never intercept scrolling in About or later.
const cover = document.querySelector('body[data-page="home"] .quiet-cover');
const next = document.querySelector('body[data-page="home"] .home-hero');
const header = document.querySelector('body[data-page="home"] .site-header');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (cover && next) {
  let frame = 0, deadline = 0, consumed = false;
  let revealed = document.documentElement.hasAttribute('data-home-motion'), reveal = null;
  // Independent of wheel snapping: native scrolling, trackpads, keyboard and touch all reveal About.
  function revealAbout() {
    if (revealed || reducedMotion.matches || document.hidden) return;
    const rect = next.getBoundingClientRect();
    const top = header?.getBoundingClientRect().bottom || 0;
    const visible = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, top);
    if (visible < Math.min(72, rect.height * 0.12)) return;
    revealed = true;
    if (typeof next.animate !== 'function' || next.contains(document.activeElement)) return;
    reveal = next.animate([{opacity:0.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
      {duration:500,easing:'cubic-bezier(.25,.46,.45,.94)'});
    const current = reveal;
    current.finished.then(()=>{if(reveal===current) reveal=null;},()=>{if(reveal===current) reveal=null;});
  }
  // Never dim content already on screen on reload or history restoration.
  if (next.getBoundingClientRect().top < innerHeight - 72) revealed = true;
  let revealPending = false;
  window.addEventListener('scroll',()=>{
    if (revealed || revealPending) return;
    revealPending = true;
    requestAnimationFrame(()=>{revealPending=false;revealAbout();});
  },{passive:true});
  function stopReveal(){reveal?.cancel();reveal=null;}
  next.addEventListener('focusin',()=>{revealed=true;stopReveal();});
  reducedMotion.addEventListener?.('change',stopReveal);
  window.addEventListener('pagehide',stopReveal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReveal();});
  function settled() { document.documentElement.removeAttribute('data-cover-scrolling'); }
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
    const begin = performance.now();
    deadline = begin + 490;
    function tick(now) {
      if (reducedMotion.matches) { stopReveal(); window.scrollTo({top:to,behavior:'instant'}); frame=0; deadline=0; settled(); return; }
      const t = Math.min(1, Math.max(0,(now-begin)/450));
      const progress = 1-Math.pow(1-t,3);
      const position = from+(to-from)*progress;
      window.scrollTo({top:position,behavior:'instant'});
      revealAbout();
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
  window.addEventListener('pagehide',cancel);
  reducedMotion.addEventListener?.('change',cancel);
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
