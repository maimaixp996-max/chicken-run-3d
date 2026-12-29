function createKitchen(model){
  const cream=0xfff4d3,white=0xffffff,ink=0x27354d,steel=0x91aec4,silver=0xd4edf2;
  const red=0xe73229,gold=0xffbd26,teal=0x0ba5a3,blue=0x116ab7,leaf=0x4fa62e;
  const wood=0xb25323,honey=0xf6953a,copper=0xd85524,half=Math.PI/2;
  const kitchen=model((b,o,t,a)=>{
    function cupboard(s,z,y,h){
      for(const d of [-1,1]){
        const p=z+d*1.46,x=y>3?6.77:5.07;
        b(honey,s*x,y,p,.16,h,2.85);
        b(0xffbe61,s*(x-.09),y,p,.06,h-.35,2.42);
        t(wood,s*(x-.19),y,z+d*.35,.21,.24,.21,0,0,half);
        o(gold,s*(x-.31),y,z+d*.35,.25,.27,.27);
      }
    }
    function range(s,z,k){
      b(steel,s*6.64,1.14,z,3.34,2.16,5.86);
      b(ink,s*4.91,.95,z,.18,1.55,5.42);
      b(0x415775,s*4.8,.91,z,.06,1.04,4.93);
      b(cream,s*4.67,1.55,z,.19,.15,5.13);
      for(let j=-2;j<=2;j++){
        t(ink,s*4.86,1.96,z+j,.38,.24,.38,0,0,half);
        b(j?white:red,s*4.71,2.035,z+j,.08,.18,.052);
      }
      for(const d of [-1,1]){
        const x=s*6.29,p=z+1.34*d,col=d<0?red:teal,h=d<0?1.54:.86;
        t(ink,x,2.36,p,2.33,.21,2.33);
        a('ring',0x20dfff,x,2.49,p,2.13,2.13,.95,half);
        t(col,x,2.51+h/2,p,1.91,h,1.91);
        t(cream,x,2.53+h,p,2,.14,2);
        o(col,x,2.6+h,p,1.91,.43,1.91);
        o(ink,x,2.89+h,p,.49,.29,.49);
        for(const j of [-1,1])b(ink,x+s*j,2.34+h,p,.73,.19,.48);
      }
      b(steel,s*7.39,9.76,z,1.84,6.05,3.72);
      b(silver,s*6.55,6.75,z,3.56,1.1,5.69,0,0,-s*.26);
      b(ink,s*6.53,6.13,z,3.78,.32,5.91);
      b(white,s*5.18,5.96,z,.46,.067,5.28);
      for(let j=-2;j<=2;j++)b(j===k-1?gold:steel,s*4.62,6.15,z+j*.4,.06,.11,.23);
    }
    function prep(s,z,k){
      const x=6.24*s;
      // A cutting board, carrots, and a deep enamel bowl piled above its rim.
      b(wood,x,2.42,z+1.38,2.26,.19,2.34);
      b(0xffcc75,x,2.53,z+1.38,2.15,.075,2.24);
      for(let j=-1;j<=1;j++){
        const p=z+1.34+j*.52;
        a('cone',0xff7220,x,2.79,p,.52,1.56,.54,0,.18*j,half*s);
        a('leaf',leaf,x+s*.86,2.88,p,.79,.58,.51,0,0,s*.44);
      }
      t(teal,x,2.62,z-1.31,1.62,.6,1.62);
      t(cream,x,2.98,z-1.31,2.04,.36,2.04);
      t(teal,x,3.16,z-1.31,2.14,.17,2.14);
      for(let j=0;j<6;j++){
        const u=x+.61*Math.cos(j*1.257),v=z-1.31+.61*Math.sin(j*1.257),y=j===5?3.94:3.44;
        o([red,gold,0x88d826][(j+k)%3],u,y,v,.83,.82,.83);
        a('leaf',leaf,u+.1,y+.4,v,.44,.2,.22,0,0,.33);
      }
    }
    function rail(s,z){
      const x=s*5.37;
      for(const d of [-1,1])b(ink,x,9.59,z+d*2.49,.095,6.47,.095);
      b(ink,x,6.48,z,.19,.19,5.75);
      for(let j=-1;j<=1;j++){
        const p=z+1.81*j,y=j?4.91:4.72,r=j?1.43:1.72;
        a('ring',gold,x,6.31,p,.49,.49,.65,0,half);
        b(ink,x,5.95,p,.16,.82,.25);
        t(j?copper:ink,x,y,p,r,.41,r,0,0,half);
        t(j?honey:steel,x-s*.23,y,p,r*.83,.09,r*.83,0,0,half);
        t(j?wood:ink,x-s*.28,y,p,r*.69,.04,r*.69,0,0,half);
      }
    }
    function utensils(s,z){
      const x=s*6.28;
      for(let j=0;j<6;j++)t(j%2?white:blue,x,2.41+j*.144,z-1.32,1.96,.15,1.96);
      for(let j=-1;j<=1;j++){
        b(j?honey:ink,x,3.8,z+1.27+j*.5,.18,2.74,.17,-j*.33);
        o(j?honey:steel,x,5.07,z+1.27+j*.94,.28,1.03,.63,-j*.33);
      }
      t(red,x,3.01,z+1.27,1.65,1.37,1.65);
      t(cream,x,3.67,z+1.27,1.73,.18,1.73);
      t(gold,x,2.55,z+1.27,1.68,.1,1.68);
    }
    b(0xe4f5ef,0,13,0,17,.4,72);
    for(const s of [-1,1]){
      b(cream,s*6.2,-.17,0,4.4,.3,72);
      b(0xf5d59d,s*4.17,0,0,.34,.03,72);
      b(0xdaf7f1,s*8.44,6.4,0,.3,12.8,72);
      for(let j=2;j<=10;j++)b(0x92c5c7,s*8.27,1.2*j,0,.06,.046,72);
      for(let j=-29;j<30;j++)b(0x92c5c7,s*8.27,7.47,j*1.2,.06,10.54,.045);
      b(teal,s*8.17,10.91,0,.26,.72,72);
      for(let j=-30;j<30;j++)b(cream,s*8.02,10.73+(j&1)*.36,j*1.2+.6,.05,.36,1.2);
      b(wood,s*6.69,1.11,0,3.22,2.16,72);
      b(ink,s*5.05,.15,0,.17,.27,72);
      b(cream,s*6.51,2.2,0,3.61,.25,72);
      b(copper,s*4.7,2.13,0,.08,.14,72);
      for(let j=0;j<12;j++){
        const z=j*6-33,k=(j+(s<0?2:0))%4;
        if(k===0){range(s,z,j%3);continue;}
        cupboard(s,z,1.16,1.73);
        b(wood,s*7.54,8.11,z,1.51,3.75,5.99);
        cupboard(s,z,8.11,3.48);
        b(cream,s*7.35,6.21,z,1.94,.21,5.99);
        if(k===1){utensils(s,z);continue;}
        prep(s,z,j);
        if(k===2)rail(s,z);
        else{
          b(wood,s*7.54,4.49,z,1.55,.17,5.97);
          for(let p=-2;p<=2;p++){
            const u=z+p*1.13,col=[red,teal,gold,leaf,copper][p+2];
            t(col,s*7.48,5.11,u,.88,1.08,.88);
            t(cream,s*7.48,5.14,u,.9,.54,.9);
            t(ink,s*7.48,5.71,u,.94,.16,.94);
          }
        }
      }
    }
    for(let j=0;j<6;j++){
      const z=j*12-30;
      b(steel,0,12.63,z-5.74,16.58,.32,.52);
      for(const s of [-1,1]){
        b(ink,s*3.04,12.51,z,1.37,.36,9.85);
        b(white,s*3.04,12.29,z,1.18,.22,9.63);
      }
    }
  });

  function arrow(b,x,y,z,dir){
    b(white,x,y,z,.134,.53,.05);
    for(const s of [-1,1])b(white,x+.132*s,y+dir*.139,z,.47,.13,.05,0,0,-dir*s*.78);
  }
  const bread=model((b,o,t,a)=>{
    b(wood,0,.34,0,2.1,.68,1.03);
    for(let j=0;j<3;j++)b(honey,0,.13+j*.2,0,2.16+j*.045,.138,1.1+j*.044);
    for(let j=-3;j<=3;j++)b(0xffcc65,j*.31,.36,0,.085,.65,1.19);
    b(red,0,.686,0,2.31,.135,1.24);
    for(let j=-4;j<=4;j++)if(j%2)b(cream,j*.25,.69,0,.247,.145,1.25);
    for(let j=-1;j<=1;j++){
      const z=j*.37,y=j===0?.9:.78;
      o(0xbe5814,0,y,z,2.12,.54,.45);
      o(0xffb12b,0,y+.062,z,2.08,.48,.46);
      for(let k=-2;k<=2;k++)o(cream,k*.32,y+.267-.022*k*k,z,.099,.058,.26,0,.49);
    }
    b(blue,0,.57,.653,.8,.8,.085,0,0,Math.PI/4);
    arrow(b,0,.55,.71,1);
  });
  const rack=model((b,o,t,a)=>{
    for(const s of [-1,1]){
      t(ink,s*1.09,1.51,0,.14,3.02,.14);
      b(copper,s*1.09,.13,0,.17,.26,.77);
      b(gold,s*1.09,2.96,0,.17,.28,.31);
    }
    b(ink,0,3.02,0,2.34,.18,.23);
    for(let j=-1;j<=1;j++){
      const x=j*.74,r=j?.76:1.22,y=1.33+r/2,z=j?0:.21;
      a('ring',gold,x,2.93,0,.38,.38,.56);
      b(wood,x,2.4,z/2,.15,.93,.13,-z);
      t(j?copper:ink,x,y,z,r,.25,r,half);
      t(j?honey:blue,x,y,z+.14,r*.84,.056,r*.84,half);
      if(j)t(wood,x,y,z+.18,r*.68,.04,r*.68,half);
    }
    arrow(b,0,1.96,.404,-1);
  });
  const trolley=model((b,o,t,a)=>{
    for(const h of [.54,1.42]){
      b(ink,0,h,0,2.04,.2,3.66);
      b(h===.54?steel:red,0,h+.12,0,2.1,.16,3.7);
      b(gold,0,h+.035,0,2.12,.057,3.72);
    }
    for(const s of [-1,1]){
      for(const d of [-1,1])t(gold,s*.93,1.05,d*1.68,.13,1.56,.13);
      b(gold,0,1.83,s*1.68,1.99,.13,.13);
      for(let j=-1;j<=1;j++){
        for(let i=0;i<5;i++)t(i%2?silver:white,s*.44,.79+i*.112,j*1.09,.83,.102,.83);
      }
    }
    // Covered entrée and a strawberry layer cake.
    t(cream,0,1.68,.74,1.79,.12,1.79);
    o(steel,0,1.77,.74,1.67,1.39,1.67);
    t(silver,0,1.8,.74,1.72,.14,1.72);
    t(gold,0,2.49,.74,.18,.19,.18);o(gold,0,2.62,.74,.41,.24,.41);
    o(white,-.41,2.19,1.22,.14,.34,.11,.59,0,-.53);
    t(white,0,1.69,-.89,1.51,.14,1.51);
    for(let j=0;j<3;j++){
      t(honey,0,1.85+j*.26,-.89,1.25,.18,1.25);
      t(j===1?red:cream,0,1.98+j*.26,-.89,1.31,.11,1.31);
    }
    for(let j=0;j<5;j++){
      const x=.44*Math.sin(j*1.257),z=-.89+.44*Math.cos(j*1.257);
      o(red,x,2.65,z,.31,.32,.31);a('leaf',leaf,x,2.81,z,.24,.09,.27);
    }
  });
  for(const d of [-1,1]){
    const wheels=model((b,o,t)=>{
      for(const s of [-1,1]){
        t(ink,s*.91,0,0,.63,.26,.63,0,0,half);
        t(silver,s*1.05,0,0,.41,.06,.41,0,0,half);
        b(teal,s*1.086,0,0,.026,.34,.072);
        t(gold,s*1.11,0,0,.17,.046,.17,0,0,half);
      }
    });
    wheels.userData.radius=.315;wheels.position.set(0,.315,d*1.39);trolley.add(wheels);
  }

  const skin=0xffb274,blush=0xf26b49,hair=0x411e20;
  const chef=new THREE.Group();
  const coat=model((b,o,t)=>{
    o(ink,0,.78,0,.96,.63,.79);
    o(white,0,1.12,0,1.24,1.09,1.07);
    t(cream,0,.78,0,1.13,.14,.98);
    for(const s of [-1,1]){
      for(let j=0;j<3;j++)o(ink,.145*s,.94+.18*j,.49-.038*Math.abs(j-1),.09,.09,.09);
      o(red,.23*s,1.52,0,.71,.21,.88,0,0,.24*s);
      o(red,.105*s,1.43,.455,.149,.32,.11,0,0,.53*s);
    }
    o(red,0,1.52,.43,.24,.23,.25);
    o(hair,0,2,-.095,1.17,1.07,.99);
    o(skin,0,1.947,.085,1.23,1.04,1.06);
    o(hair,0,1.765,.568,.46,.256,.115);
    b(white,0,1.786,.628,.325,.097,.052);
    for(const s of [-1,1]){
      o(blush,s*.586,1.949,.029,.224,.293,.21);
      o(skin,s*.34,1.869,.403,.45,.37,.28);
      o(blush,s*.424,1.896,.505,.197,.083,.064);
      o(white,s*.208,2.078,.529,.339,.374,.221);
      o(ink,s*.166,2.061,.629,.121,.193,.078);
      o(white,s*.146,2.102,.667,.037,.048,.025);
      o(hair,s*.225,2.221,.604,.465,.132,.116,0,0,s*.39);
      o(hair,s*.229,1.884,.635,.527,.16,.193,0,0,s*.22);
      o(hair,s*.433,1.963,.612,.205,.114,.156,0,0,s*.84);
    }
    o(blush,0,1.978,.704,.354,.304,.347);
    o(0xffd7a0,-.064,2.045,.845,.101,.064,.039);
    t(cream,0,2.464,0,1.199,.39,1.091);
    t(red,0,2.329,0,1.21,.088,1.107);
    for(let j=0;j<6;j++)o(white,.431*Math.cos(j*1.047),2.757,.378*Math.sin(j*1.047),.78,.68,.715);
    o(white,0,2.899,0,1.21,.76,1.11);
  });
  coat.name='coat';chef.add(coat);
  for(const s of [-1,1]){
    const leg=model((b,o,t)=>{
      t(ink,0,-.193,0,.329,.465,.329);
      o(hair,0,-.437,.084,.421,.286,.636);
      o(0x783e26,0,-.492,.095,.428,.161,.655);
    });
    leg.name=s<0?'leftBoot':'rightBoot';leg.position.set(s*.244,.58,0);chef.add(leg);
  }
  function arm(blade){
    return model((b,o,t)=>{
      o(white,0,0,.119,.428,.426,.563);
      t(cream,0,0,.316,.411,.165,.411,half);
      t(red,0,0,.385,.39,.046,.39,half);
      o(skin,0,0,.534,.394,.4,.408);
      o(skin,0,.137,.608,.239,.228,.253);
      if(!blade)return;
      t(hair,0,0,.657,.157,.606,.157,half);
      t(gold,0,0,.918,.207,.111,.207,half);
      b(ink,0,-.143,1.278,.117,.502,.699);
      b(steel,0,-.154,1.275,.131,.446,.697);
      b(white,0,-.362,1.275,.148,.082,.693);
      for(const s of [-1,1]){
        t(ink,s*.07,-.015,1.506,.107,.015,.107,0,0,half);
        b(silver,s*.07,-.134,1.199,.013,.401,.102,.347);
      }
    });
  }
  const cleaver=arm(true),fist=arm(false);
  cleaver.name='cleaver';fist.name='fist';chef.add(cleaver,fist);
  animateChef(chef,0,10);
  const turkey=model((b,o,t)=>{
    // Roast on a gilded platter with drumsticks, greens and cranberries.
    t(gold,0,.11,0,1.83,.14,1.37);t(cream,0,.18,0,1.77,.11,1.31);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      o(i%2?leaf:0x8fcd24,.68*Math.cos(a),.27,.45*Math.sin(a),.36,.21,.34);
    }
    o(0xb74513,0,.58,-.04,1.36,.83,1.05);
    o(0xed791e,0,.7,-.04,1.22,.72,.99);
    for(const s of [-1,1]){
      o(0xd36016,.46*s,.56,.32,.55,.54,.57);
      o(0xfa9930,.5*s,.64,.35,.43,.46,.46);
      o(cream,.66*s,.84,.4,.121,.46,.121,0,0,-s*.63);
      for(const a of [-1,1])o(white,.78*s+.053*a,1.02,.4,.133,.142,.16);
      o(red,.18*s,.31,.56,.18,.17,.16);
      o(0xffbe58,.18*s,.992,.07,.19,.08,.33,.12,0,.27*s);
    }
  });
  return {kitchen,props:{bread,rack,trolley,chef,turkey}};
}

function animateChef(obj,time,d){
  // Keep the cleaver on the camera side for either direction of travel.
  const side=obj.rotation.y>0?-1:1,stride=Math.sin(time*13),bounce=.082*stride*stride;
  const coat=obj.getObjectByName('coat'),cleaver=obj.getObjectByName('cleaver'),fist=obj.getObjectByName('fist');
  obj.getObjectByName('leftBoot').rotation.x=.727*stride;
  obj.getObjectByName('rightBoot').rotation.x=-.727*stride;
  // Wind up on approach, finish the downstroke at the crossing, then recover.
  const up=Math.min(1,Math.max(0,(12-d)/6));
  const swing=Math.min(1,Math.max(0,1-d/3.3));
  const recover=Math.min(1,Math.max(0,(-d-.7)/4));
  const chop=swing*swing*(3-2*swing)*(1-recover*recover*(3-2*recover));
  coat.position.y=bounce-.065*chop;
  coat.rotation.set(.027+.098*chop,side*.39,side*.043*stride);
  cleaver.position.set(side*.581,1.378+coat.position.y,.069);
  const raised=-.42-.73*up+.075*stride;
  cleaver.rotation.x=raised+(.628-raised)*chop;
  fist.position.set(-side*.578,1.367+coat.position.y,.025);
  fist.rotation.x=.917+.573*stride*side+.43*chop;
}
