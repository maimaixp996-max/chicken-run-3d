function createProps(model){
  const white=0xfffae8,red=0xfa2616,yellow=0xffc31a,brown=0x773719,blue=0x2681ef,dark=0x292137;
  const props={};
  props.mushroom=model((b,o,t)=>{
    o(0xffe6a4,0,.31,0,.59,.66,.56);o(white,0,.57,0,.92,.24,.9);
    o(red,0,.72,0,1.06,.69,1.02);
    for(const s of [-1,1]){
      o(dark,.105*s,.31,.265,.058,.145,.061);o(white,.32*s,.82,.342,.21,.18,.17);
    }
    o(white,0,.92,.334,.255,.18,.19);o(white,0,1.03,-.035,.29,.11,.31);
  });
  props.egg=model((b,o)=>{
    o(0xffeb89,0,.57,0,.86,1.1,.84);
    o(white,-.15,.82,.339,.13,.23,.09,0,0,-.34);
  });
  const shell=props.egg.children[0];
  shell.material=new THREE.MeshLambertMaterial({emissive:0xffae14,emissiveIntensity:.34});
  const eggShape=shell.geometry=shell.geometry.clone();
  const pos=eggShape.attributes.position;
  for(let i=0;i<pos.count;i++){
    const taper=1-.31*pos.getY(i);
    pos.setX(i,pos.getX(i)*taper);pos.setZ(i,pos.getZ(i)*taper);
  }
  eggShape.computeVertexNormals();
  props.jet=model((b,o,t)=>{
    b(blue,0,.67,0,.72,.85,.37);b(yellow,0,.7,.18,.51,.39,.18);
    for(const s of [-1,1]){
      t(0xbcd8dc,s*.39,.7,0,.41,.89,.41);o(red,s*.39,1.15,0,.42,.49,.42);
      t(dark,s*.39,.27,0,.46,.19,.46);o(0xff8312,s*.39,.09,0,.27,.5,.27);
    }
  });
  props.basket=model((b,o,t,a)=>{
    a('ring',brown,0,.7,0,1.12,1.2,1.1);t(0xf59525,0,.42,0,1.12,.71,.95);
    for(let i=0;i<3;i++)t(0xffdf69,0,.2+i*.23,0,1.17,.082,1.02);
    for(let i=-1;i<=1;i++)o(i===0?0x83ce23:red,i*.3,.78,0,.39,.41,.42);
  });
  props.hay=model((b)=>{
    b(0xf19814,0,.59,0,2.04,1.18,1.32);
    for(let j=-5;j<=5;j++){
      b(j%2?0xffc620:0xffb81c,j*.18,.62,0,.174,1.19+.075*Math.cos(j*5),1.38);
    }
    for(const s of [-1,1]){
      b(brown,s*.67,.64,0,.105,1.32,1.46);
      b(brown,s*.17,.7,.723,.6,.22,.08,0,0,-s*.7);
      b(white,s*.17,.72,.774,.53,.125,.04,0,0,-s*.7);
    }
  });
  props.bar=model((b,o,t,a)=>{
    for(const s of [-1,1]){
      const x=s*1.075;
      b(0x8c4222,x,1.35,0,.21,2.7,.27);b(0xcd7a35,x,1.36,.132,.15,2.68,.044);
      b(0x643116,x,.18,0,.28,.36,.34);a('cone',0xf4af58,x,2.8,0,.31,.28,.32);
      for(const h of [1.44,2.4]){
        b(0x66381f,x,h,0,.24,.12,.36);o(0xb9c7bb,x,h,.2,.079,.08,.04);
      }
      b(0x99502b,0,1.93,-.09,2.29,.17,.19,0,0,s*.41);
    }
    for(let i=-4;i<=4;i++){
      const x=i*.218;
      b(i%2?0xc5702e:0xe19245,x,1.91,.039,.195,1.04,.16);
      b(0xffbd62,x-.072,1.91,.126,.025,1.04,.015);
      a('cone',0xf3a353,x,2.515,.04,.24,.2,.18);
    }
    for(const h of [1.46,2.31]){
      b(0x91481b,0,h,.16,2.04,.21,.09);b(0xe49043,0,h+.075,.21,2.04,.04,.04);
      for(const x of [-.86,-.52,.52,.86])o(0x512f1f,x,h,.222,.07,.07,.05);
    }
    b(0x633318,0,1.96,.24,.86,.86,.08,0,0,.785);
    b(0x258cbc,0,1.96,.29,.76,.76,.045,0,0,.785);
    for(const s of [-1,1])b(white,.12*s,1.87,.325,.43,.105,.055,0,0,s*.77);
    b(white,0,2.02,.33,.115,.52,.065);
  });
  props.tractor=model((b,o,t)=>{
    b(0xab2018,0,.83,0,1.84,.77,2.72);b(red,0,1.46,.56,1.6,.93,1.78);
    b(0x48a8dd,0,2.1,-.6,1.78,1.39,1.49);b(red,0,2.9,-.56,2.11,.24,1.88);
    b(0xa71f14,0,2.76,-.55,1.87,.2,1.69);b(0x432d26,0,1.29,1.47,1.1,.64,.09);
    b(dark,0,.73,1.54,1.94,.25,.31);t(dark,-.69,2.05,.78,.18,1.45,.18);
    for(let j=-3;j<=3;j++)b(0xa9a69e,j*.14,1.29,1.53,.05,.52,.04);
    for(const s of [-1,1]){
      for(const z of [-1.3,.1])b(0xae2513,s*.84,2.13,z,.13,1.31,.13);
      o(white,s*.61,1.72,1.47,.36,.36,.15);
    }
  });
  for(const j of [-1,1]){
    const size=j===1?.98:1.5;
    const axle=model((b,o,t)=>{
      for(const s of [-1,1]){
        t(dark,s*.93,0,0,size,.49,size,0,0,Math.PI/2);
        t(yellow,s*1.18,0,0,size*.57,.05,size*.57,0,0,Math.PI/2);
        for(let k=0;k<12;k++){
          const angle=k*Math.PI/6;
          b(0x494052,s*.93,Math.cos(angle)*size*.48,Math.sin(angle)*size*.48,.51,.102,.14,angle);
        }
      }
    });
    axle.position.set(0,size*.51,j*.9);
    axle.userData.radius=size*.5;
    props.tractor.add(axle);
  }
  props.rainbow=props.egg.clone();
  props.rainbow.children[0].material=new THREE.MeshLambertMaterial({emissive:0xffd2fe,emissiveIntensity:.48});
  return props;
}
