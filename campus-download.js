const wall=document.getElementById('posters');
const dialog=document.createElement('dialog');
dialog.setAttribute('aria-labelledby','campus-download-title');
dialog.innerHTML='<button type="button" class="close" aria-label="关闭下载窗口">×</button><p class="eyebrow">CAMPUS PROJECT / DOWNLOAD</p><h2 id="campus-download-title">在校项目</h2><p>Team 11 · The Ducksouls Line</p><video controls playsinline preload="none" aria-label="The Ducksouls Line 游戏演示" src="downloads/ducksouls-demo.mp4" style="display:block;width:100%;max-height:48vh;aspect-ratio:16/9;background:#171718"></video><p>游戏试玩包 · ZIP · 约 30 MB</p><p><a class="button" href="downloads/ducksouls-build.zip" download="The-Ducksouls-Line-Build.zip">下载试玩包 ↓</a></p>';
document.body.append(dialog);
dialog.addEventListener('close',()=>dialog.querySelector('video').pause());
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function addCampus(){
 if(!wall||document.getElementById('campus-download-card'))return;
 const card=document.createElement('article');card.id='campus-download-card';
 card.innerHTML='<button type="button" class="poster campus"><span class="number">03 <span>↗</span></span><span class="title">在校项目</span><span class="bottom">THE DUCKSOULS LINE <span>↓</span></span></button><p class="poster-caption"><strong>在校项目</strong><span>03 / DOWNLOAD</span></p>';
 card.querySelector('button').onclick=()=>dialog.showModal();
 const soon=wall.querySelector('.soon');if(soon)soon.remove();wall.append(card);
}
if(wall){new MutationObserver(addCampus).observe(wall,{childList:true});addCampus();}
