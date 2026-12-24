'use strict';

const hallRewardsClaimed=new Set();
let worldFinale=null;

function worldStations(key){
  return ({egypt:egyptSites,stone:stoneSites,rome:romanSites,medieval:medievalSites,weimar:weimarSites}[key]||[])
    .filter(site=>!site.kind);
}

function fixedStationsComplete(key){
  const stations=worldStations(key);
  return stations.length>0&&stations.every(site=>writing[key+':'+site.n]?.finished===true);
}

function finaleUnlocked(key){
  return !!awards[key]&&fixedStationsComplete(key);
}

function restoreFinaleProgress(saved){
  hallRewardsClaimed.clear();
  results=stages.map(({i})=>stageTasksDone(i)&&Number.isInteger(saved?.results?.[i])&&saved.results[i]>=0?saved.results[i]:awards.stone?0:null);
  stageDates=stages.map(({i})=>{
    const stamp=saved?.stageDates?.[i];
    return results[i]!=null&&typeof stamp==='string'&&Number.isFinite(Date.parse(stamp))?stamp:null;
  });
  for(const key of Object.keys(eraTitles)){
    if(awards[key]||(Array.isArray(saved?.claimed)&&saved.claimed.includes(key)))hallRewardsClaimed.add(key);
  }
}
function examHint(){
  if(stone&&!examMode&&!hall){
    const i=ageOfX(px),s=stages[i];
    if(px>epochLimit()-12)return epochNotice();if(!stageOpen(i))return '';
    if(results[i]!=null&&i<2)return timeChapters[i+1]+' freigeschaltet · Weiter nach Osten →';if(results[i]!=null)return timeChapters[i]+' bestanden · '+results.filter(v=>v!=null).length+' / 3 Prüfungen';
    if(cave||discoveryInside||px>198)return 'Prüfung offen · Gehe ins Freie oder tippe auf „Prüfungspfad“.';
    return s.n+' · Tor '+(i+1)+' · '+Math.round(Math.hypot(px-s.x,pz-s.z))+' m';
  }
  if(hall||examMode||!fixedStationsComplete(era()))return '';
  if(inWeimar()&&!awards.weimar)return 'Prüfungsportal vor dem Rathaus · P · '+Math.round(Math.hypot(px-republicGate.x,pz-republicGate.z))+' m';
  return awards[era()]?'Prüfung bestanden · Belohnung in der Halle':'Alle Pflichtstationen geschafft! Tippe auf „Prüfungspfad“.';
}
function mappedLesson(s){
  if(s===colosseumDoor)return colosseumLesson;
  if(s===medievalDoor)return medievalHallSite;
  if(s.kind==='discovery-door'&&currentDiscovery())return discoverySite(currentDiscovery());
  return s;
}
function stationFinished(s){
  return !hall&&!!writing[era()+':'+mappedLesson(s).n]?.finished;
}
const stages=[49,118,171].map((x,i)=>({x,z:4,i,n:'Prüfung · '+['Altsteinzeit','Jungsteinzeit','Bronzezeit'][i],kind:'stage'}));
let results=[null,null,null],stageIndex=-1;
let stageDates=[null,null,null];
function stageList(i){return worldStations('stone').filter(s=>ageOfX(s.x)===i)}
// Der erste ausstehende Abschluss bestimmt die einzige aktive Grenze.
function epochLimit(){
 if(results[0]==null)return 66;
 return results[1]==null?132:Infinity
}
function epochAllowed(i){return i===0||i===1&&epochLimit()>66||i===2&&epochLimit()>132}
function stageOpen(i){return epochAllowed(i)&&stageTasksDone(i)}
function epochNotice(){
 let i=epochLimit()===66?0:1;
 const missing=stageList(i).filter(s=>!writing['stone:'+s.n]?.finished).length;
 return !missing?'Prüfung bereit · Tippe auf „Prüfungspfad“.':'Noch offen · '+missing+(missing===1?' Hauptstation':' Hauptstationen')+' · danach Prüfungspfad'
}
function epochVeil(){
 const city=inWeimar(),x=city?66:epochLimit();
 if((!city&&!stageOutside())||x-px>66)return;
 const mat=surfaceMaterial;
 surfaceMaterial=0;
 const t=hallMotionReduced?0:sceneTime;
 const P=(z,h)=>[x,h,z];
 for(let z=-80;z<80;z+=4){
  if(Math.abs(z-pz)>55)continue;
  const panel=(a,b,c)=>poly([P(z,a),P(z+4,a),P(z+4,b),P(z,b)],c);
  panel(-3,.16,'#a9fff5af');panel(.16,.29,'#ffe2a6d9');
  panel(.29,6,'#1749728c');panel(6,7.4,'#236c9675');panel(7.4,8.5,'#46b8cf52');panel(8.5,9.3,'#82e5ee31');panel(9.3,10,'#86eaff19');
  for(let k=0;k<4;k++){
   const u=z+k,H=v=>5.3+.32*Math.sin(v*.58+t*.74)+.15*Math.sin(v*1.1-t*.58);
   poly([P(u,H(u)),P(u+1,H(u+1)),P(u+1,H(u+1)+.046),P(u,H(u)+.046)],'#b6fffad4');
   const h=((u*17.53+2000+t*.47)%6),w=.028+.023*Math.sin(u*42+t);
   poly([P(u-w,h),P(u,h+3*w),P(u+w,h),P(u,h-3*w)],'#fdf6cfca')
  }
 }
 surfaceMaterial=mat
}
function epochCaption(){
 const city=inWeimar()&&!discoveryInside;if((!city&&!stageOutside())||introActive||worldFinale)return;
 const x=city?66:epochLimit(),gap=x-px;
 if(gap>21)return;
 const facing=Math.sin(yaw),target=pz+gap*Math.cos(yaw)/Math.max(.25,facing);
 if(facing<.28||Math.abs(target)>76)return;
 const [u,v,d]=project(x,3.54,target);
 if(d<1||u<0||u>W)return;
 const i=x===66?0:1,w=Math.min(430,W*.62),k=w/430;
 const cy=Math.min(H*.42,Math.max(75*k+10,v));
 g.save();g.translate(Math.max(w/2,Math.min(W-w/2,u)),cy);g.scale(k,k);
 g.globalAlpha=Math.min(1,(21-gap)/5);g.beginPath();g.roundRect(-215,-67,430,134,18);
 g.fillStyle='#092537ca';g.fill();g.strokeStyle='#ade9e7bd';g.lineWidth=1.5;g.stroke();
 g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#ffe0a2';g.font='bold 18px system-ui';g.fillText((city?'Goldene Zwanziger':timeChapters[i+1])+' · gesperrt',0,-43);
 g.fillStyle='#fff';g.font='600 17px system-ui';
 g.fillText('Schließe zuerst diese Epoche und ihren',0,-14,401);
 g.fillText('Prüfungspfad ab, um die nächste zu betreten.',0,9,404);
 g.font='600 14px system-ui';g.fillStyle='#a1f2eb';g.fillText(city?weimarGuide():epochNotice(),0,43,400);g.restore()
}
function epochMap(x,y){
 const limit=inWeimar()?66:epochLimit();if(!Number.isFinite(limit))return;
 const u=x(limit),v=y(0);g.save();
 g.fillStyle='#08213680';g.fillRect(u,10,155,153);
 g.fillStyle='#9ff8ed';g.fillRect(u-1,10,2,153);
 g.translate(u,v);g.strokeStyle='#ffe0a2';g.lineWidth=2;g.fillStyle='#0a3446';
 g.beginPath();g.arc(0,0,10,0,Math.PI*2);g.fill();g.stroke();
 g.beginPath();g.arc(0,-2,3,Math.PI,2*Math.PI);g.stroke();
 g.fillStyle='#ffe0a2';g.fillRect(-5,-2,10,7);g.restore()
}

function stageTasksDone(i){const a=stageList(i);return a.length>0&&a.every(s=>writing['stone:'+s.n]?.finished)}
function stageOutside(){return stone&&!cave&&!discoveryInside&&!examMode&&!hall}
function stageGates(){if(inWeimar()&&!discoveryInside&&fixedStationsComplete("weimar"))return cityOpen(1)?[republicGate,goldenGate]:[republicGate];return stageOutside()?stages.filter(s=>stageOpen(s.i)):[]}
function stageMenu(){
 const cards=stages.map(({i,x})=>{
   const list=stageList(i),count=list.filter(s=>writing['stone:'+s.n]?.finished).length;
   return '<div class="source"><b>'+timeChapters[i]+' · '+count+' / '+list.length+'</b><br>'+
    (!epochAllowed(i)?'Gesperrt · Schließe zuerst die '+timeChapters[i-1]+' mit ihrem Prüfungspfad ab.':stageOpen(i)?(results[i]!=null?'✓ Bestanden':'Portal offen')+' · '+['östlich vom Start, vor dem Dorf','östlich vom Langhaus, nahe Ötzi','westlich vom Bergwerk'][i]+'<br><button onclick="beginExam('+i+')">'+(results[i]!=null?'Wiederholen':'Prüfung starten')+'</button>':'Bearbeite die übrigen Hauptstationen.')+'</div>'
 }).join('');
 show('<h2>Deine drei Prüfungspfade</h2><p>Reise von der Altsteinzeit über die Jungsteinzeit in die Bronzezeit. Erst nach der letzten Aufgabe und dem Durchschreiten des letzten Prüfungstors verschwindet die Trennwand. Auf der Karte zeigen violette Torbögen offene Prüfungen. Grün bedeutet bestanden. Du kannst direkt hier starten oder das Portal vor Ort untersuchen.</p>'+cards+'<button onclick="closePanel()">Zurück</button>');
}
function passStage(){
 if(!stone||stageIndex<0){award();if(stone)results=stages.map(()=>0);return}
 const i=stageIndex;
 if(results[i]==null)stageDates[i]=new Date().toISOString();
 results[i]=Math.min(results[i]??Infinity,examErrors);
 if(results.every(v=>v!==null)){
   const current=examErrors;examErrors=results.reduce((a,b)=>a+b,0);award();examErrors=current;
 }
}
function drawStageGates(){
 const old=surfaceMaterial;
 for(const s of stageGates()){
   const {x,z,i}=s,base=terrain(x,z),done=s===goldenGate?!!awards.golden:s===republicGate?!!awards.weimar:results[i]!=null;
   if(Math.hypot(x-px,z-pz)>90)continue;
   surfaceMaterial=0;
   const P=(u,y,v)=>[x+u,base+y,z+v];
   for(const a of [-1,1]){
     box(x+a*1.67,base-.25,z,.42,3.55,.59,'#5e5263');
     for(const h of [0,.38,2.95])box(x+a*1.67,base+h,z,.59,.22,.71,'#e3bf78');
   }
   const arc=(a,r)=>P(Math.cos(a)*r,3.16+Math.sin(a)*r,0);
   const screen=[P(-1.48,0,0),P(1.48,0,0)];
   for(let j=0;j<=16;j++){
     const a=j*Math.PI/16,b=a+Math.PI/16;screen.push(arc(a,1.49));
     if(j<16)poly([arc(a,1.47),arc(a,1.9),arc(b,1.9),arc(b,1.47)],j%2?'#917875':'#cfb482')
   }
   surfaceMaterial=6;poly(screen,done?'#138b65':'#8446ca');surfaceMaterial=0;
   for(let j=0;j<20;j++){
     const f=(j*.618+hallTime()*.19)%1;
     jewel(x+Math.sin(j*23+f*3)*1.28,base+f*3.35,z+Math.sin(j)*.25,.04,.075,.04,'#fff0bb');
   }
   box(x,base+3.46,z,4.92,.76,.35,'#312440');
   for(const side of [-1,1])ink(x,base+3.86,z+side*.19,done?'Bestanden · '+(s===goldenGate?'1924–29':s===republicGate?'Weimar':timeChapters[i]):s.n,4.65,.53,side,29);
 }
 surfaceMaterial=old;
}
function stageSymbols(x,y,left,top,size){
 for(const s of stageGates()){
   const bound=(v,a)=>Math.min(a+size-11,Math.max(a+11,v)),u=bound(x(s.x),left),v=bound(y(s.z),top)+(x(s.x)>left+size-11||x(s.x)<left+11?(s.i-1)*20:0);
   g.save();g.translate(u,v);
   g.fillStyle=(s===goldenGate?awards.golden:s===republicGate?awards.weimar:results[s.i]!=null)?'#04744e':'#8c38d9';g.strokeStyle='#ffebae';g.lineWidth=2;
   g.beginPath();g.arc(0,0,8,Math.PI,2*Math.PI);g.lineTo(8,8);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();
   g.fillStyle='white';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(s===goldenGate?'II':s===republicGate?'P':s.i+1,0,5);g.restore();
 }
}
function pathMap(left,top,size){
 const row=size/(examList.length+1),mid=left+size/2,bottom=top+size-9;
 g.fillStyle='#192e32';g.fillRect(left,top,size,size);
 g.fillStyle='#897352';g.fillRect(mid-13,top,26,size);
 for(let i=0;i<examList.length;i++){
   const h=bottom-(i+.83)*row;
   g.fillStyle=i<examStep?'#56e5ab':i===examStep?'#ffcd57':'#bab5a8';
   g.fillRect(mid-19,h-2,38,4);g.font='bold 11px sans-serif';g.textAlign='right';g.fillText(i+1,mid-25,h+4);
 }
 const h=bottom-Math.max(0,pz)*row/6;
 g.translate(mid+px*4,h);g.rotate(heading);g.fillStyle='white';g.strokeStyle='#172222';g.beginPath();g.moveTo(0,-8);g.lineTo(6,6);g.lineTo(0,3);g.lineTo(-6,6);g.closePath();g.fill();g.stroke();
}
function drawCompletionFlags(){
 if(hall||introActive||examMode)return;
 const old=surfaceMaterial;surfaceMaterial=0;
 for(const s of interactiveSites()){
   if(s.kind==='animal'||isInformation(s)||!stationFinished(s)||Math.hypot(s.x-px,s.z-pz)>62)continue;
   let dx=1.65,dz=1;
   if(!cave&&!discoveryInside&&!castleInside&&!colosseumInside){
     if(stone){
       if(s===stoneSites[6]||s===stoneSites[7]){dx=3.25;dz=3.48}
       else if(s===mineLesson){dx=-1.85;dz=1.75}
       else if(s===fieldLessons[0]){dx=2.2;dz=-10.1}
       else if(s===forgeLesson){dx=4;dz=-4.2}
       else {dx=2.35;dz=1.85}
     }else if(!s.kind){dx=3.86;dz=s.z>0?-3.55:3.55}
     if(egypt){dx=1.6;dz=-1.9}if(s===medievalDoor||s===colosseumDoor){dx=2.3;dz=-1.25}
   }
   const special=isResearchMarker(s);
   if(s.kind==='discovery-door'){dx=1.68;dz=1.08}
   if(stone&&!cave&&(s===stoneSites[6]||s===stoneSites[7]))dz=4.18;
   const x=s.x+dx,z=s.z+dz,y=terrain(x,z);
   box(x,y-.18,z,.074,2.28,.074,'#674329');
   jewel(x,y+2.12,z,.086,.102,.086,'#f8cb75');
   box(x+.81,y+1.31,z,1.59,.73,.036,special?'#682ba7':'#c31930');
   box(x+.81,y+1.31,z,1.59,.026,.045,'#ffb354');
   for(const side of [-1,1]){
     if(special){
       const point=i=>{
         const a=i*Math.PI/5,r=i%2?.15:.326;
         return [x+.81+r*Math.sin(a),y+1.674+r*Math.cos(a),z+side*.031];
       };
       for(let i=0;i<10;i++)poly([[x+.81,y+1.674,z+side*.031],point(i),point(i+1)],'#ffdf65');
       continue;
     }
     ink(x+.81,y+1.85,z+side*.025,'Aufgabe',1.48,.29,side,15);
     ink(x+.81,y+1.54,z+side*.025,'abgeschlossen',1.52,.26,side,15);
   }
 }
 surfaceMaterial=old;
}

// Short, voluntary return trip. Independent of progress and rewards.
function travelEase(x){
  x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);
}
// The gate is behind the original spawn. Probe the walk in reverse to keep
// the final position and the original direction of play on every map.
function enterWorld549(){
  if(hall||worldFinale||hallMotionReduced)return;
  resetMovement();
  const x=px,z=pz;
  let length=0,angle=0;
  try{
    for(const a of [0,.45,-.45,.9,-.9,1.57,-1.57,Math.PI]){
      const dx=-Math.sin(a),dz=-Math.cos(a);
      px=x;pz=z;
      for(let j=1;j<=20;j++){
        moveTraveler(.15*dx,.15*dz);
        if(Math.hypot(px-x-j*.15*dx,pz-z-j*.15*dz)>.025||Math.abs(terrain(px,pz)-terrain(x,z))>.46)break;
        if(j*.15>length){length=j*.15;angle=a}
      }
      if(length>=3)break;
    }
  }finally{px=x;pz=z}
  const r=worldFinale={entering:true,x,z,angle:angle+Math.PI,forward:angle,length,clock:0};
  document.body.classList.add('returning');
  document.querySelector('#skipTrip').hidden=false;
  last=performance.now();
  arrivalPose549(r);
}
function arrivalPose549(r){
  const t=r.clock,u=Math.min(1,Math.max(0,(t-.67)/1.84));
  const advance=(r.length+.46)*u*u*(2.5-1.5*u)-.46;
  const orbit=travelEase((t-1.43)/2.28),settle=travelEase((t-2.27)/1.44);
  const distance=r.length-advance;
  px=r.x-Math.sin(r.forward)*distance;pz=r.z-Math.cos(r.forward)*distance;
  heading=r.forward*(1-settle);
  walk=advance*3.85;
  gait=Math.min(1,r.length/1.5)*travelEase(u/.16)*(1-travelEase((u-.8)/.2));
  restTime=runBlend=neckTurn=0;
  yaw=(r.forward+Math.PI-.16-.33*travelEase(t/1.6))*(1-orbit);
  cameraDistance=6.9-2.6*travelEase(t/1.65)+4.7*settle;
  cameraPitch=.19-.108*travelEase(t/1.6)+.267*orbit;
}

function startTrip(){
  if(hall||worldFinale)return;
  const gate=portals.find(p=>p.n===eraTitles[era()]);
  const x=px,z=pz;
  let length=0,angle=heading;
  // Probe the same collision boundaries used by the joystick, including interiors.
  try{
    for(const n of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6]){
      const a=heading+n*Math.PI/6,dx=Math.sin(a),dz=Math.cos(a);
      px=x;pz=z;
      for(let j=1;j<=15;j++){
        moveTraveler(.16*dx,.16*dz);
        if(Math.hypot(px-x-j*.16*dx,pz-z-j*.16*dz)>.025||Math.abs(terrain(px,pz)-terrain(x,z))>.43)break;
        if(j*.16>length){length=j*.16;angle=a}
      }
      if(length>=2.4)break;
    }
  }finally{px=x;pz=z}
  const nx=Math.abs(gate.x)>Math.abs(gate.z)?-Math.sign(gate.x):0,nz=nx?0:-Math.sign(gate.z);
  const inward=Math.atan2(nx,nz);
  closePanel(false);
  worldFinale={gate,x,z,angle,length,nx,nz,inward,clock:0,turn:heading,view:yaw,
    oldPitch:cameraPitch,oldDistance:cameraDistance};
  gait=restTime=runBlend=neckTurn=0;
  document.body.classList.add('returning');
  document.querySelector('#skipTrip').hidden=false;
  last=performance.now();
  if(hallMotionReduced)finishTrip();
}
function arriveTrip(r){
  if(!hall)switchWorld(true);
  heading=r.inward;
}
function finishTrip(){
  const r=worldFinale;if(!r)return;
  if(r.entering){
    px=r.x;pz=r.z;yaw=heading=walk=runBlend=0;
  }else{
    arriveTrip(r);
    px=r.gate.x+4*r.nx;pz=r.gate.z+4*r.nz;
    yaw=heading=r.inward;
  }
  gait=restTime=neckTurn=0;resetMovement();resetCamera();
  document.body.classList.remove('returning');
  document.querySelector('#skipTrip').hidden=true;
  worldFinale=null;last=performance.now();lastDraw=false;
}
function travelFrame(now){
  const r=worldFinale,dt=Math.min(.12,Math.max(0,(now-last)/1000));
  last=now;sceneTime+=dt;r.clock+=dt;
  const t=r.clock,lerpAngle=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
  if(r.entering){
    if(t>=3.71)finishTrip();else arrivalPose549(r);
    draw();return
  }
  if(t>=5.95){finishTrip();draw();return}
  if(t<3.36){
    const focus=travelEase(t/.75),step=travelEase((t-2.06)/1.31);
    heading=lerpAngle(r.turn,r.angle,travelEase(t/.49));
    yaw=lerpAngle(r.view,r.angle+.94,focus);
    cameraDistance=r.oldDistance*(1-focus)+(3.22+1.25*travelEase((t-1.18)/.88))*focus;
    cameraPitch=r.oldPitch*(1-focus)+.17*focus;
    px=r.x+Math.sin(r.angle)*step*r.length;pz=r.z+Math.cos(r.angle)*step*r.length;
    gait=Math.min(1,r.length/1.6)*travelEase((t-2.02)/.25);
    walk=step*r.length*4.7;
  }else{
    arriveTrip(r);
    const u=(t-3.36)/2.04,k=Math.min(1,u),dist=-.32+4.32*(k+.75*k*k*(1-k));
    px=r.gate.x+r.nx*dist;pz=r.gate.z+r.nz*dist;
    gait=1-travelEase((u-.77)/.23);walk=dist*4.7;
    const back=travelEase((t-5.20)/.75);
    yaw=heading+(Math.PI-.28)*(1-back);
    cameraPitch=.12+.229*back;
    cameraDistance=6.9-2.1*k+4.2*back;
  }
  draw();
  const flash=travelEase((t-3.02)/.32)*(1-travelEase((t-3.4)/.48));
  if(flash){g.save();g.globalAlpha=flash;g.fillStyle='#edffff';g.fillRect(0,0,W,H);g.restore()}
}
function travelMist(){
  const r=worldFinale,t=r.clock;
  if(hall||(!r.entering&&t<1.17))return;
  const dx=Math.sin(r.angle),dz=Math.cos(r.angle);
  const x=r.x+dx*r.length,z=r.z+dz*r.length,y=terrain(x,z)+.04;
  const P=localFrame(x,z,dx,dz),size=r.entering?travelEase(t/.77)*(1-travelEase((t-1.77)/.79)):travelEase((t-1.39)/.72),spin=3*t;
  const pt=(a,radius,v=0)=>P(Math.cos(a)*radius*size,y+size*(1.26+Math.sin(a)*radius*1.25),v);
  const saved=surfaceMaterial;surfaceMaterial=-1;
  if(!r.entering&&t<1.89){
    const [a,b,c]=r.tip||[-.33,1.21,.70];
    const tip=P(a,terrain(px,pz)+b-(inMarsh()?.14:0),c-r.length),focus=P(0,y+.04,0);
    poly([tip,P(-.07,y+.05,0),P(.07,y+.05,0)],'#a5ffffaa');
    jewel(...focus,.15,.13,.15,'#fffada');
  }
  if(size>.005){
    const ring=(a,b,color)=>{
      for(let i=0;i<48;i++){
        const f=i*Math.PI/24,l=(i+1)*Math.PI/24;
        poly([pt(f,a),pt(l,a),pt(l,b),pt(f,b)],color);
      }
    };
    surfaceMaterial=6;
    poly(Array.from({length:48},(_,i)=>pt(i*Math.PI/24,.99,.04)),'#154e66');surfaceMaterial=-1;
    ring(.95,1.14,'#5affff43');ring(.99,1.015,'#fff3bd');ring(.94,.975,'#acffff');
    for(let j=0;j<6;j++){
      const path=(k,edge)=>{
        const u=k/36,a=j*1.0472+spin+u*5.7+.13*Math.sin(u*11+spin);
        return pt(a,.04+.91*u+edge*.21*Math.sin(Math.PI*u),-.03-.008*j);
      };
      for(let i=0;i<36;i++)poly([path(i,0),path(i+1,0),path(i+1,1),path(i,1)],['#87fffc55','#ddfaff64','#45cddf73'][j%3]);
    }
    for(let j=0;j<46;j++){
      const a=2.4*j+spin*.48,radius=.87+.37*Math.sin(j*71+t*1.6);
      const q=size*(.012+.033*(.5+.5*Math.sin(t*7+j*64)));
      jewel(...pt(a,radius,-.13-.19*Math.sin(j)),q,q*1.6,q,j%3?'#fffbd6':'#9afaff');
    }
    jewel(...pt(0,0,-.14),.12*size,.16*size,.09*size,'#dfffff');
  }
  surfaceMaterial=saved;
}
