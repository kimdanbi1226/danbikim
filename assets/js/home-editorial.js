// Home editorial reveal: one time, no scroll interception.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const sections = document.querySelectorAll('body[data-page="home"] .page-main > section:not(.quiet-cover)');
  const about = document.querySelector('.home-hero');
  const done = new WeakSet(), active = new Set();
  function play(el, delay=0, distance=16, duration=650, opacity=0) {
    if (!el || reduce.matches || document.hidden || el.contains(document.activeElement)) return;
    const a = el.animate([{opacity,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0px'}],
      {duration,delay,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
    active.add(a);
    const cancel=()=>a.cancel();
    el.addEventListener('focusin',cancel);
    const cleanup=()=>{active.delete(a);el.removeEventListener('focusin',cancel);};
    a.finished.then(cleanup,cleanup);
  }
  function reveal(section) {
    if (done.has(section) || reduce.matches || document.hidden) return;

    done.add(section); observer.unobserve(section);
    if (section===about) {
      play(section,0,6,500,0.25);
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
  document.addEventListener('home-cover-start',()=>{
    if(!about)return;
    const rect=about.getBoundingClientRect();
    if(rect.bottom>0) reveal(about);
  });
  function stop(){observer.disconnect();for(const a of active)a.cancel();}
  reduce.addEventListener?.('change',e=>{if(e.matches)stop();});
  window.addEventListener('pagehide',stop,{once:true});
}
