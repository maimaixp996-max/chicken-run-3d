function createPlaza(model){
  const cream=0xfff0c7,white=0xffffff,gold=0xffbe1b,red=0xf54839,pink=0xff609b;
  const teal=0x078b8f,mint=0x46e5ce,blue=0x1363bd,ink=0x24334a,wood=0xa1522d;
  const green=0x3e9f43,lime=0x94cf36,tile=0xd64d30,half=Math.PI/2;
  const plaza=model((b,o,t,a)=>{
    function townhouse(s,z,i){
      const wall=[0xffbb60,0xfa8b73,0x62c9c2,0xffdc84,0xfa9c77,0xb1a3eb][i%6];
      const trim=[teal,red,blue][i%3],floors=1+i%2,h=3.78+floors*2.67;
      const x=(9.7+i%3*.46)*s;
      b(wall,x+3.6*s,h/2,z,7.2,h,8.95);
      b(cream,x+3.6*s,h,z,7.65,.33,9);
      for(const d of [-1,1]){
        b(tile,x+3.6*s+d*1.96,h+.76,z,4.28,.28,9,0,0,-d*.33);
        b(cream,x-.04*s,h/2,z+d*4.12,.23,h,.32);
      }
      b(0xad3726,x+3.6*s,h+1.45,z,.43,.37,9);
      b(wall,x+2*s,h+1.49,z-2.77,.82,2,.87);b(tile,x+2*s,h+2.5,z-2.77,1.07,.27,1.13);
      for(let k=0;k<floors;k++){
        const y=4.84+k*2.67;
        for(let j=-1;j<=1;j++){
          const p=z+2.58*j;
          b(cream,x-.06*s,y,p,.14,1.94,1.41);b(0x316389,x-.15*s,y,p,.08,1.67,1.14);
          b(0x88daed,x-.2*s,y+.37,p,.035,.71,1.09);b(cream,x-.23*s,y,p,.06,1.72,.085);
          for(const d of [-1,1])b(trim,x-.13*s,y,p+d*.89,.19,1.76,.36);
          b(cream,x-.22*s,y-.96,p,.5,.15,1.69);
          if(j===0){
            b(wood,x-.42*s,y-.84,p,.32,.31,1.62);
            for(let n=-2;n<=2;n++)a('leaf',n%2?green:pink,x-.45*s,y-.59,p+n*.32,.46,.45,.49);
          }
        }
      }
      b(ink,x-.04*s,1.48,z,.12,2.89,7.58);
      for(let j=-2;j<=2;j++)b(j?0x63c5dc:wood,x-.13*s,1.52,z+j*1.49,.13,2.57,1.35);
      for(let j=-5;j<=5;j++){
        const c=j%2?trim:cream,p=z+j*.71;
        b(c,x-1.03*s,3.12,p,2.29,.17,.71,0,0,s*.29);
        o(c,x-2.08*s,2.78,p,.21,.47,.72);
      }
    }
    function clockTower(s,z){
      const x=8.48*s;
      b(0xffb453,x,4.65,z,4.66,9.3,4.66);
      for(const y of [.38,4.55,9.22])b(cream,x,y,z,5.11,.44,5.11);
      for(const d of [-1,1]){
        b(cream,x+d*2.08,4.64,z+2.31,.39,8.95,.27);
        b(cream,x-s*2.31,4.64,z+d*2.08,.27,8.95,.39);
      }
      b(wood,x,1.55,z+2.36,1.85,3.1,.13);t(wood,x,3.05,z+2.36,1.85,.13,1.85,half);
      for(const front of [true,false]){
        const yaw=front?0:-s*half;
        for(const [r,depth,c] of [[3.75,2.4,cream],[3.45,2.52,teal],[3.13,2.61,0xfff7d8]]){
          t(c,front?x:x-s*depth,6.91,front?z+depth:z,r,.16,r,front?half:0,0,front?0:half);
        }
        function dial(c,angle,r,l,w,depth){
          const u=r*Math.sin(angle);
          b(c,front?x+u:x-s*depth,6.91+r*Math.cos(angle),front?z+depth:z+s*u,w,l,.09,0,yaw,-angle);
        }
        for(let j=0;j<12;j++)dial(teal,j*Math.PI/6,1.28,.3,.12,2.71);
        dial(ink,-1.02,.4,.96,.21,2.78);dial(ink,1.02,.53,1.23,.15,2.79);
        o(gold,front?x:x-s*2.85,6.91,front?z+2.85:z,.38,.38,.38);
      }
      b(teal,x,9.67,z,4.33,.52,4.33);b(ink,x,10.74,z,2.88,1.87,2.88);
      for(const dx of [-1,1])for(const dz of [-1,1])t(cream,x+dx*1.48,10.8,z+dz*1.48,.42,2,.42);
      b(cream,x,11.76,z,3.98,.32,3.98);a('cone',teal,x,13.29,z,5,3.1,5);
      o(gold,x,14.93,z,.72,.78,.72);t(ink,x,15.65,z,.09,1.54,.09);
      b(red,x+.7,15.94,z,1.39,.79,.09);
    }
    function cafe(s,z,c){
      const x=6.27*s;
      t(wood,x,1.49,z,.097,2.85,.097);t(cream,x,.99,z,1.62,.13,1.62);
      t(teal,x,.37,z,.23,.63,.23);t(teal,x,.12,z,.78,.1,.78);
      a('cone',c,x,2.95,z,3.96,1.02,3.96);a('cone',cream,x,3.18,z,2.37,.71,2.37);
      a('cone',c,x,3.35,z,1.22,.4,1.22);o(gold,x,3.61,z,.24,.29,.24);
      for(let j=0;j<12;j++){
        const angle=j*Math.PI/6;
        o(j%2?cream:c,x+1.81*Math.sin(angle),2.44,z+1.81*Math.cos(angle),1.03,.43,.37,0,angle);
      }
      for(const d of [-1,1]){
        t(white,x+.3*s,1.16,z+d*.45,.27,.24,.27);t(wood,x+.3*s,1.29,z+d*.45,.21,.023,.21);
        t(wood,x,.59,z+d*1.32,.81,.14,.81);t(teal,x,.31,z+d*1.32,.24,.52,.24);
        b(c,x,1.01,z+d*1.65,.76,.9,.14,d*.15);
      }
    }
    function flowerStand(s,z,c){
      const x=5.88*s;
      b(wood,x,.63,z,1.64,.73,3.9);b(0xf4a044,x,1,z,1.85,.16,4.13);
      for(const d of [-1,1]){
        t(wood,x,1.79,z+1.8*d,.13,2.14,.13);
        t(ink,x-.87*s,.46,z+1.36*d,.79,.14,.79,0,0,half);
        t(gold,x-.96*s,.46,z+1.36*d,.48,.09,.48,0,0,half);
      }
      for(let j=-4;j<=4;j++){
        const p=z+j*.5;
        b(j%2?cream:c,x,2.65,p,2.74,.17,.5,0,0,s*.23);
        b(j%2?cream:c,x-1.3*s,2.22,p,.16,.33,.5);
      }
      for(let j=-2;j<=2;j++){
        const p=z+j*.75;
        t(teal,x-.46*s,1.27,p,.59,.45,.59);
        a('leaf',green,x-.36*s,1.59,p,.98,.66,.87);
        for(let k=-1;k<=1;k++){
          const px=x-(k?.67:.29)*s,y=k?1.68:1.96;
          o([red,gold,pink,0xb95cff,white][j+2],px,y,p+.21*k,.49,.52,.5);
          o(gold,px-.21*s,y+.09,p+.21*k,.16,.19,.19);
        }
      }
    }
    function banner(s,z,c){
      const x=4.55*s;
      t(ink,x,.46,z,.4,.81,.4);t(teal,x,3.02,z,.15,5.93,.15);o(gold,x,6.06,z,.34,.36,.34);
      b(ink,x+.81*s,5.78,z,1.89,.095,.1);
      b(c,x+.86*s,4.74,z,1.35,2.03,.086);b(c,x+.86*s,3.74,z,.95,.95,.08,0,0,Math.PI/4);
      b(cream,x+.86*s,4.68,z+.05,.73,.73,.045,0,0,Math.PI/4);
      o(gold,x+.86*s,4.68,z+.11,.5,.5,.13);
      a('cone',tile,x+1.01*s,.51,z,1.26,.92,1.26,Math.PI);
      t(tile,x+1.01*s,.96,z,1.39,.24,1.39);t(wood,x+1.01*s,1.48,z,.19,1.23,.19);
      a('leaf',green,x+1.01*s,2.28,z,1.96,1.85,1.94);a('leaf',lime,x+.93*s,2.7,z,1.72,1.44,1.76);
      for(let j=0;j<5;j++)o(0xff8625,x+(1+.78*Math.sin(j*1.26))*s,2.21+j%2*.42,z+.79*Math.cos(j*1.26),.36,.36,.36);
    }
    for(const s of [-1,1]){
      b(0xedc697,s*16,-.1,0,24,.34,72);b(cream,s*4.24,.067,0,.47,.15,72);
      b(0xc57857,s*4.59,.075,0,.23,.02,72);
      for(let j=0;j<36;j++){
        const z=j*2-35;
        b(0xd5a57b,7.36*s,.075,z,5.28,.019,.065);
        b(j%2?tile:teal,4.24*s,.149,z,.26,.02,.26,0,Math.PI/4);
      }
      for(let i=0;i<8;i++){
        const z=i*9-31.5,k=i+(s===1?3:0),c=[red,teal,gold,pink][k%4];
        if(z===s*13.5)clockTower(s,z);
        else{
          townhouse(s,z,k);
          if(k%3===1)flowerStand(s,z,c);else cafe(s,z,c);
        }
        banner(s,z+3.39,c);
      }
    }
  });

  function arrow(b,y,z,dir){
    b(blue,0,y,z,.76,.76,.085,0,0,Math.PI/4);
    b(white,0,y-dir*.043,z+.054,.135,.53,.04);
    for(const s of [-1,1])b(white,s*.135,y+dir*.104,z+.057,.49,.137,.042,0,0,-s*dir*.78);
  }
  const glass=model((b,o,t)=>{
    for(const s of [-1,1]){
      const x=s*.886,skin=s<0?0xffbd85:0xab603e;
      for(const d of [-1,1]){
        b(ink,x+.124*d,.355,-.07,.203,.62,.275);b(wood,x+.124*d,.105,.02,.231,.21,.44);
        o(ink,x+.093*d,1.683,.151,.062,.092,.064);
      }
      b(blue,x,.93,-.074,.428,.738,.38);b(0xff651b,x,1.061,-.067,.449,.605,.411);
      b(gold,x,.926,-.062,.458,.123,.424);b(cream,x-s*.108,1.19,.147,.083,.342,.04);
      o(skin,x,1.63,-.05,.503,.548,.477);o(wood,x,1.689,-.154,.528,.475,.408);
      o(skin,x,1.591,.175,.112,.094,.083);o(wood,x,1.511,.147,.119,.043,.05);
      o(gold,x,1.873,-.049,.562,.35,.549);o(gold,x,1.806,.051,.57,.097,.649);
      b(0xff9717,x,1.994,-.05,.087,.145,.372);
      o(blue,x-s*.221,1.279,.033,.208,.527,.24,0,0,s*.49);
      o(skin,x-s*.328,1.359,.244,.157,.47,.178,.96);
      o(ink,x-s*.344,1.406,.426,.241,.202,.19);
      o(blue,x+s*.168,1.154,.128,.212,.55,.236,-1.12);
      o(skin,x+s*.062,1.242,.33,.172,.442,.17,0,0,s*.67);
      o(ink,x-s*.065,1.425,.382,.21,.237,.19);
      b(mint,s*.779,2.002,.303,.049,1.33,.065);
      b(ink,s*.704,2.62,.305,.19,.128,.096);
    }
    b(ink,0,1.4,.306,1.68,.14,.105);b(mint,0,2.639,.306,1.57,.055,.071);
    for(let i=-3;i<=3;i++)b(gold,i*.192,1.4,.363,.113,.124,.024,0,0,-.44);
    arrow(b,2.004,.367,-1);
  });
  const pane=new THREE.Mesh(new THREE.BoxGeometry(1.54,1.241,.035),
    new THREE.MeshPhongMaterial({color:0x65e9ff,transparent:true,opacity:.36,depthWrite:false}));
  pane.position.set(0,2.035,.302);glass.add(pane);
  const glint=model(b=>{
    for(const s of [-1,1]){
      b(white,s*.544,2.04+s*.337,.331,.045,.478,.012,0,0,-.39);
      b(white,s*.627,2.04+s*.337,.331,.022,.27,.012,0,0,-.39);
    }
  });
  glint.name='glint';glass.add(glint);

  const pigeons=model((b,o,t)=>{
    for(let i=0;i<47;i++){
      const r=.24+.68*(i%9)/8;
      o(i%3?gold:cream,r*Math.sin(i*2.4),.041,.13+.72*r*Math.cos(i*2.4),.079,.057,.092);
    }
    t(wood,0,.32,.55,.116,.63,.116);arrow(b,.554,.622,1);
  });
  for(const s of [-1,1])for(const front of [true,false]){
    const feathers=front?0x9faec6:0x7989a7;
    const bird=model((b,o)=>{
      o(ink,0,.315,-.322,.318,.132,.43,.19);o(feathers,0,.331,0,.53,.495,.692,-.32);
      for(const side of [-1,1]){
        o(0xf66937,.104*side,.108,.039,.06,.182,.061);o(0xf66937,.104*side,.037,.093,.123,.066,.21);
        o(0x586686,.211*side,.36,-.078,.152,.315,.5,-.12);
        for(const z of [-.18,-.08])o(ink,.277*side,.354,z,.032,.21,.052,-.44);
      }
    });
    const head=model((b,o)=>{
      o(teal,0,.107,0,.35,.451,.33);o(0x6c4f9d,0,.18,.012,.355,.21,.341);
      o(0x465671,0,.31,.04,.397,.393,.408);
      for(const side of [-1,1]){
        o(gold,side*.144,.36,.163,.117,.12,.085);o(ink,side*.151,.36,.189,.078,.083,.059);
      }
      o(0xff922a,0,.27,.263,.138,.105,.228);o(cream,0,.32,.216,.102,.066,.094);
    });
    head.name='peck';head.position.set(0,.385,.138);bird.add(head);
    bird.position.set(s*(front?.794:.347),0,front?.283:-.542);
    bird.rotation.y=-s*(front?.168:.225);bird.name='bird';pigeons.add(bird);
  }

  const icecream=model((b,o,t,a)=>{
    b(teal,0,.51,0,2.117,.312,4.08);b(pink,0,1.676,-.625,2.232,2.387,2.898);
    b(mint,0,1.377,1.22,2.179,1.806,1.588);b(cream,0,2.349,1.352,2.275,.189,1.501);
    b(ink,0,1.789,2.026,2.043,.886,.069);b(0x70d6ef,0,1.826,2.068,1.92,.692,.035);
    b(cream,0,1.822,2.105,.081,.759,.042);b(cream,0,.557,2.054,2.256,.202,.295);
    b(teal,0,.933,2.037,.903,.311,.064);
    for(let i=-1;i<=1;i++)b(ink,0,.933+i*.085,2.077,.737,.048,.037);
    for(let j=-3;j<=3;j++)b(j%2?pink:cream,j*.32,2.227,2.113,.32,.216,.088);
    for(const s of [-1,1]){
      o(ink,.787*s,.98,2.027,.465,.444,.127);o(0xfff5a4,.787*s,.98,2.091,.349,.33,.128);
      b(cream,s*1.118,1.153,-.677,.053,.198,2.683);b(ink,s*1.124,1.928,-.714,.04,.994,2.238);
      b(0x6bd5e5,s*1.147,1.96,-.714,.028,.793,2.031);
      b(0x339ec1,s*1.101,1.824,1.459,.037,.735,.867);
      for(let j=-3;j<=3;j++)b(j%2?cream:red,s*1.134,2.467,j*.363-.724,.079,.285,.363);
    }
    b(cream,0,2.891,-.62,2.348,.163,3.018);
    a('cone',0xee903a,0,3.514,-.41,1.194,1.358,1.194,Math.PI);
    for(let j=0;j<4;j++)t(0xffc05d,0,3.327+j*.257,-.41,.549+j*.203,.089,.549+j*.203);
    o(pink,0,4.369,-.41,1.654,1.282,1.654);o(cream,0,4.837,-.41,1.315,1.14,1.315);
    for(let j=0;j<10;j++){
      const angle=j*Math.PI/5;
      o(pink,.605*Math.sin(angle),4.128,-.41+.605*Math.cos(angle),.48,.441,.479);
      b([red,teal,gold][j%3],.619*Math.sin(angle),4.997,-.41+.619*Math.cos(angle),.17,.058,.069,0,angle,j%2?.53:-.48);
    }
    o(red,0,5.464,-.41,.503,.481,.503);t(green,.078,5.783,-.41,.049,.321,.049,0,0,-.42);
  });
  for(const s of [-1,1]){
    const axle=model((b,o,t)=>{
      for(const side of [-1,1]){
        t(ink,.963*side,0,0,.844,.339,.844,0,0,half);
        t(cream,1.139*side,0,0,.523,.036,.523,0,0,half);
        t(pink,1.164*side,0,0,.206,.018,.206,0,0,half);
        for(let j=0;j<3;j++)b(teal,1.159*side,0,0,.022,.438,.044,j*Math.PI/3);
      }
    });
    axle.userData.radius=.422;axle.position.set(0,.422,1.301*s);icecream.add(axle);
  }

  const scooters=new THREE.Group();
  for(let i=0;i<3;i++){
    const skin=[0xb86c48,0xffc998,0xe79a5e][i],helmet=[gold,pink,mint][i],shirt=[blue,teal,red][i];
    const child=model((b,o,t)=>{
      b(helmet,0,.164,0,.198,.087,.734);t(ink,0,.586,.313,.061,.961,.061,-.119);
      t(helmet,0,1.042,.26,.073,.634,.073,0,0,half);
      for(const s of [-1,1]){
        t(ink,0,.118,s*.369,.236,.089,.236,0,0,half);t(helmet,0,.118,s*.369,.125,.098,.125,0,0,half);
        o(shirt,s*.19,1.127,.086,.143,.317,.158,-.92);o(skin,s*.22,1.052,.217,.129,.233,.136,-1.29);
        o(ink,s*.234,1.044,.264,.127,.126,.143);
      }
      o(ink,-.106,.529,-.076,.177,.569,.187);o(white,-.108,.265,-.029,.164,.138,.317);
      o(ink,0,.785,-.068,.421,.278,.336);o(shirt,0,1.018,-.024,.478,.571,.378,.23);
      o(helmet,0,1.053,-.216,.342,.441,.229,.19);o(skin,0,1.459,.065,.492,.511,.503);
      o(wood,0,1.497,-.017,.519,.479,.462);o(helmet,0,1.637,.053,.565,.359,.589);
      o(helmet,0,1.571,.195,.563,.082,.468);o(skin,0,1.418,.312,.076,.075,.069);
      for(const s of [-1,1]){
        o(ink,s*.166,1.488,.244,.068,.09,.073);o(skin,s*.235,1.424,.044,.086,.124,.086);
        b(ink,s*.225,1.406,.098,.034,.287,.034,.21);o(white,s*.262,1.658,.066,.042,.129,.129);
      }
    });
    const leg=model((b,o)=>{
      o(ink,0,-.172,0,.187,.479,.198);o(skin,0,-.485,0,.137,.417,.148);
      o(white,0,-.704,.04,.17,.136,.309);o(helmet,0,-.727,.048,.172,.081,.317);
    });
    leg.name='kick';leg.position.set(.135,.772,-.067);child.add(leg);
    child.position.set(i%2?.09:-.09,0,(1-i)*1.036);scooters.add(child);
  }
  return {plaza,props:{glass,pigeons,icecream,scooters}};
}

function animatePlaza(obj,type,time,d){
  if(type==='glass'){
    obj.getObjectByName('glint').position.x=.056*Math.sin(time*2.6-d*.18);
  }else if(type==='pigeons'){
    for(const bird of obj.children){
      if(bird.name!=='bird')continue;
      const phase=time*6.3+bird.position.x*4+bird.position.z;
      const dip=.5+.5*Math.sin(phase);
      bird.getObjectByName('peck').rotation.x=.13+1.38*dip*dip;
    }
  }else if(type==='scooters'){
    for(const child of obj.children){
      const phase=time*7.8+child.position.z*2.16;
      const leg=child.getObjectByName('kick');
      leg.rotation.x=.093+.396*Math.sin(phase);
      leg.position.y=.772+.087*Math.max(0,-Math.cos(phase));
    }
  }
}
