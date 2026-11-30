'use strict';
const localEditing=false;
document.documentElement.classList.toggle('local-editing',localEditing);
const chineseStory=[
'爱丽丝·旺达原本拥有一个幸福美满的家庭：博学的父亲、温柔的母亲、体贴的姐姐、可爱的妹妹，以及一位古灵精怪的家庭教师。她本该永远生活在这幸福的幻想中，直到母亲生病，父亲变得暴躁，姐姐承担起照顾姐妹俩的重任。爱丽丝是个调皮又充满想象力的孩子，但在19世纪的英国，这样的女孩如果没有家庭的庇护是无法茁壮成长的。她的小妹妹也像母亲一样体弱多病。爱丽丝在这种缺乏父母关爱的环境中长大，她的固执、调皮和叛逆与淑女的理想相去甚远。她们之间的关系开始出现裂痕；曾经被快乐掩盖的异常开始显现——最近，他们发现爱丽丝总是自言自语……最终，只有她已故的母亲、沮丧的父亲、默默忍受一切的姐姐、卧床不起的妹妹，以及最后，她自己，被送进了精神病院。',
'我们的小爱丽丝·旺达有一个从未告诉过任何人的秘密：一只白兔住在阁楼的一个手提箱里。如果她打开手提箱，就能真正进入那个梦幻般的世界，和娃娃们一起跳舞。19世纪的英国缺乏对精神疾病的研究，精神病院的生活十分艰难，直到她的家庭教师路易斯·卡罗尔给她带来了那个手提箱。爱丽丝再次进入了仙境，但梦境开始崩塌。她的伙伴们逐渐变成了精神病院里其他病人的样子，她的白兔也消失了。爱丽丝知道，只有她才能拯救一切，也只有她才能拯救自己。'];
const storyHeading=document.querySelector('#story h2'),englishCopy=document.querySelector('.story-copy');englishCopy.id='story-en';
const chineseCopy=document.createElement('div');chineseCopy.id='story-zh';chineseCopy.className='story-copy chinese-story';chineseCopy.lang='zh-CN';chineseStory.forEach(text=>{const p=document.createElement('p');p.textContent=text;chineseCopy.append(p);});englishCopy.before(chineseCopy);
const englishHeading=document.createElement('h2');englishHeading.id='story-heading-en';englishHeading.innerHTML=storyHeading.innerHTML;englishHeading.lang='en';storyHeading.id='story-heading-zh';storyHeading.textContent='一个手提箱，一只白兔。\n一个逐渐崩塌的世界。';storyHeading.after(englishHeading);
const languageNav=document.createElement('div');languageNav.className='story-language';languageNav.setAttribute('role','group');languageNav.setAttribute('aria-label','故事语言');languageNav.innerHTML='<button type="button" data-story-lang="zh" aria-pressed="true">中文</button><button type="button" data-story-lang="en" aria-pressed="false">English</button>';storyHeading.before(languageNav);
function setStoryLanguage(language){const zh=language==='zh';chineseCopy.hidden=!zh;storyHeading.hidden=!zh;englishCopy.hidden=zh;englishHeading.hidden=zh;languageNav.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.storyLang===language)));}
languageNav.addEventListener('click',event=>{const button=event.target.closest('button');if(button)setStoryLanguage(button.dataset.storyLang);});setStoryLanguage('zh');
document.querySelector('.image-hint').textContent='点击图片放大查看';
// Editing affordances are available only on the local authoring host.
const authorOnly='#asset-editor-open,#asset-editor,#viewer-replace,[data-edit-image],.personal-link details,.image-hint';
document.querySelectorAll(authorOnly).forEach(element=>element.classList.add('author-only'));
document.querySelectorAll('.step-figure figcaption').forEach((caption,i)=>{caption.firstChild.textContent=stepNames[i]+' ';});
if(!localEditing){document.querySelectorAll('.step-figure').forEach(figure=>{if(!figure.querySelector('.custom-image'))figure.hidden=true;});}
const editableFields=[];
function addTextField(id,label,node){const original=node.innerText;editableFields.push({id,label,node,original});node.dataset.textId=id;}
addTextField('story-title-zh','故事标题 · 中文',storyHeading);addTextField('story-title-en','故事标题 · English',englishHeading);
chineseCopy.querySelectorAll('p').forEach((p,i)=>addTextField(`story-zh-${i+1}`,`中文故事 · 第 ${i+1} 段`,p));englishCopy.querySelectorAll('p').forEach((p,i)=>addTextField(`story-en-${i+1}`,`英文故事 · 第 ${i+1} 段`,p));
addTextField('world-title','早期设计 · 主标题',document.querySelector('#world h2'));addTextField('world-intro','早期设计 · 简介',document.querySelector('.world-intro'));addTextField('cover-subtitle-v2','封面 · 副标题',document.querySelector('.cover-subtitle'));
const savedTexts={};
