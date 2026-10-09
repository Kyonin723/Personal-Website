'use strict';
// Uses the existing editor and IndexedDB data; the stage is a presentation of it.
const originalRenderWorld=renderWorld,originalShowCharacter=showCharacter;
let archiveEntered=false;
window.addEventListener('hashchange',()=>{if(location.hash!=='#world/3dcbcb32-b26b-492b-9e01-222b0a2fac6a')archiveEntered=false;});
renderWorld=function(){
 originalRenderWorld();
 const archive=currentWorld.id==='3dcbcb32-b26b-492b-9e01-222b0a2fac6a';
 document.getElementById('characters').dataset.archive=archive?'corporate':'storybook';
 document.getElementById('character-dialog').dataset.archive=archive?'corporate':'storybook';
 if(archive){document.getElementById('world-label').textContent=(currentWorld.name||'COMPANY & UNIT')+' / PERSONNEL ARCHIVE';if(currentWorld.title==='Whom do you want to visit?')document.getElementById('characters-title').textContent='Personnel records.';if(currentWorld.intro==='选择一张角色牌，听听他们的故事。')document.getElementById('world-intro').textContent='公司与部队 / 选择工牌，查阅人员档案。';}
 let stage=document.getElementById('character-stage');
 if(!stage){stage=document.createElement('article');stage.id='character-stage';stage.className='character-stage';stage.setAttribute('aria-live','polite');document.getElementById('character-cards').before(stage);}
 const filled=currentWorld.characters.filter(c=>c.name||c.image);
 if(!currentWorld.characters.includes(currentCharacter)||(!currentCharacter?.name&&!currentCharacter?.image))currentCharacter=filled[0]||currentWorld.characters[0];
 if(archive&&!archiveEntered){archiveEntered=true;showArchiveLoading();}
 renderMilitaryRow(archive);
 drawDossier();
};
showCharacter=function(){drawDossier();document.getElementById('character-stage').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'center'});};
function drawDossier(){
 const stage=document.getElementById('character-stage');if(!stage||!currentCharacter)return;
 stage.replaceChildren();const c=currentCharacter,portrait=el('div','portrait-plinth');portrait.dataset.unit=c.group==='military'?'military':'company';const art=pic(c.image,c.name);portrait.append(art);
 if(currentWorld.id==='3dcbcb32-b26b-492b-9e01-222b0a2fac6a'){
 const number=String(currentWorld.characters.indexOf(c)+1).padStart(3,'0');
 portrait.prepend(el('span','badge-clip',''),el('div','badge-heading','PERSONNEL / ID CARD'));
 const identity=el('div','badge-identity');identity.append(el('small','','NAME / 姓名'),el('strong','',c.name||'待录入人员'),el('small','','RECORD NO. / '+number));portrait.append(identity,el('div','badge-barcode',''));portrait.setAttribute('aria-label','人员工牌');
 }
 const loading=el('div','cast-loading','Now Loading…');loading.setAttribute('role','status');stage.append(loading);
 const finish=()=>{loading.hidden=true;};
 if(art.tagName==='IMG'){art.addEventListener('load',finish,{once:true});art.addEventListener('error',()=>{loading.textContent='图片暂时无法加载';},{once:true});if(art.complete)finish();}else finish();
 const dossier=el('div','character-dossier');dossier.append(el('h2','',c.name||'A story to come'),el('p','cast-subtitle',c.subtitle||'等待被写下的名字'),el('p','cast-story',c.bio||'这位角色的故事，等待你来书写。'));
 const controls=el('div','cast-controls'),filled=currentWorld.characters.filter(v=>v.name||v.image),index=filled.indexOf(c);
 for(const [label,delta] of [['←',-1],['→',1]]){const b=el('button','',label);b.type='button';b.setAttribute('aria-label',delta<0?'上一位角色':'下一位角色');b.disabled=filled.length<2;b.onclick=()=>{currentCharacter=filled[(index+delta+filled.length)%filled.length];drawDossier();};controls.append(b);}
 if(!visitor){const edit=el('button','edit-only','编辑角色');edit.onclick=()=>openEditor(c,'character');controls.append(edit);}
 const full=el('button','','完整档案');full.onclick=originalShowCharacter;controls.append(full,el('span','cast-folio',String(Math.max(0,index)+1).padStart(2,'0')+' / '+String(Math.max(1,filled.length)).padStart(2,'0')));dossier.append(controls);if(currentWorld.id==='3dcbcb32-b26b-492b-9e01-222b0a2fac6a'){const mark=el('span','archive-document-mark','PERSONNEL DEPT. / FILE COPY');mark.setAttribute('aria-hidden','true');dossier.append(mark);}stage.append(portrait,dossier);
 const spoken=c.quote||(/^['‘“]/.test(c.subtitle||'')?c.subtitle:'');
 const line=el('blockquote','character-quote');line.append(el('span','quote-speaker',c.name||'CHARACTER'),el('p','',spoken||'角色台词，等待你来书写。'));stage.append(line);
 document.querySelectorAll('#character-cards .tarot').forEach((b,i)=>{const roster=currentWorld.characters;const list=visitor?roster.filter(v=>v.name||v.image):roster;b.setAttribute('aria-pressed',String(list[i]===c));});
}
ready.then(()=>{if(currentWorld)renderWorld();});

function showArchiveLoading(){
 document.querySelector('.archive-loading')?.remove();
 const overlay=el('div','archive-loading'),sheet=el('div','archive-loading-sheet'),typed=el('div','archive-typed');
 overlay.setAttribute('role','status');overlay.setAttribute('aria-label','正在调取人员档案');
 sheet.append(el('small','','COMPANY / UNIT · RECORDS DEPARTMENT'),typed);overlay.append(sheet);document.body.append(overlay);
 const text='ACCESSING PERSONNEL ARCHIVE...\n正在调取公司与部队档案。';typed.style.whiteSpace='pre-line';
 let index=0;const dismiss=()=>{overlay.classList.add('leaving');setTimeout(()=>overlay.remove(),260);};
 if(reducedMotion.matches){typed.textContent=text;setTimeout(dismiss,200);return;}
 const tick=()=>{if(!overlay.isConnected)return;if(location.hash!=='#world/3dcbcb32-b26b-492b-9e01-222b0a2fac6a'){overlay.remove();return;}typed.textContent=text.slice(0,++index);if(index<text.length)setTimeout(tick,30);else setTimeout(dismiss,230);};tick();
}

function renderMilitaryRow(){document.getElementById('military-archive')?.remove();}
const archiveOriginalEditor=openEditor;
openEditor=function(target,kind){archiveOriginalEditor(target,kind);if(visitor||kind!=='character'||currentWorld?.id!=='3dcbcb32-b26b-492b-9e01-222b0a2fac6a')return;const label=el('label','','所属档案'),select=el('select');select.name='group';for(const [value,text]of [['company','公司成员'],['military','军队成员']]){const option=el('option','',text);option.value=value;select.append(option);}select.value=target.group||'company';label.append(select);document.getElementById('edit-fields').append(label);};



