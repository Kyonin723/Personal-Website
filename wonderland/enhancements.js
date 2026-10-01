'use strict';
const note = (n,title,copy) => `<article class="note-card"><span class="note-number">${n}</span><h3>${title}</h3><p>${copy}</p></article>`;
document.getElementById('additional-levels').innerHTML = `
<section class="room section-wrap level-sheet" id="theatre" aria-labelledby="theatre-title">
 <div class="room-heading"><div><p class="eyebrow">03 / LEVEL DESIGN</p><h2 id="theatre-title">FOLLOW THE SHADOWS<span>第二章 · 追随影子</span></h2></div><p class="mission"><span>MAIN MISSION</span>找到钥匙，进入剧院。</p></div>
 <div class="room-layout"><figure class="map"><img src="assets/theatre-map.png" alt="Figma 第二关地图：多层平台、雕像与地下通路" loading="lazy"><figcaption>第二关全景 · 视觉引导与回访路线，把探索串成一条线。</figcaption></figure><aside class="note-stack" aria-label="第二关地图注解">
 ${note('01','追随双胞胎的影子','进入孤儿院后，Dee 与 Dum 的剪影引导爱丽丝前往上层。反复出现的身影成为玩家识别方向的视觉地标。')}
 ${note('02','雕像的视线','柴郡猫提示雕像的危险。玩家需要在视线之外缩小，再穿过暴露的区域，让体型变化进一步成为潜行规则。')}
 </aside></div>
 <div class="level-details">${note('03','地板之下，另一条路','从断崖探索下方，才会发现隐藏的单向传送门。回程把玩家送回已经走过的空间，考验对路线的记忆。')}${note('04','抬头寻找钥匙','剧院门锁住后，玩家折返并读取向上的提示，通过隐藏传送路线抵达钥匙，再返回剧院。')}${note('05','变小，也有代价','缩小能够穿过窄缝，却降低跳跃高度。部分障碍需要恢复正常体型；额外探索还能发现下层路线与金币。')}</div>
 <p class="teaching-order">影子引导 → 躲避视线 → 发现传送 → 取得钥匙 → 进入剧院</p>
 <nav class="book-navigation" aria-label="第二章翻页"><a href="#room" data-page-turn>← 上一章 · 房间</a><a href="#gems" data-page-turn>下一章 · 三颗宝石 →</a></nav>
</section>
<section class="room section-wrap level-sheet" id="gems" aria-labelledby="gems-title">
 <div class="room-heading"><div><p class="eyebrow">04 / LEVEL DESIGN</p><h2 id="gems-title">THREE GEMS<span>第三章 · 三颗宝石，三种规则</span></h2></div><p class="mission"><span>MAIN MISSION</span>收集三颗宝石，开启中央大门。</p></div>
 <div class="room-layout"><figure class="map"><img src="assets/gems-map.png" alt="Figma 第三关地图：中央大门、三颗宝石与谜题路线" loading="lazy"><figcaption>第三关全景 · 从中央目标出发，让不同谜题最终汇合。</figcaption></figure><aside class="note-stack" aria-label="第三关地图注解">${note('01','中央大门：建立目标','大门上的三个凹槽明确了收集目标。第一颗宝石就在下方，玩家缩小穿过窄道取得它，再沿回程路线返回中心。')}${note('02','红宝石：连锁解谜','缩小避开摆动的流星锤，推动箱子，解开肖像谜题，进入开启的房间并启动电源。各个动作逐步改变后续空间。')}${note('03','绿宝石：记住连接','多个传送门只能单向通行。玩家需要理解它们的连接关系；一条可选岔路通向隐藏金币房间。')}</aside></div>
 <div class="level-details gem-details"><article class="note-card"><div class="detail-crop"><img src="assets/gems-map.png" alt="第三关暗室的彩色物体局部" loading="lazy"></div><h3>暗室 · 先通电，再计数</h3><p>未通电时，房间几乎没有可读线索。启动下方开关后，彩色物体显现；统计数量，得到彩色门对应的密码。</p></article><article class="note-card"><div class="detail-crop portrait-crop"><img src="assets/gems-map.png" alt="第三关肖像与隐藏开关局部" loading="lazy"></div><h3>肖像 · 从变化中读取线索</h3><p>观察肖像状态的变化，找到隐藏开关房间的入口。这条线索最终与上方暗室的电力谜题连接起来。</p></article>${note('◇','让局部线索形成整体','三颗宝石共享一个明确终点，获取方式却各不相同：空间尺度、连锁机关与路线记忆。回到大门时，玩家完成的不只是收集，也是对地图关系的理解。')}</div>
 <nav class="book-navigation" aria-label="第三章翻页"><a href="#theatre" data-page-turn>← 上一章 · 追随影子</a><a href="#practice" data-page-turn>继续 · 开发实践 →</a></nav>
</section>`;
const roomNav=document.createElement('nav');roomNav.className='book-navigation';roomNav.setAttribute('aria-label','第一章翻页');roomNav.innerHTML='<a href="#cover" data-page-turn>← 返回封面</a><a href="#theatre" data-page-turn>下一章 · 追随影子 →</a>';document.getElementById('room').append(roomNav);
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let turning=false;
if('IntersectionObserver' in window&&!reducedMotion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}}),{threshold:.06});document.querySelectorAll('.section-heading,.level-sheet .room-heading,.note-card').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});}


const slot=document.createElement('select');
