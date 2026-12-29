// Repeated scenery shares unit geometry. Bake static transforms into one instanced draw per shape.
function createFarm(T,scene){
  const geo={box:new T.BoxGeometry(),ball:new T.SphereGeometry(.5,12,9),
    tube:new T.CylinderGeometry(.5,.5,1,12),cone:new T.CylinderGeometry(.06,.5,1,10),
    leaf:new T.DodecahedronGeometry(.5),ring:new T.TorusGeometry(.42,.08,7,18)};
  const material=new T.MeshLambertMaterial();
  const temp=new T.Object3D(),color=new T.Color();
  function model(make){
    const shapes={};
    function add(kind,col,x,y,z,w,h,d,rx=0,ry=0,rz=0){
      temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(rx,ry,rz);temp.updateMatrix();
      (shapes[kind]??=[]).push([temp.matrix.clone(),col]);
    }
    make((...a)=>add('box',...a),(...a)=>add('ball',...a),(...a)=>add('tube',...a),add);
    const group=new T.Group();
    for(const [kind,list] of Object.entries(shapes)){
      const mesh=new T.InstancedMesh(geo[kind],material,list.length);
      list.forEach(([m,col],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.set(col));});
      mesh.receiveShadow=true;mesh.castShadow=true;group.add(mesh);
    }
    return group;
  }
  const white=0xfff9da,red=0xf73320,brown=0x884021,yellow=0xffc318,blue=0x2679dd;
  const farm=model((b,o,t,a)=>{
    function tree(x,z,s){
      t(0x93502b,x,s*1.3,z,s*.55,s*2.7,s*.55);
      for(const side of [-1,1]){
        t(brown,x+side*s*.4,s*2.1,z,.25,s*1.5,.25,0,0,-side*.75);
        a('leaf',side===1?0x679f22:0x7bbe28,x+s*side,s*3,z,2.8*s,2.6*s,2.6*s);
      }
      a('leaf',0x8ccd24,x,4*s,z,s*3.6,3.8*s,s*3.4);
      a('leaf',0xacde28,x-.3*s,5.05*s,z+.2*s,s*2.6,2*s,2.4*s);
      for(let i=0;i<6;i++)o(i%2?red:0xff8318,x+Math.cos(i*5)*1.48*s,(2.8+i*.32)*s,z+Math.sin(i*5)*1.42*s,.32*s,.35*s,.32*s);
    }
    function barn(x,z,side){
      const trim=0xffefd1;
      b(0xc92c1d,x,2.55,z,8,5.1,10);
      for(let i=-4;i<=4;i++)b(0xf93a22,x+3.99*side,2.5,z+i,.14,4.96,.91);
      for(let i=-3;i<=3;i++)b(0xf13a24,x+i,2.5,z+5,.91,4.97,.13);
      for(const d of [-1,1]){
        b(trim,x+d*3.94,2.51,z+5.08,.25,5,.22);
        b(0x385065,x+d*2.15,6.04,z,5.18,.32,10.95,0,0,-d*.53);
        b(trim,x+d*2.15,6.04,z+5.49,5.18,.31,.16,0,0,-d*.53);
        b(trim,x+d*1.7,1.96,z+5.2,.22,4.1,.24);
        b(trim,x,1.9,z+5.24,.18,4.93,.14,0,0,d*.74);
        b(0x3d3e43,x+4.08*side,3.2,z+d*2.3,.1,1.55,2);
        b(trim,x+4.16*side,3.2,z+d*2.3,.1,.13,2);
        b(trim,x+4.16*side,3.2,z+d*2.3,.1,1.55,.13);
      }
      b(0xe52e1b,x,4.8,z,3.5,3.5,10.08,0,0,.785);
      b(trim,x,4.63,z+5.18,8.2,.22,.18);b(trim,x,4,z+5.2,3.6,.2,.22);
      b(0x9d221f,x,2,z+5.12,3.3,4,.09);
      b(trim,x+4.1*side,4.5,z,.25,.2,10.2);
      t(0xbad0db,x+1,4.1,z-7,3.7,8.2,3.7);o(0x728caa,x+1,8.08,z-7,3.92,2.9,3.92);
      for(let j=0;j<5;j++)t(0x7d919d,x+1,j*1.8+.45,z-7,3.77,.13,3.77);
    }
    function hay(x,z,y){
      b(0xffad10,x,y+.55,z,1.82,1.1,1.37);
      for(let j=-1;j<=1;j+=2)b(0xae6423,x+.55*j,y+.55,z,.1,1.13,1.4);
    }
    for(const d of [-1,1]){
      b(0x96d12d,d*16,-.17,0,24,.3,72);
      b(0x77ae25,d*4.65,.02,0,1.26,.09,72);
      for(const h of [.41,.91])b(0xcc7030,d*4.62,h,0,.18,.2,72);
      for(let i=0;i<24;i++){
        const z=i*3-35;
        b(0xa65225,d*4.63,.63,z,.29,1.35,.29);b(0xffcb6d,d*4.63,1.31,z,.32,.12,.32);
        a('leaf',i%3?0x79be25:0xa0d824,d*5.54,.4,z,1.55,1.5+(i%4)*.2,2.6);
        a('leaf',0x639e19,d*5.2,.25,z+1.1,1.1,1,1.6);
        if(i%3!==1){
          const x=4.22*d;
          t(0x548819,x,.45,z,.07,.9,.07);
          for(let j=0;j<7;j++)o(0xffcd13,x+.19*Math.cos(j*.898),.9+.19*Math.sin(j*.898),z,.19,.22,.12);
          o(brown,x,.9,z+.07,.29,.3,.14);
        }
      }
      for(let j=0;j<6;j++){
        const z=-30+j*12;
        if(j===(d===1?2:4)||j===0)barn(d*10.75,z,-d);
        else{
          tree(d*7.9,z,1.1+j%3*.18);tree(d*12,z-4,1.72);
          hay(d*6.8,z+3,0);hay(d*6.8,z+4.55,0);hay(d*6.8,z+3.8,1.1);
        }
      }
      for(let k=0;k<12;k++)a('leaf',k%2?0x83ba47:0x67aa42,d*19,1,k*6-32,10,8+4*Math.cos(k*4),11);
    }
    for(const z of [-23,13]){
      for(const d of [-1,1]){
        t(brown,d*4.8,4,z,.2,8,.2);o(yellow,d*4.8,8,z,.38,.38,.38);
      }
      for(let i=-6;i<=6;i++){
        const x=i*.74,y=7.42+.025*x*x;
        b(brown,x,y,z,.79,.05,.06,0,0,.085*x);
        a('cone',[red,white,blue,yellow][(i+6)%4],x,y-.38,z,.64,.78,.11,0,0,Math.PI+.085*x);
      }
    }
  });
  const city=createCity(model),garden=createPark(model),square=createPlaza(model),kitchen=createKitchen(model);
  const scenery=[farm,city.street,garden.park,square.plaza,kitchen.kitchen].map(chunk=>{
    chunk.traverse(m=>{m.castShadow=false;});
    const pair=[chunk,chunk.clone()];scene.add(...pair);return pair;
  });
  // Inlaid paving and tiled floors continue across the 72 m chunk seams.
  for(const stage of [3,4]){
    const inlay=model(b=>{
      const kitchen=stage===4;
      for(let row=0;row<48;row++)for(let col=-3;col<=3;col++){
        const tone=kitchen?0x53a3a9:0xc19071;
        const alt=(row+col)%2===0;
        if(alt||!kitchen)b(alt?tone:0xdba989,col*1.12,.012,row*1.5-35.25,1.074,.006,1.445);
      }
    });
    inlay.children[0].castShadow=false;
    scenery[stage][0].add(inlay);scenery[stage][1].add(inlay.clone());
  }
  const road=model((b,o)=>{
    b(0xf5aa54,0,-.15,0,8.2,.3,36);
    for(const side of [-1,1]){
      b(0xda813d,side*3.97,.005,0,.23,.02,36);
      b(0xe99a48,side*1.3,.004,0,.25,.01,36);
      for(let j=0;j<12;j++)b(0xffdd8c,side*1.3,.021,j*3-17,.13,.016,1.75);
      for(let j=0;j<49;j++){
        const x=side*(.3+3.5*Math.abs(Math.cos(j*871.53)));
        o(j%3?0xe29145:0xffc76b,x,.012,(j*17.129)%35-17,.1+(j%5)*.05,.012,.16+j%4*.07);
      }
    }
  });
  road.children.forEach(m=>{m.castShadow=false;});
  const roads=[road,road.clone(),road.clone(),road.clone()];scene.add(...roads);
  const asphalt=new Map([
    [0xf5aa54,0x495263],[0xda813d,0xffbf21],[0xe99a48,0x414957],
    [0xffdd8c,0xfffdec],[0xe29145,0x465060],[0xffc76b,0x515966]
  ]);
  const parkPath=new Map([
    [0xf5aa54,0xe8b49e],[0xda813d,0xb56a5c],[0xe99a48,0xdb9c85],
    [0xffdd8c,0xffefd1],[0xe29145,0xd99887],[0xffc76b,0xffd1af]
  ]);
  const plazaTiles=new Map([
    [0xf5aa54,0xf7dfba],[0xda813d,0x924729],[0xe99a48,0xb67749],
    [0xffdd8c,0xffebae],[0xe29145,0xc19071],[0xffc76b,0xdba989]
  ]);
  const kitchenTiles=new Map([
    [0xf5aa54,0xe9eee1],[0xda813d,0x2b7078],[0xe99a48,0x6bada0],
    [0xffdd8c,0xffcd4a],[0xe29145,0xd6e6d9],[0xffc76b,0xfaf8df]
  ]);
  const paint=road.children.map(mesh=>{
    const base=mesh.instanceColor.array.slice();
    const palette=map=>{
      const result=base.slice();
      for(let i=0;i<mesh.count;i++){
        mesh.getColorAt(i,color);color.setHex(map.get(color.getHex())).toArray(result,i*3);
      }
      return result;
    };
    return [base,palette(asphalt),palette(parkPath),palette(plazaTiles),palette(kitchenTiles)];
  });
  let blend=1,lastStage=0;
  function move(distance,run){
    const offset=distance%72,stage=run?.stage??0,previous=run?.previous??0,progress=run?.progress??1;
    for(let i=0;i<2;i++){
      const z=offset-22-i*72;
      const active=run&&distance-z-36<run.stageEdge-.001?previous:stage;
      for(let j=0;j<scenery.length;j++)scenery[j][i].visible=j===active;
      scenery[active][i].position.z=z;
    }
    for(let i=0;i<roads.length;i++){
      const strip=roads[i];strip.position.z=distance%36-6-36*i;
      if(progress===blend&&stage===lastStage)continue;
      for(let j=0;j<strip.children.length;j++){
        const start=paint[j][previous],finish=paint[j][stage],attr=strip.children[j].instanceColor;
        for(let k=0;k<start.length;k++)attr.array[k]=start[k]+progress*(finish[k]-start[k]);
        attr.needsUpdate=true;
      }
    }
    blend=progress;lastStage=stage;
  }
  return {move,model,courseProps:{...city.props,...garden.props,...square.props,...kitchen.props}};
}
