'use strict';

const railZ=54;
const trainStart=-145, stationStop=-49, trainEnd=315;
const approachSpeed=7.2*.60, topSpeed=7.7*.60;
const brakeTime=4, dwellTime=7, accelerationTime=8;
const brakeStart=stationStop-approachSpeed*brakeTime/2;
const cruiseTime=(brakeStart-trainStart)/approachSpeed;
const brakeEnd=cruiseTime+brakeTime;
const departure=brakeEnd+dwellTime;
const accelerationEnd=departure+accelerationTime;
const accelerationDistance=topSpeed*accelerationTime/2;
const trainTripEnd=accelerationEnd+(trainEnd-stationStop-accelerationDistance)/topSpeed;
const trainCycle=trainTripEnd+5;
let trainTime=0;

function updateWeimarTrain(dt){
  const next=(trainTime+dt)%trainCycle;
  if(weimarTrainPass(px,pz,trainX(next)))trainTime=next;
}
function trainX(t=trainTime){
  // Integral of smoothstep: speed joins smoothly to cruise or a full stop.
  const rampDistance=fraction=>fraction**3*(1-fraction/2);
  if(t<cruiseTime)return trainStart+approachSpeed*t;
  if(t<brakeEnd){
    const u=(t-cruiseTime)/brakeTime;
    return brakeStart+approachSpeed*brakeTime*(u-rampDistance(u));
  }
  if(t<departure)return stationStop;
  if(t<accelerationEnd)return stationStop+topSpeed*accelerationTime*rampDistance((t-departure)/accelerationTime);
  return Math.min(trainEnd,stationStop+accelerationDistance+topSpeed*(t-accelerationEnd));
}
const trainCoachInfo={n:'Personenwagen · Heimkehr 1918',height:3.85,kind:'world-info',z:railZ,
  text:'Nach dem Waffenstillstand 1918 kehrten viele Soldaten zurück. Die Eisenbahn brachte Menschen in ihre Heimatregionen. Für viele begann dort eine schwierige Suche nach Arbeit und Wohnung. Dieser Zug ist ein Modell eines Personenzugs um 1920.'};
const trainEngineInfo={n:'Dampflokomotive · Zusatzwissen',height:4.65,kind:'world-info',z:railZ,
  text:'Kohle erhitzte Wasser im Kessel. Der entstehende Dampf bewegte Kolben. Treibstangen übertrugen diese Bewegung auf die Räder. Kohle und Wasser führte der Tender hinter der Lok mit.'};

function weimarTrainSites(){
  const x=trainX();
  trainCoachInfo.x=x-9.4;
  trainEngineInfo.x=x;
  return [trainCoachInfo,trainEngineInfo].filter(site=>Math.abs(site.x)<79);
}

function weimarTrainPass(x,z,front=trainX()){
  return Math.abs(z-railZ)>1.48||x>front+3.68||x<front-30.2;
}

function drawWeimarRailway(){
  steelBridge();
  surfaceMaterial=3;
  for(let k=-120;k<=280;k+=40)box(k,.026,railZ,40,.13,2.95,'#716662');
  for(let x=Math.max(-130,Math.floor(px-112));x<Math.min(300,px+112);x+=.82){
    box(x,.15,railZ,.25,.08,2.34,'#70513c');
  }
  for(const z of [railZ-.77,railZ+.77])for(let k=-120;k<=280;k+=40)box(k,.22,z,40,.07,.08,'#a5a1a0');
  box(-56,.00,railZ-1.95,14,.32,1.35,'#ad9c84');
  for(const u of [-5,0,5]){
    box(-56+u,.32,railZ-2.45,.13,2.71,.13,'#685341');
    box(-56+u,.32,railZ-1.58,.13,2.71,.13,'#685341');
  }
  box(-56,3.01,railZ-2,14,.13,1.48,'#65766b');
  surfaceMaterial=-1;
  const x=trainX();
  if(Math.abs(x-px)>137){surfaceMaterial=0;return;}
  const loco=localFrame(x,railZ,1,0);
  const b=(...args)=>localBox(loco,...args);
  b(0,.73,0,1.88,.32,6.1,'#343c39');
  horseVolume(loco,0,1.62,.65,.79,.80,2.72,'#354845');
  b(0,1.10,-1.91,1.87,1.89,1.74,'#39554f');
  b(0,2.98,-1.87,2.03,.15,1.98,'#292f2f');
  b(0,1.03,3.10,1.98,.24,.21,'#8e4438');
  b(0,2.22,1.96,.38,.80,.41,'#333634');
  b(0,3.00,1.96,.53,.17,.48,'#323934');
  for(const side of [-1,1]){
    b(side*.945,2.23,-1.89,.045,.51,.55,'#789b9a');
    for(const axle of [-1.45,-.04,1.40,2.46]){
      wagonWheel(loco,side*.88,axle,x,0);
    }
    const lift=.12*Math.sin(x/.48);
    b(side*1.03,.49+lift,.18,.09,.10,3.02,'#a58c77');
  }
  for(let i=0;i<5;i++){
    const t=(sceneTime*.53+i*.18)%1,r=.14+t*.49;
    jewel(x+2.01-t*2.6,3.18+t*2.35,railZ+t*.39,r,r*.79,r,'#c4bfafb0');
  }
  b(0,.64,-4.55,1.88,.78,2.54,'#3f4941');
  b(0,1.42,-4.55,1.70,.29,2.22,'#363534');
  for(let i=0;i<3;i++){
    const wx=x-9.4-i*8.15,w=localFrame(wx,railZ,1,0);
    const color=i%2?'#735443':'#545f49';
    localBox(w,0,.66,0,2.00,1.91,7.85,color);
    localBox(w,0,2.55,0,2.10,.19,7.95,'#5e5a50');
    for(const side of [-1,1]){
      localBox(w,side*1.02,1.04,0,.026,.072,7.48,'#b69c6b');
      for(let j=0;j<7;j++){
        const vz=(j-3)*.95;
        localBox(w,side*1.014,1.71,vz,.049,.52,.65,'#c0ab82');
        localBox(w,side*1.043,1.77,vz,.028,.40,.52,'#829897');
      }
      for(const axle of [-2.64,-1.84,1.84,2.64])wagonWheel(w,side*.83,axle,x,0);
      localBox(w,side*.88,.71,-3.65,.23,.17,.72,'#6d6354');
    }
    localBox(w,0,.71,4.0,.22,.21,.56,'#493f35');
  }
  surfaceMaterial=0;
}
