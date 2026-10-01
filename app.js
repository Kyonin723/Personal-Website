'use strict';
const $=id=>document.getElementById(id),visitor=true;
document.body.classList.toggle('visitor',visitor);
const blankCharacter=()=>({id:crypto.randomUUID(),name:'',subtitle:'',bio:'',image:''});
const blankWorld=(name='')=>({id:crypto.randomUUID(),name,title:'Whom do you want to visit?',intro:'选择一张角色牌，听听他们的故事。',image:'',characters:Array.from({length:8},blankCharacter)});
let data={version:1,worlds:[blankWorld('Wonderland'),blankWorld(),blankWorld(),blankWorld()]},db,currentWorld,currentCharacter,editTarget,transitioning=false,activePage;
const ready=Promise.resolve();
data={"version":1,"worlds":[{"id":"c0c6d7e0-37eb-4b9c-9325-efa1f32bd194","name":"Wonderland","title":"Whom do you want to visit?","intro":"选择一张角色牌，听听他们的故事。","image":"","characters":[{"id":"66d090e7-3587-44ed-90b0-d4fbe5270d43","name":"Alice Wonder","subtitle":"失去一切的女孩","bio":"","image":"assets/published-1.jpg"},{"id":"6f1235ae-0893-435e-b598-74ff19ce6a6d","name":"Miri","subtitle":"睡不醒的老鼠","bio":"","image":"assets/published-2.jpg"},{"id":"d244551a-ca27-4725-99f3-9d9b0e343f07","name":"Cheshire","subtitle":"‘这条路是向前还是向后？’","bio":"","image":"assets/published-3.jpg"},{"id":"7df0d79e-edc8-4f7a-8290-392a6bf8f1a7","name":"","subtitle":"","bio":"","image":""},{"id":"373c2b4f-53a9-47f7-ab04-ee35772e94ce","name":"","subtitle":"","bio":"","image":""},{"id":"c3e6220a-c3a2-4e56-8340-6ea4236a9cfd","name":"","subtitle":"","bio":"","image":""},{"id":"ccd7d46e-1b78-4015-bc37-b59d4908fb0f","name":"","subtitle":"","bio":"","image":""},{"id":"bfc3f99d-440e-4ce3-9543-af97fe80fc1e","name":"","subtitle":"","bio":"","image":""}]},{"id":"3dcbcb32-b26b-492b-9e01-222b0a2fac6a","name":"","title":"Whom do you want to visit?","intro":"选择一张角色牌，听听他们的故事。","image":"","characters":[{"id":"fb7a9d1c-e080-4e79-93fd-7ab1892e61d7","name":"","subtitle":"","bio":"","image":""},{"id":"f02360ec-bde8-48fc-a15e-42fd227d2bb4","name":"","subtitle":"","bio":"","image":""},{"id":"fac92e3c-5d2a-497f-bdf6-8d66eef36165","name":"","subtitle":"","bio":"","image":""},{"id":"d3793595-6ca9-49ea-9e04-2a587cf357fc","name":"","subtitle":"","bio":"","image":""},{"id":"630b60a9-994c-4957-8816-27018bfde708","name":"","subtitle":"","bio":"","image":""},{"id":"d1f8ff4d-1b78-47c7-a54a-d9cf02fb4c67","name":"","subtitle":"","bio":"","image":""},{"id":"c0a3ed37-14dd-40b2-bfab-bfb051b319df","name":"","subtitle":"","bio":"","image":""},{"id":"884c8aa0-e853-490c-b49d-ca65056ab905","name":"","subtitle":"","bio":"","image":""}]},{"id":"516b3abc-bc96-475b-abe1-40fd30ce1b6a","name":"","title":"Whom do you want to visit?","intro":"选择一张角色牌，听听他们的故事。","image":"","characters":[{"id":"a6f1492f-7fc9-47a8-bd16-a53d0e403591","name":"","subtitle":"","bio":"","image":""},{"id":"c9152746-24fb-49d3-a7c9-9ffb42523697","name":"","subtitle":"","bio":"","image":""},{"id":"5b0b3a6b-683f-4944-af2e-5c6005f5b1b9","name":"","subtitle":"","bio":"","image":""},{"id":"e855d45e-0685-4fdb-9dc5-f76483b6fc32","name":"","subtitle":"","bio":"","image":""},{"id":"68ca2507-bb13-4027-836e-d35f00c89c1e","name":"","subtitle":"","bio":"","image":""},{"id":"355f35e0-584f-4208-b09d-1e56a1675796","name":"","subtitle":"","bio":"","image":""},{"id":"9931f371-dd09-4848-b5ba-0868dd2a8245","name":"","subtitle":"","bio":"","image":""},{"id":"a379777d-26d8-48d6-81a6-388c72ecaebe","name":"","subtitle":"","bio":"","image":""}]},{"id":"e3930173-18db-42e1-b86a-5b812eee28ca","name":"","title":"Whom do you want to visit?","intro":"选择一张角色牌，听听他们的故事。","image":"","characters":[{"id":"dcb55304-5b0c-4863-a03a-0340a21f777a","name":"","subtitle":"","bio":"","image":""},{"id":"b2a2574e-8b72-4419-8f6d-6c0725af1157","name":"","subtitle":"","bio":"","image":""},{"id":"b34b32ac-9885-4338-a45b-cb92285453b5","name":"","subtitle":"","bio":"","image":""},{"id":"fa314df4-2ec5-4d79-949f-1c1663acf09b","name":"","subtitle":"","bio":"","image":""},{"id":"b3389e2b-2d29-4cfb-a297-4f7f53aa716a","name":"","subtitle":"","bio":"","image":""},{"id":"094b9ca0-226f-4d4e-9ed6-1bc2a868f403","name":"","subtitle":"","bio":"","image":""},{"id":"9690fc34-a889-432d-b62d-1307ab8cceed","name":"","subtitle":"","bio":"","image":""},{"id":"9c17813a-954e-4da0-aaac-16a69a5cecc9","name":"","subtitle":"","bio":"","image":""}]}],"books":[{"id":"bdfc40b0-017f-41c1-8356-9cd1a35af6bf","name":"AfterImage","subtitle":"2D-3D解密游戏","bio":"某一天，世界突然分裂成了二维与三维两个维度。你收到了来自兄弟的求救信号——他在那场事故中也被卷入了维度的分裂之中。然而，由于你拥有在维度间穿梭的能力，并未受到波及，因此唯有你能拯救你的兄弟。","image":"assets/published-4.png","url":"afterimage/index.html"},{"id":"2d0aa1ed-ab3b-40e6-8510-f290e6b50d36","name":"Protrait Remains","subtitle":"Horror Narrative Project（UE）恐怖叙事向游戏","bio":"十九世纪末，著名音乐家格雷感到有些疲惫。他英俊潇洒，是一位钢琴家，因其俊朗的外表而深受贵族们的喜爱。由于与魔鬼做了一笔交易，他拥有了永葆青春的容颜，无人知晓他的真实年龄。然而，他的声望却日渐衰落，他对如今的生活感到迷茫困惑，终日沉溺于美酒佳人之中。\n一天，在参加完一场宴会后，他正走在回家的路上，突然看到一个黑影站在门口。还没等他反应过来，他就昏了过去。当他再次醒来时，发现自己身处钢琴房，却似乎失去了一部分记忆，仿佛与某个人有关……","image":"assets/published-5.jpg","url":"portrait/index.html"},{"id":"a1557666-21df-427e-a1b1-24c26cceda34","name":"","subtitle":"","bio":"","image":"","url":""},{"id":"c1a9f738-3433-477d-8cef-e47443aa99ba","name":"","subtitle":"","bio":"","image":"","url":""},{"id":"5cf4d04d-d12c-48b1-96a1-f9818bcbf213","name":"","subtitle":"","bio":"","image":"","url":""}]};
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
function pic(src,alt){if(!src)return el('span','image-placeholder','✧');const n=el('img');n.src=src;n.alt=alt;return n;}
function render(){renderBooks();const entries=$('world-entries');entries.replaceChildren();data.worlds.forEach((w,i)=>{if(visitor&&!w.name)return;const card=el('a','world-entry');card.href='#world/'+w.id;card.append(pic(w.image,w.name));const copy=el('span');copy.append(el('small','',String(i+1).padStart(2,'0')+' / ENTER A WORLD'),el('strong','',w.name||'新的世界'),el('em','',w.name?'拜访这个世界里的角色':'预留入口 · 点击编辑'));card.append(copy);entries.append(card);});if(currentWorld)renderWorld();}
function renderWorld(){const w=currentWorld;$('world-label').textContent=(w.name||'UNTITLED WORLD')+' / CHARACTER ARCHIVE';$('characters-title').textContent=w.title;$('world-intro').textContent=w.intro;const cards=$('character-cards');cards.replaceChildren();w.characters.forEach((c,i)=>{if(visitor&&!c.name&&!c.image)return;const b=el('button','tarot'+(!c.name&&!c.image?' empty-card':''));b.append(el('span','roman',String(i+1).padStart(2,'0')),pic(c.image,c.name));const label=el('span','card-title',c.name||'未命名角色');label.append(el('small','',c.subtitle||'等待一个新的故事'));b.append(label);b.onclick=()=>{currentCharacter=c;showCharacter();};cards.append(b);});if(!cards.children.length)cards.append(el('p','empty-message','这个世界的故事，正在慢慢展开。'));}
function showCharacter(){$('character-world').textContent=currentWorld.name+' / CHARACTER';$('character-name').textContent=currentCharacter.name||'未命名角色';$('character-copy').textContent=currentCharacter.bio||'故事即将展开。';$('character-image').hidden=!currentCharacter.image;if(currentCharacter.image)$('character-image').src=currentCharacter.image;$('character-image').alt=currentCharacter.name;$('character-dialog').showModal();}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let transitionUntil=0;
function revealPage(page){
  page.querySelectorAll('.reveal').forEach(n=>{n.classList.remove('revealed');revealObserver.unobserve(n);});
  const nodes=page.querySelectorAll('.home-heading>* ,.intro,.world-entry,.section-heading>*,.shelf,.book-slot,.reserve-heading,.library-entry');
  nodes.forEach((node,i)=>{node.classList.add('reveal');node.style.setProperty('--entrance-delay',Math.min(i%5*85,340)+'ms');revealObserver.observe(node);});
}
const revealObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('revealed');revealObserver.unobserve(e.target);}},{threshold:.08});
async function showPage(){
  if(transitioning)return;
  transitioning=true;
  const hash=location.hash.slice(1)||'home';
  currentWorld=data.worlds.find(w=>hash==='world/'+w.id)||(hash==='characters'?data.worlds[0]:null);
  const id=currentWorld?'characters':hash==='library'?'library':'home',next=$(id);
  const vertical=activePage&&((activePage.id==='home'&&id==='library')||(activePage.id==='library'&&id==='home'));
  const direction=id==='home'?-1:1;
  const overlay=document.querySelector('.fall-lines');
  try{
    if(activePage&&activePage!==next&&!reducedMotion.matches){
      if(vertical){overlay.classList.toggle('rising',direction<0);overlay.classList.add('running');}
      await activePage.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY('+(-direction*(vertical?110:35))+'px) scale(.98)'}],{duration:vertical?360:220,easing:'ease-in',fill:'forwards'}).finished;
    }
    document.querySelectorAll('.screen').forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.hidden=p!==next;});
    if(currentWorld)renderWorld();activePage=next;window.scrollTo(0,0);
    document.querySelectorAll('header nav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.title=(currentWorld?currentWorld.name:id==='library'?'作品书架':'Where stories become worlds')+' · Yinze Li';
    revealPage(next);
    if(!reducedMotion.matches)await next.animate([{opacity:0,transform:'translateY('+(direction*(vertical?100:35))+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:vertical?600:420,easing:'cubic-bezier(.16,1,.3,1)'}).finished;
  }finally{overlay.classList.remove('running');transitioning=false;transitionUntil=Date.now()+650;}
  if((location.hash.slice(1)||'home')!==hash)showPage();
}
window.addEventListener('hashchange',()=>ready.then(showPage));
let wheelTotal=0,wheelTime=0,touchStart=null,touchRoute=null;
function scrollRoute(delta){
  if(transitioning||Date.now()<transitionUntil||document.querySelector('dialog[open]'))return null;
  if(activePage?.id==='home'&&delta>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-8)return 'library';
  if(activePage?.id==='library'&&delta<0&&scrollY<=5)return 'home';
  return null;
}
window.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.target.closest('input,textarea,select,dialog'))return;
  const route=scrollRoute(e.deltaY);if(!route){wheelTotal=0;return;}
  const now=Date.now();if(now-wheelTime>250||Math.sign(wheelTotal)!==Math.sign(e.deltaY))wheelTotal=0;
  wheelTime=now;wheelTotal+=e.deltaY;
  if(Math.abs(wheelTotal)>150){wheelTotal=0;location.hash=route;}
},{passive:true});
window.addEventListener('touchstart',e=>{touchStart=e.touches[0].clientY;touchRoute={down:scrollRoute(1),up:scrollRoute(-1)};},{passive:true});
window.addEventListener('touchend',e=>{if(touchStart===null)return;const delta=touchStart-e.changedTouches[0].clientY;const route=delta>0?touchRoute.down:touchRoute.up;if(Math.abs(delta)>90&&route&&scrollRoute(delta)===route)location.hash=route;touchStart=null;},{passive:true});
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
ready.then(()=>{ensureBooks();initAtmosphere();render();showPage();});
function safeBookURL(value){try{const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)&&(u.protocol==='https:'||u.origin===location.origin);}catch{return false;}}
function ensureBooks(){if(!Array.isArray(data.books))data.books=Array.from({length:5},()=>({...blankCharacter(),url:''}));data.books.forEach(b=>{if(/^after\s?image$/i.test(b.name.trim())&&!b.url)b.url='afterimage/index.html';if(/(?:portrait|protrait|portait)\s*remains/i.test(b.name)&&!b.url)b.url='portrait/index.html';});}
function renderBooks(){ensureBooks();const slots=$('book-slots');slots.replaceChildren();data.books.forEach((b,i)=>{
  if(visitor&&!b.name)return;
  const slot=el('article','book-slot');
  const bookURL=b.url||(/^after\s?image$/i.test(b.name.trim())?'afterimage/index.html':'');
    const book=el(bookURL?'a':'button','reserve-book');if(bookURL)book.href=bookURL;else book.type='button';
  book.style.setProperty('--book-hue',String(218+(i%4)*12));
  book.append(el('span','reserve-number','VOL. '+String(i+2).padStart(2,'0')),pic(b.image,b.name),el('strong','',b.name||'A story to come'),el('small','',b.subtitle||'下一段故事')); 
  
  if(visitor&&!bookURL){book.disabled=true;book.setAttribute('aria-label',b.name+'，暂未添加作品链接');}
  slot.append(book);if(b.bio)slot.append(el('p','book-summary',b.bio));slots.append(slot);
  
});}
function initAtmosphere(){
  const rain=document.querySelector('.rain-layer'),lines=document.querySelector('.fall-lines');
  for(let i=0;i<32;i++){const drop=el('i');drop.style.cssText='--x:'+((i*31.7)%100)+'%;--delay:'+(-i*.37)+'s;--duration:'+(2.4+i%5*.36)+'s;--length:'+(25+i%4*16)+'px';rain.append(drop);}
  for(let i=0;i<22;i++){const line=el('i');line.style.cssText='--x:'+((i*47.3)%100)+'%;--delay:'+(-i*.061)+'s;--duration:'+(0.36+i%4*.09)+'s;--length:'+(18+i%5*7)+'vh';lines.append(line);}
}

