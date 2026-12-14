// Home editorial reveal: one time, no scroll interception.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const sections = document.querySelectorAll('body[data-page="home"] .page-main > section:not(.quiet-cover)');
  const about = document.querySelector('.home-hero');
  const done = new WeakSet(), active = new Set();
  const root = document.documentElement;
  function play(el, delay=0, distance=16) {
    if (!el || reduce.matches || document.hidden || el.contains(document.activeElement)) return;
    const a = el.animate([{opacity:0,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0px'}],
      {duration:650,delay,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
    active.add(a);
    const cancel=()=>a.cancel();
    el.addEventListener('focusin',cancel);
    const cleanup=()=>{active.delete(a);el.removeEventListener('focusin',cancel);};
    a.finished.then(cleanup,cleanup);
  }
  function reveal(section) {
    if (done.has(section) || reduce.matches || document.hidden) return;
    if (section===about && root.hasAttribute('data-cover-scrolling')) return;
    done.add(section); observer.unobserve(section);
    if (section===about) {
      play(section.querySelector('.home-about-heading'),0,10);
      play(section.querySelector('.home-portrait'),80,10);
      play(section.querySelector('.home-hero-copy'),200,10);
    } else if (section.querySelector('.home-works-preview')) {
      play(section.querySelector('.home-feature-heading'),0,12);
      section.querySelectorAll('.home-works-grid > *').forEach((el,i)=>play(el,100+i*120,12));
      play(section.querySelector('.home-works-preview > p'),220,8);
    } else {
      for (const child of section.children) play(child);
    }
  }
  const observer = new IntersectionObserver(entries=>{
    for (const e of entries) if(e.isIntersecting) reveal(e.target);
  },{threshold:0,rootMargin:'0px 0px -10% 0px'});
  for (const section of sections) {
    if(section.getBoundingClientRect().bottom>0) observer.observe(section);
  }
  document.addEventListener('home-cover-settled',()=>{
    if(!about)return;
    const rect=about.getBoundingClientRect();
    if(rect.top<innerHeight*.9 && rect.bottom>0) reveal(about);
  });
  function stop(){observer.disconnect();for(const a of active)a.cancel();}
  reduce.addEventListener?.('change',e=>{if(e.matches)stop();});
  window.addEventListener('pagehide',stop,{once:true});
}
