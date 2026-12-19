import {loadFragment} from "./components.js?v=quiet-capabilities-01";
import {initCursor} from "./cursor.js?v=quiet-ring-01";
initCursor();
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const running=new Set();
function play(el,delay=0,distance=12,duration=560,axis="y"){
 if(!el||reduce.matches||document.hidden||typeof el.animate!=="function"||el.contains(document.activeElement))return;
 const anim=el.animate([{opacity:.35,translate:axis==="x"?(-distance)+"px 0":"0 "+distance+"px"},{opacity:1,translate:"0 0px"}],{duration,delay,fill:"backwards",easing:"cubic-bezier(.22,1,.36,1)"});
 running.add(anim);
 const cancel=()=>anim.cancel();
 el.addEventListener("focusin",cancel);el.addEventListener("pointerdown",cancel,{passive:true});
 const cleanup=()=>{running.delete(anim);el.removeEventListener("focusin",cancel);el.removeEventListener("pointerdown",cancel);};
 anim.finished.then(cleanup,cleanup);
}
const root=document.querySelector(".activity-archive");
if(root){
 const buttons=[...root.querySelectorAll(".activity-select")],panels=[...root.querySelectorAll(".activity-detail")];
 const index=root.querySelector(".activity-index"),content=root.querySelector(".activity-content"),mobile=matchMedia("(max-width:760px)");
 function arrange(){
  for(const b of buttons){
   const panel=document.getElementById(b.getAttribute("aria-controls"));
   if(mobile.matches&&panel.parentElement!==index)b.after(panel);
   else if(!mobile.matches&&panel.parentElement!==content)content.append(panel);
  }
 }
 let current=buttons.find(b=>b.getAttribute("aria-expanded")==="true");
 function select(button){
  if(current===button)return;
  for(const a of running)if(panels.some(p=>a.effect?.target===p||p.contains(a.effect?.target)))a.cancel();
  current=button;
  buttons.forEach(b=>b.setAttribute("aria-expanded",String(b===button)));
  const panel=document.getElementById(button.getAttribute("aria-controls"));
  panels.forEach(p=>p.hidden=p!==panel);
  if(mobile.matches){
   const header=document.querySelector(".site-header");
   const top=header?.getBoundingClientRect().bottom||0,r=button.getBoundingClientRect();
   if(r.top<top+8||r.bottom>innerHeight)button.scrollIntoView({block:"start",behavior:"instant"});
  }
  play(panel,0,8,340);
 }
 buttons.forEach(b=>b.addEventListener("click",()=>select(b)));
 mobile.addEventListener("change",arrange);arrange();
}
let observer;
if(!reduce.matches&&"IntersectionObserver" in window){
 const jobs=new Map();
 observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);const delay=jobs.get(e.target);jobs.delete(e.target);if(e.target.matches(".about-values")){[...e.target.children].forEach((item,i)=>play(item,i*110,14,700,"x"));}else if(!e.target.hidden)play(e.target,delay);}}, {threshold:0,rootMargin:"0px 0px -6% 0px"});
 const selectors=[".page-heading h1",".section-heading h2",".about-portrait-object",".about-profile-name",".about-details>div",".about-brand-message>*",".about-introduction>*",".about-background>section",".about-resume-link",".activity-intro",".activity-group",".activity-select",".activity-detail:not([hidden])",".about-philosophy-image",".about-philosophy-message",".about-philosophy-copy .about-reading>p",".about-values",".about-career .about-reading",".about-related-list>li"];
 for(const selector of selectors)document.querySelectorAll(selector).forEach((el,i)=>{if(el.getBoundingClientRect().bottom>0){jobs.set(el,(i%4)*60);observer.observe(el);}});
}
function stop(){observer?.disconnect();for(const a of running)a.cancel();}
reduce.addEventListener("change",e=>{if(e.matches)stop();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)for(const a of running)a.cancel();});
window.addEventListener("pagehide",stop,{once:true});
await Promise.all([loadFragment("site-header"),loadFragment("site-footer")]);

/* In-page navigation: native hash links and a scroll-aware active marker. */
const sectionNav=document.querySelector(".about-section-nav");
if(sectionNav){
 const links=[...sectionNav.querySelectorAll('a[href^="#"]')];
 const targets=links.map(a=>document.getElementById(a.hash.slice(1)));
 const header=document.querySelector(".site-header");
 const narrow=matchMedia("(max-width:1023px)");
 let clicked=null,scheduled=false;
 function mark(id){
  links.forEach(a=>{if(a.hash==="#"+id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
 }
 function measure(){
  const root=document.documentElement;
  root.style.setProperty("--about-nav-header",(header?.getBoundingClientRect().height||0)+"px");
  root.style.setProperty("--about-nav-height",(narrow.matches?sectionNav.offsetHeight:0)+"px");
 }
 function update(){
  scheduled=false;
  if(clicked){mark(clicked);return;}
  const offset=(header?.getBoundingClientRect().height||0)+(narrow.matches?sectionNav.offsetHeight:0)+48;
  let id=targets[0].id;
  for(const section of targets){if(section.getBoundingClientRect().top<=offset)id=section.id;}
  if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)id=targets.at(-1).id;
  mark(id);
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
 function release(){clicked=null;schedule();}
 links.forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;clicked=a.hash.slice(1);mark(clicked);}));
 window.addEventListener("scroll",schedule,{passive:true});
 window.addEventListener("wheel",release,{passive:true});
 window.addEventListener("touchstart",release,{passive:true});
 window.addEventListener("pointerdown",e=>{if(!sectionNav.contains(e.target))release();},{passive:true});
 window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key))release();});
 window.addEventListener("resize",()=>{measure();release();});
 window.addEventListener("hashchange",()=>{const target=targets.find(s=>"#"+s.id===location.hash);if(target){clicked=target.id;mark(clicked);}else release();});
 if("ResizeObserver" in window){const sizes=new ResizeObserver(()=>{measure();schedule();});if(header)sizes.observe(header);sizes.observe(sectionNav);}
 measure();if(targets.some(s=>"#"+s.id===location.hash))clicked=location.hash.slice(1);schedule();
}
