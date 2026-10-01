// Circular aperture for navigation between portfolio pages. Modified clicks retain normal browser behavior.
(()=>{
 let leaving=false;
 const reset=()=>{document.querySelectorAll('.portal-transition').forEach(n=>n.remove());leaving=false;};
 window.addEventListener('pageshow',reset);
 document.addEventListener('click',async e=>{
  const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
  const next=new URL(a.href,location.href);if(!['http:','https:'].includes(next.protocol)||(next.origin===location.origin&&next.pathname===location.pathname&&next.search===location.search))return;
  if(!a.matches('.project-book,.text-link,.reserve-book,.site-header nav a'))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  e.preventDefault();if(leaving)return;leaving=true;
  const rect=a.getBoundingClientRect(),x=e.detail?e.clientX:rect.left+rect.width/2,y=e.detail?e.clientY:rect.top+rect.height/2;
  const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  const layer=document.createElement('div');layer.className='portal-transition';layer.setAttribute('aria-hidden','true');layer.style.cssText='position:fixed;inset:0;background:#17221e;z-index:200;pointer-events:all;';document.body.append(layer);
  try{await layer.animate([{clipPath:'circle(0px at '+x+'px '+y+'px)'},{clipPath:'circle('+radius+'px at '+x+'px '+y+'px)'}],{duration:650,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'}).finished;location.assign(next.href);}catch{reset();}
 });
})();
