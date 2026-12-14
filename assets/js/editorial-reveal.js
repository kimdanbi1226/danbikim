// Page-specific, one-time editorial entrances. Content stays visible without JS.
export function initEditorialReveal() {
  if (!window.matchMedia || typeof Element.prototype.animate !== "function") return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || document.hidden) return;
  const page = document.body.dataset.page;
  const detail = document.body.dataset.detail;
  const active = new Set();
  const easing = "cubic-bezier(.22,1,.36,1)";
  let observer;
  function play(el, duration, delay = 0, distance = 0) {
    if (!el || reduce.matches || document.hidden || el.contains(document.activeElement)) return;
    const frames = distance ? [{opacity:0,translate:"0 "+distance+"px"},{opacity:1,translate:"0 0px"}] : [{opacity:0},{opacity:1}];
    const anim = el.animate(frames,{duration,delay,easing,fill:"backwards"});
    active.add(anim);
    const finish = () => { if (active.has(anim)) anim.cancel(); };
    el.addEventListener("focusin",finish);
    const cleanup = () => { active.delete(anim); el.removeEventListener("focusin",finish); };
    anim.finished.then(cleanup,cleanup);
  }
  function stop() {
    observer?.disconnect();
    for (const anim of active) anim.cancel();
    active.clear();
  }
  function observe(groups) {
    // Do not hide below-fold content in advance or replay on reverse scrolling.
    if (!("IntersectionObserver" in window)) return;
    const map = new Map(groups.filter(([el])=>el));
    observer = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const run = map.get(entry.target);
        map.delete(entry.target);
        if (!entry.target.hidden && !reduce.matches && !document.hidden) run?.();
      }
    },{threshold:0,rootMargin:page === "about" ? "0px 0px -12% 0px" : "0px 0px -4% 0px"});
    for (const [el] of map) observer.observe(el);
  }
  if (page === "home" && !detail) {
    const cover = document.querySelector(".quiet-cover");
    if (cover && cover.getBoundingClientRect().bottom > 0 && window.scrollY < 8) {
      [".quiet-cover-name",".quiet-cover-roman",".quiet-cover-caption"].forEach((selector,i)=>play(cover.querySelector(selector),700,i*160,8));
    }
  } else if (page === "about" && !detail) {
    const intro = document.querySelector(".about-intro");
    const groups = [];
    if (intro) {
      const run = () => {
        [".about-profile-info",".about-profile-copy",".about-details"].forEach((selector,i)=>play(intro.querySelector(selector),550,i*100,10));
      };
      if (intro.getBoundingClientRect().top < innerHeight && intro.getBoundingClientRect().bottom > 0 && scrollY < 8) run();
      else if (intro.getBoundingClientRect().top >= innerHeight) groups.push([intro,run]);
    }
    const competencyHeading = document.querySelector(".about-competencies > .section-heading");
    const cards = Array.from(document.querySelectorAll(".about-competency-grid > .about-competency"));
    const columns = matchMedia("(min-width:601px)").matches ? 2 : 1;
    for (let i=0;i<cards.length;i+=columns) {
      const row = cards.slice(i,i+columns);
      const anchor = i===0 && competencyHeading ? competencyHeading : row[0];
      const elements = i===0 ? [competencyHeading,...row] : row;
      if (row.some(el=>el.getBoundingClientRect().bottom>0)) groups.push([anchor,()=>{
        for (const el of elements) play(el,650,0,12);
      }]);
    }
    for (const el of document.querySelectorAll(".about-philosophy,.about-career,.about-related")) {
      if (el.getBoundingClientRect().bottom > 0) groups.push([el,()=>play(el,550,0,10)]);
    }
    observe(groups);
  } else if (page === "stories" && !detail) {
    observe(Array.from(document.querySelectorAll("#stories-list .story-card")).filter(el=>el.getBoundingClientRect().bottom>0).map(el=>[el,()=>{
      play(el.querySelector(".story-index-media"),650,0,12);
      play(el.querySelector(".story-index-copy"),650,120,12);
    }]));
  } else if (page === "stories" && detail === "stories" && scrollY < 8) {
    play(document.querySelector(".detail-heading"),450);
    const cover = document.querySelector(".detail-cover");
    if (cover && cover.getBoundingClientRect().top < innerHeight) play(cover,500,80);
    else if (cover) observe([[cover,()=>play(cover,500)]]);
  }
  reduce.addEventListener?.("change",e=>{if(e.matches)stop();});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
  window.addEventListener("pagehide",stop,{once:true});
}
