'use strict';
const $=id=>document.getElementById(id),visitor=true;
document.body.classList.toggle('visitor',visitor);
const blankCharacter=()=>({id:crypto.randomUUID(),name:'',subtitle:'',bio:'',image:''});
const blankWorld=(name='')=>({id:crypto.randomUUID(),name,title:'Whom do you want to visit?',intro:'选择一张角色牌，听听他们的故事。',image:'',characters:Array.from({length:8},blankCharacter)});
let data={version:1,worlds:[blankWorld('Wonderland'),blankWorld(),blankWorld(),blankWorld()]},db,currentWorld,currentCharacter,editTarget,transitioning=false,activePage;
data=window.PUBLISHED_HOME;
const teamPage=location.pathname.endsWith('/team.html');
if(teamPage)data={version:1,worlds:[blankWorld('Team projects')],books:Array.from({length:3},()=>({...blankCharacter(),url:''}))};
const ready=Promise.resolve();
function persist(){return new Promise((resolve,reject)=>{if(!db)return reject(new Error('存储不可用，请导出备份。'));const tx=db.transaction('content','readwrite');tx.objectStore('content').put(data,'site');tx.oncomplete=()=>{$('save-status').textContent='已保存在当前浏览器 · 请定期导出备份';resolve();};tx.onerror=()=>reject(new Error('保存失败，请导出备份。'));});}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
function pic(src,alt){if(!src)return el('span','image-placeholder','✧');const n=el('img');n.src=src;n.alt=alt;return n;}
function render(){renderBooks();const entries=$('world-entries');entries.replaceChildren();data.worlds.forEach((w,i)=>{if(visitor&&!w.name)return;const card=el('a','world-entry');card.href='#world/'+w.id;card.append(pic(w.image,w.name));const copy=el('span');copy.append(el('small','',String(i+1).padStart(2,'0')+' / ENTER A WORLD'),el('strong','',w.name||'新的世界'),el('em','',w.name?'拜访这个世界里的角色':'预留入口 · 点击编辑'));card.append(copy);entries.append(card);});if(currentWorld)renderWorld();}
function renderWorld(){const w=currentWorld;$('world-label').textContent=(w.name||'UNTITLED WORLD')+' / CHARACTER ARCHIVE';$('characters-title').textContent=w.title;$('world-intro').textContent=w.intro;const cards=$('character-cards');cards.replaceChildren();w.characters.forEach((c,i)=>{if(visitor&&!c.name&&!c.image)return;const b=el('button','tarot'+(!c.name&&!c.image?' empty-card':''));b.append(el('span','roman',String(i+1).padStart(2,'0')),pic(c.image,c.name));const label=el('span','card-title',c.name||'未命名角色');label.append(el('small','',c.subtitle||'等待一个新的故事'));b.append(label);b.onclick=()=>{currentCharacter=c;if(!visitor&&!c.name&&!c.image)openEditor(c,'character');else showCharacter();};cards.append(b);});if(!cards.children.length)cards.append(el('p','empty-message','这个世界的故事，正在慢慢展开。'));}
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
  const hash=location.hash.slice(1)||(teamPage?'library':'home');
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
    document.title=(currentWorld?currentWorld.name:id==='library'?(teamPage?'团队项目':'作品书架'):'Where stories become worlds')+' · Yinze Li';
    revealPage(next);
    if(!reducedMotion.matches)await next.animate([{opacity:0,transform:'translateY('+(direction*(vertical?100:35))+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:vertical?600:420,easing:'cubic-bezier(.16,1,.3,1)'}).finished;
  }finally{overlay.classList.remove('running');transitioning=false;transitionUntil=Date.now()+650;}
  if((location.hash.slice(1)||(teamPage?'library':'home'))!==hash)showPage();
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
function openEditor(target,kind){if(visitor)return;editTarget=target;$('editor-title').textContent=kind==='world'?'编辑世界':kind==='book'?'编辑图书':'编辑角色';$('edit-fields').replaceChildren();const fields=kind==='book'?[['name','作品名称'],['subtitle','类别 / 副标题'],['bio','作品简介'],['url','作品链接（https://… 或站内路径）']]:kind==='world'?[['name','世界名称'],['title','页面标题'],['intro','页面简介']]:[['name','角色名称'],['subtitle','角色副标题'],['quote','角色台词'],['bio','角色故事']];for(const [key,label]of fields){const wrapper=el('label','',label),input=el(key==='bio'||key==='intro'?'textarea':'input');input.name=key;input.value=target[key]||'';input.maxLength=key==='bio'?20000:2000;wrapper.append(input);$('edit-fields').append(wrapper);}$('edit-image').value='';$('remove-image').checked=false;$('edit-error').textContent='';$('editor').showModal();}
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('edit-world').onclick=()=>openEditor(currentWorld,'world');$('edit-character').onclick=()=>{$('character-dialog').close();openEditor(currentCharacter,'character');};
$('edit-form').onsubmit=async e=>{e.preventDefault();const submit=e.submitter;submit.disabled=true;try{const values=Object.fromEntries(new FormData(e.target));let image=editTarget.image;const file=$('edit-image').files[0];if(file){if(!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type)||file.size>10*1024*1024)throw new Error('请选择 10 MB 以内的 PNG、JPG、WebP 或 GIF。');image=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});}if($('remove-image').checked)image='';if(Object.hasOwn(values,'url')&&values.url&&!safeBookURL(values.url))throw new Error('请输入有效的 HTTPS 链接或站内路径。');Object.assign(editTarget,values,{image});render();await persist();$('editor').close();}catch(error){$('edit-error').textContent=error.message||'图片读取失败';}finally{submit.disabled=false;}};
$('add-world').onclick=async()=>{const w=blankWorld();data.worlds.push(w);render();try{await persist();}catch(e){$('save-status').textContent=e.message;}location.hash='world/'+w.id;openEditor(w,'world');};$('add-character').onclick=async()=>{const c=blankCharacter();currentWorld.characters.push(c);renderWorld();try{await persist();}catch(e){$('save-status').textContent=e.message;}openEditor(c,'character');};
$('export-data').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=(teamPage?'yinze-team-projects-':'yinze-worlds-')+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function validImage(s){return typeof s==='string'&&(s===''||/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s));}
$('import-data').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>100*1024*1024)throw new Error('备份文件过大。');const incoming=JSON.parse(await f.text());if(incoming.version!==1||!Array.isArray(incoming.worlds)||!incoming.worlds.length)throw new Error('不是有效的网站备份。');const ids=new Set();for(const w of incoming.worlds){if(typeof w.id!=='string'||ids.has(w.id)||!['name','title','intro'].every(k=>typeof w[k]==='string')||!validImage(w.image)||!Array.isArray(w.characters))throw new Error('世界数据格式不正确。');ids.add(w.id);for(const c of w.characters)if(!['id','name','subtitle','bio'].every(k=>typeof c[k]==='string')||!validImage(c.image))throw new Error('角色数据格式不正确。');}if(incoming.books!==undefined&&(!Array.isArray(incoming.books)||!incoming.books.every(b=>['id','name','subtitle','bio','url'].every(k=>typeof b[k]==='string')&&validImage(b.image)&&(!b.url||safeBookURL(b.url)))))throw new Error('图书数据格式不正确。');if(!confirm('导入将替换当前世界、角色和图书内容。请确认已导出当前备份。'))return;data=incoming;currentWorld=null;render();await persist();location.hash='home';showPage();}catch(error){$('save-status').textContent=error.message;}e.target.value='';};
ready.then(async()=>{ensureBooks();initAtmosphere();try{await persist();}catch(e){$('save-status').textContent=e.message;}render();showPage();});

function safeBookURL(value){try{const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)&&(u.protocol==='https:'||u.origin===location.origin);}catch{return false;}}
function ensureBooks(){if(!Array.isArray(data.books))data.books=Array.from({length:5},()=>({...blankCharacter(),url:''}));data.books.forEach(b=>{if(/^after\s?image$/i.test(b.name.trim()))b.subtitle='GAME DESIGN & DEVELOPMENT · U3D / C#';if(/(?:portrait|protrait|portait)\s*remains/i.test(b.name))b.subtitle='GAME DESIGN & DEVELOPMENT · UE/ BluePrint';if(/^after\s?image$/i.test(b.name.trim())&&!b.url)b.url='afterimage/index.html';if(/(?:portrait|protrait|portait)\s*remains/i.test(b.name)&&!b.url)b.url='portrait/index.html';});}
let selectedBookId='wonderful-main';
function selectBook(b){selectedBookId=b.id;const shelf=document.querySelector('.shelf');shelf.replaceChildren();const cover=el('div','project-book');cover.append(pic(b.image,b.name),el('h2','',b.name));const hue=218+(Math.max(0,data.books.indexOf(b))%4)*12;cover.style.background='linear-gradient(115deg,hsl('+hue+' 22% 43%),hsl('+hue+' 27% 26%))';const copy=el('div','book-description');copy.append(el('p','eyebrow','SELECTED WORK / 作品预览'),el('h2','',b.name),el('p','',b.bio||b.subtitle||'作品介绍即将补充。'));if(b.subtitle)copy.append(el('p','',b.subtitle));if(b.url&&safeBookURL(b.url)){const link=el('a','text-link','打开这本作品 ↗');link.href=b.url;copy.append(link)}else copy.append(el('p','','完整作品页面尚未添加。'));shelf.append(cover,copy);document.querySelectorAll('[data-book-id]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.bookId===b.id)));}
function renderBooks(){ensureBooks();if(!teamPage&&!data.books.some(b=>b.id==='wonderful-main'))data.books.unshift({id:'wonderful-main',name:'Wonderful Madness Land',subtitle:'GAME DESIGN & DEVELOPMENT · Unity / C#',bio:'以《爱丽丝梦游仙境》为灵感的 2D 横版跳跃解谜游戏。探索封闭的房间，改变体型，寻找逐渐崩塌的仙境中的出口。',image:'assets/hero.png',url:'wonderland/index.html'});const slots=$('book-slots');slots.replaceChildren();data.books.forEach((b,i)=>{
  if(visitor&&!b.name)return;
  const slot=el('article','book-slot');
  const bookURL=b.url||(/^after\s?image$/i.test(b.name.trim())?'afterimage/index.html':'');
    const book=el('button','reserve-book');book.type='button';book.dataset.bookId=b.id;book.setAttribute('aria-pressed',String(b.id===selectedBookId));
  book.style.setProperty('--book-hue',String(218+(i%4)*12));
  book.append(el('span','reserve-number','VOL. '+String(i+1).padStart(2,'0')),pic(b.image,b.name),el('strong','',b.name||'A story to come'),el('small','',b.subtitle||'下一段故事')); 
  book.onclick=()=>{if(b.name){selectBook(b);document.querySelector('.shelf').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});}else if(!visitor)openEditor(b,'book');};
  if(visitor&&!b.name){book.disabled=true;book.setAttribute('aria-label',b.name+'，暂未添加作品链接');}
  slot.append(book);if(b.bio)slot.append(el('p','book-summary',b.bio));
  if(!visitor){const edit=el('button','subtle edit-only',b.name?'编辑这本书':'＋ 填写作品');edit.onclick=()=>openEditor(b,'book');slot.append(edit);}slots.append(slot);
});if(!teamPage)selectBook(data.books.find(b=>b.id===selectedBookId)||data.books.find(b=>b.name));}
$('add-book').onclick=async()=>{ensureBooks();const b={...blankCharacter(),url:''};data.books.push(b);renderBooks();try{await persist();}catch(e){$('save-status').textContent=e.message;}openEditor(b,'book');};
function initAtmosphere(){
  const rain=document.querySelector('.rain-layer'),lines=document.querySelector('.fall-lines');
  for(let i=0;i<32;i++){const drop=el('i');drop.style.cssText='--x:'+((i*31.7)%100)+'%;--delay:'+(-i*.37)+'s;--duration:'+(2.4+i%5*.36)+'s;--length:'+(25+i%4*16)+'px';rain.append(drop);}
  for(let i=0;i<22;i++){const line=el('i');line.style.cssText='--x:'+((i*47.3)%100)+'%;--delay:'+(-i*.061)+'s;--duration:'+(0.36+i%4*.09)+'s;--length:'+(18+i%5*7)+'vh';lines.append(line);}
}

// Keep local editing on the original game origin, preserving its saved image/text edits.
if(location.hostname==='127.0.0.1'&&location.port==='4174'){
  document.querySelectorAll('a[href="wonderland/index.html"]').forEach(a=>a.href='http://127.0.0.1:4173/#cover');
}
