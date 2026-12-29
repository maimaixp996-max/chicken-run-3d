const $=id=>document.getElementById(id);
const canvas=$('world'),world=createScene(canvas),audio=createSound();
const slots=document.querySelectorAll('.ammo svg'), meter=document.querySelector('#chase i'),gapText=document.querySelector('#chase strong');
let mode='home',run,sound=true,best=0,touch,messageUntil=0;
try { best=Number(localStorage.getItem('farm-score'))||0; sound=localStorage.getItem('farm-audio')!=='off'; } catch {}
function save(key,value){try{localStorage.setItem('farm-'+key,value);}catch{}}
const itemGuide={
  mushroom:['蘑菇','每个加 10 分，沿着蘑菇换道。'],
  egg:['鸡蛋','捡一枚就能向后发射，击退农场主。'],
  basket:['竹篮','自动吸来邻道的蘑菇，持续 9 秒。'],
  jet:['喷气背包','加速飞过障碍，持续 6.5 秒。'],
  turkey:['感恩节火鸡','巨大化 7 秒，甩掉农场主，撞飞障碍！'],
  rainbow:['彩虹巨蛋','冲刺 5 秒，自动连发，不消耗鸡蛋！']
};
const discoveries=new Set();
try{for(const key of (localStorage.getItem('farm-seen')||'').split(','))if(itemGuide[key])discoveries.add(key);}catch{}
const guideCount=Object.keys(itemGuide).length,tip=$('discovery');
let tipUntil=0;
function introduceItem(){
  if(run.time<tipUntil)return;
  if(!tip.hidden)tip.hidden=true;
  if(discoveries.size===guideCount)return;
  for(const item of run.objects){
    if(item.z-run.distance>run.speed*1.12)break;
    const info=itemGuide[item.type];
    if(!info||discoveries.has(item.type))continue;
    tip.firstElementChild.textContent=info[0];tip.lastElementChild.textContent=info[1];
    tip.dataset.item=item.type;tip.hidden=false;tipUntil=run.time+1.48;
    discoveries.add(item.type);save('seen',[...discoveries].join(','));break;
  }
}
function showSound(){
  audio.setEnabled(sound);
  $('sound').setAttribute('aria-pressed',String(sound));$('sound').setAttribute('aria-label',sound?'关闭音效':'开启音效');
}
function setMode(next){
  mode=next;document.body.dataset.mode=mode;touch=null;
  if(mode==='play')lastTick=performance.now();
  const dialog=mode==='help'||mode==='pause'||mode==='over';
  $('overlay').hidden=!dialog;
  audio.setTrack(mode==='help'||mode==='wardrobe'?'home':mode);
  $('metric').textContent=run?'':'最佳';$('score').textContent=run?run.score:best;
  if(dialog){
    $('instructions').hidden=mode==='over';$('results').hidden=mode!=='over';$('home').hidden=mode==='help';
    $('heading').textContent={help:'玩法说明',pause:'游戏暂停',over:'被抓住了！'}[mode];
    $('action').textContent={help:'返回主页',pause:'继续游戏',over:'再来一次'}[mode];
    $('resultRank').hidden=mode!=='over';
    $('action').focus({preventScroll:true});
  }else document.activeElement.blur();
  draw();
}
function start(){
  audio.unlock();run=new Run(eventFromRun);messageUntil=tipUntil=tickCredit=0;setMode('play');updateHUD();
  audio.play('start');audio.play('cluck');
}
function home(){run=null;setMode('home');}
function notice(text,duration=1){$('notice').textContent=text;messageUntil=run.time+duration;}
function eventFromRun(event){
  if(event!=='escaped')audio.play(event);
  switch(event){
    case 'jump':audio.play('cluck');break;
    case 'egg':if(run.chase)notice('快发射鸡蛋！');break;
    case 'empty':notice('先捡鸡蛋！',.65);break;
    case 'rainbow':notice('彩虹巨蛋！连发冲刺！',1.3);break;
    case 'turkey':notice('感恩节火鸡！巨大化！',1.25);break;
    case 'transition':notice(`前方进入${courses[run.stage].name}！`,1.8);break;
    case 'shot':notice('鸡蛋发射！',flight);break;
    case 'hit':audio.play('scold');notice('击退农场主！');break;
    case 'bump':audio.play('shout');audio.play('cluck');notice(run.eggs?'快发射鸡蛋！':'再撞就被抓！');break;
    case 'escaped':notice('甩掉农场主！');break;
    case 'jet':notice('喷气背包！');break;
    case 'basket':notice('竹篮吸蘑菇！');break;
    case 'caught':{
      audio.play('scold');const record=run.score>best;
      if(record){best=run.score;save('score',best);}
      document.querySelector('#results b').textContent=`${run.score} 分`;
      const result=record?'新纪录！':'最佳 '+best+' 分';
      document.querySelector('#results p').textContent=`${result} · ${Math.floor(run.distance)} 米 · 击退 ${run.hits} 次`;
      setMode('over');
      leaderboard.finish(run.score);
      break;
    }
  }
}
function text(el,value){if(el.textContent!==value)el.textContent=value;}
function updateHUD(){
  introduceItem();
  text($('score'),String(run.score));$('chase').hidden=!run.chase;
  if(run.chase){text(gapText,Math.ceil(run.chase)+' 秒');meter.style.width=run.chase/chaseTime*100+'%';}
  text($('jet'),run.jet?'喷气背包 '+Math.ceil(run.jet)+' 秒':'');
  text($('basket'),run.basket?'竹篮 '+Math.ceil(run.basket)+' 秒':'');
  text($('rainbow'),run.burst?'彩虹冲刺 '+Math.ceil(run.burst)+' 秒':'');
  text($('giant'),run.giant?'巨大化 '+Math.ceil(run.giant)+' 秒':'');
  $('warning').hidden=!run.crossing&&!run.litter;
  $('notice').hidden=!!(run.litter||run.crossing);
  if(run.litter)text($('warning'),run.litter.from===1?'饮料杯！走左道或跳跃':'饮料杯！走右道或跳跃');
  else if(run.crossing){
    const {type,side}=run.crossing;
    const who=type==='scooters'?'滑板车队':type==='chef'?'挥刀厨师':'骑手';
    text($('warning'),`${who}从${side===1?'右':'左'}侧来！避开中道`);
  }
  $('fire').classList.toggle('ready',run.eggs>0&&!run.shot&&!run.burst);
  text($('ammoCount'),run.burst?'自动连发':`发射 ×${run.eggs}`);
  $('fire').classList.toggle('firing',run.shot>0);
  slots.forEach((slot,i)=>slot.classList.toggle('full',i<run.eggs));
  if(run.time>=messageUntil)text($('notice'),'');
}
$('start').onclick=start;$('home').onclick=home;
function pause(){
  advanceGame(performance.now());
  if(mode==='play')setMode('pause');
}
$('help').onclick=()=>setMode('help');$('pause').onclick=pause;
$('action').onclick=()=>mode==='over'?start():mode==='pause'?setMode('play'):home();
$('sound').onclick=()=>{sound=!sound;save('audio',sound?'on':'off');showSound();if(sound){audio.unlock();audio.play('cluck');}$('sound').blur();};
function control(action){
  if(mode!=='play')return;
  // Resolve elapsed time before applying input, including between slow frames.
  advanceGame(performance.now());
  if(mode!=='play')return;
  run.input(action);
  if(action==='fire'){updateHUD();$('fire').blur();}
}
$('fire').onpointerdown=e=>{if(e.button===0){e.preventDefault();control('fire');}};
$('fire').onclick=e=>{if(e.detail===0)control('fire');};
const bindings={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',Space:'fire'};
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return;
  if(mode==='wardrobe'){if(e.code==='Escape')wardrobe.close();return;}
  if(e.code==='Escape'||e.code==='KeyP'){
    if(mode==='play')pause();else if(mode==='pause')setMode('play');else if(mode==='help')home();
  }else if(mode==='home'&&['Enter','Space'].includes(e.code)&&e.target.tagName!=='BUTTON'){
    e.preventDefault();start();
  }else if(mode==='play'&&bindings[e.code]){
    e.preventDefault();
    control(bindings[e.code]);
  }
});
canvas.onpointerdown=e=>{
  if(mode!=='play'||!e.isPrimary)return;
  canvas.setPointerCapture(e.pointerId);touch={x:e.clientX,y:e.clientY,id:e.pointerId};
};
function swipe(e){
  if(!touch||touch.id!==e.pointerId)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))<Math.min(32,innerWidth*.055))return;
  control(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));touch=null;
}
canvas.onpointermove=swipe;canvas.onpointerup=e=>{swipe(e);if(touch?.id===e.pointerId)touch=null;};
canvas.onpointercancel=()=>{touch=null;};
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden&&mode==='play')setMode('pause');
   if(!run)audio.setTrack(document.hidden?'off':'home');
 });
let last=performance.now(),clock=0,lastTick=0,tickCredit=0;
// One fixed simulation step costs 1000 units; carry fractions across frames.
const tickRate=60;
function advanceGame(now){
  if(now<=lastTick)return;
  tickCredit+=(now-lastTick)*tickRate;
  lastTick=now;
  while(tickCredit>=1000&&mode==='play'){
    tickCredit-=1000;
    run.tick(1/tickRate);
  }
}
function draw(){if(mode==='wardrobe')wardrobe.draw(clock);else world.draw(run,clock);}
function frame(now){
  if(mode==='home'||mode==='wardrobe'){clock+=Math.min(.08,(now-last)/1000);draw();}
  last=now;
  if(mode==='play'){
    advanceGame(now);
    if(mode==='play'){updateHUD();draw();}
  }
  requestAnimationFrame(frame);
}
function layout(){world.resize();if(mode==='wardrobe')wardrobe.resize();draw();}
window.addEventListener('resize',layout);
showSound();world.resize();home();
function unlockMenu(){if(sound&&mode==='home')audio.unlock();}
unlockMenu();
for(const event of ['pointerdown','pointerup','keydown'])window.addEventListener(event,unlockMenu,{capture:true});
requestAnimationFrame(frame);
