function createCity(model){
  const white=0xfaf7df,black=0x283548,blue=0x1468af,orange=0xff6212,yellow=0xffbc12;
  const street=model((b,o,t)=>{
    for(const s of [-1,1]){
      b(0x606d80,s*5,-.12,0,2,.23,72);
      b(0xc6bdb1,s*7.4,.04,0,3,.32,72);
      b(white,s*5.88,.11,0,.2,.24,72);
      for(let j=0;j<24;j++){
        b(j%2?yellow:black,s*5.78,.09,j*3-34.5,.22,.22,3);
        b(0xa9a399,s*7.3,.196,j*3-34.5,2.8,.02,.055);
      }
      for(let i=0;i<6;i++){
        const z=i*12-30,h=9+((i*4+s+1)%7)*1.05;
        const color=[0xf59060,0x62b5d8,0xf7cc5b,0x7d8bc3,0x4bc2ad,0xe37870][(i+s+6)%6];
        b(color,13*s,h/2,z,8,h,11.4);
        b(0x485371,13*s,h+.18,z,8.3,.42,11.65);
        b(0x627e9e,13*s,h+1,z,4,1.72,4);
        for(let level=4.8;level<h-.5;level+=2.7){
          for(let j=-2;j<=2;j++){
            b(0x286293,8.98*s,level,z+j*2.1,.07,1.65,1.4);
            b(0x86def9,8.92*s,level+.23,z+j*2.1,.08,.94,1.16);
            b(white,8.88*s,level-.8,z+j*2.1,.23,.15,1.6);
          }
        }
        b(0x234864,8.97*s,1.54,z,.19,2.9,9.5);
        for(let j=-3;j<=3;j++){
          b(j%2?0x5de0e4:0x64c0de,8.8*s,1.65,z+j*1.32,.11,2.14,1.2);
          b(j%2?white:0xd83a22,8.47*s,3.22,z+j*1.32,1.32,.3,1.32,0,0,s*.16);
        }
        t(black,6.16*s,3.62,z-4,.16,7.24,.16);
        b(black,5.09*s,7.12,z-4,2.35,.15,.2);
        b(white,3.99*s,7,z-4,1.16,.23,.46);
        b(black,6.15*s,3.74,z-4,.21,1.65,1.05);
        b(blue,6.15*s,3.74,z-3.91,1.23,1.39,.14);
        for(let j=-1;j<=1;j++)b(white,6.15*s+j*.32,3.82,z-3.79,.14,.82,.09);
        t(0x8b6442,s*6.96,1.45,z+3,.32,2.6,.32);
        o(0x64af36,s*6.96,3.5,z+3,2.34,2.92,2.34);
        o(0x9ad348,s*6.9,4.18,z+3,2.08,2.1,2.1);
      }
    }
  });
  const cones=model((b,o,t,a)=>{
    for(const s of [-1,1]){
      b(black,s*.83,.08,0,.63,.16,.71);
      a('cone',orange,s*.83,.56,0,.62,1,.62);
      t(white,s*.83,.58,0,.39,.15,.39);
    }
    b(orange,0,.76,0,1.59,.66,.31);
    for(let i=-2;i<=2;i++)b(white,.3*i,.76,.164,.14,.63,.02,0,0,-.32);
    b(blue,0,.79,.21,.58,.58,.08,0,0,Math.PI/4);
    for(const s of [-1,1])b(white,s*.084,.79,.26,.31,.098,.04,0,0,-s*.7);
  });
  const gantry=model((b,o,t)=>{
    for(const s of [-1,1]){
      t(0x5d6970,s*1.09,1.3,0,.16,2.6,.16);
      b(black,s*1.09,.17,0,.28,.34,.53);
      o(orange,s*1.09,2.67,0,.24,.27,.24);
    }
    b(black,0,1.97,0,2.36,1.27,.31);
    b(blue,0,2.02,.16,2.21,1.01,.02);
    for(let j=-4;j<=4;j++)b(yellow,j*.25,1.46,.165,.15,.21,.04,0,0,-.53);
    for(const x of [-.7,0,.7]){
      for(const s of [-1,1])b(white,x+s*.12,1.92,.19,.43,.095,.035,0,0,s*.76);
      b(white,x,2.07,.19,.12,.53,.035);
    }
  });
  const truck=model((b,o,t)=>{
    b(0x078cac,0,1.25,.72,2.23,1.98,1.9);b(0xff9824,0,1.72,-1.28,2.35,2.89,2.24);
    b(black,0,1.76,1.69,2.07,.85,.06);b(0x63bede,0,1.84,1.73,1.91,.62,.06);
    b(white,0,.56,1.78,2.24,.21,.34);b(black,0,.91,1.71,1.04,.35,.08);
    for(const s of [-1,1]){
      b(white,.81*s,.9,1.72,.4,.28,.1);b(white,1.18*s,1.77,-1.28,.04,.33,2.25);
      t(black,.66*s,2.4,.97,.29,.33,.29);o(yellow,.66*s,2.62,.97,.28,.26,.28);
    }
  });
  const pedestrian=model((b,o,t)=>{
    for(const s of [-1,1]){
      b(0x244473,s*.19,.53,s*.1,.26,.94,.3);o(black,s*.19,.112,s*.1+.08,.33,.24,.52);
      o(0xec782f,s*.45,1.26,0,.28,.76,.33,0,0,s*.18);
      o(0xffb674,s*.53,.95,0,.2,.26,.24);
    }
    b(0xff7214,0,1.24,0,.8,.84,.51);b(yellow,0,1.19,0,.82,.17,.53);
    o(0xffb674,0,1.9,0,.77,.78,.71);o(0x783d29,0,1.99,-.11,.84,.74,.73);
    for(const s of [-1,1])o(black,.14*s,1.91,.34,.079,.108,.075);
    o(blue,0,2.18,0,.85,.36,.79);o(blue,0,2.1,.24,.85,.09,.73);
    b(0x823025,.76,.55,0,.085,1.04,.1);b(0xffbd3c,.76,.48,.12,.56,.78,.58);
    b(white,.76,.48,.42,.1,.77,.03);
    for(const z of [-.12,.29])o(black,.76,.09,z,.24,.18,.17);
  });
  const crossing=model((b,o,t,a)=>{
    const red=0xfb3122,skin=0xffb57a;
    // Frame and forks in the vertical YZ plane, handlebars toward +Z.
    function tube(y1,z1,y2,z2,color,width=.077){
      t(color,0,(y1+y2)/2,(z1+z2)/2,width,Math.hypot(y2-y1,z2-z1),width,Math.atan2(z2-z1,y2-y1));
    }
    tube(.49,-.81,.49,0,red);tube(.49,-.81,1.05,-.23,red);
    tube(.49,0,1.16,-.27,black);tube(.49,0,1.01,.52,red,.11);
    tube(1.04,-.23,1.01,.52,red);tube(.49,.81,1.36,.43,black);
    t(black,0,1.37,.48,.065,.78,.065,0,0,Math.PI/2);
    o(black,0,1.17,-.27,.38,.13,.5);o(white,0,1.15,.63,.15,.15,.15);
    t(black,0,.49,0,.35,.13,.35,0,0,Math.PI/2);
    // Bright jacket, small backpack, ears and a vented cycling helmet.
    o(blue,0,1.26,-.22,.52,.42,.48);
    o(0xff681c,0,1.62,-.02,.68,.9,.56,.53);
    o(0x075693,0,1.76,-.34,.58,.66,.32,.48);
    o(yellow,0,1.79,-.52,.39,.12,.07,.48);
    o(skin,0,2.13,.29,.61,.65,.61);
    o(0x4e2a1d,0,2.19,.17,.65,.58,.53);
    o(0x12b2ed,0,2.37,.27,.77,.4,.81);o(blue,0,2.29,.49,.73,.12,.62);
    for(const side of [-1,1]){
      o(black,side*.18,2.44,.29,.065,.24,.38);
      o(skin,side*.292,2.11,.23,.114,.16,.12);
      o(black,side*.204,2.16,.499,.085,.12,.087);
      o(0xff7212,side*.29,1.74,.235,.22,.46,.24,-.64);
      o(skin,side*.32,1.525,.412,.155,.42,.164,-.45);
      o(black,side*.33,1.383,.49,.18,.17,.19);
    }
  });
  for(const s of [-1,1]){
    const wheel=model((b,o,t,a)=>{
      a('ring',black,0,0,0,1,1,.75,0,Math.PI/2);
      a('ring',0xc9e8ee,0,0,0,.84,.84,.29,0,Math.PI/2);
      for(let i=0;i<6;i++)t(0xe6edf6,0,0,0,.019,.72,.019,i*Math.PI/6);
      o(black,0,0,0,.21,.15,.15);o(orange,0,.29,0,.08,.13,.08);
    });
    wheel.position.set(0,.5,.81*s);wheel.name='wheel';crossing.add(wheel);
    const thigh=model((b,o)=>o(blue,0,-.274,0,.27,.74,.26));
    const shin=model((b,o)=>o(0x203552,0,-.275,0,.175,.67,.18));
    const shoe=model((b,o)=>{
      b(black,0,-.079,0,.22,.05,.21);o(white,0,0,.05,.215,.16,.36);
    });
    thigh.name='thigh';shin.name='shin';shoe.name='shoe';
    for(const part of [thigh,shin,shoe]){part.userData.side=s;crossing.add(part);}
  }
  const zebra=model((b,o)=>{
    for(let j=-6;j<=6;j++)b(white,j*.74,.053,0,.45,.024,3.6);
    for(const s of [-1,1]){
      b(black,s*5.31,1.44,0,.12,2.87,.12);b(black,s*5.31,2.61,0,.62,1.09,.36);
      for(const y of [2.37,2.84])o(orange,s*5.31,y,.19,.35,.35,.08);
    }
  });
  return {street,props:{truck,pedestrian,gantry,cones,crossing,zebra}};
}
// A two-link leg keeps each shoe on its pedal throughout the crank cycle.
function pedalCyclist(rider,travel){
  for(const part of rider.children){
    if(part.name==='wheel'){part.rotation.x=travel/.5;continue;}
    const side=part.userData.side;
    if(!side)continue;
    const phase=travel/1.32;
    const footY=.56+side*.205*Math.cos(phase),footZ=side*.205*Math.sin(phase);
    const hipY=1.29,hipZ=-.22,dy=hipY-footY,dz=footZ-hipZ;
    const bend=Math.acos(Math.min(1,Math.hypot(dy,dz)/1.1));
    const axis=-Math.atan2(dz,dy);
    if(part.name==='shoe')part.position.set(side*.22,footY,footZ);
    else if(part.name==='thigh'){
      part.position.set(side*.22,hipY,hipZ);part.rotation.x=axis-bend;
    }else{
      part.position.set(side*.22,footY+.55*Math.cos(axis+bend),footZ+.55*Math.sin(axis+bend));
      part.rotation.x=axis+bend;
    }
  }
}
