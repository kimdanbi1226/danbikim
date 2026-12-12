// Decorative pointer-reactive mist. No changes to navigation or scroll.
const cover = document.querySelector('body[data-page="home"] .quiet-cover');
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (forced-colors: none)');
if (cover) {
  let frame = 0, timer = 0, tx = 0, ty = 0, x = 0, y = 0, strength = 0, targetStrength = 0, last = 0;
  function tick(now) {
    frame = 0;
    if (!motion.matches) return;
    const dt = last ? Math.min(50, now-last) : 16.7;
    last = now;
    const ease = 1-Math.exp(-dt/170);
    x += (tx-x)*ease; y += (ty-y)*ease;
    strength += (targetStrength-strength)*ease;
    cover.style.setProperty('--mist-x', x.toFixed(2)+'px');
    cover.style.setProperty('--mist-y', y.toFixed(2)+'px');
    cover.style.setProperty('--mist-strength', strength.toFixed(3));
    if (Math.abs(tx-x)+Math.abs(ty-y)>.1 || Math.abs(targetStrength-strength)>.004) frame=requestAnimationFrame(tick);
    else last=0;
  }
  function wake() { if (!frame) { last=0; frame=requestAnimationFrame(tick); } }
  function settle() { clearTimeout(timer); tx=ty=targetStrength=0; if(motion.matches) wake(); }
  cover.addEventListener('pointermove', e => {
    if (!motion.matches || e.pointerType !== 'mouse') return;
    const rect=cover.getBoundingClientRect();
    tx=((e.clientX-rect.left)/rect.width-.5)*96;
    ty=((e.clientY-rect.top)/rect.height-.5)*32;
    targetStrength=1;
    cover.style.setProperty('--mist-light-x', ((e.clientX-rect.left)/rect.width*100).toFixed(2)+'%');
    cover.style.setProperty('--mist-light-y', ((e.clientY-rect.top)/rect.height*100).toFixed(2)+'%');
    clearTimeout(timer); timer=setTimeout(settle,900); wake();
  }, {passive:true});
  cover.addEventListener('pointerleave', settle, {passive:true});
  cover.addEventListener('click', e => {
    if (!motion.matches || e.button !== 0 || e.detail===0 || !getSelection()?.isCollapsed) return;
    const rect=cover.getBoundingClientRect();
    const pulse=document.createElement('span');
    pulse.className='mist-pulse';
    pulse.setAttribute('aria-hidden','true');
    pulse.style.left=(e.clientX-rect.left)+'px';
    pulse.style.top=(e.clientY-rect.top)+'px';
    cover.append(pulse);
    pulse.addEventListener('animationend',()=>pulse.remove(),{once:true});
    setTimeout(()=>pulse.remove(),1500);
  });
  function reset() {
    clearTimeout(timer); cancelAnimationFrame(frame); frame=last=0;
    x=y=tx=ty=strength=targetStrength=0;
    for(const prop of ['--mist-x','--mist-y','--mist-strength','--mist-light-x','--mist-light-y']) cover.style.removeProperty(prop);
    cover.querySelectorAll('.mist-pulse').forEach(el=>el.remove());
  }
  motion.addEventListener?.('change',reset);
  window.addEventListener('blur',settle);
  document.addEventListener('visibilitychange',()=>{if(document.hidden) reset();});
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(([entry])=>{
      cover.classList.toggle('mist-visible',entry.isIntersecting);
      if(!entry.isIntersecting) reset();
    });
    observer.observe(cover);
  } else cover.classList.add('mist-visible');
}
