// Home-only entrances. Animate each visible group once; do not hide content in advance.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
 const active=new Set(), jobs=new Map();
 const ease='cubic-bezier(.22,1,.36,1)';
 function play(el,delay=0,distance=12,duration=560){
  if(!el || reduce.matches || document.hidden || el.contains(document.activeElement)) return;
  const a=el.animate([{opacity:.35,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0px'}],{duration,delay,easing:ease,fill:'backwards'});
  active.add(a);
  const cancel=()=>a.cancel();
  el.addEventListener('focusin',cancel);el.addEventListener('pointerdown',cancel,{passive:true});
  const cleanup=()=>{active.delete(a);el.removeEventListener('focusin',cancel);el.removeEventListener('pointerdown',cancel);};
  a.finished.then(cleanup,cleanup);
 }
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!e.isIntersecting)continue;
   observer.unobserve(e.target);
   const job=jobs.get(e.target);jobs.delete(e.target);
   if(!document.hidden&&!reduce.matches)job?.();
  }
 },{threshold:0,rootMargin:'0px 0px -6% 0px'});
 function watch(el,job){
  if(!el || el.getBoundingClientRect().bottom<=0)return;
  jobs.set(el,job);observer.observe(el);
 }
 function single(el,delay=0,distance=12,duration=560){watch(el,()=>play(el,delay,distance,duration));}
 const main=document.querySelector('body[data-page=home] .page-main');
 if(main){
  main.querySelectorAll('.home-feature-heading').forEach(h=>{
   watch(h,()=>{
    play(h.querySelector('h2'),0,12,560);
    play(h.querySelector('p'),65,10,540);
    play(h.querySelector('.home-text-link'),100,8,520);
   });
  });
  single(main.querySelector('.home-portrait'),0,12,600);
  main.querySelectorAll('.home-hero-copy > :not(.home-profile-summary)').forEach((el,i)=>single(el,Math.min(i,2)*65,12,560));
  main.querySelectorAll('.home-profile-summary > div,.home-capabilities-grid > article,.home-story-card,.home-contact-group').forEach(el=>{
   const i=Array.from(el.parentElement.children).indexOf(el);
   single(el,(i%4)*60,12,580);
  });
  single(main.querySelector('.home-works-preview'),60,10,520);
  single(main.querySelector('.home-lab-media'),0,12,600);
  main.querySelectorAll('.home-lab-copy > *').forEach((el,i)=>single(el,Math.min(i,3)*60,10,540));
 }
 function stop(){observer.disconnect();jobs.clear();for(const a of active)a.cancel();active.clear();}
 reduce.addEventListener?.('change',e=>{if(e.matches)stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const a of active)a.cancel();});
 window.addEventListener('pagehide',stop,{once:true});
}
