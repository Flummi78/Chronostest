'use strict';
// CHRONOS 5.5.20 – visual layer only. Original terrain, paths, sites and collision remain authoritative.
const clamp20=v=>Math.max(0,Math.min(1,v));
const ease20=(a,b,x)=>{const v=clamp20((x-a)/(b-a));return v*v*(3-2*v)};
const tint20=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-clamp20(t))+parseInt(b.slice(i,i+2),16)*clamp20(t)).toString(16).padStart(2,'0')).join('');
function weimarGroundColor20(x,z){
 const golden=ease20(69,76,x);
 const dx=Math.min(...weimarRoadXs.map(a=>Math.abs(x-a)));
 const av=Math.min(...avenues.map(a=>Math.abs(x-a)));
 const dz=Math.min(...weimarRoadZs.map(a=>Math.abs(z-a)));
 const d=Math.min(dx*(1-golden)+av*golden,dz),w=3+golden;
 const c=tint20('#718849','#a2a46d',.5+.25*Math.sin(x*.23+z*.49));
 return tint20(tint20(c,'#aa967c',1-ease20(w+1,w+3,d)),'#8e8879',1-ease20(w-.4,w+.7,d));
}
const groundBefore20=weimarGroundPlane;
weimarGroundPlane=function(){
 if(roman)return groundBefore20();
 const view=weimarView**2;
 for(const t of weimarGround){
  if(Math.abs(t.z)>72&&t.x>16&&t.x<48)continue;
  if((t.x-px)**2+(t.z-pz)**2>view)continue;
  surfaceMaterial=t.channel?8:27;
  const c=t.channel?'#498592':weimarGroundColor20(t.x,t.z);
  for(const tri of t.relief||[t.vertices])poly(tri,c,2);
 }
 for(const s of distantRiverStrips){
  if((s.x-px)**2+(s.z-pz)**2>(weimarView+8)**2)continue;
  surfaceMaterial=s.material===8?8:27;poly(s.vertices,s.color,s.ground);
 }
 surfaceMaterial=0;
};
const buildingBefore20=weimarBuilding;
weimarBuilding=function(block){
 if(roman||medieval||stone||egypt||hall)return buildingBefore20(block);
 const {x,z,faceX,faceZ,w,d,h,wall,roof,seed}=block;
 const dist=Math.hypot(x-px,z-pz);
 if(dist>weimarView-6||(x-px)*projectedCamera.sy+(z-pz)*projectedCamera.cy < -projectedCamera.d-9)return;
 const p=localFrame(x,z,faceX,faceZ),B=(...args)=>localBox(p,...args);
 const plaster=seed%4===0?'#d8c8af':seed%4===1?'#e4d5ba':'#c3b19a';
 const pitch=1.35+(seed%3)*.52,u=w/2+.18,v=d/2+.18;
 surfaceMaterial=seed%6===0?2:24;B(0,0,0,w,h,d,wall);
 surfaceMaterial=19;B(0,.01,0,w+.08,.45,d+.08,'#a49d8a');
 surfaceMaterial=24;B(0,h-.23,0,w+.18,.22,d+.18,plaster);
 for(const side of [-1,1]){
  surfaceMaterial=25;poly([p(-u,h,side*v),p(u,h,side*v),p(u,h+pitch,0),p(-u,h+pitch,0)],shade(roof,side===1?1:.86));
  surfaceMaterial=24;poly([p(side*w/2,h,-v),p(side*w/2,h,v),p(side*w/2,h+pitch,0)],shade(wall,.89));
 }
 surfaceMaterial=2;B(w*.29,h+.4,-.54,.56,1.35,.61,'#926e55');
 surfaceMaterial=0;B(w*.29,h+1.7,-.54,.65,.13,.69,'#b1aa94');
 if(dist>68)return;
 for(const side of [-1,1]){
  const R=(u,y,v,w,h,d,c)=>B(u,y,side*v,w,h,d,c);
  const front=d/2+.025,door=seed%4===0?'#4a554f':'#674f3e';
  R(0,.04,front,1.45,2.13,.14,plaster);surfaceMaterial=12;R(0,.08,front+.075,1.10,1.95,.10,door);surfaceMaterial=0;
  if(dist<36){
   R(.38,.96,front+.14,.085,.12,.07,'#bca26a');
   R(0,.045,front+.10,1.6,.14,.30,'#a9a092');
  }
  const floors=h>5.3?3:2, floorGap=(h-.75)/floors;
  for(let row=0;row<floors;row++)for(const k of [-1,0,1]){
   if(k===0&&row===0)continue;
   const wy=.86+row*floorGap,wx=k*w*.29,ww=Math.min(1.05,w*.18),wh=Math.min(1.15,floorGap*.63);
   if(wy+wh>h-.25)continue;
   R(wx,wy-.085,front,ww+.22,wh+.19,.11,plaster);
   R(wx,wy,front+.075,ww,wh,.06,'#3a5054');
   if(dist<(quality===1?23:quality===4?52:43)){
    R(wx,wy,front+.125,.065,wh,.04,'#d4c6a9');
    R(wx,wy+wh*.62,front+.125,ww,.06,.04,'#d4c6a9');
    R(wx,wy-.115,front+.09,ww+.30,.12,.24,'#c7b99f');
    if((seed+row)%4===0)R(wx,wy+wh+.05,front+.08,ww+.32,.105,.23,plaster);
   }
  }
  if(dist<39){
   for(let row=1;row<floors;row++)R(0,.60+row*floorGap,front,w+.05,.10,.12,plaster);
   if(seed%5===1){
    const y=2.28;R(0,y,front+.38,2.4,.15,.65,'#a89e8c');
    R(0,y+.77,front+.68,2.35,.07,.07,'#4e4e45');
    for(let i=-3;i<=3;i++)R(i*.33,y+.14,front+.68,.035,.68,.045,'#4a4941');
   }
  }
 }
 if(dist<44)for(const edge of [-1,1])for(let row=0;row<(h>5.3?3:2);row++)for(const off of [-1,1]){
  const y=.96+row*(h-.75)/(h>5.3?3:2),u=edge*(w/2+.03),v=off*d*.24;
  if(y+.95>h-.22)continue;
  B(u,y-.06,v,.11,1.07,1.0,plaster);B(u+edge*.075,y,v,.08,.91,.77,'#42575a');
  if(dist<30){B(u+edge*.13,y,v,.045,.91,.055,'#d1c2a8');B(u+edge*.13,y+.55,v,.045,.06,.79,'#d1c2a8')}
 }
 surfaceMaterial=0;
};
// Preserve the boulevard's plazas and frontage; the continuous ground now carries its avenue/sidewalk grid.
const boulevardBefore20=boulevardPaving;
boulevardPaving=function(){
 if(!gpu)return boulevardBefore20();
 surfaceMaterial=27;
 for(const s of goldenSites){
  const z=s.z<12?s.z+2:s.z-7,x=s.x-6;
  // Original premises stay level; ground material is continuous across the public streets.
  poly([[x,.013,z],[x+12,.013,z],[x+12,.013,z+5],[x,.013,z+5]],'#b5a68e',1);
 }
 surfaceMaterial=0;
};
drawWeimarHorizon=function(){
  for(const {x,z,id} of distantWeimarBlocks){
    const dx=x-px,dz=z-pz;
    if(dx*dx+dz*dz>(weimarView-6)**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-5) continue;
    const p=localFrame(x,z,0,1),h=4+(id%5)*1.26,w=7.6+(id%3)*.65,d=5.1;
    surfaceMaterial=24;localBox(p,0,0,0,w,h,d,blockColors[id%blockColors.length]);
    surfaceMaterial=25;for(const k of [-1,1])
      poly([p(-w/2,h,k*d/2),p(w/2,h,k*d/2),p(w/2,h+1.6,0),p(-w/2,h+1.6,0)],roofColors[id%roofColors.length]);
    surfaceMaterial=24;const gable=k=>poly([p(k*w/2,h,-d/2),p(k*w/2,h,d/2),p(k*w/2,h+1.6,0)],blockColors[id%blockColors.length]);
    gable(-1);gable(1);
    if(id%7===0)localBox(p,.7,h+.45,0,1.7,3.8,1.7,'#a39081');
  }
  surfaceMaterial=0;
};
iceTerrain=function(){
  const view=127**2;
  surfaceMaterial=28;
  for(const tile of stoneTiles){
    if(tile.x>=196&&Math.abs(tile.z)<28)continue;
    const dx=tile.x-px,dz=tile.z-pz;
    if(dx*dx+dz*dz>view||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-5) continue;
    poly(tile.vertices,tile.color,2);
  }
  surfaceMaterial=0;
};
caveShell=function(){
  const {x,minZ,maxZ,ceiling}=caveBounds;
  surfaceMaterial=32;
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
};
mountainEntrance=function(site){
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
 surfaceMaterial=32;
 for(let i=0;i<7;i++)for(let r=0;r<4;r++){
  const a=ring(i,r),b=ring(i+1,r),e=ring(i+1,r+1),f=ring(i,r+1);
  poly([a,b,e],r?tones[(i+r)%5]:'#39312c');
  poly([a,e,f],r?tones[(i+r+2)%5]:'#4d4136');
 }
 for(const s of [-1,1])for(let j=0;j<5;j++){
  const X=x+s*(3.25+j*.68),Z=z+1.5-j*.67;
  jewel(X,stoneElevation(X,Z)+.28,Z,.73+j*.19,.73+j*.31,1.35,tones[j],j);
 }
 surfaceMaterial=0;
};
farmNature=function(){
 if(Math.hypot(px-112,pz+50)<87){
  if(!gpu){
  const trail=(i,k)=>{
    const z=-2-i,x=108+4*Math.max(0,Math.min(1,(i-15)/10))+k*(1.22+.12*Math.sin(i*.7));
    return [x,stoneElevation(x,z)+.044,z]
  };
  for(let i=0;i<62;i++)poly([trail(i,-1),trail(i,1),trail(i+1,1),trail(i+1,-1)],i<46?'#b99b6d':'#ac9f85');
  }
  for(const z of [-5,-29,-48]){
   const x=z===-5?105:109,y=stoneElevation(x,z);
   box(x,y,z,.16,2.4,.16,'#65432e');box(x,y+1.6,z,4.2,.87,.17,'#513929');
   for(const side of [-1,1])ink(x,y+2.035,z+.094*side,side>0?'Ötzi · Alpen ↑':'Dorf ↑',3.76,.59,side,32)
  }
  for(let i=0;i<15;i++){
   const x=112+(i%2?1:-1)*(2.1+.65*Math.sin(i)),z=-31-2.1*i;
   jewel(x,stoneElevation(x,z)+.13,z,.4,.29,.39,i%3?'#817868':'#bcb7a6')
  }
 }
 grove();
 for(const [x,z] of [[69,13],[89,17],[114,29],[123,12],[99,-8],[131,-22],[137,40],[154,26],[175,16],[182,-15],[188,39],[155,-25],[87,-41]])leafTree(x,0,z,1.08);
 for(const [a,b] of [[94,-45],[68,-46]]){
  if(Math.hypot(px-a-13,pz-b-14)>91)continue;
  for(let i=0;i<13;i++){
   const x=a+i*2;if(a===94&&Math.abs(x-112)<=2)continue;
   box(x,.014,b+6,1.96,.6,12,i%2?'#e4b53b':'#d7a236');
   if(Math.abs(x-px)>38)continue;
   for(let j=0;j<14;j++){
    const z=b+.6+j*.85,u=x+.78*Math.sin(j*25+i*41),h=.89+.19*Math.sin(i+j);
    const sway=.13*Math.sin(sceneTime*1.6+z+i);
    poly([[u-.08,.59,z],[u+.08,.59,z],[u+.08+sway,h,z],[u+sway,h+.25,z],[u-.08+sway,h,z]],j%3?'#ffe174':'#bc8223');
   }
  }
 }
 for(let x=69;x<198;x+=4){
   if(Math.abs(x-px)>105)continue;
   for(const z of [-3.7,3.7])for(let i=0;i<3;i++){
    const u=x+i*.7,v=z+.51*Math.sin(u)+2.2*Math.sin(x*.29);
    jewel(u,.11,v,.11,.14,.12,i===0?'#fff5b8':'#eab244');
   }
 }
};
longHome=function(){
 homeTools();
 const X=101;
 for(const side of [-1,1]){
  const x=X+side*7;
  surfaceMaterial=quality===4?35:30;box(x,0,22,.24,3.35,26,earth);surfaceMaterial=0;
  for(let z=9;z<=35;z+=2)box(x,0,z,.39,3.6,.31,timber);
  for(const z of [9,35]){
   surfaceMaterial=quality===4?35:30;box(X+side*4.5,0,z,5,3.35,.25,earth);surfaceMaterial=0;
   surfaceMaterial=12;box(X+side*2,0,z,.35,3.5,.4,timber);surfaceMaterial=0;
   surfaceMaterial=31;poly([[X,3.36,z],[X+side*7,3.36,z],[X+side*1,6.8,z],[X,5.25,z]],straw);surfaceMaterial=0;
   surfaceMaterial=12;box(X,3.21,z,14,.26,.38,timber);surfaceMaterial=0;
  }
  surfaceMaterial=31;poly([[X,7.5,8],[X,7.5,36],[X+side*7.9,3,36],[X+side*7.9,3,8]],straw);surfaceMaterial=0;
  const p=localFrame(X,0,0,1);
  for(let i=0;i<56;i++){
   const z=8+i*.5;
   horseLink(p,[0,7.51,z],[side*7.93,3,z],i%4?.065:.14,i%3?'#ddb46a':'#aa7b37');
  }
  for(const z of [13,20,26,34]){
    surfaceMaterial=12;box(X+4*side,0,z,.31,5.29,.31,timber);surfaceMaterial=0;
    horseLink(p,[0,7.32,z],[side*7,3.32,z],.21,timber);surfaceMaterial=0;
  }
  surfaceMaterial=12;box(X+4*side,5,22,.26,.23,26,timber);surfaceMaterial=0;
 }
 surfaceMaterial=12;box(X,7.41,22,.34,.32,28.3,timber);surfaceMaterial=0;
 surfaceMaterial=34;box(X,.018,22,13.9,.04,26,'#ae8050');surfaceMaterial=0;
 for(let i=0;i<9;i++)box(94.4+i*1.3,0,26,.17,1.39,.17,timber);
 for(const y of [.37,.87,1.19])box(99.6,y,26,10.6,.11,.14,'#905e32');
 for(let i=0;i<3;i++){
  box(95.3,.09,14+i*3,1.62,.24,2.51,straw);
  jewel(95.3,.38,14+i*3,.7,.14,.96,'#956346');
  stoneBasket(106,.07,21+i,.8);
 }
 fire(101,18);
 for(let i=0;i<8;i++){
   const t=(sceneTime*.17+i/8)%1;
   jewel(101+.25*Math.sin(t*7),.76+5.25*t,18-10*t*t,.13+t*.23,.24,.14+t*.23,'#dddad355');
 }
 earlyWorker(103,17,-1,'basket');earlyWorker(99,23,2,'sew');
};
littleRoof=function(x,z){
 const p=localFrame(x,z,0,1);
 surfaceMaterial=quality===4?35:30;localBox(p,0,0,0,8,2.6,6,earth);surfaceMaterial=0;
 for(const side of [-1,1]){
  surfaceMaterial=31;poly([p(-4.55,5,0),p(4.55,5,0),p(4.55,2.34,side*3.6),p(-4.55,2.34,side*3.6)],straw);surfaceMaterial=0;
  surfaceMaterial=quality===4?35:30;poly([p(side*4,2.6,-3),p(side*4,2.6,3),p(side*4,5,0)],earth);surfaceMaterial=0;
  for(const u of [-3.88,-1,1,3.88])localBox(p,u,0,side*3,.2,2.63,.24,timber);
  localBox(p,0,0,side*3,1.8,2.21,.09,'#49362b');
 }
 surfaceMaterial=12;localBox(p,0,4.95,0,9.33,.23,.22,timber);surfaceMaterial=0;
};
nilLandscape=function(t,ground){
 // Separate the land from the river: avoid hidden land below the water surface.
 for(let z=-336;z<240;z+=24)for(let x=-240;x<240;x+=24){
  if(Math.abs(x-px)>184||Math.abs(z-pz)>184)continue;
  if(z>=72||x>=96){surfaceMaterial=8;ground(x,z,24,24,'#287e92',-.39);continue;}
  surfaceMaterial=29;
  for(const side of [-1,1]){
   let a=side<0?x:Math.max(x,10),b=side<0?Math.min(x+24,-10):x+24;
   if(b<=a)continue;
   const mid=(a+b)/2,green=1-ease20(36,50,Math.abs(mid));
   ground(a,z,b-a,24,tint20('#daab67','#929d53',green),-.085);
  }
  // Beyond the river's original ends the bed becomes dry land.
  if((z+24<=-264||z>=72)&&x<10&&x+24>-10)ground(Math.max(x,-10),z,Math.min(x+24,10)-Math.max(x,-10),24,'#cfac70',-.085);
 }
 surfaceMaterial=0;
 for(let z=-264;z<70;z+=4){
  if(Math.abs(z-pz)>145)continue;
  surfaceMaterial=8;ground(-10,z,20,4.01,'#217e92',-.16);surfaceMaterial=0;
  for(let a of [-1,1]){
   const strip=(f,w,y,c)=>{let p=(b,k)=>[a*(f(b)+w(b)*k),y,b];poly([p(z,0),p(z,1),p(z+4,1),p(z+4,0)],c)};
   if(!gpu){
   surfaceMaterial=5;strip(()=>10,v=>32+3*Math.sin(.28*v)+4*Math.cos(.14*v),-.084,'#97a550');
   strip(v=>9.86+.15*Math.sin(.61*v),v=>1.35+.63*Math.cos(.39*v),-.036,'#b49558');
   strip(v=>nilRoad(v)-1.79,v=>3.58+.29*Math.sin(.44*v),-.023,'#dfba7c');
   strip(v=>nilRoad(v)-1.35,()=>2.76,-.019,'#ebcc92');
   }
   surfaceMaterial=0;if(Math.abs(z-pz)<46)for(let j=0;j<7;j++){
    const u=a*(nilRoad(z)+1.76*Math.sin(j+12*z)),v=z+j*.57;
    ground(u,v,.16,.08,j%2?'#cfa469':'#fae2ad',.002)
   }
  }
  for(let j=0;j<8;j++){
   const x=j*2.5-10;
   const wave=(u,v)=>[u,-.075+.031*Math.sin(v*.83+u*.36-1.6*t)+.014*Math.cos(u*2+t+v),v];
   surfaceMaterial=8;poly([wave(x,z),wave(x+2.5,z),wave(x+2.5,z+4),wave(x,z+4)],['#54b1a3','#32999a','#20889a','#197f94','#197f94','#20889a','#32999a','#54b1a3'][j]);
   surfaceMaterial=0;if(Math.abs(z-pz)<58)for(let k=0;k<3;k++){
    let b=z+((t*.84+j*3.71+k*1.35+z*13.72+10000)%4),u=x+1.25+.49*Math.sin(5.1*z+j+t*.52+k),w=.44+.32*Math.sin(1.7*t+z+j+k);
    poly([[u-w,-.019,b],[u+w,-.017,b+.08],[u+w*.4,-.019,b+.14],[u-w*.52,-.019,b+.095]],k?'#74c5be':'#abe1d0')
   }
  }
 }
 for(let a of [-1,1]){
  for(let i=0;i<8;i++)nilPalm(a*(42+i*2.9),54+7*Math.sin(i*12),.88);
  for(let i=0;i<3;i++){
   const p=(j,k)=>[a*(j*12+k),.012,40+j*10];
   poly([p(i,0),p(i,10),p(i+1,10),p(i+1,0)],'#258699')
  }
  if(!gpu)for(let z of [-23,1,24])for(let i=0;i<9;i++){
   const p=(j,k)=>[a*(10+j*3),-.01,z+1.29*k+1.44*Math.sin(j*.72)];
   poly([p(i,-1),p(i,1),p(i+1,1),p(i+1,-1)],'#e5c082')
  }
  for(let z of [-23,24]){
   for(let j=0;j<9;j++)box(a*(8.83+j*.47),.015,z,.46,.085,2.7,j%2?'#b37b44':'#a66a36');
   for(let b of [-1,1])box(a*9,-.42,z+b*1.27,.17,1.08,.17,'#613c28');
   nilSign(18.9*a,z+1.86,a>0?'Fähre · Westufer':'Fähre · Ostufer')
  }
  for(let i=0;i<94;i++){
   const z=-60+i*1.12,x=a*(10.3+.38*Math.cos(i));
   if(Math.min(Math.abs(z-24),Math.abs(z+23),Math.hypot(x-11,z+6))<3||Math.hypot(x-px,z-pz)>(quality===1?22:38))continue;
   for(let j=0;j<8;j++){
    const u=x+.19*Math.sin(i+j),v=z+j*.104;
    poly([[u-.11,-.1,v],[u+.11,-.1,v],[u+.32*Math.sin(i+j+t),.72+.35*Math.sin(j),v+.12]],j%2?'#40773d':'#899b32')
   }
   if(i%4===0){const u=x+a*.56;nilLine([u,0,z],[u,1.4,z],.05,"#64843a");for(let j=0;j<8;j++){const h=j*.785;poly([[u,1.4,z],[u+.32*Math.sin(h),1.52,z+.32*Math.cos(h)],[u+.29*Math.sin(h+.65),1.51,z+.29*Math.cos(h+.65)]],"#75a240")}}if(i%3===0){jewel(x-a*.82,-.038,z,.39,.046,.35,'#527d37');jewel(x-a*.82,.065,z,.12,.13,.12,'#ffecdb')}
  }
 }
 for(let z of [-23,24])nilFerry(z,t);
};
nilHome=function(x,z,w,h){
 let d=Math.hypot(x-px,z-pz);if(d>75)return;
 const col=['#c98e54','#e3b574','#efd198','#d39e65'][Math.floor(Math.abs(x+z))%4];
 surfaceMaterial=30;box(x,0,z,w,h,4.9,col);surfaceMaterial=0;if(!nilRide&&d<43)shadow(x,z,w+.3,5.1,1.3);box(x,h,z,w+.33,.24,5.18,'#ae7549');
 if(d>40)return;
 box(x,.02,z,w+.14,.26,5.04,'#a46b43');
 for(let k of [-1,1]){
  box(x+k*(w/2-.11),h+.21,z,.22,.38,4.76,col);
  box(x+k*w*.5,h-1.09,z,.09,.13,1.03,'#eacf8a');
  for(let j of [-1,1])box(x+k*w*.5,h-.9,z+j*.42,.14,.6,.1,'#84532f')
 }
 if(d<26){
  for(let k of [-1,1]){
   box(x+k*.62,0,z-2.53,.125,2.1,.16,'#85502e');
   nilLine([x+k*.44,0,z+2.94],[x+k*.44,h+.72,z+2.48],.098,'#704420');
   for(let j=-1;j<2;j++)box(x+k*w*.36+j*.139,h-.9,z-2.52,.04,.54,.08,'#b9854d');
  }
  for(let j=.24;j<h+.66;j+=.32)box(x,j,z+2.94-.46*j/(h+.72),.91,.068,.07,'#915931');
  for(let j=-3;j<=3;j++)box(x+j*.26,2.22,z-2.81,.259,.07,.87,j%2?'#b45336':'#ffe6b7');
  for(let j=0;j<3;j++){jewel(x-.78+j*.57,h+.56,z,.26,.38,.26,'#b96238');box(x-.78+j*.57,h+.86,z,.24,.14,.24,'#81482d')}
  // Wall weathering is integrated in the mudbrick material.
 }
 for(let a of [-1,1]){
 box(x,h+.2,z+a*2.31,w,.37,.22,col);box(x,0,z+a*2.46,1.12,2.04,.05,'#51312a');box(x,2.04,z+a*2.49,1.38,.2,.18,'#8e552b');
 for(let b of [-1,1])box(x+b*(w*.36),h-.91,z+a*2.46,.48,.54,.07,'#543326');
 box(x+a*w*.5,h-.95,z,.08,.56,.58,'#57332b');
 }
 if(d<23){for(let j=-2;j<=2;j++)box(x+j*w/5,h-.17,z,.18,.17,5.34,'#734426');jewel(x+1.25,.45,z-2.85,.35,.47,.35,'#b25b37')}
};
nilPyramid=function(x,z,w,h,y,c){
 surfaceMaterial=33;for(let i=0;i<4;i++){const p=j=>[x+(j%4<2?-1:1)*w/2,y,z+([1,2].includes(j%4)?1:-1)*w/2];poly([p(i),p(i+1),[x,y+h,z]],shade(c,[.73,.91,1,.84][i]))}
 surfaceMaterial=0;
};
nilGate=function(x,z,n){
 const c=n===1?'#e1b573':'#efd099';
 surfaceMaterial=33;box(x,0,z,13,5.6,7,c);surfaceMaterial=0;
 for(let a of [-1,1]){
  let u=x+a*4.9;surfaceMaterial=33;box(u,0,z-3,5.7,8,3,c);surfaceMaterial=0;box(u,7.86,z-3,6,.47,3.3,'#236073');box(u,8.34,z-3,6.3,.19,3.5,'#eca737');
  for(let i=-1;i<2;i++){box(u+i*1.34,.4,z-4.55,.79,6.8,.14,i?'#c48c50':'#ad482d');if(!i)for(let j=1;j<=4;j++)box(u,1.4*j,z-4.67,.53,.42,.13,'#fcd572')}
  nilObelisk(x+a*8.9,z-5,6.4);
 }
 box(x,0,z-3.54,3.8,4.8,.21,'#442d31');box(x,4.69,z-3.81,4.7,1.01,.67,'#176c80');
 jewel(x,5.17,z-4.2,.52,.52,.16,'#fabb46');for(let a of [-1,1])for(let i=0;i<5;i++)box(x+a*(.57+.32*i),4.97+.052*i,z-4.19,.28,.39,.09,i%2?'#ebb743':'#5ec7bf')
};
// Feathered date palms: tapered trunks, arching fronds and small leaflet silhouettes.
const palmBefore20=nilPalm;
nilPalm=function(x,z,k=1){
 const dist=Math.hypot(x-px,z-pz);
 if(dist>(quality===4?42:34)||quality===1)return palmBefore20(x,z,k);
 const h=4.8*k,t=sceneTime,lean=.24*k*Math.sin(x*9+z*2);
 const sides=quality===4?9:6,rows=quality===4?9:7;
 const trunk=(y,i)=>[x+lean*(y/h)**2+Math.cos(i*2*Math.PI/sides)*(.22-.080*y/h)*k,y,z+Math.sin(i*2*Math.PI/sides)*(.22-.080*y/h)*k];
 surfaceMaterial=12;
 for(let j=0;j<rows;j++)for(let i=0;i<sides;i++)poly([trunk(h*j/rows,i),trunk(h*j/rows,i+1),trunk(h*(j+1)/rows,i+1),trunk(h*(j+1)/rows,i)],shade('#98744c',.84+.13*Math.cos(i)+.08*(j%2)));
 surfaceMaterial=0;
 if(!nilRide&&dist<26)shadow(x,z,.4,.4,1.9);
 const X=x+lean;
 for(let i=0;i<(quality===4?13:10);i++){
  const a=i*2.399,l=k*(1.9+i%3*.42),u=Math.sin(a),v=Math.cos(a);
  const c=['#4f7934','#477842','#839b39'][i%3];
  const stem=q=>[X+u*l*q,h+k*(.86*Math.sin(q*Math.PI)-q*(.42+.3*(i%3))+.09*Math.sin(t+i)*q),z+v*l*q];
  const leaflets=quality===4?9:6;
  for(let j=0;j<leaflets;j++){
   const q=j/leaflets,b=(j+1)/leaflets,A=stem(q),B=stem(b),C=stem((q+b)/2);
   const r=(.14+.27*Math.sin((q+b)*Math.PI/2))*k*(1-q*.64);
   for(const side of [-1,1]){
    const E=[C[0]+side*v*r+.10*u,C[1]-.12*k,C[2]-side*u*r+.10*v];
    poly([A,B,E],shade(c,side===1?.94:1.04));
   }
  }
 }
 for(const i of [-1,1])jewel(X+i*.17,h-.19,z,.22*k,.36*k,.23*k,'#ac6b32');
 surfaceMaterial=0;
};
const pineBefore20=pine;
pine=function(x,y,z,k,snow){
 if(!stone||quality===1||Math.hypot(x-px,z-pz)>(quality===4?40:32))return pineBefore20(x,y,z,k,snow);
 surfaceMaterial=12;box(x,y,z,.24*k,3.8*k,.24*k,'#7c6550');surfaceMaterial=0;
 for(let row=0;row<5;row++){
  const r=(1.34-row*.21)*k,low=y+(.75+row*.58)*k,tip=low+1.55*k;
  for(let i=0;i<8;i++){
   const a=(i+row*.39)*Math.PI/4,b=a+Math.PI/4,skew=.88+.16*Math.sin(x+i*7+row);
   const A=[x+Math.cos(a)*r*skew,low+.09*k*Math.sin(i+z),z+Math.sin(a)*r*skew];
   const B=[x+Math.cos(b)*r,low+.09*k*Math.cos(i+z),z+Math.sin(b)*r];
   const C=[x+wind556(x,z),tip,z];
   poly([A,B,C],shade(snow&&row>1?'#bdc9c0':(row%2?'#4c654d':'#3e5a48'),.78+.22*(i%4)/3));
  }
 }
};
const leafBefore20=leafTree;
leafTree=function(x,y,z,k){
 if(!stone||quality===1||Math.hypot(x-px,z-pz)>(quality===4?40:32))return leafBefore20(x,y,z,k);
 surfaceMaterial=12;box(x,y,z,.23*k,3.0*k,.24*k,'#c7bfac');surfaceMaterial=0;
 for(let i=0;i<5;i++)box(x+.115*k,y+(.24+i*.48)*k,z,.026,.064*k,.24*k,'#756e5e');
 const p=localFrame(x,z,0,1);
 for(let i=0;i<4;i++){const a=i*2.4+x,zoff=Math.sin(a)*.69*k,xoff=Math.cos(a)*.73*k;horseLink(p,[0,y+1.8*k,0],[xoff,y+2.8*k,zoff],.085*k,'#aaa28d')}
 const wind=wind556(x,z);
 for(let i=0;i<5;i++){const a=i*2.4+x,rad=(i? .59:0)*k;jewel(x+wind+Math.cos(a)*rad,y+(2.78+.26*Math.cos(i))*k,z+Math.sin(a)*rad,(.71+.11*Math.sin(i))*k,(.86+.12*Math.cos(i))*k,.76*k,['#829060','#91a266','#718b52','#a0a464','#81955b'][i])}
};

const houseBefore20=house;
house=function(s){if(!inWeimar())return houseBefore20(s);let {x,z,color}=s,w=6,d=5,h=4;
surfaceMaterial=s.n==='Bahnhof'?2:24;box(x,0,z,w,h,d,color);surfaceMaterial=0;let a=x-3,b=x+3,l=z-2.5,r=z+2.5;
box(x,.05,z,6.12,.34,5.12,'#77736a');box(x,3.83,z,6.24,.17,5.24,'#d0bfa1');
for(let side of [-1,1]){let zz=z+side*2.56;
for(let y of [.42,2.35,3.75])box(x,y,zz,6.12,.11,.13,'#d8c6a6');
box(x,.35,zz,1.35,1.85,.13,'#c7b89a');box(x,.36,zz+side*.09,1.08,1.76,.12,'#493a2e');
for(let i of [-.35,.35])box(x+i,.58,zz+side*.17,.06,1.4,.04,'#79614a');
box(x+.37,1.15,zz+side*.18,.1,.08,.08,'#c2a36a');
for(let i of [-2,2])for(let y of [1.05,2.65]){box(x+i,y-.08,zz,1.24,1.08,.12,'#dfcfaf');box(x+i,y,zz+side*.08,.96,.85,.10,'#35484c');box(x+i,y+.39,zz+side*.15,.96,.065,.04,'#c9bca1');box(x+i,y,zz+side*.15,.065,.85,.04,'#c9bca1');box(x+i,y-.12,zz+side*.15,1.3,.12,.27,'#a69b83');}
for(let i of [-2.85,2.85])for(let y=.5;y<3.7;y+=.38)box(x+i,y,zz,.3,.28,.09,'#c9b99c');
surfaceMaterial=25;let roof='#825144';for(let j=0;j<8;j++){let t=j/8,u=(j+1)/8;let zz1=z+side*2.68*(1-t),zz2=z+side*2.68*(1-u);poly([[a-.18,h+1.7*t,zz1],[b+.18,h+1.7*t,zz1],[b+.18,h+1.7*u,zz2],[a-.18,h+1.7*u,zz2]],shade(roof,side===1?.83+(j%2)*.07:1+(j%2)*.06));}
 surfaceMaterial=0;
}
 surfaceMaterial=24;poly([[a,h,l],[a,h,r],[a,h+1.7,z]],color);poly([[b,h,l],[b,h,r],[b,h+1.7,z]],shade(color,.85));surfaceMaterial=0;
for(let side of [-1,1]){for(let y of [1.1,2.7]){box(x+side*3.04,y,z,.12,.95,1.15,'#d4c3a5');box(x+side*3.12,y+.08,z,.08,.78,.92,'#415358');box(x+side*3.17,y+.42,z,.05,.06,.92,'#b7aa91');}}box(x+1.8,4.7,z+.5,.55,1.5,.65,'#8e6250');box(x+1.8,6.15,z+.5,.72,.15,.82,'#55483e');
if(s.n==='Rathaus'){box(x,4,z,1.5,2.3,1.5,'#c6b294');box(x,6.2,z,1.8,.22,1.8,'#685147');}
if(s.n==='Bäckerei'||s.n==='Zeitungskiosk'){for(let side of [-1,1])for(let i=0;i<12;i++){let xx=x-2.7+i*.45;poly([[xx,2.35,z+side*2.57],[xx+.45,2.35,z+side*2.57],[xx+.45,1.95,z+side*3.35],[xx,1.95,z+side*3.35]],i%2?'#e1d2b0':'#895747')}}
};
drawBoulevard=function(){
  if(px>38){
    for(const [x,z,cloth] of [[94,4,'#863d36'],[142,4,'#31535d']]){
      citizen(x,z,cloth);
    }
  }
  for(const [x,z,label] of signs){
    if(Math.hypot(x-px,z-pz)>70)continue;
    box(x,0,z,.14,3.04,.14,'#334640');
    box(x,2.24,z,4.35,.76,.18,'#194968');
    for(const y of [2.26,2.94])box(x,y,z,4.31,.04,.20,'#fff2cb');
    const back=label.replace(/[←→]/g,a=>a==='←'?'→':'←');
    ink(x,2.62,z-.105,label,4.08,.61,-1,26);
    ink(x,2.62,z+.105,back,4.08,.61,1,26);
  }
  for(const site of [fieldReport,...bonusSites]){
    const {x,z}=site;
    if(site===fieldReport){
      for(const dx of [-1,1])box(x+dx,0,z,.16,2.38,.2,'#48352a');
      box(x,.87,z,2.52,1.44,.2,'#75503a');
      for(const dx of [-.56,.56]){
        box(x+dx,.98,z,1,1.2,.23,'#eedfc3');
        for(let i=0;i<6;i++)box(x+dx,1.94-i*.14,z,.79,i===0?.1:.035,.25,'#4e4840');
      }
    }else{
      box(x,0,z,1,.65,.76,'#886345');
      box(x,.65,z,.76,.08,.53,'#ffecbb');
      if(x===92){
        box(x,.7,z,.78,.6,.48,'#543627');
        jewel(x,.99,z-.23,.22,.22,.038,'#bd9863');
      }
    }
  }
  if(px< -64)return;
  boulevardPaving();
  for(const [i,site] of [...goldenSites,...districtBlocks].entries()){
    const {x,z,sign}=site;
    const front=site.front??(z>12?-1:1);
    const dist=Math.hypot(x-px,z-pz);
    if(dist>123||(x-px)*projectedCamera.sy+(z-pz)*projectedCamera.cy < -projectedCamera.d-7)continue;
    if(!sign&&i%3===0){
      weimarBuilding({x,z,faceX:0,faceZ:front,w:7.8,d:5.9,h:5.6,wall:blockColors[i%blockColors.length],roof:roofColors[i%roofColors.length],seed:i});
      continue;
    }
    const p=localFrame(x,z,0,front);
    const b=(...args)=>localBox(p,...args);
    const paint=site.color||['#a8c9bc','#f4bd97','#f0dfab','#e9b3a5'][i%4];
    const h=sign?6.6:5+i%4;
    surfaceMaterial=24;
    b(0,0,0,7.8,h,5.9,paint);
    surfaceMaterial=0;
    b(0,0,0,7.96,.29,6.03,'#95897b');
    b(0,h-.28,0,7.96,.15,6.06,'#fff2d6');
    b(2.4,h+.29,-1.7,.67,1.05,.68,'#9b6150');
    if(dist<45){
      for(const side of [-1,1])for(let row=1;row<h-1;row+=2){
        for(const offset of [-1.6,0,1.6]){
          b(side*3.92,row,offset,.09,1.25,1,'#476479');
          b(side*3.98,row,offset,.13,.09,1.16,'#fff0cf');
        }
        for(const dx of [1,2.8])b(side*dx,row,-2.98,1.16,1.25,.1,'#49647a');
      }
    }
    b(0,h,0,8.1,.3,6.1,'#fff2d6');
    if(Math.hypot(x-px,z-pz)>60)continue;
    b(0,.01,2.97,1.46,2.38,.15,'#395562');
    for(const dx of [-2.57,2.57]){
      b(dx,.41,2.97,2.36,1.72,.1,'#486473');
      b(dx,.42,3.05,.076,1.72,.1,'#ffebc3');
    }
    for(let row=3.63;row<h-1;row+=1.84)for(const dx of [-2.7,-.9,.9,2.7]){
      b(dx,row,2.98,1.32,1.18,.1,'#577682');
      b(dx,row,3.05,1.5,.1,.22,'#fff3d4');
    }
    if(dist<36){
      b(0,2.35,3.1,1.87,.13,.42,'#fff3d4');
      b(.47,1.12,3.08,.08,.28,.09,'#f1bd61');
      for(const dx of [-2.57,2.57]){
        b(dx,1.72,3.04,2.38,.085,.12,'#ffecce');
        b(dx,.29,3.08,2.54,.12,.32,'#eee0cc');
      }
      for(let row=3.63;row<h-1;row+=1.84)for(const dx of [-2.7,-.9,.9,2.7]){
        b(dx,row,3.05,.065,1.2,.09,'#f5e1bc');
        b(dx,row+.78,3.05,1.36,.055,.09,'#f5e1bc');
      }
    }
    if(!sign)continue;
    ink(x,2.83,z+front*3.365,sign,4,.54,front,38);
    if(sign==='POST'){
      b(2.5,0,4,.82,1.46,.65,'#efaf35');
      b(2.5,1.04,4.34,.58,.11,.08,'#49362d');
      b(2.5,1.04,3.66,.58,.11,.08,'#49362d');
    }
    b(0,2.52,3.08,7.94,.75,.53,'#274352');
    for(let j=0;j<15;j++){
      b((j-7)*.51,2.36,3.40,.51,.19,1,j%2?'#fff0c1':sign==='BANK'?'#286963':sign==='POST'?'#c0882a':'#c94c43');
      b((j-7)*.5,3.13,3.37,.11,.11,.07,'#ffde84');
    }
    if(sign==='KINO'){
      for(let j=0;j<3;j++)b(0,6.85+j*.24,0,5-j*1.1,.25,3,'#b74536');
      for(const dx of [-3.6,3.6])b(dx,3.3,3,.18,3.3,.2,'#ffcc6d');
    }
    if(sign==='BANK')for(const dx of [-3.6,-1.1,1.1,3.6])b(dx,0,3.14,.28,2.5,.29,'#fff2d5');
  }
  for(const [x,z] of boulevardTrees)tree(x,z);
  for(const x of [84,96,104,120,128,144,160]){
    if(Math.abs(x-px)>52)continue;
    for(const z of [7,17,-30,37])lamp(x,z);
    for(const z of [7,17])box(x,3.5,z,.07,1.1,.07,"#403734");
    box(x,4.55,12,.04,.04,10,'#403734');
    for(let i=0;i<9;i++){
      const z=7.2+i*1.1;
      poly([[x,4.55,z],[x,4.55,z+.9],[x,3.97,z+.45]],['#efae39','#278e90','#ca5046'][i%3]);
    }
  }
  for(const x of [86,99,128,138]){
    const z=x<110?33:-19;
    if(Math.hypot(x-px,z-pz)>38)continue;
    bench(x,z);
    for(const off of [-2,2]){
      box(x+off,0,z,.86,.46,.86,'#ab6242');
      box(x+off,.46,z,.96,.16,.96,'#ce8663');
      for(let j=0;j<6;j++){
        const u=x+off+.3*Math.cos(j),v=z+.3*Math.sin(j);
        box(u,.62,v,.22,.21,.23,'#53834b');
        box(u,.82,v,.17,.13,.17,j%2?'#fff0c1':'#e15454');
      }
    }
  }
  for(const x of terrace){
    if(Math.hypot(x-px,4-pz)>52)continue;
    box(x,.03,4,.16,.9,.16,'#65432e');box(x,.92,4,1.4,.11,1.4,'#fff0c8');
    for(const side of [-1,1]){
      box(x+side*1.1,.04,4,.61,.53,.62,'#9b4537');
      box(x+side*1.4,.55,4,.08,.56,.63,'#753e28');
      box(x+side*.4,1.03,4,.18,.18,.18,'#fff8dd');
    }
    box(x,1,4,.085,1.8,.085,'#675538');
    for(let j=0;j<12;j++){
      const edge=a=>[x+1.85*Math.sin(a),2.42,4+1.85*Math.cos(a)];
      poly([[x,2.9,4],edge(j*Math.PI/6),edge((j+1)*Math.PI/6)],j%2?'#fdf1d0':'#e26f51');
    }
  }
};

villageLife=function(){
 for(const a of herd)if(Math.hypot(px-a.x,pz-a.z)<52)earlyCow(a);
 for(const [x,z] of [[74,20.55],[188,23]]){
  box(x,0,z,3,.43,1,timber);box(x,.44,z,2.8,.03,.87,'#80bfca');
 }
 // Paths follow the village yards. The main lane remains clear.
 if(!gpu)for(const path of [[[64,0],[70,0],[81,6],[91,4],[101,8],[110,3],[122,8],[132,0],[136,0],[144,0],[158,-4],[171,-2],[184,0],[198,0]],[[82,6],[80,21]],[[92,4],[93,-10],[107,-8],[113,-13],[118,-24]],[[111,4],[113,19],[121,26],[132,20],[149,27],[171,28],[177,29]],[[136,0],[148,-8],[149,-17],[158,-25],[173,-24]],[[144,0],[150,9],[159,10],[171,6],[184,0]]]){
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],d=Math.hypot(u-x,v-z),a=(v-z)/d*1.35,b=(x-u)/d*1.35;
   poly([[x+a,.034,z+b],[u+a,.034,v+b],[u-a,.034,v-b],[x-a,.034,z-b]],'#cda86d');
   jewel(u,.026,v,1.36,.018,1.36,'#cda86d');
  }
 }
 for(const [x,z] of shedList){
  if(Math.hypot(px-x,pz-z)>44)continue;
  const high=x>132;
  for(let i=0;i<5;i++)box(x+2,.25+i*.42,z+3.06,2.7,.095,.13,high?'#8a5939':'#b4844d');
  if(high){
   box(x,2.22,z+3.18,7.8,.24,.35,'#90462c');
   for(const side of [-1,1]){
    box(x+3.24*side,0,z+4.42,.19,2.14,.19,timber);
    poly([[x,2.8,z+3.19],[x+3.5*side,2.8,z+3.19],[x+3.5*side,2.1,z+4.62],[x,2.1,z+4.62]],'#ac7544');
    for(let i=0;i<4;i++)box(x+side*(1.78+i*.33),.6+i*.11,z+3.81,.26,.114,.28,'#b67543');
   }
  }
  stoneBasket(x-2,0,z+3.75,.85);
  for(let i=0;i<3;i++)box(x+2,.15+i*.22,z+3.81,1.6,.2,.24,timber);
 }
 for(const [x,z] of [[149,29],[115,23],[88,9],[152,-25]]){
  stoneBasket(x,0,z,.92);stoneBasket(x+1.15,0,z+.24,.67);
  for(let i=0;i<8;i++)jewel(x+.24*Math.cos(i),.55,z+.23*Math.sin(i),.127,.11,.12,'#d7a643');
 }
}
;
