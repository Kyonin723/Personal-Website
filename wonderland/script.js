'use strict';
const steps = [
  ['OBSERVE / 观察','从一个值得调查的角落开始。','书架把探索行为与第一个奖励联系起来。玩家调查后发现药水，获得继续观察房间的理由。'],
  ['DISCOVER / 获得','先发现，再拥有新的能力。','取得药水后才解锁 Ctrl 缩小。将能力放进探索流程，让玩家理解它从何而来，而不是在开场面对一整页操作说明。'],
  ['TRANSFORM & REVEAL / 改变与发现','缩小身体，发现隐藏的钥匙。','按住 Ctrl 缩小，探索原本无法进入的空间，发现并取得隐藏的钥匙。松开后在有空间的位置恢复体型，让新能力带来一次明确的解谜收获。'],
  ['ESCAPE / 逃离','把探索闭合成一段完整经历。','回到已经见过的窗户，用钥匙开启出口。经过调查、获得能力与发现线索，原本锁住的窗户成为探索的终点。']
];
const buttons = [...document.querySelectorAll('[data-step]')];
function selectStep(index) {
  buttons.forEach((button,i)=>{button.classList.toggle('active',i===index);button.setAttribute('aria-pressed',String(i===index));});
  document.getElementById('step-kicker').textContent=steps[index][0];
  document.getElementById('step-title').textContent=steps[index][1];
  document.getElementById('step-copy').textContent=steps[index][2];
}
buttons.forEach((button,index)=>{
  button.addEventListener('click',()=>selectStep(index));
  button.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
    buttons[next].focus();selectStep(next);
  });
});
