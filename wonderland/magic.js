'use strict';
// The two title images retain their supplied transparent margins.
const titleFrame=document.querySelector('.title-crop');
const redTitle=document.createElement('img');redTitle.src='assets/title-red.png';redTitle.alt='';redTitle.className='red-title';titleFrame.append(redTitle);registerSlot('title-red.png','红色世界 · 标题',redTitle);
const titleSpark=document.createElement('span');titleSpark.className='title-spark';titleSpark.setAttribute('aria-hidden','true');titleSpark.textContent='✦';titleFrame.append(titleSpark);
let titleTimer;function startTitleCycle(){clearInterval(titleTimer);if(reducedMotion.matches||document.hidden)return;titleTimer=setInterval(()=>{if(!document.querySelector('#cover').getBoundingClientRect().bottom||document.querySelector('#cover').getBoundingClientRect().bottom<0)return;titleFrame.classList.toggle('other-world');titleFrame.classList.remove('casting');void titleFrame.offsetWidth;titleFrame.classList.add('casting');},7000);}
startTitleCycle();document.addEventListener('visibilitychange',startTitleCycle);reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){titleFrame.classList.remove('other-world','casting');}startTitleCycle();});
// A separate button preserves the map's ordinary image viewer interaction.
const roomImage=document.querySelector('#room .map>img');const mirrorMap=document.createElement('div');mirrorMap.className='mirror-map';roomImage.before(mirrorMap);mirrorMap.append(roomImage);
const mirrorButton=document.createElement('button');mirrorButton.type='button';mirrorButton.className='mirror-secret';mirrorButton.setAttribute('aria-label','凝视镜子，发现镜中的爱丽丝');mirrorButton.title='镜子里，是谁？';mirrorMap.append(mirrorButton);
const mirrorDialog=document.createElement('dialog');mirrorDialog.id='mirror-dialog';mirrorDialog.setAttribute('aria-label','镜中的爱丽丝');mirrorDialog.innerHTML='<button type="button" class="mirror-close" aria-label="关闭镜子彩蛋">关闭 ×</button><img src="assets/mirror-alice.png" alt="镜中的爱丽丝"><p>镜子的另一面。</p>';document.body.append(mirrorDialog);registerSlot('mirror-alice.png','镜子彩蛋 · 爱丽丝',mirrorDialog.querySelector('img'));mirrorButton.onclick=()=>mirrorDialog.showModal();mirrorDialog.querySelector('button').onclick=()=>mirrorDialog.close();mirrorDialog.addEventListener('click',e=>{if(e.target===mirrorDialog)mirrorDialog.close();});
// Logo interlude replaces the previous page-turn sheet, including newly added chapter links.
registerSlot('transition-logo.png','章节转场 · Logo');
const logoPreload=new Image();logoPreload.src='assets/transition-logo.png';
document.addEventListener('click',async event=>{
 const link=event.target.closest('[data-page-turn],.cover-page .text-link');
 if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const href=link.getAttribute('href');if(!href?.startsWith('#'))return;const target=document.getElementById(href.slice(1));if(!target)return;
 if(reducedMotion.matches)return;event.preventDefault();if(turning)return;turning=true;
 const layer=document.createElement('div');layer.className='logo-interlude';layer.setAttribute('aria-hidden','true');const img=document.createElement('img');img.src=urls.get('transition-logo.png')||'assets/transition-logo.png';img.alt='';layer.append(img);document.body.append(layer);
 try{await layer.animate([{opacity:0},{opacity:1}],{duration:260,fill:'forwards'}).finished;
 const previous=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';target.scrollIntoView({behavior:'instant',block:'start'});document.documentElement.style.scrollBehavior=previous;history.pushState(null,'',href);target.tabIndex=-1;target.focus({preventScroll:true});
 await img.animate([{transform:'scale(.9)',opacity:.6},{transform:'scale(1)',opacity:1},{transform:'scale(1.04)',opacity:1}],{duration:650,easing:'ease-out',fill:'forwards'}).finished;
 await layer.animate([{opacity:1},{opacity:0}],{duration:350,fill:'forwards'}).finished;
 }finally{layer.remove();turning=false;}
});
// Apply existing overrides to the extra assets without changing saved user files.

// Hang each study from its tape when it first enters the viewport.
(() => {
  const cards = [...document.querySelectorAll('#world .world-gallery > .study')];
  const running = new Map();
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const entering = entries.filter(entry => entry.isIntersecting);
    entering.forEach((entry, index) => {
      const card = entry.target;
      observer.unobserve(card);
      if (reducedMotion.matches) return;
      const rest = getComputedStyle(card).transform;
      const direction = cards.indexOf(card) % 2 ? -1 : 1;
      const animation = card.animate([
        { opacity: 0, transform: `translateY(-90px) rotate(${direction * 7}deg)`, offset: 0 },
        { opacity: 1, transform: `translateY(8px) rotate(${-direction * 3.5}deg)`, offset: .48 },
        { opacity: 1, transform: `translateY(-3px) rotate(${direction * 2}deg)`, offset: .7 },
        { opacity: 1, transform: `translateY(1px) rotate(${-direction * .7}deg)`, offset: .86 },
        { opacity: 1, transform: rest === 'none' ? 'translateY(0) rotate(0)' : rest, offset: 1 }
      ], { duration: 1150, delay: Math.min(index, 3) * 130, easing: 'ease-in-out', fill: 'backwards' });
      running.set(card, animation);
      animation.finished.then(() => running.delete(card)).catch(() => running.delete(card));
    });
  }, { threshold: .12 });
  cards.forEach(card => observer.observe(card));
  document.querySelector('#world .world-gallery')?.addEventListener('focusin', event => {
    const card = event.target.closest('.study');
    if (card) { running.get(card)?.cancel(); observer.unobserve(card); }
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) { running.forEach(animation => animation.cancel()); running.clear(); }
  });
})();
