'use strict';

const village={x:12,z:-48,radius:9,gateHalf:2};
const huts=[[-5,-2],[5,-2],[-5,4],[5,4]];
function villagePass(x,z) {
  const u=x-village.x,v=z-village.z,r=village.radius;
  const wallZ=Math.abs(Math.abs(v)-r)<.49&&Math.abs(u)<r+.49;
  if(wallZ&&!(v>0&&Math.abs(u)<village.gateHalf-.25)) return false;
  if(Math.abs(Math.abs(u)-r)<.49&&Math.abs(v)<r+.49) return false;
  return Math.hypot(u,v)>.70&&!huts.some(([a,b])=>Math.hypot(u-a,v-b)<2.06);
}
function roundHut(x,z) {
  const ring=(r,i,y)=>[x+r*Math.cos(i*Math.PI/6),y,z+r*Math.sin(i*Math.PI/6)];
  for(let i=0;i<12;i++){
    const a=ring(1.86,i,0),b=ring(1.86,i+1,0),c=ring(1.86,i+1,1.82),d=ring(1.86,i,1.82);
    poly([a,b,c,d],shade('#b99b6f',.82+(i%5)*.045));
    poly([ring(2.07,i,1.73),ring(2.07,i+1,1.73),ring(1.37,i+1,2.52),ring(1.37,i,2.52)],shade('#9a7849',.85+(i%4)*.06));
    poly([ring(1.37,i,2.52),ring(1.37,i+1,2.52),[x,3.55,z]],shade('#b8975b',.89+(i%4)*.04));
  }
  box(x,0,z+1.86,.75,1.47,.15,'#504034');
  for(const offset of [-.42,.42]) box(x+offset,0,z+1.83,.13,1.62,.26,'#72543b');
}
function villagePerson(x,z,large,cloth) {
  const k=large?1.18:.91,w=large?.48:.29;
  const p=localFrame(x,z,0,1);
  shadow(x,z,1.2,.7);
  for(const side of [-1,1]){
    localBox(p,side*w*.43,0,.09,.26,.18,.43,'#5b4431');
    localBox(p,side*w*.43,.14,0,.27,.68*k,.28,'#665345');
    horseVolume(p,side*(w+.07),1.02*k,0,.12,.32*k,.14,cloth);
  }
  horseVolume(p,0,1.05*k,0,w,.46*k,.29,cloth);
  localBox(p,0,.82*k,.20,w*1.72,.11,.21,'#62482e');
  npcFace(p,1.53*k,.01,'#bb8d71',large?'#50382c':'#765235');
  // Plaid cloth, neck ring and oval shield distinguish the two guards.
  for(let i=0;i<3;i++){
    localBox(p,0,(.72+i*.17)*k,.255,w*1.52,.034,.038,shade(cloth,1.48));
    localBox(p,(i-1)*w*.41,.75*k,.267,.026,.55*k,.033,shade(cloth,.70));
  }
  horseLink(p,[-w*.47,1.41*k,.15],[w*.45,1.24*k,.28],.059,'#c7a364');
  const shield=large?-.57:.55;
  horseVolume(p,shield,.91*k,.40,.25,.61*k,.084,large?'#744940':'#526744');
  localBox(p,shield,.40*k,.475,.048,1.02*k,.048,'#bc9d67');
  horseVolume(p,shield,.91*k,.49,.099,.100,.071,'#969895');
  if(large)horseVolume(p,0,1.52*k,.14,.133,.107,.099,'#5b4030');
  else horseVolume(p,0,1.78*k,-.015,.200,.13,.194,'#88867f');
}
function gallischesDorf() {
  const {x,z,radius:r}=village;
  poly([[x-r,.01,z-r],[x+r,.01,z-r],[x+r,.01,z+r],[x-r,.01,z+r]],'#a88b62',1);
  for(let i=-r;i<=r;i+=.49) for(const side of [-1,1]){
    const log=(a,b)=>{
      const h=2.24+.20*Math.sin(a*7+b*6);
      box(a,0,b,.37,h,.37,'#795a3e');
      jewel(a,h,b,.28,.39,.27,'#ad885b');
    };
    if(!(side===1&&Math.abs(i)<village.gateHalf)) log(x+i,z+side*r);
    log(x+side*r,z+i);
  }
  for(const side of [-1,1]) box(x+side*2.15,0,z+r,.55,2.95,.58,'#6a4b36');
  box(x,2.66,z+r,4.7,.32,.55,'#73543a');
  for(const [u,v] of huts) roundHut(x+u,z+v);
  jewel(x,1.45,z,.73,1.86,.55,'#82827a',.6);
  villagePerson(x-2.65,z+1.15,false,'#617756');
  villagePerson(x+2.55,z+1.05,true,'#8e5742');
}

const romanWalk=[[-9,12],[0,12],[0,42],[20,42],[20,44],[.75,44],[.75,12],[-9,12]];
function promenade(distance) {
  let total=0;
  const lengths=romanWalk.slice(1).map(([x,z],i)=>{
    const l=Math.hypot(x-romanWalk[i][0],z-romanWalk[i][1]);total+=l;return l;
  });
  let d=((distance%total)+total)%total;
  for(let i=0;i<lengths.length;i++){
    const l=lengths[i];
    if(d>l){d-=l;continue;}
    const [x,z]=romanWalk[i],[nx,nz]=romanWalk[i+1];
    const fx=(nx-x)/l,fz=(nz-z)/l;
    return {x:x+fx*d,z:z+fz*d,fx,fz};
  }
}
const romanCivilianClocks=[0,19,38,57,76];
let legionClock=0;
function legionPoses(time=legionClock){
  // A continuous drill circuit with two semicircular turns and spaced squads.
  const R=1.57,L=11.2,A=Math.PI*R,T=2*(L+A);
  return Array.from({length:12},(_,i)=>{
    const u=(time*1.52+Math.floor(i/4)*T/3+i%4*1.92)%T;
    let x,z,angle;
    if(u<L){x=-R;z=25+u;angle=0}
    else if(u<L+A){angle=(u-L)/R;x=-R*Math.cos(angle);z=25+L+R*Math.sin(angle)}
    else if(u<2*L+A){angle=Math.PI;x=R;z=25+2*L+A-u}
    else{angle=Math.PI+(u-2*L-A)/R;x=-R*Math.cos(angle);z=25+R*Math.sin(angle)}
    return {x:x+48,z,fx:Math.sin(angle),fz:Math.cos(angle)};
  });
}
function borderMerchantPositions(){
  const stride=hallMotionReduced?0:Math.sin(sceneTime*.85);
  return [{x:45+.54*stride,z:-47.6},{x:51-.51*stride,z:-47.6}];
}
function romanPeople(){
  return [...romanCivilianClocks.map(promenade),...legionPoses(),...borderMerchantPositions()];
}
function updateRomanPeople(dt){
  romanCivilianClocks.forEach((value,i)=>{
    if(conversation?.speaker===romanGuides[i]&&conversation.until>sceneTime)return;
    const next=value+dt*(.88+i*.06),p=promenade(next);
    if(Math.hypot(p.x-px,p.z-pz)>.67)romanCivilianClocks[i]=next;
  });
  const next=legionClock+.86*dt;
  if(legionPoses(next).every(s=>Math.hypot(s.x-px,s.z-pz)>.67))legionClock=next;
}
function romanCitizen(frame,t,stride,cloth,skin,official){
  const b=(...a)=>localBox(frame,...a);
  const swing=stride*Math.sin(t*6);
  for(const s of [-1,1]){
    horseLink(frame,[s*.14,.83,0],[s*.14,.35,s*swing*.5],.17,skin);
    horseLink(frame,[s*.14,.35,s*swing*.5],[s*.14,.10,s*swing],.12,skin);
    b(s*.14,.042,s*swing+.07,.175,.064,.30,'#674d38');
    b(s*.14,.173,s*swing,.175,.031,.24,'#77604a');
    horseLink(frame,[s*.28,1.35,0],[s*.39,.91,-s*swing],.16,cloth);
    b(s*.39,.81,-s*swing,.105,.15,.13,skin);
  }
  horseVolume(frame,0,1.03,0,.32,.41,.23,cloth);
  b(0,.84,.21,.56,.056,.055,'#684f3d');
  for(let i=0;i<5;i++){
    const u=-.23+i*.11;
    horseLink(frame,[u,.72,.16],[u*.83,1.02,.224],.038,shade(cloth,1.14+i%2*.13));
  }
  npcFace(frame,1.43,0,skin,official?'#514133':'#67503c');
  horseLink(frame,[-.27,1.34,.09],[.23,.86,.27],.11,shade(cloth,1.37));
  b(-.26,1.24,.237,.086,.074,.037,'#b99b63');
  if(official) b(.23,.66,.23,.18,.24,.14,'#846345');
  else horseVolume(frame,0,1.53,.125,.129,.125,.10,'#695140');
}
function romanWalkers(){
  surfaceMaterial=-1;
  romanCivilianClocks.forEach((dist,i)=>{
    const {x,z,fx,fz}=promenade(dist);
    if(Math.hypot(px-x,pz-z)>60)return;
    const frame=localFrame(x,z,fx,fz);
    shadow(x,z,.6,.54);
    romanCitizen(frame,dist,.19,['#8c5450','#a28d63','#657971','#a06d4d','#786481'][i],
      ['#b88e6b','#bb967a','#98745c','#c89a75','#ad8065'][i],i%2===0);
  });
  surfaceMaterial=0;
}
function tiber() {
  surfaceMaterial=8;
  poly([[-180,-.04,72],[180,-.04,72],[180,-.04,96],[-180,-.04,96]],'#547f90');
  surfaceMaterial=0;
  for(let i=0;i<32;i++){
    const x=-103+((i*6+sceneTime*.61)%204),z=73+(i*7%21);
    poly([[x,.01,z],[x+2.3,.01,z],[x+2.3,.01,z+.08],[x,.01,z+.08]],'#ccdfda70',1);
  }
  const theta=sceneTime*.065,x=Math.sin(theta)*28,z=82.5+3*Math.cos(theta);
  const dx=28*Math.cos(theta),dz=-3*Math.sin(theta),speed=Math.hypot(dx,dz);
  const frame=localFrame(x,z,dx/speed,dz/speed);
  const b=(...args)=>localBox(frame,...args);
  b(0,.15,0,2.6,.65,9.1,'#674335');
  b(0,.78,0,2.5,.11,8.65,'#b49162');
  const tip=(u,y,v)=>frame(u,y,v);
  for(const side of [-1,1]){
    poly([tip(side*1.3,.15,4.5),tip(side*1.3,.84,4.5),tip(0,1.12,6.0),tip(0,.09,6.45)],'#80513a');
    for(let i=0;i<8;i++){
      const v=-3.35+i*.86, shift=.35*Math.sin(sceneTime*2.6+i*.24);
      poly([tip(side*1.22,.65,v),tip(side*2.85,.08,v-.32+shift),
        tip(side*2.99,.09,v-.02+shift),tip(side*1.22,.68,v+.09)],'#c6a579');
    }
    b(side*1.23,.89,-.14,.11,.29,8.2,'#9b503d');
  }
  b(0,.89,-.4,.15,5.25,.17,'#715441');
  b(0,4.91,-.4,.13,.13,4.25,'#765440');
  poly([tip(-.08,4.88,-2.36),tip(-.08,4.88,1.54),tip(-.66,2.30,1.39),tip(-.66,2.30,-2.19)],'#dbbf90');
}
function romanStation(site) {
  const {x,z,n}=site, p=localFrame(x,z,0,1);
  const b=(...args)=>localBox(p,...args);
  const stairs=(w,d)=>{for(let i=0;i<3;i++) b(0,i*.16,0,w-i*.35,.16,d-i*.45,'#bcab8c');};
  function roof(w,d,h,rise){
    for(const k of [-1,1]) {
      poly([p(-w/2,h,k*d/2),p(w/2,h,k*d/2),p(w/2,h+rise,0),p(-w/2,h+rise,0)],'#985c45');
      poly([p(k*w/2,h,-d/2),p(k*w/2,h,d/2),p(k*w/2,h+rise,0)],'#d0b998');
    }
  }
  if(n==='Gallisches Dorf'){gallischesDorf();return;}
  if(n==='Forum Romanum'){
    stairs(8.4,6.1);
    b(0,.48,-.80,6.8,3.8,3.65,'#d0bea0');
    for(let i=-2;i<=2;i++){
      const u=i*1.52;
      b(u,.48,2.1,.66,.17,.66,'#c7b492');
      b(u,.65,2.1,.38,3.38,.39,'#ebdfc4');
      b(u,4.03,2.1,.62,.20,.62,'#d2bb98');
    }
    b(0,4.23,0,8.05,.37,5.25,'#d9c8a9');
    roof(8.15,5.4,4.60,1.10);
    return;
  }
  if(n==='Palatin'){
    stairs(7,5.0);
    for(const u of [-2.4,-.9,.7,2.2]){
      b(u,.48,-.90,.59,1.4+(u+2.4)*.50,.65,'#b19372');
      b(u,.47,.95,.56,1.03,.59,'#a89076');
    }
    b(0,.50,-1.7,5.7,1.2,.58,'#b79a78');
    return;
  }
  if(n==='Legionslager'||n==='Limes'){
    const tower=n==='Limes';
    for(let i=-5;i<=5;i++) if(tower||Math.abs(i)>1) b(i*.68,0,2.1,.56,2.05,.50,'#8a6c4a');
    for(const u of tower?[0]:[-2.15,2.15]){
      b(u,0,-.8,2.45,3.46,2.75,'#bd9d73');
      b(u,3.46,-.8,2.86,.24,2.98,'#8b6a4e');
      const ridge=4.62;
      for(const s of [-1,1]) poly([p(u-1.42,3.7,-.8+s*1.48),p(u+1.42,3.7,-.8+s*1.48),
        p(u+1.42,ridge,-.8),p(u-1.42,ridge,-.8)],'#825742');
      for(const side of [-1,1]) b(u+side*.49,2.28,.60,.28,.66,.08,'#5b5146');
    }
    if(!tower) b(0,2.24,2.11,2.15,.22,.52,'#836343');
    return;
  }
  if(n==='Übungsplatz'){
    for(let i=-2;i<=2;i++) b(i,0,-1.1,.11,1.6,.15,'#896248');
    for(const k of [-1,1]) b(k*2.8,0,0,.24,.63,4.0,'#a3845e');
    return;
  }
  const villa=n==='Villa rustica', h=villa?2.75:5.7;
  b(0,0,0,6.2,h,4.5,villa?'#d2be9b':'#bb8468');
  b(0,.03,2.29,1.04,1.71,.12,'#5a4839');
  for(let y=.95;y<h-.55;y+=1.55) for(const u of [-1.95,1.95]) {
    b(u,y,2.29,.70,.80,.095,'#5c4d42');
    b(u,y-.10,2.38,.95,.11,.21,'#d3b88f');
  }
  for(const u of [-2.56,2.56]) if(villa) b(u,0,3.0,.22,2.42,.24,'#ae926b');
  if(villa) b(0,2.30,2.85,5.75,.15,.82,'#a96547');
  roof(6.6,4.84,h,1.0);
}

const iceAnimals=[
  {n:'Wollhaarmammut',kind:'animal',year:'Eiszeit',cx:30,cz:28,rx:9,rz:6,speed:.058,phase:1,
    text:'Das Wollhaarmammut war ein Pflanzenfresser. Dichtes Fell und kleine Ohren halfen, Wärme zu halten. Es fraß vor allem Gräser und Kräuter.',
    task:'Nenne zwei Merkmale, die du am Modell erkennen kannst. Erkläre, wie eines davon in kalter Umgebung half.'},
  {n:'Rentier',kind:'animal',year:'Eiszeit',cx:-21,cz:3,rx:10,rz:6,speed:.11,phase:2,
    text:'Rentiere sind an Kälte angepasst. Ihre breiten Hufe helfen auf weichem Boden und Schnee. Im Winter können Flechten wichtige Nahrung sein.',
    task:'Beschreibe die Hufe im Modell. Erkläre, welchen Vorteil breite Hufe auf Schnee haben.'},
  {n:'Wollnashorn',kind:'animal',year:'Eiszeit',cx:21,cz:-31,rx:8,rz:6,speed:.085,phase:3,
    text:'Das Wollnashorn war ein kräftiger Pflanzenfresser mit dichtem Fell und zwei Hörnern. Es lebte auch in offenen, kalten Landschaften.',
    task:'Vergleiche das Wollnashorn mit dem Wollhaarmammut. Nenne eine Gemeinsamkeit und einen Unterschied, die im Modell erkennbar sind.'},
  {n:'Wisent',kind:'animal',year:'Altsteinzeit · Vergleich mit heute',height:2.9,cx:-17,cz:28,rx:4.7,rz:4.1,speed:.13,phase:1.75,
    image:'wisent',
    text:'Der Wisent ist ein europäischer Bison. Er frisst unter anderem Gras, Blätter und Zweige. Vertreter der Gattung Bison lebten schon in der Eiszeit. Der ausgestorbene Steppenwisent war ein Verwandter des heutigen Wisents.',
    task:'Vergleiche den Vorderkörper mit dem Hinterkörper. Nenne zwei Merkmale, an denen du den Wisent erkennst.'},
  {n:'Höhlenbär',kind:'animal',year:'Altsteinzeit',height:2.6,cx:-27,cz:-31,rx:4.6,rz:4.3,speed:.14,phase:1.35,
    image:'hoehlenbaer',
    text:'Der Höhlenbär war ein kräftiger Bär. Er fraß überwiegend Pflanzen und nutzte Höhlen unter anderem zur Winterruhe. In Höhlen haben sich viele seiner Knochen erhalten.',
    task:'Beschreibe Rücken und Pfoten des Bären. Was verraten uns seine Knochen, und was erfährst du erst durch den Sachtext?'},
  {n:'Höhlenlöwe',kind:'animal',year:'Altsteinzeit',height:2.4,cx:25,cz:-14,rx:5.7,rz:4.3,speed:.15,phase:2.35,
    image:'hoehlenloewe',
    text:'Der Höhlenlöwe war eine große Raubkatze. Er jagte andere Tiere. Auf altsteinzeitlichen Bildern ist keine ausgeprägte Mähne zu erkennen. Viele seiner Knochen wurden in Höhlen gefunden, doch er jagte im Freien.',
    task:'Beobachte Beine und Schwanz. Erkläre mit einem Merkmal des Modells, woran du die Raubkatze erkennst.'},
  {n:'Riesenhirsch',kind:'animal',year:'Altsteinzeit',height:4.2,cx:-10,cz:-16,rx:5.2,rz:4.4,speed:.13,phase:.92,
    image:'riesenhirsch',
    text:'Der Riesenhirsch war ein Pflanzenfresser. Männchen trugen ein breites, schaufelförmiges Geweih. Das Geweih konnte von Spitze zu Spitze mehr als drei Meter messen.',
    task:'Vergleiche das Geweih mit dem des Rentiers. Beschreibe einen Unterschied in Form oder Breite.'}
];
const mammothHerd=[
  {...iceAnimals[0],cx:63,cz:72,rx:9,rz:5,phase:0},
  {...iceAnimals[0],cx:71,cz:81,rx:8,rz:5,phase:2},
  {...iceAnimals[0],cx:79,cz:73,rx:8,rz:6,phase:4}
];
const animalClearance={
  Wollhaarmammut:{width:1.04,back:2.22,front:3.26},
  Rentier:{width:.73,back:1.21,front:1.47},
  Wollnashorn:{width:.88,back:1.56,front:1.92},
  Wisent:{width:.94,back:1.64,front:1.94},
  Höhlenbär:{width:.85,back:1.45,front:1.89},
  Höhlenlöwe:{width:.67,back:1.71,front:1.82},
  Riesenhirsch:{width:.83,back:1.52,front:1.94}
};
function iceAnimalOccupies(animal,x,z,pose=animal){
  const {width,back,front}=animalClearance[animal.n];
  const dx=x-pose.x,dz=z-pose.z;
  const across=dx*pose.fz-dz*pose.fx, forward=dx*pose.fx+dz*pose.fz;
  return (across/width)**2+(forward/(forward<0?back:front))**2<1;
}
function iceAnimalPose(animal,a){
  const dx=-Math.sin(a)*animal.rx,dz=Math.cos(a)*animal.rz,l=Math.hypot(dx,dz);
  return {x:animal.cx+Math.cos(a)*animal.rx,z:animal.cz+Math.sin(a)*animal.rz,fx:dx/l,fz:dz/l};
}
function updateIceAnimals(dt=0){
  for(const animal of [...iceAnimals,...mammothHerd]){
    const a=animal.angle??animal.phase;
    const next=a+animal.speed*dt;
    const pose=iceAnimalPose(animal,next);
    if(dt&&iceAnimalOccupies(animal,px,pz,pose)&&!iceAnimalOccupies(animal,px,pz)){
      animal.angle=a;
      continue;
    }
    Object.assign(animal,pose,{angle:next,step:(next-animal.phase)*(animal.rx+animal.rz)*2+animal.phase});
  }
}
updateIceAnimals();
function iceAnimal(animal, base=terrain(animal.x,animal.z), scale=1) {
  const {name=animal.n,x,z,fx,fz,step}=animal;
  const mammoth=name==='Wollhaarmammut',rhino=name==='Wollnashorn',bear=name==='Höhlenbär';
  const bison=name==='Wisent',lion=name==='Höhlenlöwe',deer=name==='Riesenhirsch';
  const k=(mammoth?1.56:rhino?1.03:bear?1.08:bison?1.14:lion?1.05:deer?1.18:.74)*scale;
  const raw=localFrame(x,z,fx,fz);
  const p=animal.fallen?(u,y,v)=>{
    const [wx,,wz]=raw((y-1.43)*k,0,v*k);
    const drop=Math.max(0,1.42-y)*.122+Math.max(0,v-.64)*.08;
    return [wx,terrain(wx,wz)+Math.max(-.025,.405+u-drop)*k,wz];
  }:(u,y,v)=>raw(u*k,base+y*k,v*k);
  const fur=mammoth?'#594638':rhino?'#675548':bear?'#594438':bison?'#624333':lion?'#ad8051':deer?'#795641':'#8c7053';
  const volume=(...a)=>horseVolume(p,...a);
  const leg=mammoth?.20:rhino?.21:bear?.20:bison?.132:lion?.118:.094;
  const hip=rhino?1.03:mammoth?1.51:bear?.82:lion?.83:deer?1.35:1.04;
  volume(0,hip+.28,-.20,lion?.35:deer?.37:bison?.43:.49,lion?.36:.53,bear?.81:1.04,fur);
  volume(0,hip+(bison?.63:.42),.46,lion?.34:.43,mammoth||bison?.64:lion?.32:.43,.62,shade(fur,1.13));
  const headY=mammoth?1.91:rhino?1.14:bear?1.19:bison?1.38:lion?1.28:deer?1.91:1.59;
  volume(0,headY,.97,mammoth?.38:.31,mammoth?.52:.28,.45,fur);
  volume(0,headY-.12,1.31,rhino?.24:.17,.16,.28,shade(fur,1.30));
  for(const side of [-1,1]){
    volume(side*.27,headY+.16,.93,mammoth?.14:.090,mammoth?.21:.12,.10,shade(fur,.84));
    volume(side*.22,headY+.02,1.26,.033,.036,.035,'#282523');
    for(const front of [-1,1]){
      const phase=step+side*Math.PI/2+(front===1?0:Math.PI);
      const stride=animal.fallen?side*.085:(bear?.14:.19)*Math.sin(phase),lift=animal.fallen?0:(bear?.07:.115)*Math.max(0,Math.cos(phase));
      const u=side*.29,v=front*.60;
      horseLink(p,[u,hip,v],[u,hip*.53,v+stride*.50],leg*1.75,fur);
      horseLink(p,[u,hip*.53,v+stride*.50],[u,.12+lift,v+stride],leg*1.18,shade(fur,.88));
      localBox(p,u,lift,v+stride,.25*(mammoth?1.25:1),.13,.27,shade(fur,.76));
    }
  }
  if(!animal.fallen&&(previewFaces||Math.hypot(x-px,z-pz)<14+quality*6)){
    const swish=Math.sin(step*.47)*.18;
    if(!lion&&!bear){
      const tail=mammoth||rhino||bison?.63:.26;
      line([[0,hip+.44,-1],[swish,hip+.28,-1.24],[swish*1.35,hip+.39-tail,-1.32]],.09,fur);
      volume(swish*1.35,hip+.39-tail,-1.32,.08,.134,.09,mammoth||bison?'#392c25':'#d6b890');
    }
    for(const side of [-1,1]){
      const flank=lion?.29:deer?.32:.4;
      volume(side*.274,hip+.07,-.63,flank*.51,hip*.34,.33,shade(fur,.98));
      volume(side*.26,hip+.14,.51,flank*.49,.37,.31,shade(fur,1.08));
      if(mammoth)volume(side*.365,headY+.02,.86,.12,.32,.24,'#49362c');
      if(!mammoth&&!rhino)volume(side*.287,headY+.18,.998,.062,.074,.054,bear?'#33271e':'#c99975');
      if(lion||bear)volume(side*.16,headY+.105,1.282,.095,.03,.044,shade(fur,.69));
      if(mammoth||bison||rhino||bear)for(let j=0;j<12;j++){
        const v=-.89+j*.12,y=hip+.13+.067*Math.sin(j*13);
        poly([p(side*.43,y,v),p(side*.47,y+.09,v+.17),p(side*.44,y-.16-.15*Math.abs(Math.sin(j)),v+.047)],shade(fur,.73+.11*(j%4)));
      }
    }
    if(!mammoth&&!rhino)volume(0,headY-.085,1.565,.12,.068,.056,'#332725');
  }
  const textures=mammoth||bison||bear?16:9;
  for(const side of [-1,1]){
    for(let i=0;i<textures;i++){
      const v=-.67+i*(1.16/(textures-1)),u=side*(lion?.30:.40),y=hip+.36+(i%3)*.12;
      poly([p(u,y,v),p(u+side*.07,y-.15,v+.06),p(u+side*.025,y-.31,v+.12)],shade(fur,.82+(i%4)*.089));
    }
    volume(side*.11,headY-.15,1.54,.035,.025,.025,shade(fur,.55));
    localBox(p,side*.238,headY+.030,1.270,.025,.022,.028,'#d7b797');
    if(lion||bear){
      volume(side*.145,headY-.101,1.477,.121,.083,.101,shade(fur,1.36));
      for(let j=0;j<3;j++){
        const a=p(side*.151,headY-.12-j*.026,1.53);
        const b=p(side*(.295+j*.018),headY-.104-j*.043,1.56);
        poly([a,b,[b[0],b[1]-.010,b[2]]],shade(fur,1.50));
      }
    }
    if(deer||(!mammoth&&!rhino&&!bear&&!lion&&!bison)){
      volume(side*.30,headY+.15,.88,.166,.074,.099,shade(fur,1.22));
      for(const foot of [-.62,.65])localBox(p,side*.29,.052,foot,.026,.057,.21,'#4b4037');
    }
    if(mammoth||bison||rhino){
      for(let j=0;j<5;j++){
        const u=side*(.29+j%2*.036),v=.22+j*.125,y=hip+.53-j*.052;
        poly([p(u,y,v),p(u+side*.053,y-.18,v+.10),p(u+side*.083,y-.38,v+.057)],shade(fur,.79+j%3*.127));
      }
    }
  }
  function line(points,width,color) {
    for(let i=1;i<points.length;i++) horseLink(p,points[i-1],points[i],width*(1-.38*i/points.length),color);
  }
  if(mammoth){
    if(animal.fallen){
      line([[0,1.77,1.28],[-.15,1.35,1.58],[-.22,.86,1.74],[-.20,.64,1.93],[-.16,.72,2.09]],.26,fur);
    }
    const sway=.13*Math.sin(step*.5);
    if(!animal.fallen)line([[0,1.77,1.28],[.03,1.35,1.58],[sway,.86,1.74],[sway,.64,1.93],[sway+.09,.72,2.09]],.26,fur);
    for(const s of [-1,1]) line([[s*.22,1.64,1.25],[s*.31,1.43,1.67],[s*.41,1.47,2.00],[s*.44,1.69,2.28]],.115,'#dfd0a6');
  } else if(rhino) {
    line([[0,1.19,1.42],[0,1.47,1.50],[0,1.71,1.47]],.19,'#9b8a6a');
    line([[0,1.36,1.12],[0,1.60,1.08]],.13,'#9b8a6a');
  } else if(bison){
    volume(0,1.23,.72,.44,.55,.49,'#53382e');
    volume(0,.96,1.12,.21,.34,.25,'#4e352c');
    for(const s of [-1,1])line([[s*.22,1.51,.94],[s*.39,1.52,.90],[s*.46,1.66,.96],[s*.42,1.76,1.01]],.062,'#dcc4a1');
  } else if(lion){
    const sway=.23*Math.sin(step*.38);
    line([[0,1.03,-1.05],[sway,.80,-1.49],[sway,.67,-1.88],[sway+.20,.84,-2.14]],.079,fur);
    volume(sway+.19,.84,-2.13,.098,.10,.15,'#806043');
  } else if(deer){
    volume(0,1.72,.62,.27,.54,.35,fur);
    for(const s of [-1,1]){
      const a=[s*.13,2.13,.9], b=[s*.49,2.31,.76], c=[s*.91,2.52,.60];
      line([a,b,c,[s*1.38,2.72,.52]],.087,'#c7aa83');
      poly([p(...b),p(s*.72,2.69,.67),p(s*1.08,2.83,.56),p(s*1.44,2.64,.52),p(...c)],'#b89b72');
      for(const [u,y,v,du] of [[.72,2.69,.67,.01],[.99,2.78,.61,.09],[1.20,2.76,.55,.13],[1.37,2.67,.53,.18]]){
        line([[s*u,y,v],[s*(u+du),y+.30,v-.08]],.052,'#c7aa83');
      }
    }
  } else if(bear){
    for(const side of [-1,1])for(let i=0;i<3;i++){
      const px=side*.29+(i-1)*.059;
      localBox(p,px,.062,.77,.038,.04,.074,'#c2af8d');
    }
  } else {
    for(const s of [-1,1]){
      line([[s*.12,1.72,.80],[s*.30,2.0,.72],[s*.39,2.33,.67],[s*.54,2.5,.59]],.081,'#ac8f72');
      line([[s*.28,1.98,.73],[s*.55,2.12,.64],[s*.62,2.28,.63]],.066,'#ac8f72');
      line([[s*.37,2.26,.68],[s*.40,2.43,.88]],.060,'#ac8f72');
    }
  }
}
function iceFauna() {
  surfaceMaterial=-1;
  for(const animal of [...iceAnimals,...mammothHerd]) {
    if((animal.x-px)*projectedCamera.sy+(animal.z-pz)*projectedCamera.cy> -projectedCamera.d-5&&Math.hypot(animal.x-px,animal.z-pz)<110) iceAnimal(animal);
  }
  surfaceMaterial=0;
}
