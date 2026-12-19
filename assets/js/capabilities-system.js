import "./main.js?v=quiet-capabilities-01";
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

const reduced=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(".cap-award").forEach(el=>el.addEventListener("toggle",()=>{if(el.open&&!reduced.matches)el.querySelector(".cap-award-detail")?.animate([{opacity:.4,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:260,easing:"ease-out"});}));