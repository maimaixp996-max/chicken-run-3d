const capacity=3, flight=.65, rollTime=.68, jumpTime=.74, chaseTime=6;
const highwayScore=8000, burstTime=5, sprayInterval=.18;
const tractorSpeedRatio=.76, tractorLead=5;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const vehicle=type=>type==='tractor'||type==='truck';
const low=type=>type==='hay'||type==='cones';
const overhead=type=>type==='bar'||type==='gantry';
const barrier=type=>vehicle(type)||low(type)||overhead(type)||type==='pedestrian'||type==='crossing';
function distanceTo(o,travel){return (o.z-travel)*(vehicle(o.type)?1+tractorSpeedRatio:1);}
// Cross traffic reaches the centre of the zebra crossing as the player does.
function laneAt(o,d){return o.type==='crossing'?o.side*clamp(d/10,-2.6,2.6):o.lane;}
class Run {
  constructor(event,practice=false){
    this.event=event;this.practice=practice;
    this.distance=this.time=this.score=this.mushrooms=this.eggs=this.hits=0;
    this.x=this.lane=this.jump=this.roll=this.stumble=0;
    this.chase=this.farmerLane=this.splat=this.shot=this.retreat=0;
    this.jet=this.basket=this.altitude=this.burst=this.queued=0;
    this.nextCluck=2.5+Math.random()*2;
    this.nextEgg=1;this.nextRainbow=12;this.lastRainbow=0;
    this.highwayStart=Infinity;this.cityEdge=Infinity;this.nextCrossing=Infinity;this.crossing=null;
    this.objects=[];this.passed=[];this.row=0;this.next=24;this.route=0;
    if(practice){
      this.highwayStart=-108;this.cityEdge=-Infinity;
      this.row=4;this.nextCrossing=this.row;this.next=62;
    }
    this.populate();
  }
  get height(){return this.altitude+2.25*Math.sin(Math.PI*this.jump/jumpTime);}
  get speed(){return this.practice?31:Math.min(31,18.5+this.distance/95);}
  get highway(){return clamp((this.distance-this.highwayStart)/108,0,1);}
  pickup(i){
    if(i>=this.nextRainbow&&(i-this.lastRainbow>=55||Math.random()<.035)){
      this.lastRainbow=i;this.nextRainbow=i+28;return 'rainbow';
    }
    if(i%13===3)return 'basket';
    if(i%13===8)return 'jet';
    if(i>=this.nextEgg&&this.eggs<capacity){this.nextEgg=i+6+Math.floor(Math.random()*3);return 'egg';}
    return 'mushroom';
  }
  populate(){
    while(this.next<this.distance+86){
      const i=this.row++,z=this.next,city=z>=this.cityEdge;
      const crossing=city&&i>=this.nextCrossing;
      if(i===2)this.route=-1;
      if(i>=3){
        const direction=this.route===0?(Math.random()<.5?1:-1):-this.route;
        if(Math.random()<.75)this.route+=direction;
      }
      if(crossing){
        if(!this.route)this.route=Math.random()<.5?-1:1;
        this.nextCrossing=i+9+Math.floor(Math.random()*8);
      }
      const lane=this.route,special=this.pickup(i);
      const blocks=[];
      if(crossing)blocks.push({type:'crossing',side:Math.random()<.5?-1:1,z});
      else {
        const jump=city?'cones':'hay',roll=city?'gantry':'bar';
        const free=i===0?jump:i===1?roll:i<5?null:[null,null,roll,jump][Math.floor(Math.random()*4)];
        const other=city?['truck','pedestrian',jump,roll]:['tractor',jump,roll];
        for(let l=-1;l<=1;l++){
          let type=free;
          if(l!==lane){
            type=i===2&&l===0?'tractor':other[Math.floor(Math.random()*other.length)];
            if(i<2&&l===(i===0?-1:1))type=null;
          }
          if(type)blocks.push({type,lane:l,z:vehicle(type)?z-tractorLead:z});
        }
      }
      // Moving vehicles arrive just before the final pickup. Keep collision order sorted.
      for(let j=0;j<5;j++){
        if(j===4)for(const block of blocks)if(vehicle(block.type))this.objects.push(block);
        const at=z-16+j*3.15;
        this.objects.push({type:j===2?special:'mushroom',lane,z:at});
        if(!crossing&&i>=3&&j%2===1)this.objects.push({type:'mushroom',lane:lane===1?-1:1,z:at});
      }
      for(const block of blocks)if(!vehicle(block.type))this.objects.push(block);
      this.next+=Math.max(18,this.speed*.86)+Math.random()*1.8;
    }
  }
  launch(auto){
    if(!auto)this.eggs--;
    this.shot=flight;
    this.origin={x:this.x,y:this.height+(this.roll?.55:.9),target:this.chase>0};
    this.event('shot');
  }
  input(key){
    if(key==='left'||key==='right')this.lane=clamp(this.lane+(key==='left'?-1:1),-1,1);
    if(key==='up'&&!this.jet&&!this.jump){this.roll=0;this.jump=jumpTime;this.event('jump');}
    if(key==='down'&&!this.jet&&!this.roll){this.jump=0;this.roll=rollTime;this.event('roll');}
    if(key==='fire'){
      if(this.burst)return;
      if(this.eggs<=this.queued){this.event('empty');return;}
      if(this.shot)this.queued++;else this.launch(false);
    }
  }
  collect(type){
    if(type==='mushroom'){
      this.mushrooms++;this.score+=10;this.event('mushroom');
      if(!this.practice&&this.score===highwayScore){
        this.highwayStart=this.distance;
        // Match the next unseen 72 m scenery boundary; never swap a visible obstacle.
        this.cityEdge=58+Math.ceil(this.distance/72)*72;
        this.nextCrossing=this.row+5;
        this.event('highway');
      }
    }else if(type==='egg'&&this.eggs<capacity){
      this.eggs++;this.event('egg');
    }else if(type==='jet'){
      this.jet=6.5;this.jump=this.roll=0;this.event(type);
    }else if(type==='basket'){
      this.basket=9;this.event(type);
    }else if(type==='rainbow'){
      this.burst=burstTime;this.queued=0;this.event(type);
    }
  }
  tick(dt){
    this.time+=dt;
    if(this.time>=this.nextCluck&&!this.jet&&!this.jump&&!this.roll&&!this.shot&&!this.stumble){
      this.event('cluck');this.nextCluck=this.time+3.6+Math.random()*4.4;
    }
    this.distance+=dt*this.speed*(this.burst?1.45:this.jet?1.32:this.stumble?.7:1);
    this.x+=clamp(this.lane-this.x,-dt*8,dt*8);
    this.farmerLane+=(this.x-this.farmerLane)*Math.min(1,dt*6);
    this.jump=Math.max(0,this.jump-dt);this.roll=Math.max(0,this.roll-dt);
    this.stumble=Math.max(0,this.stumble-dt);this.splat=Math.max(0,this.splat-dt);
    this.retreat=Math.max(0,this.retreat-dt);this.basket=Math.max(0,this.basket-dt);
    this.jet=Math.max(0,this.jet-dt);
    this.altitude=4.3*clamp(Math.min(6.5-this.jet,this.jet)/.45,0,1);
    if(this.burst){
      const before=this.burst;this.burst=Math.max(0,this.burst-dt);
      if(Math.floor(before/sprayInterval)!==Math.floor(this.burst/sprayInterval))this.event('spray');
      if(this.chase&&!this.shot)this.launch(true);
    }
    if(this.shot){
      this.shot=Math.max(0,this.shot-dt);
      if(!this.shot&&this.origin.target){this.hits++;this.splat=.95;this.chase=0;this.retreat=1.25;this.event('hit');}
      if(!this.shot&&this.queued){this.queued--;this.launch(false);}
    }
    if(this.chase&&!(this.shot&&this.origin.target)){
      this.chase=Math.max(0,this.chase-dt);
      if(!this.chase){this.retreat=.8;this.event('escaped');}
    }
    this.populate();
    this.crossing=null;
    if(this.basket||this.highway){
      for(const o of this.objects){
        const d=o.z-this.distance;
        if(d>this.speed*1.65)break;
        if(this.basket&&d<12&&o.type==='mushroom')o.attracted=true;
        if(o.type==='crossing'&&!this.jet)this.crossing=o;
      }
    }
    while(this.passed.length&&this.passed[0].z<this.distance-16)this.passed.shift();
    while(this.objects[0].z<=this.distance){
      const o=this.objects.shift();
      if(barrier(o.type))this.passed.push(o);
      if(Math.abs(laneAt(o,0)-this.x)>.51&&!o.attracted)continue;
      if(!barrier(o.type)){this.collect(o.type);continue;}
      if(this.jet||this.stumble||this.shot&&this.origin.target)continue;
      if(low(o.type)&&this.height>1.03||overhead(o.type)&&this.roll)continue;
      if(this.chase){this.event('caught');return;}
      this.chase=chaseTime;this.stumble=.52;this.retreat=0;this.event('bump');
    }
  }
}
