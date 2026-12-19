const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function intro(){
 if(reduced.matches || document.body.dataset.page!=='home')return;
 try{if(sessionStorage.getItem('dk-welcome'))return;sessionStorage.setItem('dk-welcome','1')}catch{return}
 const overlay=document.createElement('div');overlay.className='dk-welcome';overlay.setAttribute('aria-hidden','true');
 const ko=document.createElement('div'),zh=document.createElement('div');ko.className='dk-welcome-ko';zh.className='dk-welcome-zh';zh.lang='zh';overlay.append(ko,zh);document.body.append(overlay);
 let closed=false;const close=()=>{if(closed)return;closed=true;overlay.classList.add('dk-welcome-text-out');setTimeout(()=>{overlay.classList.add('dk-welcome-out');setTimeout(()=>overlay.remove(),1250)},300)};
 overlay.addEventListener('click',close);document.addEventListener('keydown',close,{once:true});
 const lines=[[ko,'안녕하세요, 김단비입니다.'],[zh,'你好，我是金甜雨。']];let t=0;
 for(const [el,line] of lines){for(const ch of line){t+=220;setTimeout(()=>{if(!closed)el.textContent+=ch},t)}t+=400}
 setTimeout(close,t+950);
}
intro();
