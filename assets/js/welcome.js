const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function intro(){
 if(reduced.matches || document.body.dataset.page!=='home')return;
 try{if(sessionStorage.getItem('dk-welcome-radial-v10'))return;sessionStorage.setItem('dk-welcome-radial-v10','1')}catch{return}
 const overlay=document.createElement('div');overlay.className='dk-welcome';overlay.setAttribute('aria-hidden','true');
 const ko=document.createElement('div'),zh=document.createElement('div');ko.className='dk-welcome-ko';zh.className='dk-welcome-zh';zh.lang='zh';const veil=document.createElement('canvas');veil.className='dk-welcome-veil';overlay.append(veil,ko,zh);document.body.append(overlay);
 const ctx=veil.getContext('2d');
 function paint(p){if(!ctx)return;const w=veil.clientWidth,h=veil.clientHeight;if(!w||!h)return;if(veil.width!==w||veil.height!==h){veil.width=w;veil.height=h}ctx.clearRect(0,0,w,h);if(p<=0){ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);return}const max=Math.hypot(w/2,h/2),edge=max*.85,outer=Math.max(1,p*(max+edge)),inner=Math.max(0,outer-edge);const g=ctx.createRadialGradient(w/2,h/2,inner,w/2,h/2,outer);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.25,'rgba(255,255,255,.10)');g.addColorStop(.5,'rgba(255,255,255,.5)');g.addColorStop(.75,'rgba(255,255,255,.90)');g.addColorStop(1,'#fff');ctx.globalAlpha=1-Math.pow(p,1.6)*.65;ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1}
 paint(0);
 let closed=false;
 const close=()=>{
  if(closed)return;closed=true;
  document.removeEventListener('keydown',close);
  const groups=[document.querySelector('#site-header'),document.querySelector('.quiet-cover-identity'),document.querySelector('.quiet-cover-caption'),document.querySelector('.home-hero-copy'),document.querySelector('.home-portrait')].filter(el=>el&&el.getBoundingClientRect().top<innerHeight);
  if(!reduced.matches && typeof Element.prototype.animate==='function'){
   groups.forEach((el,i)=>el.animate([{opacity:0,translate:'0 9px',filter:'blur(5px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:1500,delay:100+i*100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
  }
  overlay.classList.add('dk-welcome-text-out','dk-welcome-out');
  if(!ctx){veil.style.transition='opacity 2800ms ease';veil.style.opacity='0';setTimeout(()=>overlay.remove(),2850);return;}
  const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/2500);const p=t*t*(3-2*t);paint(p);if(t<1)requestAnimationFrame(frame);else overlay.remove()}requestAnimationFrame(frame);
 };
 overlay.addEventListener('click',close);document.addEventListener('keydown',close,{once:true});
 const lines=[[ko,'안녕하세요, 김단비입니다.'],[zh,'你好，我是金甜雨。']];let t=0;
 for(const [el,line] of lines){for(const ch of line){t+=145;setTimeout(()=>{if(!closed)el.textContent+=ch},t)}t+=280}
 setTimeout(close,t+950);
}
intro();
