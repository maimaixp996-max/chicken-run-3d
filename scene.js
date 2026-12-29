function createScene(canvas){
  const T=THREE, scene=new T.Scene(), camera=new T.PerspectiveCamera(53,1,.1,130);
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  const sun=new T.DirectionalLight(0xfff4d9,2.32);
  sun.position.set(-8,15,1);sun.target.position.set(0,0,-5);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.5,far:40});
  sun.shadow.normalBias=.03;sun.shadow.bias=-.00025;
  scene.add(sun,sun.target,new T.HemisphereLight(0xfff9ff,0xffd2ad,1.94));
  scene.fog=new T.Fog(0xfff2cb,18,64);
  const {model,move,courseProps}=createFarm(T,scene),props=Object.assign(createProps(model),courseProps),cast=createCast();
  const {chicken,farmer}=cast;
  scene.add(chicken,farmer);
  for(const actor of [chicken,farmer])actor.traverse(m=>{if(m.isMesh)m.castShadow=true;});
  const sky=model((b,o)=>{
    for(let i=-4;i<=4;i++){
      o(0x83cdb3,i*14,0,-49,24,20+9*Math.cos(i*4),16);
      for(let j=-1;j<=1;j++)o(0xfffef2,i*16+4*j,11+Math.sin(i*3)*5,-40,9,j?4:7,5);
    }
  });
  sky.children.forEach(m=>m.castShadow=false);scene.add(sky);
  const indoorBackdrop=new T.Color(0xfff2cb);
  const glowMap=document.createElement('canvas');glowMap.width=glowMap.height=128;
  const g=glowMap.getContext('2d'),light=g.createRadialGradient(64,64,0,64,64,64);
  light.addColorStop(0,'#fffdea');light.addColorStop(.34,'#fff065dc');
  light.addColorStop(.61,'#ffd02161');light.addColorStop(1,'#ffb00000');
  g.fillStyle=light;g.fillRect(0,0,128,128);
  const glow=new T.SpriteMaterial({map:new T.CanvasTexture(glowMap),transparent:true,blending:T.AdditiveBlending,depthWrite:false});
  const halo=new T.Sprite(glow);halo.position.y=.56;halo.scale.set(2.6,2.8,1);props.egg.add(halo);
  const feastGlow=new T.Sprite(glow);feastGlow.position.set(0,.61,-.38);
  feastGlow.scale.set(3.1,2.8,1);props.turkey.add(feastGlow);
  const colors=[0xff305b,0xff8c0d,0xffec18,0x21ef87,0x27bcff,0x8458ff,0xff52df];
  const aura=new T.Group();aura.position.y=.56;
  const auraMap=document.createElement('canvas');auraMap.width=auraMap.height=128;
  const brush=auraMap.getContext('2d'),soft=brush.createRadialGradient(64,64,0,64,64,64);
  soft.addColorStop(0,'white');soft.addColorStop(.35,'#ffffffc9');soft.addColorStop(1,'#ffffff00');
  brush.fillStyle=soft;brush.fillRect(0,0,128,128);
  const auraTexture=new T.CanvasTexture(auraMap);
  for(let i=0;i<colors.length;i++){
    const flare=new T.Sprite(new T.SpriteMaterial({color:colors[i],map:auraTexture,transparent:true,depthWrite:false}));
    const a=i*Math.PI*2/colors.length;
    flare.position.set(.6*Math.cos(a),.6*Math.sin(a),-.19);flare.scale.setScalar(1.32);aura.add(flare);
  }
  props.rainbow.add(aura);
  const lamps=new T.SpriteMaterial({map:glow.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  for(const side of [-1,1]){
    const headlight=new T.Sprite(lamps);headlight.position.set(side*.61,1.72,1.56);
    headlight.scale.setScalar(.94);props.tractor.add(headlight);
  }
  for(const axle of props.tractor.children)if(axle.userData.radius)props.truck.add(axle.clone());
  let wheelTravel=0,elapsed=0;
  const pool={},used={};
  const fading=new T.MeshLambertMaterial({transparent:true,opacity:.3,depthWrite:false});
  for(const type in props){pool[type]=[];used[type]=0;}
  function place(type,x,y,z,scale=1,angle=0,fade=false){
    const i=used[type]++;let obj=pool[type][i];
    if(!obj){
      obj=props[type].clone();pool[type].push(obj);scene.add(obj);
      obj.traverse(part=>{if(part.isMesh)part.userData.surface=part.material;});
    }
    if(type==='rainbow')obj.children[1].rotation.z=elapsed*2.9;
    if(vehicle(type)){
      for(const part of obj.children){
        if(part.userData.radius)part.rotation.x=wheelTravel/part.userData.radius;
        if(part.isSprite)part.visible=!fade;
      }
    }
    if(obj.userData.faded!==fade){
      obj.traverse(part=>{if(part.isMesh)part.material=fade?fading:part.userData.surface;});
      obj.userData.faded=fade;
    }
    obj.visible=true;obj.position.set(x,y,z);obj.scale.setScalar(scale);obj.rotation.set(0,angle,0);
    if(type==='crossing')pedalCyclist(obj,x*Math.sign(angle));
    if(type==='fountain')flowWater(obj,elapsed);
    if(type==='glass'||type==='pigeons'||type==='scooters')animatePlaza(obj,type,elapsed,-z);
    if(type==='chef')animateChef(obj,elapsed,-z);
    return obj;
  }
  const ball=new T.SphereGeometry(1,14,9);
  const projectile=new T.Mesh(props.egg.children[0].geometry,props.egg.children[0].material);
  projectile.scale.set(.76,.98,.76);
  const shotGlow=new T.Sprite(glow.clone());shotGlow.material.opacity=.52;
  shotGlow.scale.set(2.4,2.5,1);projectile.add(shotGlow);scene.add(projectile);
  const trail=new T.InstancedMesh(ball,new T.MeshBasicMaterial({color:0xffdf41,transparent:true,opacity:.7,depthWrite:false}),9);
  const burst=new T.InstancedMesh(ball,new T.MeshBasicMaterial(),20);
  const sparkColor=new T.Color();
  for(let i=0;i<burst.count;i++)burst.setColorAt(i,sparkColor.set(i%3?0xffba08:0xfffee4));
  trail.frustumCulled=burst.frustumCulled=false;scene.add(trail,burst);
  const dust=new T.InstancedMesh(ball,new T.MeshBasicMaterial({color:0xffefb3,transparent:true,opacity:.63}),10);
  const tmp=new T.Object3D();dust.frustumCulled=false;scene.add(dust);
  const lane=2.6;
  let portrait=false,aspect=1;
  function resize(){
    aspect=innerWidth/innerHeight;portrait=aspect<.91;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,1800/Math.max(innerWidth,innerHeight)));
    renderer.setSize(innerWidth,innerHeight,false);
    camera.aspect=aspect;
  }
  const pose={};
  const stream=[];
  for(let i=0;i<5;i++){
    const egg=new T.Mesh(projectile.geometry,projectile.material);
    const flare=new T.Sprite(new T.SpriteMaterial({color:colors[i],map:auraTexture,depthWrite:false,transparent:true}));
    flare.scale.setScalar(2.4);egg.add(flare);scene.add(egg);stream.push(egg);
  }
  function spray(r,x,y,z){
    for(let i=0;i<stream.length;i++){
      const egg=stream[i];
      if(!r||!r.burst){egg.visible=false;continue;}
      const age=burstTime-r.burst-i*sprayInterval;
      egg.visible=age>=0;
      if(!egg.visible)continue;
      const p=age%(stream.length*sprayInterval)/(stream.length*sprayInterval);
      egg.position.set(x+Math.sin(i*2.4)*p*1.4,y+.82+.94*Math.sin(Math.PI*p),.75+p*z);
      egg.rotation.x=10*p;egg.scale.setScalar(.59*(1-p*.36));
    }
  }
  function throwHeight(p){return .35+(1-p)*1.56+7.7*p*(1-p);}
  function obstacle(o,d,fade){
    if(lateral(o.type)){
      if(o.type==='crossing')place('zebra',0,0,-d);
      else if(d>0)place('target',0,0,-d,1+.09*Math.sin(elapsed*15));
      place(o.type,laneAt(o,d)*lane,0,-d,1,-o.side*Math.PI/2,fade);
    }else if(o.type==='cart'){
      const cart=place('cart',o.lane*lane,0,-d,1,0,fade);
      // Mirror the shuttle so the passenger always sits next to the marked lane.
      cart.scale.x=o.arm||1;
      const remaining=d/(1+tractorSpeedRatio)+tractorLead;
      for(const part of cart.children){
        const side=part.userData.arm;
        if(!side)continue;
        const raised=side===1&&o.arm?clamp(Math.min((throwWarning-remaining)/13,(remaining-throwRelease+7)/7),0,1):0;
        part.rotation.z=side*(.15+raised*2.14);
      }
    }else if(o.type==='litter'){
      if(d>throwWarning)return;
      const x=o.lane*lane;
      if(d>0)place('target',x,0,-d,1+.09*Math.sin(elapsed*15));
      if(d>throwRelease){
        const a=.15+2.14*clamp((throwWarning-d)/13,0,1);
        const vehicleZ=(d-tractorLead)*(1+tractorSpeedRatio);
        const cup=place('litter',o.from*(lane-.82-.56*Math.sin(a)),1.54-.56*Math.cos(a),.59-vehicleZ,.72);
        cup.rotation.set(0,0,0);
      }else{
        const p=clamp((throwRelease-d)/(throwRelease-throwLanding),0,1);
        const startZ=(throwRelease-tractorLead)*(1+tractorSpeedRatio)-.59;
        const reach=o.from*(lane-1.24),depth=startZ-throwRelease;
        const cup=place('litter',reach*(1-p)+x*p,throwHeight(p),-d-depth*(1-p),.8+.28*p,0,fade);
        cup.rotation.x=p*2*Math.PI;cup.rotation.z=o.from*(1-p)*.81;
        if(p<1)for(let i=1;i<=5;i++){
          const q=p-.049*i;
          if(q<=0)break;
          place('tossTrail',reach*(1-q)+x*q,throwHeight(q),-d-depth*(1-q),1-i*.15);
        }
      }
    }else place(o.type,o.lane*lane,0,-d,1,0,fade);
  }
  function knockAway(obj,t){
    const p=(t-obj.launched)/.76,side=obj.sideOut;
    const x=laneAt(obj,0)*lane+side*p*8;
    const airborne=place(obj.type,x,15*p*(1-p),-p*6,1-p*.32,lateral(obj.type)?-obj.side*Math.PI/2:0);
    airborne.rotation.z=-side*p*5;airborne.rotation.x=p*2;
  }
  function eggPath(out,r,p){
    const start=r.origin,endX=start.target?farmer.position.x:start.x*lane;
    const endY=start.target?farmer.scale.y*2.66:start.y+1.2,endZ=start.target?farmer.position.z:camera.position.z;
    const arc=Math.sin(Math.PI*p);
    out.set(start.x*lane*(1-p)+endX*p+arc*(start.x>0?-.86:.86),
      start.y*(1-p)+endY*p+arc*.48,.65+(endZ-.65)*p);
  }
  function showShot(r){
    const shooting=r.shot>0;
    projectile.visible=trail.visible=shooting;
    if(shooting){
      const p=1-r.shot/flight;
      eggPath(projectile.position,r,p);
      projectile.rotation.x=Math.PI*(p*2+.5);
      for(let i=0;i<trail.count;i++){
        eggPath(tmp.position,r,Math.max(0,p-.034*(i+1)));
        tmp.scale.setScalar(.235*(1-i/trail.count));
        tmp.updateMatrix();trail.setMatrixAt(i,tmp.matrix);
      }
      trail.instanceMatrix.needsUpdate=true;
    }
    burst.visible=r.splat>.38;
    if(!burst.visible)return;
    const age=(.95-r.splat)/.57;
    for(let i=0;i<burst.count;i++){
      const a=i*2.4,reach=age*(.9+i%4*.32);
      tmp.position.set(farmer.position.x+Math.cos(a)*reach,
        farmer.scale.y*2.66+Math.sin(a)*reach+age*(1.5-age*2),farmer.position.z+.27+age*Math.cos(i));
      tmp.scale.setScalar((1-age)*(.11+i%3*.054));tmp.updateMatrix();burst.setMatrixAt(i,tmp.matrix);
    }
    burst.instanceMatrix.needsUpdate=true;
  }
  function draw(r,clock){
    const home=!r,t=home?clock:r.time,air=home?0:r.altitude;
    const x=home?0:r.x*lane, y=home?0:r.height;
    const chasing=!home&&(r.chase>0||r.retreat>0);
    const boost=home?0:clamp(Math.min(r.burst,burstTime-r.burst)*3,0,1);
    const growth=home?0:clamp(Math.min(giantTime-r.giant,r.giant)*3,0,1);
    const fov=home?46:(portrait?60:54)+boost*6+growth*5;
    if(camera.fov!==fov||camera.aspect!==camera.lastAspect){camera.fov=fov;camera.lastAspect=aspect;camera.updateProjectionMatrix();}
    const z=home?(portrait?clamp(4.23/aspect,7.6,11):6.5):clamp(4.45/aspect,6.35,12)+growth*2;
    const height=home?3.12:(portrait?5.45:4.1)+growth*1.35;
    const indoor=!home&&r.courseAt(r.distance).indoor;
    sky.visible=!indoor;scene.background=indoor?indoorBackdrop:null;
    const lean=home?0:x*(portrait?.55:.27);
    camera.position.set(lean,height+air,z);
    camera.rotation.x=-Math.atan2(height,z)+Math.atan((home?.438:.51)*Math.tan(fov*Math.PI/360));
    camera.rotation.z=home?0:(r.lane-r.x)*.038+Math.sin(t*65)*r.stumble*.03;
    elapsed=t;
    move(home?4:r.distance,r);
    wheelTravel=home?0:r.distance*tractorSpeedRatio;
    glow.opacity=.84+.16*Math.sin(t*5);
    lamps.opacity=.76+.19*Math.sin(t*12);
    for(const type in used)used[type]=0;
    chicken.position.set(x,y,0);chicken.rotation.y=home?Math.PI-.16:(r.x-r.lane)*.23;
    chicken.rotation.z=home?0:(r.x-r.lane)*.13;chicken.scale.setScalar(home?1.18:1+growth*1.26);
    farmer.visible=home||chasing;
    farmer.scale.setScalar(home||portrait?1:.75);
    if(home){
      farmer.position.set(portrait?-1.5:-2.52,0,portrait?-4.6:-3.3);farmer.rotation.y=Math.PI+.35;
      for(let i=0;i<4;i++)place('mushroom',portrait?1.42:2.5,.18+.11*Math.sin(t*4+i),-i*2.15,portrait?.69:.93,-.32);
      place('egg',portrait?-1.31:-2.55,.32+.09*Math.sin(t*4),.42,portrait?.52:.82,.3);
      place('hay',2.6,0,-9);place('tractor',-2.6,0,-13);place('bar',0,0,-17);
    }else{
      if(chasing){
        const fade=r.retreat?Math.max(0,1-r.retreat/.74):Math.max(0,1-(chaseTime-r.chase)*2.75);
        farmer.position.set(r.farmerLane*lane*(portrait?.86:.72),0,(portrait?z*.61:3.92)+fade*3.2);farmer.rotation.y=0;
      }
      for(const obj of r.flying)knockAway(obj,t);
      for(const obj of r.passed){
        const behind=-distanceTo(obj,r.distance);
        if(behind<7||lateral(obj.type))obstacle(obj,-behind,behind>.55&&Math.abs(laneAt(obj,-behind)-r.x)<.8);
      }
      for(const obj of r.objects){
        if(obj.z-r.distance>60)break;
        const d=distanceTo(obj,r.distance);
        if(barrier(obj.type)){obstacle(obj,d,false);continue;}
        const magnet=obj.attracted?1-d/12:0, phase=t*4+obj.z;
        const itemX=obj.lane*lane+(x-obj.lane*lane)*magnet;
        const itemY=.32+air+Math.sin(phase)*.075+magnet*(y-air+.28)+Math.sin(magnet*Math.PI)*.65;
        const small=obj.type==='mushroom';
        const giant=obj.type==='rainbow';
        const size=giant?1.67:small?.78:obj.type==='turkey'?1.24:1.12;
        place(obj.type,itemX,itemY,-d,size,giant?0:small?Math.sin(phase)*.24:Math.sin(t*3)*.52);
      }
    }
    pose.roll=!home&&r.roll?1-r.roll/rollTime:null;pose.air=y>.01;pose.jet=!home&&r.jet>0;
    pose.basket=!home&&r.basket>0;pose.stumble=!home&&r.stumble>0;
    pose.splat=!home&&r.splat>0;pose.shoot=!home&&(r.shot>0||r.burst>0);pose.home=home;
    spray(r,x,y,z);
    cast.animate(t,pose);
    if(home)projectile.visible=trail.visible=burst.visible=false;
    else showShot(r);
    dust.visible=y<.1;
    if(dust.visible){
      for(let i=0;i<10;i++){
        const age=(i*.173+t*1.7)%1;
        tmp.position.set(x+(i%2?1:-1)*(.19+age*.66),.09+age*.18,(home?-1:1)*(.3+age*1.38));
        tmp.scale.setScalar(.14*(1-age));tmp.updateMatrix();dust.setMatrixAt(i,tmp.matrix);
      }
      dust.instanceMatrix.needsUpdate=true;
    }
    for(const type in pool)for(let j=used[type];j<pool[type].length;j++)pool[type][j].visible=false;
    renderer.render(scene,camera);
  }
  const studio=new T.Scene(),lens=new T.PerspectiveCamera(32,1,.1,20);
  const keyLight=new T.DirectionalLight(0xfff2cf,2.15);
  keyLight.position.set(-4,6,3);
  studio.add(keyLight,new T.HemisphereLight(0xfffcff,0xffd3b2,1.96));
  lens.position.set(0,1.55,4.85);lens.lookAt(0,1.08,0);
  const podium=new T.Mesh(new T.CylinderGeometry(1.09,1.16,.14,56),new T.MeshLambertMaterial({color:0xffb523}));
  podium.position.y=-.085;studio.add(podium);
  const top=new T.Mesh(new T.CylinderGeometry(1.07,1.07,.035,56),new T.MeshLambertMaterial({color:0xfff2bb}));
  top.position.y=-.008;studio.add(top);
  function preview(rect,t,angle){
    if(chicken.parent!==studio)studio.add(chicken);
    chicken.position.set(0,0,0);chicken.rotation.set(0,Math.PI+angle,0);chicken.scale.setScalar(1);
    cast.animate(t,{home:true,roll:null});
    lens.aspect=rect.width/rect.height;lens.updateProjectionMatrix();
    renderer.setViewport(rect.left,innerHeight-rect.bottom,rect.width,rect.height);
    renderer.render(studio,lens);
    renderer.setViewport(0,0,innerWidth,innerHeight);
  }
  function dress(id){
    if(chicken.parent!==scene)scene.add(chicken);
    cast.dress(id);
  }
  return {draw,resize,dress,preview};
}
