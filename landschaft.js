'use strict';

const caveBounds={x:11.2,minZ:-15,maxZ:15,ceiling:7.8};
let caveRoom='gallery';
function swamp(x,z){return x>5&&x<34&&z>-12&&z<23;}
const caveEntrances={gallery:{x:-12,z:-48},shelter:{x:-42,z:-28}};
function outdoorCameraDistance(distance,target,pitch){
  const maxRise=Math.tan(pitch),sx=Math.sin(yaw),sz=Math.cos(yaw);
  for(let d=.55;d<=distance;d+=.22){
    const x=px-d*sx,z=pz-d*sz, y=target+d*maxRise;
    const solidEntrance=Object.values(caveEntrances).some(entry=>
      Math.abs(x-entry.x)<5.35&&z>entry.z-5&&z<entry.z+3.1&&
      y<stoneElevation(entry.x,entry.z)+6.65);
    if(solidEntrance||y<stoneElevation(x,z)+.43) return Math.max(.55,d-.30);
  }
  return distance;
}
function stoneLandRaw(x,z){
  if(x>=64)return Math.max(0,Math.min(1,(Math.abs(z)-46)/16))*(2.5+1.6*Math.sin(x*.17)+1.2*Math.cos(z*.27));
  const hills=1.15*Math.sin(x*.107)+.96*Math.sin(z*.11+x*.033)+.93*Math.sin((x-z)*.076);
  const ridge=-49+10*Math.sin(x*.072)+3*Math.cos(x*.15);
  const south=Math.max(0,Math.min(1,(ridge-z)/31));
  const peaks=11+4.4*Math.sin(x*.113)+3.6*Math.cos(x*.23)+3.4*Math.sin(z*.16-x*.21);
  const highland=south*south*(3.4-2*south)*Math.max(4,peaks);
  let y=hills+highland;
  if(swamp(x,z)) y=hills*.28-.08;
  for(const entry of Object.values(caveEntrances)){
    const blend=Math.max(0,1-Math.hypot((x-entry.x)*.83,z-entry.z)/8);
    y=y*(1-blend)+(.42+Math.max(0,entry.z-z)*.62)*blend;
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
    const color=tx>=64?(Math.abs(tz)<3&&(tx<70||tx>190)?"#c5a263":Math.abs(tz)>44?"#749641":"#97ad50"):snowField(tx,tz,y)&&(steep<2.8||y>10)?'#d8e1df':
      steep>1.8||y>5.7?'#888176':swamp(tx,tz)?'#526b4c':tx>22?'#a29a68':'#75845d';
    stoneTiles.push({x:tx,z:tz,vertices,color:worldTint(color,.93+.11*Math.abs(Math.sin(tx*.78+tz*.6)))});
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
      poly([[x+Math.cos(a)*r,low,z+Math.sin(a)*r],[x+Math.cos(b)*r,low,z+Math.sin(b)*r],[x,tip,z]],
        shade(snow&&row>0?'#b8c5bb':'#455e4b',.78+.22*(i%4)/3));
    }
  }
}
function leafTree(x,y,z,k){
  box(x,y,z,.23*k,3.0*k,.24*k,'#b1aa91');
  for(let i=0;i<4;i++) box(x+.115*k,y+(i*.58+.31)*k,z,.023,.059*k,.24*k,'#756e5e');
  jewel(x,y+3*k,z,1.02*k,1.19*k,.91*k,'#829060');
  jewel(x+.56*k,y+2.72*k,z+.31*k,.71*k,.76*k,.75*k,'#9b9d65');
}
function icePlants(){
  for(const {x,z,i} of plants) {
    const distance=Math.hypot(x-px,z-pz);
    if(distance>72) continue;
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
function mountainEntrance(site){
  const {x,z}=site,y=terrain(x,z),faceZ=z+2.72;
  for(const side of [-1,1]){
    for(let j=0;j<3;j++) jewel(x+side*(2.18+j*1.12),y+1.14+j*.42,z-.16-j*.83,1.63+j*.45,2.1+j*.21,2.53+j*.28,
      shade('#807b72',.83+j*.077));
  }
  jewel(x,y+3.45,z-.85,4.0,1.9,3.45,'#858076');
  jewel(x,y+4.39,z-4.45,5.85,3.15,5.15,'#8a847b');
  surfaceMaterial=0;
  const outline=[[x-1.75,y-.07,faceZ],[x+1.75,y-.07,faceZ],[x+1.75,y+1.53,faceZ]];
  for(let i=0;i<=12;i++){
    const a=i*Math.PI/12;
    outline.push([x+1.75*Math.cos(a),y+1.51+1.33*Math.sin(a),faceZ]);
  }
  outline.push([x-1.75,y-.07,faceZ]);
  poly(outline,'#2c2523');
  for(let i=0;i<7;i++){
    const u=x-2.15+i*.70;
    jewel(u,terrain(u,z+2.5)+.19,z+2.5,.36,.25,.40,'#8d8271');
  }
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
  caveShell();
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
    const frame=localFrame(x,z,fx,fz);
    const b=(...a)=>localBox(frame,...a);
    const v=(...a)=>horseVolume(frame,...a);
    const gait=.23*Math.sin(time*7+(i%2)*.24);
    shadow(x,z,.70,.60);
    for(const side of [-1,1]){
      b(side*.15,.06,side*gait,.20,.63,.24,'#b58662');
      b(side*.15,.03,side*gait+.07,.22,.11,.34,'#674b35');
    }
    v(0,.91,0,.32,.28,.23,'#934b42');
    v(0,1.22,0,.33,.31,.25,'#918f89');
    for(let n=0;n<4;n++) b(0,1.04+n*.086,.221,.51,.04,.055,n%2?'#b9b4a1':'#a7a699');
    b(.36,.86,gait*.47,.17,.57,.20,'#a37b63');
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
