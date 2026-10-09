// Independent project entrance scenes. No content or saved portfolio data is changed.
(()=>{
 const kind=location.pathname.includes('/afterimage/')?'apple':location.pathname.includes('/portrait/')?'fire':null;
 if(!kind||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=document.createElement('div');layer.className='project-entrance';layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;z-index:10000;overflow:hidden;pointer-events:all;background:'+(kind==='apple'?'#ece8dc':'#781b26');
 document.documentElement.append(layer);
 const remove=()=>{layer.remove();document.querySelectorAll('.project-fire-edge').forEach(n=>n.remove())};window.addEventListener('pageshow',e=>{if(e.persisted)remove()});
 const play=async()=>{try{
 if(kind==='apple'){
 const apple=document.createElement('div');apple.style.cssText='position:absolute;left:calc(50% - 42px);top:calc(50% - 75px);width:84px;height:88px;filter:drop-shadow(5px 9px 8px #33271c35)';
 apple.innerHTML='<svg viewBox="0 0 100 110" width="84" height="92"><path d="M51 27Q48 10 60 4" fill="none" stroke="#58432b" stroke-width="5"/><path d="M53 19Q67 0 85 15Q69 28 53 19" fill="#647343"/><path d="M50 32C21 10 0 43 13 76C26 108 38 107 50 100C64 108 80 102 91 73C104 37 77 12 50 32Z" fill="#b64732"/><path d="M28 39Q17 47 22 63" fill="none" stroke="#efc6a2" stroke-width="5" stroke-linecap="round" opacity=".6"/></svg>';
 layer.append(apple);
 const shadow=document.createElement('div');shadow.style.cssText='position:absolute;left:calc(50% - 43px);top:calc(50% + 16px);width:86px;height:13px;border-radius:50%;background:#493c3038;filter:blur(4px)';layer.prepend(shadow);
 shadow.animate([{transform:'scale(.25)',opacity:.1},{transform:'scale(1)',opacity:1}],{duration:650,fill:'forwards'});
 await apple.animate([{transform:'translateY(-65vh) rotate(-18deg)'},{transform:'translateY(0) rotate(5deg)',offset:.7},{transform:'translateY(-28px) rotate(-4deg)',offset:.84},{transform:'translateY(0) rotate(0deg)'}],{duration:900,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'}).finished;
 apple.animate([{opacity:1},{opacity:0,transform:'scale(.8)'}],{duration:200,fill:'forwards'});
 const r=Math.hypot(innerWidth,innerHeight);
 await layer.animate([{clipPath:'path("M 0 0 H '+innerWidth+' V '+innerHeight+' H 0 Z")',opacity:1},{opacity:1}],{duration:100}).finished;
 // A growing circular opening reveals the project itself beneath the paper.
 await new Promise(resolve=>{let start;const frame=now=>{start??=now;const t=Math.min((now-start)/950,1),radius=r*(1-Math.pow(1-t,3));layer.style.maskImage='radial-gradient(circle at 50% 50%,transparent '+radius+'px,#000 '+(radius+2)+'px)';if(t<1)requestAnimationFrame(frame);else resolve()};requestAnimationFrame(frame)});
 }else{
 await layer.animate([{opacity:1},{opacity:0}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).finished;
 }
 }finally{remove()}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',play,{once:true});else play();
 setTimeout(remove,5000);
})();
