'use strict';

const caveBounds={x:11.2,minZ:-15,maxZ:15,ceiling:7.8};
let caveRoom='gallery';
function swamp(x,z){return x>5&&x<34&&z>-12&&z<23;}
const caveEntrances={gallery:{x:-12,z:-48},shelter:{x:-42,z:-28}};
const iceMouths=[...Object.values(caveEntrances),{x:-28,z:-50}];
// Local footprint of the entrance arch, rear slope and five boulders on each side.
function rockAt(x,z){
 for(const site of iceMouths){
  const u=Math.abs(x-site.x),v=z-site.z;
  if(u>8.6||v>4.1||v< -8.2)continue;
  if(u<7.45&&v<3.56-Math.max(0,u-3.5)*.81)return site;
  for(let j=0;j<5;j++){
   if(((u-3.25-j*.68)/(.73+j*.19+.52))**2+((v-1.5+j*.67)/1.87)**2<=1)return site;
  }
  if(site===iceMouths[2]&&Math.hypot(u-2.85,v-3.2)<.82)return site;
 }
 return null;
}
function outdoorCameraDistance(distance,target,pitch){
  const maxRise=Math.tan(pitch),sx=Math.sin(yaw),sz=Math.cos(yaw);
  for(let d=.55;d<=distance;d+=.22){
    const x=px-d*sx,z=pz-d*sz, y=target+d*maxRise;
    const outcrop=rockAt(x,z);
    const solidEntrance=outcrop&&y<stoneElevation(x,z)+7.2;
    if(solidEntrance||y<stoneElevation(x,z)+.43) return Math.max(.55,d-.30);
  }
  return distance;
}
function stoneLandRaw(x,z){
 if(x>=68&&x<=164&&z< -46){
  const u=Math.abs(x-112),v=-z,clamp=t=>Math.max(0,Math.min(1,t));
  const edge=clamp((44-u)/23),bench=clamp((v-46)/14)*clamp((23-u)/16);
  const old=clamp((v-46)/16)*(2.5+1.6*Math.sin(x*.17)+1.2*Math.cos(z*.27));
  const peak=Math.max(...[[108,96,39],[92,88,24],[132,92,32],[120,116,43],[84,112,29]].map(([a,b,h])=>h-1.25*Math.hypot(x-a,v-b)));
  const crag=clamp((v-74)/10)*edge*Math.max(0,peak+1.8*Math.sin(x*.53+v*.34)+1.6*Math.cos(v*.42));
  return old*(1-bench)+3.6*bench+crag
 }
  if(x>=64)return Math.max(0,Math.min(1,(Math.abs(z)-46)/16))*(2.5+1.6*Math.sin(x*.17)+1.2*Math.cos(z*.27));
  const hills=1.15*Math.sin(x*.107)+.96*Math.sin(z*.11+x*.033)+.93*Math.sin((x-z)*.076);
  const ridge=-49+10*Math.sin(x*.072)+3*Math.cos(x*.15);
  const south=Math.max(0,Math.min(1,(ridge-z)/31));
  const peaks=11+4.4*Math.sin(x*.113)+3.6*Math.cos(x*.23)+3.4*Math.sin(z*.16-x*.21);
  const highland=south*south*(3.4-2*south)*Math.max(4,peaks);
  let y=hills+highland;
  if(swamp(x,z)) y=hills*.28-.08;
  for(const entry of iceMouths){
    const dx=Math.abs(x-entry.x),dz=z-entry.z;
    const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
    const plateau=ease((16-dx)/10)*ease((21-dz)/13);
    const spine=ease((-dz-1)/12)*(8.4+1.9*Math.sin(x*.48+z*.13)+.6*Math.cos(x));
    y=y*(1-plateau)+plateau*(1.55+spine+south*highland*.72);
  }
  return y*Math.min(1,(64-x)/10);
}
function stoneElevation(x,z){
  const u=Math.floor(x/4)*4,v=Math.floor(z/4)*4,a=(x-u)/4,b=(z-v)/4;
  const nw=stoneLandRaw(u,v),se=stoneLandRaw(u+4,v+4);
  return a>b ? nw*(1-a)+stoneLandRaw(u+4,v)*(a-b)+se*b :
    nw*(1-b)+stoneLandRaw(u,v+4)*(b-a)+se*a;
}
function snowField(x,z,y){
  const pocket=z<-32&&x>5&&x<55;
  const banks=z>35&&x<-12&&x>-52;
  const pattern=Math.sin(x*.19+z*.09)+.53*Math.cos(z*.27-x*.04);
  return y>6.1+pattern*.82||(pocket&&pattern>-.57)||(banks&&pattern>.40);
}
const stoneTiles=[];
for(let x=-144;x<352;x+=4) for(let z=-144;z<144;z+=4){
  const a=[x,stoneLandRaw(x,z),z],b=[x+4,stoneLandRaw(x+4,z),z];
  const c=[x+4,stoneLandRaw(x+4,z+4),z+4],d=[x,stoneLandRaw(x,z+4),z+4];
  for(const vertices of [[a,b,c],[a,c,d]]){
    const y=vertices.reduce((sum,p)=>sum+p[1],0)/3;
    const tx=vertices.reduce((sum,p)=>sum+p[0],0)/3,tz=vertices.reduce((sum,p)=>sum+p[2],0)/3;
    const steep=Math.max(...vertices.map(p=>p[1]))-Math.min(...vertices.map(p=>p[1]));
    const color=tx>69&&tx<154&&tz< -53&&y>2.6?(y>17+steep*1.7||Math.abs(tx-112)<7&&tz< -60?'#e4f0ef':steep>2||y>6?'#737982':'#a2a192'):tx>=64?(Math.abs(tz)<3&&(tx<70||tx>190)?"#c5a263":Math.abs(tz)>44?"#749641":"#97ad50"):snowField(tx,tz,y)&&(steep<2.8||y>10)?'#d8e1df':
      steep>1.8||y>5.7?'#888176':swamp(tx,tz)?'#526b4c':tx>22?'#a29a68':'#75845d';
    // Blend meadow tiles once at load time. Preserve snow, paths and rock.
    let grass=color;
    if(tx>41&&tx<91&&y<2.6&&['#75845d','#97ad50','#749641'].includes(color)){
      grass=villageColor('#75845d',Math.abs(tz)>44?'#749641':'#97ad50',villageWarmth(tx));
    }
    stoneTiles.push({x:tx,z:tz,vertices,color:worldTint(grass,.93+.11*Math.abs(Math.sin(tx*.78+tz*.6)))});
  }
}
function iceTerrain(){
  const view=127**2;
  surfaceMaterial=5;
  for(const tile of stoneTiles){
    if(tile.x>=196&&Math.abs(tile.z)<28)continue;
    const dx=tile.x-px,dz=tile.z-pz;
    if(dx*dx+dz*dz>view||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-5) continue;
    poly(tile.vertices,tile.color,2);
  }
  surfaceMaterial=0;
}
function woodlandType(x,z){
  if(swamp(x,z)) return 'marsh';
  const density=Math.sin(x*.073-z*.065)+Math.cos(z*.101);
  return density>.46?'pine':density<-.43?'birch':'open';
}
function pine(x,y,z,k,snow){
  box(x,y,z,.22*k,3.8*k,.22*k,'#77624e');
  for(let row=0;row<3;row++){
    const r=(1.34-row*.29)*k,low=y+(1+row*.88)*k,tip=low+1.79*k;
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3,b=(i+1)*Math.PI/3;
      poly([[x+Math.cos(a)*r,low,z+Math.sin(a)*r],[x+Math.cos(b)*r,low,z+Math.sin(b)*r],[x+wind556(x,z),tip,z]],
        shade(snow&&row>0?'#b8c5bb':'#455e4b',.78+.22*(i%4)/3));
    }
  }
}
function leafTree(x,y,z,k){
  box(x,y,z,.23*k,3.0*k,.24*k,'#b1aa91');
  for(let i=0;i<4;i++) box(x+.115*k,y+(i*.58+.31)*k,z,.023,.059*k,.24*k,'#756e5e');
  x+=wind556(x,z);jewel(x,y+3*k,z,1.02*k,1.19*k,.91*k,'#829060');
  jewel(x+.56*k,y+2.72*k,z+.31*k,.71*k,.76*k,.75*k,'#9b9d65');
}
function freeIcePlant(x,z){
 return !iceMouths.some(a=>Math.abs(x-a.x)<6.8&&z>a.z-10&&z<a.z+10);
}
function icePlants(){
  for(const {x,z,i} of plants) {
    const distance=Math.hypot(x-px,z-pz);
    if(distance>72||(x-px)*projectedCamera.sy+(z-pz)*projectedCamera.cy< -projectedCamera.d-3||!freeIcePlant(x,z)) continue;
    const y=terrain(x,z),zone=woodlandType(x,z),k=.75+(i%7)*.09;
    if(zone==='pine'&&i%3!==0) pine(x,y,z,k,snowField(x,z,y));
    else if(zone==='birch'&&i%3!==0) leafTree(x,y,z,k);
    else if(zone==='marsh'){
      const ry=.52+(i%4)*.11, rx=.70+(i%5)*.11;
      const pool=Array.from({length:12},(_,j)=>{
        const a=j*Math.PI/6, k=1+.14*Math.sin(i+j*4);
        const aX=x+rx*Math.cos(a)*k,aZ=z+ry*Math.sin(a)*k;
        return [aX,terrain(aX,aZ)+.045,aZ];
      });
      poly(pool,'#5d6e55');
      poly(pool.map(([a,b,c])=>[x+(a-x)*.78,b+.018,z+(c-z)*.70]),'#394d46');
      for(let j=0;j<4;j++){
        const a=x-.59+j*.22,b=z+.36+.14*Math.sin(j),h=.44+(j%3)*.22,ground=terrain(a,b);
        box(a,ground,b,.038,h,.041,'#7a824d');
        box(a,ground+h,b,.090,.15,.075,'#584737');
        poly([[a,ground+.13,b],[a+.17,ground+h*.70,b+.12],[a+.04,ground+h*.50,b]],'#a1a46b');
      }
    } else if(i%3===0) jewel(x,y+.31,z,.81,.45,.67,snowField(x,z,y)?'#acaeab':'#777c68');
    else if(distance<37) jewel(x,y+.22,z,.51,.37,.52,'#7f885a');
  }
}
// Kleine Pflanzengruppen werden einmal verteilt und nach Geländezelle abgelegt.
const steppeCells=(()=>{
 const cells=new Map();let seed=3915;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<5700;i++){
  const x=rand()*270-77,z=rand()*154-77,edge=x>45&&x<119&&Math.abs(z)>32;
  if(z< -32&&z> -46&&x>67&&x<121)continue;
  if(x>65&&Math.abs(z)<38&&!(Math.abs(z)>10&&x<76))continue;
  if(x>40&&Math.abs(z)<4||swamp(x,z)||iceMouths.some(a=>Math.abs(a.x-x)<5&&Math.abs(a.z-z)<6))continue;
  const y=stoneElevation(x,z);
  if(y>6||snowField(x,z,y)&&rand()<.72)continue;
  const key=Math.floor(x/12)*100+Math.floor(z/12);
  if(!cells.has(key))cells.set(key,[]);
  cells.get(key).push({x,y,z,seed:rand()*8,k:.6+rand()*.83,bush:rand()<(edge?.29:.105),rank:rand()});
 }
 return cells;
})();
function windMeadow(){
 const q=Number(quality),radius=[0,24,32,41,46][q],t=hallMotionReduced?0:sceneTime;
 const sy=projectedCamera.sy,cy=projectedCamera.cy;
 for(let a=Math.floor((px-radius)/12);a<=Math.floor((px+radius)/12);a++)
 for(let b=Math.floor((pz-radius)/12);b<=Math.floor((pz+radius)/12);b++){
  const group=steppeCells.get(a*100+b);if(!group)continue;
  for(const {x,y,z,seed,k,bush,rank} of group){
   const u=x-px,v=z-pz,d=u*u+v*v;
   if(d>radius*radius||u*sy+v*cy< -projectedCamera.d-1||rank>.41+.19*q)continue;
   const wave=.10*Math.sin(t*1.72+x*.32+z*.17)+.038*Math.sin(t*3+seed);
   const summer=x>58;
   if(bush){
    const peak=[x+wave,y+.87*k,z+wave*.4],base=[x,y-.15,z];
    const rim=j=>[x+Math.cos(j*Math.PI*.4)*k*.64+wave*.45,y+k*(.34+.1*Math.sin((j%5)+seed)),z+.55*k*Math.sin(j*Math.PI*.4)];
    for(let j=0;j<5;j++){
     const l=rim(j),r=rim(j+1);
     poly([l,r,peak],summer?['#85a644','#658b38','#9bb847'][j%3]:['#737e46','#657343','#95a05a'][j%3]);
     poly([base,l,r],summer?'#496832':'#525d39');
    }
    if(d<(quality===1?100:256))for(let j=0;j<4;j++){
     const a=seed+j*1.57,dx=Math.sin(a)*k,dz=Math.cos(a)*k,X=x+dx*.38,Z=z+dz*.38;
     const high=[X+wave+.17*dx,y+(.52+.20*Math.sin(a*7))*k,Z+dz*.13];
     const l=[X-.23*dz,y+.19*k,Z+.23*dx],r=[X+.23*dz,y+.19*k,Z-.23*dx];
     poly([l,r,high],summer?'#83aa38':'#808843');
     poly([high,r,peak],summer?'#65872c':'#657041');
    }
    if(d<95&&seed<2)for(let j=-1;j<2;j++)poly([[x+j*.16,y+k*.58,z+.34*k],[x+j*.16+.055,y+k*.67,z+.34*k],[x+j*.16-.045,y+.64*k,z+.34*k]],'#cc5b32');
   }
   const n=d>290?3:3+q+(q===4?2:0);
   for(let j=0;j<n;j++){
    const m=Math.cos(seed+j*2.4),l=Math.sin(seed+j*2.4),r=bush?.59:.1;
    const X=x+r*m*k,Z=z+r*l*k;
    poly([[X-.07*l,y-.07,Z+.07*m],[X+.07*l,y-.07,Z-.07*m],[X+(.18*m+wave)*k,y+(.32+.14*l)*k,Z+.14*l*k]],
       summer?(j%2?'#709231':'#bdcb5b'):(j%2?'#79813e':'#c6b369'));
   }
  }
 }
}
function mountainEntrance(site){
 const {x,z}=site,y=stoneElevation(x,z+3),wall=z+2.72;
 const tones=['#847c6b','#70695e','#655e54','#938b7c','#797671'];
 // Rough arch with a dark recess, stone reveal and outer courses tied into the hillside.
 const arch=[[-1.85,-.24],[-1.77,1.56],[-1.31,2.4],[-.55,2.88],[.43,2.97],[1.33,2.52],[1.78,1.49],[1.88,-.24]];
 function ring(i,r){
  const [u,h]=arch[i],a=i*Math.PI/7,j=Math.sin(8*i+x+r);
  if(r===0)return [x+.82*u,y+h*.89,wall-1.42];
  if(r===1)return [x+u,y+h,wall+j*.13];
  if(r===2)return [x+u*1.62,y+h*1.42+.14*j,wall+.33*j];
  if(r===3)return [x+u*2.85,y+h*2.23+.46*j,wall-2.67+.55*j];
  return [x+u*3.65,y+h*2.48-1.1,wall-10+1.6*Math.cos(a*2)];
 }
 poly(arch.map((_,i)=>ring(i,0)),'#211d20');
 for(let i=0;i<7;i++)for(let r=0;r<4;r++){
  const a=ring(i,r),b=ring(i+1,r),e=ring(i+1,r+1),f=ring(i,r+1);
  poly([a,b,e],r?tones[(i+r)%5]:'#39312c');
  poly([a,e,f],r?tones[(i+r+2)%5]:'#4d4136');
 }
 for(const s of [-1,1])for(let j=0;j<5;j++){
  const X=x+s*(3.25+j*.68),Z=z+1.5-j*.67;
  jewel(X,stoneElevation(X,Z)+.28,Z,.73+j*.19,.73+j*.31,1.35,tones[j],j);
 }
}
function caveRelief(bounds){
 if(quality===4){
  const {x,minZ,maxZ,ceiling}=bounds,old=surfaceMaterial;
  const tones=['#716157','#746359','#78675c','#6e6055','#75665a'];
  surfaceMaterial=32;
  for(let face=0;face<4;face++){
   const side=face<2,sign=face%2?1:-1,start=side?minZ:-x,len=side?maxZ-minZ:2*x,n=Math.ceil(len/1.05),rows=7;
   const pt=(i,r)=>{
    const a=start+len*i/n,t=r/rows,k=.54*Math.sin(a*1.85+face*2.7+t*23.)+.32*Math.sin(a*.67+t*14.);
    const clearance=side?.53:Math.abs(a)<3.8?.018:face===3?.18:.52;
    const inset=clearance*(.48+.38*k);
    const y=-.12+(ceiling+.24)*t+(r&&r<rows?.16*k:0);
    return side?[sign*(x-inset),y,a]:[a,y,(sign<0?minZ:maxZ)-sign*inset];
   };
   for(let i=0;i<n;i++)for(let r=0;r<rows;r++){
    const a=pt(i,r),b=pt(i+1,r),c=pt(i+1,r+1),d=pt(i,r+1);
    poly([a,b,c],tones[(i+r)%5]);poly([a,c,d],tones[(i+r+1)%5]);
   }
  }
  for(let i=0;i<34;i++){
   const u=(x-1.6)*Math.sin(i*4.6),v=minZ+1.7+(i*7.31)%(maxZ-minZ-3.4),r=.42+.34*Math.cos(i*1.8);
   const p=(j,t)=>[u+2*r*Math.sin(j*Math.PI/4)*(1-t),ceiling+.04-(.48+r)*t,v+2*r*Math.cos(j*Math.PI/4)*(1-t)];
   for(let j=0;j<8;j++){poly([p(j,0),p(j+1,0),p(j+1,.53),p(j,.53)],tones[(j+i)%5]);poly([p(j,.53),p(j+1,.53),p(j,1)],tones[(j+i+1)%5])}
  }
  surfaceMaterial=old;return;
 }
 const {x,minZ,maxZ,ceiling}=bounds;
 const tint=['#796454','#58483f','#705845','#614d42','#8a735e'];
 for(let face=0;face<4;face++){
  const side=face<2,sign=face%2?1:-1,start=side?minZ:-x,len=side?maxZ-minZ:2*x,n=Math.ceil(len/2.5);
  const pt=(i,r)=>{
   const a=start+len*i/n,k=Math.sin(i*12.1+face*3.8+r*31);
   const depth=(side?.61:Math.abs(a)<3.5?.04:face===3?.24:.68)*(.36+.24*k+.25*Math.cos(i*4+r));
   const h=[-.16,1.6,4.1,ceiling-.9,ceiling+.12][r]+(r&&r<4?.45*k:0);
   return side?[sign*(x-depth),h,a]:[a,h,(sign<0?minZ:maxZ)-sign*depth];
  };
  for(let i=0;i<n;i++)for(let r=0;r<4;r++){
   const a=pt(i,r),b=pt(i+1,r),d=pt(i+1,r+1),e=pt(i,r+1);
   poly([a,b,d],tint[(i+r+face)%5]);poly([a,d,e],tint[(i*3+r+1)%5]);
  }
 }
 for(let i=0;i<27;i++){
  const u=(x-1.6)*Math.sin(i*4.6),v=minZ+1.7+(i*7.31)%(maxZ-minZ-3.4),r=.62+.46*Math.cos(i*1.8);
  const tip=[u+.2,ceiling-.35-r,v];
  const rim=j=>[u+2*r*Math.sin(j*1.256637),ceiling+.04,v+2*r*Math.cos(j*1.256637)];
  for(let j=0;j<5;j++)poly([rim(j),rim(j+1),tip],tint[(j+i)%4]);
 }
}
function fireShadows(){
 if(+quality<3)return;
 const t=hallMotionReduced?0:sceneTime;
 const cast=(x,z,w,h)=>{
  const dx=x-4-.08*Math.sin(6*t),dz=z-3-.07*Math.cos(8*t),r=Math.hypot(dx,dz)||.01;
  const reach=Math.min(h*2.25,Math.max(0,10-r))*(1+.04*Math.sin(t*8));
  if(!reach)return;
  const pt=(a,b)=>[x+(dx*a-dz*b)/r,.023,z+(dz*a+dx*b)/r];
  for(const k of [1.32,1,.76])poly([pt(0,-w*k),pt(0,w*k),pt(reach,w*k*1.44),pt(reach+.34,0),pt(reach,-w*k*1.44)],'#160d1035',.5);
 };
 cast(px,pz,.31,1.56);
 if(caveRoom==='gallery'){cast(2.4,2.1,.33,1.25);cast(caveDailyLife.x,caveDailyLife.z,1,.74);cast(caveDailyLife.x-1,caveDailyLife.z-1.08,.32,1.2)}
 else cast(-2.8,8.35,1.4,.4);
 for(let i=0;i<10;i++)cast(4+.63*Math.cos(.62832*i),3+.63*Math.sin(.62832*i),.14,.19);
}
let wildBus=null,windWait=4,echoWait=9,callIndex=0;
function iceWeather(){
 return stone&&!hall&&!cave&&!discoveryInside&&!examMode&&!worldFinale?1-villageWarmth(px):0;
}
function wildAudio(dt){
 const strength=iceWeather();
 if(!riftBus||!effectsOn||riftBus.context.state!=='running')return;
 const c=riftBus.context;
 if(!strength&&!wildBus)return;
 if(!wildBus){
  wildBus=c.createGain();wildBus.connect(riftBus);
 }
 if(wildBus.level!==strength){wildBus.level=strength;wildBus.gain.setTargetAtTime(strength,c.currentTime,.25)}
 if(!strength)return;
 if((windWait-=dt)<0){
  playRiftSound(wildBus,'steppeWind',.42);windWait=15+Math.random()*18;
 }
 if((echoWait-=dt)<0){
  const voice=['elk','trumpet','growl','wolf'][callIndex++%4];
  for(const [delay,gain] of [[0,.32],[.34,.116],[.71,.045]])playRiftSound(wildBus,voice,gain,delay);
  echoWait=18+Math.random()*20;
 }
}
function driftingSnow(){
 const t=sceneTime,intensity=iceWeather()*Math.min(1,Math.max(0,Math.sin(t*.138-.42)*2-.68));
 if(!intensity||hallMotionReduced)return;
 g.save();g.fillStyle='#fffeee';
 for(let i=1;i<22+quality*14;i++){
   const f=(i*.618+t*(.096+.015*(i%6)))%1;
   const x=((i*.382+t*.046+.02*Math.sin(t+i)+.09*Math.sin(t*.33)-yaw*.24)%1+1)%1;
   g.globalAlpha=intensity*.78*Math.sin(f*Math.PI);
   g.beginPath();g.arc(x*W,f*H,.75+.43*(i%4),0,Math.PI*2);g.fill();
 }
 g.restore();
}
function caveShell(){
  const {x,minZ,maxZ,ceiling}=caveBounds;
  surfaceMaterial=4;
  for(let u=-x;u<x-.1;u+=2.8) for(let z=minZ;z<maxZ;z+=3) {
    const a=Math.min(x,u+2.8),b=Math.min(maxZ,z+3);
    const shadeFactor=.90+.11*Math.abs(Math.sin(u*.79+z*.94));
    poly([[u,0,z],[a,0,z],[a,0,b],[u,0,b]],shade('#62503d',shadeFactor));
    poly([[u,ceiling,z],[u,ceiling,b],[a,ceiling,b],[a,ceiling,z]],shade('#5f5246',shadeFactor));
  }
  for(const sign of [-1,1]) {
    const wall=sign*x,end=sign<0?minZ:maxZ;
    for(let z=minZ;z<maxZ;z+=3){
      const tone=shade('#6e5c4d',.87+.15*Math.abs(Math.sin(z*.813)));
      poly([[wall,0,z],[wall,0,z+3],[wall,ceiling,z+3],[wall,ceiling,z]],tone);
      jewel(sign*(x-.05),3.44,z+1.5,.62,4.02,1.76,tone);
      if(Math.abs(z+9)>2) {
        const height=.73+.63*Math.abs(Math.sin(z));
        jewel(sign*(x-.48),height*.57,z+.85,.67,height,.97,shade(tone,.81));
        jewel(sign*(x-.3),ceiling-.45,z+2.2,.43,1.23,.65,shade(tone,.91));
      }
    }
    for(let u=-x;u<x-.1;u+=2.8){
      const a=Math.min(u+2.8,x);
      poly([[u,0,end],[a,0,end],[a,ceiling,end],[u,ceiling,end]],shade('#71604e',.86+.15*Math.abs(Math.cos(u))));
    }
  }
  surfaceMaterial=0;
}
function enlargedCave(){
  caveShell();caveRelief(caveBounds);fireShadows();
  const back=caveBounds.maxZ-.44;
  if(caveRoom==='gallery'){
    for(let i=0;i<4;i++){
      const x=-7.6+i*3.1,y=2.2+i%2*.38;
      poly([[x-.65,y+.32,back],[x+.56,y+.46,back],[x+.99,y+.13,back],[x+.50,y-.36,back],[x-.72,y-.25,back]],'#a76c47');
      poly([[x+.72,y+.19,back],[x+1.18,y+.52,back],[x+1.49,y+.27,back],[x+1.29,y+.06,back]],'#a76c47');
      for(const leg of [-.54,.48]) poly([[x+leg,y-.19,back],[x+leg+.13,y-.19,back],[x+leg+.24,y-.79,back],[x+leg+.065,y-.71,back]],'#946044');
      for(const horn of [0,.16]) poly([[x+1.25+horn,y+.46,back],[x+1.22+horn,y+.82,back],[x+1.33+horn,y+.50,back]],'#8f633f');
    }
    fire(4,3);
    const {x,z}=caveDailyLife;
    stoneCaveWorkbench(x,z);
    earlyWorker(x-1,z-1.08,.32,'sew');
    earlyWorker(2.4,2.1,1.3,'basket','#a77746');
  } else {
    fire(4,3);
    for(let i=0;i<6;i++) jewel(-4+i*.44,.43,8+(i%2)*.31,.27,.15,.23,'#b1a58f');
    box(-2.8,0,8.35,3.3,.28,1.45,'#786552');
  }
  for(let i=0;i<7;i++) {
    jewel(-9+i*.35,.27,10-i*.49,.44,.28,.36,'#9b8a73');
    jewel(8+i*.28,6.99,9-i*2.6,.65,.95,.56,'#837365');
  }
  box(0,.01,caveBounds.minZ+.04,3.1,3.15,.095,'#493830');
}

function marchingLegion(){
  const time=legionClock;
  const poses=legionPoses();
  if(Math.hypot(px-48,pz-poses[2].z)>72)return;
  surfaceMaterial=-1;
  for(let i=0;i<poses.length;i++){
    const {x,z,fx,fz}=poses[i];
    const phase=time*6.65+.19*(i%4)+Math.floor(i/4)*.68;
    const gait=.31*Math.sin(phase),rise=.042*Math.sin(phase)**2;
    const base=localFrame(x,z,fx,fz);
    const frame=(u,y,v)=>base(u+.028*Math.sin(phase)*y,y+rise*Math.min(1,y),v);
    const b=(...a)=>localBox(frame,...a);
    const v=(...a)=>horseVolume(frame,...a);
    shadow(x,z,.70,.60);
    for(const side of [-1,1]){
      const lift=.15*Math.max(0,side*Math.cos(phase));
      const knee=[side*.15,.42+lift*.52,side*gait*.52+lift];
      horseLink(frame,[side*.15,.83,0],knee,.2,'#9b4535');
      horseLink(frame,knee,[side*.15,.1+lift,side*gait],.165,'#bc906a');
      b(side*.15,.012+lift,side*gait+.07,.22,.12,.34,'#674b35');
    }
    v(0,.91,0,.32,.28,.23,'#934b42');
    v(0,1.22,0,.33,.31,.25,'#918f89');
    for(let n=0;n<4;n++) b(0,1.04+n*.086,.221,.51,.04,.055,n%2?'#b9b4a1':'#a7a699');
    const elbow=[.39,1.08,-gait*.76],hand=[.4,.84+Math.abs(gait)*.44,.15-gait];
    horseLink(frame,[.32,1.4,0],elbow,.18,'#8e3c2c');
    horseLink(frame,elbow,hand,.14,'#b38360');
    if(i%4===0){
      b(.4,hand[1]-.65,hand[2],.052,2.14,.052,'#704328');
      v(.4,hand[1]+1.54,hand[2],.071,.19,.071,'#b7b7aa');
      b(0,1.94,.014,.61,.16,.12,'#b63220');
    }
    b(-.35,.93,.12,.17,.55,.18,'#a37b63');
    b(-.47,.65,.31,.36,.78,.13,'#7f4036');
    v(-.47,1.06,.40,.093,.083,.045,'#b9a47e');
    npcFace(frame,1.47,.015,'#b98e70','#725853');
    v(0,1.80,0,.23,.17,.22,'#acaaa0');
    b(0,1.78,.177,.40,.067,.14,'#c7a77e');
    b(0,1.94,.014,.078,.115,.33,'#945148');
    for(const k of [-1,1]){
      b(k*.18,1.60,.073,.065,.22,.186,'#a5a39a');
      b(-.47+k*.144,.91,.386,.034,.60,.031,'#ad8e60');
    }
    b(.21,.85,.22,.16,.17,.14,'#7f6449');
    b(0,1.76,-.156,.41,.068,.20,'#8f9189');
  }
  surfaceMaterial=0;
}
