const wardrobe=(()=>{
  const names=['原味小鸡','摇滚服装鸡','宇宙服鸡','西装绅士鸡','拳击手鸡','农夫鸡','美丽小裙子鸡','篮球背带裤鸡','鸡蛋鸡'];
  const url='https://maimaixp996-max.github.io/chicken-run-3d/';
  const rack=$('outfits'),viewer=$('modelView'),modal=$('shareDialog'),copy=$('copyLink');
  let unlocked=1,equipped=0,selected=0,angle=0,rect,drag,sharing=false,confirming=false;
  try{
    const state=JSON.parse(localStorage.getItem('farm-looks'));
    if(state){unlocked=state.unlocked|1;equipped=state.equipped;}
  }catch{}
  const owned=id=>!!(unlocked&(1<<id));
  const persist=()=>save('looks',JSON.stringify({unlocked,equipped}));
  const count=()=>names.filter((_,i)=>owned(i)).length-1;
  function shareLabel(){
    $('share').lastElementChild.textContent=count()===names.length-1?'分享游戏':'分享得新装';
  }
  function thumbnails(){
    const pixels=Math.min(144,canvas.height,canvas.width);
    const size=pixels*innerWidth/canvas.width;
    const crop={left:0,bottom:size,width:size,height:size};
    names.forEach((name,i)=>{
      const button=document.createElement('button'),photo=document.createElement('canvas'),caption=document.createElement('span');
      photo.width=photo.height=pixels;caption.textContent=name;
      world.dress(i);world.preview(crop,0,-.26);
      photo.getContext('2d').drawImage(canvas,0,0,pixels,pixels,0,0,pixels,pixels);
      button.append(photo,caption);button.onclick=()=>select(i);rack.append(button);
    });
  }
  function select(id,reward=false){
    selected=id;angle=-.16;world.dress(id);
    $('lookName').textContent=names[id];$('collection').textContent=`已解锁 ${count()} / 8`;
    for(let i=0;i<names.length;i++){
      const el=rack.children[i];
      el.classList.toggle('locked',!owned(i));el.classList.toggle('worn',i===equipped);
      el.setAttribute('aria-pressed',String(i===id));
      el.setAttribute('aria-label',names[i]+(i===equipped?'，穿戴中':owned(i)?'，已解锁':'，未解锁'));
    }
    $('outfitStatus').textContent=reward?`已解锁${names[id]}！`:owned(id)?'拖动小鸡，看看背面':'分享一次，就能解锁这套服装';
    $('wear').textContent=id===equipped?'已穿戴':owned(id)?'穿上这套':'分享解锁';
    $('wear').disabled=id===equipped;
  }
  function resize(){rect=viewer.getBoundingClientRect();}
  function open(id=equipped,reward=false){
    $('wardrobe').hidden=false;
    if(!rack.childElementCount)thumbnails();
    select(id,reward);resize();setMode('wardrobe');
  }
  function close(){
    $('wardrobe').hidden=true;world.dress(equipped);home();
  }
  function grant(id){
    if(id<0)return;
    unlocked|=1<<id;persist();shareLabel();audio.play('egg');open(id,true);
  }
  let rewardId=-1;
  const native=$('nativeShare');
  function share(id){
    if(sharing||modal.open)return;
    rewardId=id;confirming=false;copy.textContent='复制链接';$('link').value=url;
    native.hidden=!navigator.share;
    $('cancelShare').textContent='取消';
    $('shareInfo').textContent=id<0?'把游戏分享给朋友吧！':`分享给朋友，解锁${names[id]}。`;
    modal.showModal();
  }
  native.onclick=async()=>{
    if(sharing)return;
    sharing=true;native.disabled=copy.disabled=true;
    try{
      await navigator.share({title:'小鸡快跑！农场大逃亡',text:'一起跑酷，看看谁能甩掉农场主！',url});
      if(modal.open){modal.close();grant(rewardId);}
    }catch(error){
      $('shareInfo').textContent=error.name==='AbortError'?'分享已取消，也可以复制链接。':'系统分享不可用，请复制链接。';
    }finally{sharing=false;native.disabled=copy.disabled=false;}
  };
  copy.onclick=async()=>{
    if(confirming){modal.close();grant(rewardId);return;}
    copy.disabled=true;native.hidden=true;
    let copied=false;
    try{await navigator.clipboard.writeText(url);copied=true;}
    catch{
      $('link').focus();$('link').select();
      copied=document.execCommand('copy');
    }finally{copy.disabled=false;}
    if(!modal.open)return;
    const note=copied?'链接已复制。':'请长按或选中链接，手动复制。';
    $('shareInfo').textContent=note+(rewardId<0?'发给朋友一起玩吧！':'发给朋友后，点击下方确认。');
    if(rewardId<0){$('cancelShare').textContent='完成';return;}
    confirming=true;copy.textContent='我已分享';
  };
  $('cancelShare').onclick=()=>modal.close();
  $('share').onclick=()=>share(names.findIndex((_,i)=>!owned(i)));
  $('closet').onclick=()=>open();$('exitCloset').onclick=close;
  $('wear').onclick=()=>{
    if(!owned(selected)){share(selected);return;}
    equipped=selected;persist();close();
  };
  $('turn').onclick=()=>{angle+=Math.PI;};
  viewer.onpointerdown=e=>{
    if(e.isPrimary){drag={id:e.pointerId,x:e.clientX,angle};viewer.setPointerCapture(e.pointerId);}
  };
  viewer.onpointermove=e=>{if(e.pointerId===drag?.id)angle=drag.angle+(e.clientX-drag.x)*6/rect.width;};
  viewer.onlostpointercapture=()=>{drag=null;};
  world.dress(equipped);shareLabel();
  return {close,resize,draw(t){world.preview(rect,t,angle);}};
})();
