'use strict';

const hallRewardsClaimed=new Set();
let worldFinale=null;

function worldStations(key){
  return ({stone:stoneSites,rome:romanSites,medieval:medievalSites,weimar:weimarSites}[key]||[])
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
  for(const key of Object.keys(eraTitles)){
    if(awards[key]||(Array.isArray(saved?.claimed)&&saved.claimed.includes(key)))hallRewardsClaimed.add(key);
  }
}
function examHint(){
  if(hall||examMode||!fixedStationsComplete(era()))return '';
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
function drawCompletionFlags(){
  if(hall||introActive||examMode)return;
  for(const s of interactiveSites()){
    if(s.kind==='animal'||isInformation(s)||!stationFinished(s))continue;
    const [x,y,z]=markerPosition(s);
    const [u,v,d]=project(x,y,z);
    if(d<1||d>78||u<-120||u>W+120||v<-90||v>H+80)continue;
    const k=Math.max(.24,Math.min(1,F/(48*d)));
    g.save();g.translate(u,v);g.scale(k,k);
    g.strokeStyle='#422a20';g.lineWidth=5;g.beginPath();g.moveTo(0,39);g.lineTo(0,-29);g.stroke();
    g.strokeStyle='#efc883';g.lineWidth=2;g.stroke();
    g.fillStyle='#ffdc90';g.beginPath();g.arc(0,-29,3.8,0,Math.PI*2);g.fill();
    const wave=hallMotionReduced?0:Math.sin(sceneTime*2+x)*2;
    const red=g.createLinearGradient(2,0,108,0);
    red.addColorStop(0,'#a00f21');red.addColorStop(.4,'#db1e32');red.addColorStop(1,'#a00b22');
    g.fillStyle=red;g.strokeStyle='#ffe2a6';g.lineWidth=1.3;
    g.beginPath();g.moveTo(2,-24);g.bezierCurveTo(41,-30,65,-19,109,-24+wave);
    g.lineTo(109,16+wave);g.bezierCurveTo(65,21,41,12,2,16);g.closePath();g.fill();g.stroke();
    g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold 14px sans-serif';
    g.fillText('Aufgabe',55,-12);g.fillText('abgeschlossen',55,4,99);g.restore();
  }
}

// Short, voluntary return trip. Independent of progress and rewards.
function travelEase(x){
  x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);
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
  arriveTrip(r);
  px=r.gate.x+4*r.nx;pz=r.gate.z+4*r.nz;
  yaw=heading=r.inward;gait=restTime=neckTurn=0;resetMovement();resetCamera();
  document.body.classList.remove('returning');
  document.querySelector('#skipTrip').hidden=true;
  worldFinale=null;last=performance.now();lastDraw=false;
}
function travelFrame(now){
  const r=worldFinale,dt=Math.min(.12,Math.max(0,(now-last)/1000));
  last=now;sceneTime+=dt;r.clock+=dt;
  const t=r.clock,lerpAngle=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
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
  if(hall||t<1.17)return;
  const dx=Math.sin(r.angle),dz=Math.cos(r.angle);
  const x=r.x+dx*r.length,z=r.z+dz*r.length,y=terrain(x,z)+.04;
  const P=localFrame(x,z,dx,dz),size=travelEase((t-1.39)/.72),spin=3*t;
  const pt=(a,radius,v=0)=>P(Math.cos(a)*radius*size,y+size*(1.26+Math.sin(a)*radius*1.25),v);
  const saved=surfaceMaterial;surfaceMaterial=-1;
  if(t<1.89){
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
