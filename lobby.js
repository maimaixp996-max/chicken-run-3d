const leaderboard=(()=>{
  const board=$('board'),rows=$('rows'),status=$('myRank'),nickname=$('nickname');
  let id,name,request=0;
  const onDevice=location.protocol==='file:'||location.hostname.endsWith('.github.io');
  let scores=[];
  if(onDevice){
    board.querySelector('h1').textContent='本机排行榜';
    $('playerForm').hidden=true;
    $('ranking').lastChild.textContent='本机排行榜';
    try{scores=JSON.parse(localStorage.getItem('farm-runs')||'[]');}catch{}
    if(best>0&&best>(scores[0]||0))scores.unshift(best);
  }
  try{id=localStorage.getItem('farm-player');name=localStorage.getItem('farm-name');}catch{}
  if(!id){
    id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
    save('player',id);
  }
  name||=`小鸡${id.slice(-4).toUpperCase()}`;
  function render({top,me,total}){
    status.textContent=onDevice?`本机最佳 ${best} 分`:me?`我的排名：第 ${me.rank} 名 · ${me.score} 分`:'暂未上榜，完成一局就能参与排名';
    $('rankSource').textContent=onDevice?'仅记录当前浏览器成绩 · 前 50 局':`共 ${total} 名玩家 · 显示前 50 位 · 同分并列`;
    rows.replaceChildren();
    for(const player of top){
      const entry=document.createElement('div');
      if(player.me)entry.className='ownScore';
      for(const item of [player.rank,player.name,`${player.score} 分`]){
        const cell=document.createElement('span');cell.textContent=item;entry.append(cell);
      }
      rows.append(entry);
    }
    if(!top.length)rows.textContent='还没有成绩，来抢第一名吧！';
    rows.scrollTop=0;
    if(me)$('resultRank').textContent=`第 ${me.rank} 名 · 查看排行榜`;
  }
  async function sync(){
    const version=++request;
    if(onDevice){
      const top=scores.map((score,i)=>({score,rank:scores.indexOf(score)+1,
        name:mode==='over'&&run.score===score&&scores.indexOf(score)===i?'本局':'跑酷成绩',me:i===0}));
      render({top});return;
    }
    status.textContent='正在获取排名…';
    try{
      const response=await fetch('api/scores',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,name,score:best}),signal:AbortSignal.timeout(6500)});
      if(!response.ok)throw Error(response.status);
      const data=await response.json();
      if(version===request)render(data);
    }catch{
      if(version!==request)return;
      status.textContent='排行榜暂时无法连接，请刷新重试';
      rows.replaceChildren();$('rankSource').textContent=`本机最佳 ${best} 分`;
    }
  }
  function open(){
    nickname.value=name;board.showModal();$('refreshRank').focus();sync();
  }
  $('ranking').onclick=$('resultRank').onclick=open;
  $('refreshRank').onclick=sync;
  $('playerForm').onsubmit=e=>{
    e.preventDefault();const value=nickname.value.trim();
    if(!value){status.textContent='请输入昵称';return;}
    name=value;nickname.value=value;save('name',name);nickname.blur();sync();
  };
  board.querySelector('.leave').onclick=()=>board.close();
  return {finish(score){
    $('resultRank').textContent='查看排行榜';
    if(onDevice){
      if(score>0){
        const index=scores.findIndex(value=>value<=score);
        scores.splice(index<0?scores.length:index,0,score);
        scores=scores.slice(0,50);save('runs',JSON.stringify(scores));
      }
      $('resultRank').textContent='查看本机排行榜';
    }else if(best>0)sync();
  }};
})();
