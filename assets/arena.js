'use strict';

const arena={x:29,z:-20,halfStraight:10.4,radius:8.6};
function arenaPass(x,z){
  const u=x-arena.x,v=z-arena.z;
  return Math.hypot(Math.max(0,Math.abs(u)-arena.halfStraight),v)>10.55 ||
    (v>7.90 && Math.abs(u)<2.05);
}

function drawCircus(){
  const {x,z,halfStraight:l,radius:r}=arena;
  if(Math.hypot(x-px,z-pz)>78)return;
  poly([[x-l,.038,z-r],[x+l,.038,z-r],[x+l,.038,z+r],[x-l,.038,z+r]],'#c5a475',1);
  for(const end of [-1,1])for(let i=0;i<12;i++){
    const a=-Math.PI*.5+i*Math.PI/12,b=a+Math.PI/12;
    const edge=(angle,rad,y)=>[x+end*(l+Math.cos(angle)*rad),y,z+Math.sin(angle)*rad];
    poly([[x+end*l,.038,z],edge(a,r,.038),edge(b,r,.038)],'#c5a475',1);
    for(let k=0;k<4;k++){
      const inner=r+k*.49,outer=inner+.49,y=.48*(k+1);
      poly([edge(a,inner,y),edge(b,inner,y),edge(b,outer,y),edge(a,outer,y)],shade('#d0b98e',1-k*.049));
      poly([edge(a,inner,y-.48),edge(b,inner,y-.48),edge(b,inner,y),edge(a,inner,y)],'#a89070');
    }
  }
  for(const side of [-1,1])for(let i=-5;i<5;i++){
    if(side===1&&(i===-1||i===0))continue;
    for(let k=0;k<5;k++)box(x+(i+.5)*l/5,k*.36,z+side*(r+.18+k*.38),l/5+.02,.39,.45,'#cab38c');
    if(i%2===0)box(x+(i+.52)*l/5,1.81,z+side*(r+1.67),.36,.63,.36,'#aa8d68');
  }
  box(x,0,z,2*l*.80,.60,.88,'#b49563');
  box(x,.60,z,2*l*.81,.095,1.03,'#e1c396');
  for(const side of [-1,1]){
    const u=x+side*l*.80;
    box(u,0,z,.79,.87,.79,'#ad8452');
    jewel(u,1.08,z,.27,.39,.27,'#cdac73');
  }
  box(x,.66,z,.71,.24,.63,'#94724a');
  jewel(x,1.53,z,.35,.80,.35,'#c7a781');
  for(let i=0;i<5;i++){
    const stallZ=z+(i-2)*1.36;
    box(x-17.5,0,stallZ,.25,1.62,1.08,'#9b7955');
    box(x-17.28,1.61,stallZ,.79,.21,1.15,'#cbac7c');
  }
  box(x,.86,z+7.92,4.0,.13,.17,'#987142');
  for(const u of [-1.87,0,1.87])box(x+u,0,z+7.92,.17,.98,.17,'#825a36');
  drawArenaRace();
}

function racePose(distance,lane){
  const l=arena.halfStraight,r=3.45+lane*1.72;
  const straight=2*l,curve=Math.PI*r,lap=2*(straight+curve);
  let d=((distance%lap)+lap)%lap;
  const {x,z}=arena;
  if(d<straight)return {x:x-l+d,z:z+r,fx:1,fz:0};
  d-=straight;
  if(d<curve){
    const t=d/r;
    return {x:x+l+Math.sin(t)*r,z:z+Math.cos(t)*r,fx:Math.cos(t),fz:-Math.sin(t)};
  }
  d-=curve;
  if(d<straight)return {x:x+l-d,z:z-r,fx:-1,fz:0};
  const t=(d-straight)/r;
  return {x:x-l-Math.sin(t)*r,z:z-Math.cos(t)*r,fx:-Math.cos(t),fz:Math.sin(t)};
}

function drawArenaRace(){
  surfaceMaterial=-1;
  for(let lane=0;lane<2;lane++){
    const t=hallMotionReduced?0:sceneTime;
    const travel=t*(lane?4.4:3.85)+lane*13;
    const c=racePose(travel,lane), frame=localFrame(c.x,c.z,c.fx,c.fz);
    const paint=lane?'#426f57':'#9b493c';
    const b=(...args)=>localBox(frame,...args);
    shadow(c.x,c.z,1.8,1.5,.38);
    b(0,.61,-.17,1.26,.15,1.03,'#916843');
    b(0,.76,.34,1.27,.50,.15,paint);
    b(0,1.20,.41,1.29,.073,.11,'#e1ba76');
    for(const k of [-1,1]){
      b(k*.57,.76,-.07,.10,.39,.69,paint);
      wagonWheel(frame,k*.72,-.16,travel,0);
      const horse=racePose(travel+2.36,lane);
      const team=localFrame(horse.x,horse.z,horse.fx,horse.fz);
      const point=(u,y,v)=>team(u+k*.47,y+.044,v);
      drawHorse(point,travel+k*.11);
      const A=frame(k*.33,1.43,.30),B=point(k*.08,1.64,.80);
      poly([A,B,[B[0],B[1]-.035,B[2]],[A[0],A[1]-.035,A[2]]],'#6b4d35');
      const pole=point(0,1.20,.12),tow=frame(k*.25,.74,.39);
      poly([tow,pole,[pole[0],pole[1]-.07,pole[2]],[tow[0],tow[1]-.07,tow[2]]],'#8b6545');
    }
    b(0,.76,-.23,.41,.60,.29,'#7f5a43');
    horseVolume(frame,0,1.42,-.19,.25,.32,.18,paint);
    npcFace(frame,1.78,-.17,'#b88d6b','#65584d');
    for(const k of [-1,1])horseLink(frame,[k*.23,1.59,-.18],[k*.32,1.44,.32],.12,'#b38763');
  }
  surfaceMaterial=0;
}

function npcFace(frame,y,z,skin,hair){
  const v=(...args)=>horseVolume(frame,...args);
  const b=(...args)=>localBox(frame,...args);
  v(0,y+.105,z,.181,.227,.177,skin);
  v(0,y+.242,z-.055,.187,.117,.17,hair);
  for(const side of [-1,1]){
    v(side*.168,y+.089,z,.033,.052,.045,skin);
    b(side*.069,y+.126,z+.172,.047,.020,.025,'#40352d');
    b(side*.065,y+.161,z+.167,.070,.015,.022,shade(hair,.84));
  }
  v(0,y+.101,z+.171,.043,.057,.046,shade(skin,1.10));
  b(0,y+.032,z+.159,.076,.013,.028,'#754e42');
}

function drawCaesar(site){
  const p=localFrame(site.x,site.z,0,1),b=(...args)=>localBox(p,...args);
  surfaceMaterial=-1;
  shadow(site.x,site.z,.85,.67);
  for(const side of [-1,1]){
    b(side*.136,.02,.08,.19,.16,.37,'#704d35');
    b(side*.133,.15,0,.15,.47,.18,'#bc9270');
  }
  horseVolume(p,0,1.06,0,.39,.67,.29,'#e4d7bb');
  for(let i=0;i<5;i++){
    const u=-.27+i*.125;
    horseLink(p,[u,.54,.16],[u*.64,1.43,.24],.064,i%2?'#d7c6a9':'#f0e2c6');
  }
  horseLink(p,[-.29,1.57,.14],[.25,.78,.26],.16,'#7f4e62');
  horseLink(p,[.34,1.34,.04],[.43,.97,.25],.13,'#bb8e6d');
  jewel(site.x+.44,1.03,site.z+.26,.069,.17,.079,'#e8d4a9');
  npcFace(p,1.63,.02,'#c29a78','#81756a');
  surfaceMaterial=0;
}
