const pages=[...document.querySelectorAll('.chapter')],tabs=[...document.querySelectorAll('[data-page]')];let active=0,locked=false,edge=0;function show(i){if(locked||i<0||i>=pages.length||i===active)return;locked=true;pages[active].hidden=true;active=i;pages[i].hidden=false;pages[i].classList.remove('enter');void pages[i].offsetWidth;pages[i].classList.add('enter');tabs.forEach((t,n)=>t.setAttribute('aria-pressed',String(n===i)));document.getElementById('page-status').textContent='0'+(i+1)+' / 03';document.getElementById('prev').disabled=i===0;document.getElementById('next').disabled=i===2;edge=0;setTimeout(()=>locked=false,700)}tabs.forEach((t,i)=>t.onclick=()=>show(i));document.getElementById('prev').onclick=()=>show(active-1);document.getElementById('next').onclick=()=>show(active+1);document.getElementById('prev').disabled=true;pages.forEach(p=>p.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaY)<3)return;const a=p.querySelector('article'),down=e.deltaY>0,boundary=down?a.scrollHeight-a.clientHeight-a.scrollTop<3:a.scrollTop<3;if(locked){e.preventDefault();return}if(!boundary){edge=0;return}if((down&&active===2)||(!down&&active===0))return;e.preventDefault();const now=Date.now();if(!edge){edge=now;return}if(now-edge>280)show(active+(down?1:-1))},{passive:false}));document.addEventListener('keydown',e=>{if(document.body.classList.contains('catalog-mode')||e.target.closest('a,button'))return;if(e.key==='ArrowRight')show(active+1);if(e.key==='ArrowLeft')show(active-1)});document.querySelectorAll('article img').forEach(img=>{const a=document.createElement('a');a.href=img.src;a.target='_blank';a.rel='noopener';a.title='在新窗口查看原图';img.replaceWith(a);a.append(img)});

const covers = [...document.querySelectorAll('[data-open]')];
const back = document.getElementById('manual-back');
covers.forEach((cover,index)=>cover.addEventListener('click',()=>{
  locked=false;
  document.body.classList.remove('catalog-mode');
  show(index);
  pages[index].querySelector('article').scrollTop=0;
  back.focus();
}));
back.addEventListener('click',()=>{
  document.body.classList.add('catalog-mode');
  covers[0].focus();
});