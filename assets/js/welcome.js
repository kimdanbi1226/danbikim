const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function intro(){
 if(reduced.matches || document.body.dataset.page!=='home')return;
 try{if(sessionStorage.getItem('dk-welcome'))return;sessionStorage.setItem('dk-welcome','1')}catch{return}
 const overlay=document.createElement('div');overlay.className='dk-welcome';overlay.setAttribute('aria-hidden','true');
 const ko=document.createElement('div'),zh=document.createElement('div');ko.className='dk-welcome-ko';zh.className='dk-welcome-zh';zh.lang='zh';const veil=document.createElement('div');veil.className='dk-welcome-veil';overlay.append(veil,ko,zh);document.body.append(overlay);
 let closed=false;
 const close=()=>{
  if(closed)return;closed=true;
  document.removeEventListener('keydown',close);
  const groups=[document.querySelector('#site-header'),document.querySelector('.quiet-cover-identity'),document.querySelector('.quiet-cover-caption'),document.querySelector('.home-hero-copy'),document.querySelector('.home-portrait')].filter(el=>el&&el.getBoundingClientRect().top<innerHeight);
  if(!reduced.matches && typeof Element.prototype.animate==='function'){
   groups.forEach((el,i)=>el.animate([{opacity:0,translate:'0 9px',filter:'blur(5px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:1500,delay:100+i*100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
  }
  overlay.classList.add('dk-welcome-text-out','dk-welcome-out');
  setTimeout(()=>overlay.remove(),1900);
 };
 overlay.addEventListener('click',close);document.addEventListener('keydown',close,{once:true});
 const lines=[[ko,'안녕하세요, 김단비입니다.'],[zh,'你好，我是金甜雨。']];let t=0;
 for(const [el,line] of lines){for(const ch of line){t+=220;setTimeout(()=>{if(!closed)el.textContent+=ch},t)}t+=400}
 setTimeout(close,t+950);
}
intro();
