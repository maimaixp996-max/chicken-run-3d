function createPark(model){
  const ivory=0xfff5cd,gold=0xffbd21,pink=0xff6597,blue=0x1468af,ink=0x233952;
  const wood=0x99502f,leaf=0x3c9d45,lime=0x91d93f,teal=0x147e80,water=0x24cffa;
  const park=model((b,o,t,a)=>{
    function blossom(x,z,k){
      // The low branches spread towards the path, with a lighter crown above.
      t(0x784337,x,1.57*k,z,.53*k,3.2*k,.53*k);
      for(const s of [-1,1]){
        t(wood,x+s*.65*k,2.39*k,z,.31*k,2.26*k,.31*k,0,0,-s*.78);
        a('leaf',s<0?0xf476a1:0xfd87b1,x+s*1.42*k,3.27*k,z,3.25*k,2.34*k,3.55*k);
        a('leaf',0xffa7c5,x+s*1.26*k,3.86*k,z+.48*k,2.88*k,1.95*k,3.32*k);
      }
      a('leaf',pink,x,3.36*k,z+1.23*k,3.41*k,2.39*k,2.44*k);
      a('leaf',0xffa3bd,x,4.38*k,z-.32*k,4.47*k,3.06*k,4.05*k);
      a('leaf',0xffc8d4,x-.27*k,5.19*k,z,3.27*k,2.03*k,3.18*k);
      a('leaf',0xffc8d4,x+.27*k,4.07*k,z+1.59*k,2.66*k,1.52*k,1.91*k);
    }
    function gazebo(s,z){
      const x=10.85*s;
      t(0xd09569,x,.16,z,7.4,.37,7.4);t(ivory,x,.41,z,6.65,.18,6.65);
      for(let i=0;i<6;i++){
        const angle=i*Math.PI/3,px=x+2.82*Math.sin(angle),pz=z+2.82*Math.cos(angle);
        t(0xe64831,px,2.18,pz,.34,3.45,.34);
        t(gold,px,.75,pz,.47,.47,.47);t(gold,px,3.64,pz,.53,.38,.53);
        o(0xff5325,px+(px-x)*.31,3.28,pz+(pz-z)*.31,.63,.89,.63);
      }
      t(0x164965,x,3.99,z,8.75,.34,8.75);
      t(gold,x,4.21,z,8.95,.13,8.95);
      a('cone',teal,x,5.16,z,8.82,1.8,8.82);
      t(0x164965,x,5.66,z,4.09,.19,4.09);
      a('cone',0x22a498,x,6.44,z,4.24,1.46,4.24);o(gold,x,7.19,z,.55,.6,.55);
    }
    function pond(s,z){
      const x=11.22*s;
      t(0xe6bb85,x,.014,z,8.54,.135,13.5);
      t(0x24bacc,x,.079,z,8.12,.06,12.91);t(0x5ce4e8,x,.112,z,7.47,.04,12.2);
      for(let j=0;j<6;j++){
        const px=x+s*(j%2?1.56:-2.01),pz=z-4+j*1.55;
        t(leaf,px,.147,pz,1.09,.052,.84);
        if(j%2===0){
          for(const d of [-1,1])o(pink,px+.14*d,.29,pz,.32,.4,.38,0,0,-d*.7);
          o(0xffbbd7,px,.36,pz,.34,.52,.34);
        }
        b(0xcafff6,px-s*.8,.14,pz+.37,.13,.01,1.05);
      }
      for(const d of [-1,1]){
        const px=x+d*.52,pz=z+d*1.53;
        o(ivory,px,.36,pz,.84,.66,1.34);o(ivory,px,.8,pz+.44,.62,.63,.62);
        o(gold,px,.76,pz+.79,.43,.16,.38);o(ink,px-.27*s,.88,pz+.58,.1,.11,.1);
      }
    }
    function bench(s,z){
      for(const d of [-1,1]){
        b(ink,7.49*s,.36,z+d*1.28,.87,.67,.14);
        b(ink,7.86*s,.99,z+d*1.28,.13,1.05,.14,0,0,-s*.14);
      }
      for(let i=0;i<3;i++){
        b(0xe88b36,(7.18+i*.31)*s,.71,z,.27,.14,3.18);
        b(0xc56a29,(7.74+i*.04)*s,1.01+i*.25,z,.13,.19,3.18);
      }
    }
    function lamp(x,z){
      t(ink,x,.31,z,.44,.6,.44);t(ink,x,1.95,z,.16,3.8,.16);
      t(teal,x,3.52,z,.63,.16,.63);o(0xffed98,x,3.99,z,.77,.98,.77);
      a('cone',teal,x,4.58,z,1.04,.52,1.04);o(gold,x,4.85,z,.18,.24,.18);
    }
    function flowers(s,z,color){
      b(0xffdaa2,4.69*s,.16,z,1.11,.34,4.36);
      b(leaf,4.69*s,.38,z,.96,.36,4.22);
      for(let i=0;i<7;i++){
        const px=(i%2?4.46:4.87)*s,pz=z+i*.58-1.74;
        a('leaf',i%2?lime:0x69bf32,px,.53,pz,.77,.59,.85);
        a('leaf',i%3?color:ivory,px,.8,pz,.54,.54,.57);
      }
    }
    for(const s of [-1,1]){
      b(0x86d656,16*s,-.17,0,24,.3,72);
      b(0x60c264,4.7*s,.003,0,1.32,.08,72);
      b(0xf3ca90,6.19*s,.012,0,1.88,.095,72);
      b(ivory,5.3*s,.074,0,.13,.11,72);
      for(let i=0;i<36;i++)b(0xdaac79,6.25*s,.06,i*2-35,1.74,.012,.049);
      for(let i=0;i<3;i++){
        const z=i*24-24,j=(i+(s<0?1:0))%3;
        if(j===1)gazebo(s,z);else pond(s,z);
        blossom(7.8*s,z-8.6,1.28+j*.11);blossom(8.26*s,z+8.35,1.13);
        blossom(13.45*s,z+8,1.37);
        bench(s,z+4.44);lamp(s*4.74,z-5.63);lamp(s*4.74,z+6.42);
        flowers(s,z-9.31,pink);flowers(s,z-2.21,gold);
        flowers(s,z+2.6,0xb06af0);flowers(s,z+9.59,0xff5046);
        for(let k=0;k<4;k++){
          const pz=z-9+k*6;
          a('leaf',k%2?0x4cb666:0x56c58d,19*s,1.12,pz,10,9+j+k,6.3);
          a('leaf',k%2?0x87cf44:0x61bc38,15*s,.75,pz,4.74,3.68,6.21);
        }
      }
    }
  });
  const hedge=model((b,o,t,a)=>{
    b(wood,0,.15,0,2.18,.3,.88);b(leaf,0,.55,0,2.1,.77,.82);
    for(let j=-2;j<=2;j++){
      a('leaf',j%2?0x63c932:lime,j*.42,.81,0,.79,.61,.98);
      o(j%2?pink:ivory,j*.42,1,.29,.31,.31,.29);
      o(gold,j*.42,1,.41,.14,.14,.1);
    }
    b(blue,0,.58,.506,.78,.78,.08,0,0,Math.PI/4);
    b(ivory,0,.55,.56,.13,.5,.04);
    for(const s of [-1,1])b(ivory,s*.126,.687,.56,.44,.128,.04,0,0,-s*.76);
  });
  const arch=model((b,o,t,a)=>{
    for(const s of [-1,1]){
      b(wood,1.06*s,1.33,0,.23,2.66,.36);b(0xd58443,1.06*s,.2,0,.35,.4,.49);
      for(let i=0;i<5;i++)a('leaf',i%2?lime:leaf,s*(i%2?1.14:1.01),.46+i*.49,.19,.31,.65,.34,0,0,s*.55);
      b(wood,.61*s,2.77,0,1.39,.19,.52,0,0,-s*.36);
    }
    b(wood,0,1.965,0,2.36,1.27,.39);b(blue,0,2.015,.205,2.11,1.02,.04);
    for(let j=-4;j<=4;j++){
      b(gold,j*.25,1.46,.211,.15,.21,.045,0,0,-.53);
      const h=2.97-.083*Math.abs(j);
      a('leaf',j%2?leaf:lime,j*.266,h,.19,.56,.51,.53);
      if(j%2===0)o(pink,j*.266,h,.42,.26,.28,.24);
    }
    for(const x of [-.7,0,.7]){
      for(const s of [-1,1])b(ivory,x+s*.12,1.92,.25,.43,.095,.035,0,0,s*.76);
      b(ivory,x,2.07,.25,.12,.53,.035);
    }
  });
  const cart=model((b,o,t,a)=>{
    b(ink,0,.43,0,1.93,.28,4);b(teal,0,.68,0,2.06,.38,3.96);
    b(ivory,0,.92,1.53,2.06,.53,1);b(teal,0,1.13,1.47,2.09,.13,1.12);
    b(ink,0,.45,2.06,2.12,.15,.18);b(gold,0,.66,2,2.05,.1,.08);
    b(teal,0,2.53,0,2.34,.18,4.46);b(ivory,0,2.67,0,2.23,.14,4.31);
    for(let j=-3;j<=3;j++)b(j%2?gold:ivory,j*.32,2.46,2.21,.32,.26,.12);
    for(const side of [-1,1]){
      for(const z of [-1.84,-.38,1.67])t(teal,.99*side,1.65,z,.09,1.79,.09);
      b(gold,side*1.026,1.16,-.26,.075,.078,3.16);
      o(ink,side*.74,.91,2.03,.46,.44,.14);o(0xfff99b,side*.74,.91,2.12,.35,.33,.11);
    }
    for(let j=0;j<5;j++)b(ink,(j-2)*.105,.93,2.041,.058,.21,.045);
    for(const z of [.51,-1.13]){
      b(0xbd5334,0,.93,z,1.94,.2,.86);b(0xec7542,0,1.26,z-.39,1.93,.84,.17);
      for(const s of [-1,1]){
        const x=.53*s,front=z>0,skin=s<0?0xffba79:0xe69258;
        const shirt=front?(s<0?blue:pink):(s<0?gold:lime);
        o(shirt,x,1.36,z,.68,.77,.54);o(skin,x,1.91,z+.06,.645,.68,.63);
        o(0x5c301e,x,2.01,z-.048,.713,.66,.58);
        o(front?gold:blue,x,2.157,z+.056,.73,.34,.731);
        o(front?gold:blue,x,2.125,z+.31,.69,.085,.5);
        for(const side of [-1,1]){
          o(ink,x+.13*side,1.946,z+.345,.073,.095,.064);
          if(!front||s!==side)o(skin,x+.295*side,1.373,z+.132,.174,.46,.18,-.38);
        }
        o(0x9f391e,x,1.8,z+.354,.115,.062,.042);
      }
    }
    a('ring',ink,-.53,1.29,1.07,.57,.57,.53,-.5);
  });
  for(const s of [-1,1]){
    const arm=model((b,o)=>{
      o(s<0?blue:pink,0,-.103,0,.236,.31,.22);
      o(s<0?0xffba79:0xe69258,0,-.325,0,.194,.43,.18);
    });
    arm.userData.arm=s;arm.position.set(.82*s,1.54,.59);cart.add(arm);
    const axle=model((b,o,t)=>{
      for(const side of [-1,1]){
        t(ink,.926*side,0,0,.814,.379,.814,0,0,Math.PI/2);
        t(ivory,1.126*side,0,0,.492,.038,.492,0,0,Math.PI/2);
        t(teal,1.152*side,0,0,.225,.04,.225,0,0,Math.PI/2);
        for(let j=0;j<3;j++)b(gold,side*1.16,0,0,.042,.41,.048,j*Math.PI/3);
      }
    });
    axle.userData.radius=.407;axle.position.set(0,.411,1.32*s);cart.add(axle);
  }
  const litter=model((b,o,t)=>{
    t(0xec2821,0,0,0,.56,.68,.56);t(ivory,0,.307,0,.65,.113,.65);
    t(0xfaf1db,0,-.26,0,.57,.086,.57);t(0xff7618,.07,.458,0,.065,.32,.065,0,0,-.4);
    for(let j=0;j<4;j++){
      const q=j*Math.PI/2;o(gold,.27*Math.cos(q),0,.27*Math.sin(q),.164,.248,.164);
    }
  });
  const tossTrail=model((b,o)=>o(0xffeb87,0,0,0,.22,.22,.22));
  const target=model((b,o,t,a)=>{
    a('ring',0xfa3111,0,.071,0,1.94,1.94,.24,Math.PI/2);
    a('ring',0xffef52,0,.074,0,1.44,1.44,.19,Math.PI/2);
    for(const s of [-1,1])b(0xf33311,0,.08,0,.2,.03,1.02,0,s*.79);
  });
  const fountain=model((b,o,t,a)=>{
    const stone=0x5079a4,tile=0x158aa3;
    t(stone,0,.1,0,2.35,.2,2.35);t(ivory,0,.28,0,2.18,.24,2.18);
    t(tile,0,.39,0,2.22,.18,2.22);t(gold,0,.5,0,2.28,.06,2.28);
    t(stone,0,1.13,0,.47,1.36,.47);
    for(const [y,d] of [[.64,2.36],[1.69,1.38]]){
      a('cone',ivory,0,y-.22,0,d*.92,.49,d*.92,Math.PI);
      t(tile,0,y-.04,0,d,.16,d);t(water,0,y+.051,0,d*.97,.035,d*.97);
      a('ring',ivory,0,y+.05,0,d*1.02,d*1.02,.84,Math.PI/2);
      t(gold,0,y-.105,0,d*1.01,.04,d*1.01);
    }
    for(let j=0;j<12;j++){
      const angle=j*Math.PI/6,x=Math.sin(angle),z=Math.cos(angle);
      o(j%2?gold:ivory,x*1.116,.38,z*1.116,.145,.145,.145);
      t(ivory,x*.251,1.15,z*.251,.092,.84,.092);
    }
    for(const y of [.8,1.39,1.91])t(gold,0,y,0,.65,.088,.65);
    o(teal,0,1.94,0,.46,.52,.46);t(gold,0,2.14,0,.31,.12,.31);
  });
  addWater(fountain);
  return {park,props:{hedge,arch,cart,litter,tossTrail,target,fountain}};
}

// Three batches per fountain: curved jets, moving foam and expanding splash rings.
function addWater(group){
  const T=THREE;
  const flow=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshLambertMaterial({color:0x21ceff,emissive:0x056cba}),12*10);
  const sheen=new T.MeshBasicMaterial({color:0xd8ffff});
  const drops=new T.InstancedMesh(new T.SphereGeometry(1,6,4),sheen,12*4+8);
  const ripples=new T.InstancedMesh(new T.TorusGeometry(1,.075,4,18),sheen,12);
  flow.name='jets';drops.name='drops';ripples.name='ripples';
  for(const mesh of [flow,drops,ripples]){mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(mesh);}
}
const waterPose=new THREE.Object3D();
function flowWater(obj,time){
  const flow=obj.getObjectByName('jets'),drops=obj.getObjectByName('drops'),ripples=obj.getObjectByName('ripples');
  const m=waterPose;
  for(let i=0;i<12;i++){
    const upper=i<6,angle=i*Math.PI/3+(upper?0:Math.PI/6);
    const x=Math.sin(angle),z=Math.cos(angle),offset=upper?.04:.57,span=upper?.465:.32;
    const y=upper?2.17:1.77,fall=upper?.405:1.06;
    const lift=upper?3.3+.45*Math.sin(time*4+i):.6;
    const radius=upper?.044:.064;
    for(let j=0;j<10;j++){
      const p=(j+.5)/10,r=offset+span*p,dy=lift*(1-2*p)-fall;
      m.position.set(r*x,y+p*(lift*(1-p)-fall),r*z);
      m.rotation.set(Math.atan2(span,dy),angle,0,'YXZ');
      m.scale.set(radius,Math.hypot(span,dy)*.059+.024,radius);
      m.updateMatrix();flow.setMatrixAt(i*10+j,m.matrix);
    }
    for(let j=0;j<4;j++){
      const p=(time*(upper?1.21:1.83)+j*.25+i*.31)%1,r=offset+span*p;
      m.position.set(x*r,y+p*(lift*(1-p)-fall),z*r);
      m.scale.setScalar(radius*1.24);m.updateMatrix();drops.setMatrixAt(i*4+j,m.matrix);
    }
    const size=.035+.137*((time*1.85+i*.42)%1);
    m.position.set(x*(offset+span),y-fall+.026,z*(offset+span));m.rotation.set(Math.PI/2,0,0);
    m.scale.setScalar(size);m.updateMatrix();ripples.setMatrixAt(i,m.matrix);
  }
  for(let i=0;i<8;i++){
    const p=(time*1.35+i/8)%1;
    m.position.set(Math.sin(i*4)*p*.28,2.13+4.84*p*(1-p),Math.cos(i*4)*p*.28);
    m.scale.set(.062,.09,.062);m.updateMatrix();drops.setMatrixAt(48+i,m.matrix);
  }
  flow.instanceMatrix.needsUpdate=drops.instanceMatrix.needsUpdate=ripples.instanceMatrix.needsUpdate=true;
}
