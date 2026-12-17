'use strict';
// Visitors are scenery only. A shuffled bag prevents repeated encounters.
let rift=null,riftWait=7,riftBag=[],riftClip=null;
const riftLengths=[6.3,9,6.8,9.5,10,7.8,9.6];
function clearRift(){rift=null;riftWait=6+Math.random()*5}
function nextRift(){
 if(!riftBag.length){
  riftBag=[0,1,2,3,4,5,6];
  for(let i=6;i>0;i--){const j=Math.floor(Math.random()*(i+1));[riftBag[i],riftBag[j]]=[riftBag[j],riftBag[i]]}
 }
 return riftBag.pop();
}
function createRift(id){
 const choices=[];
 for(const [x,z,axis] of [[0,-3.55,0],[0,4.2,0],[0,7.1,0],[0,-7.25,0],[7.3,0,1],[-7.3,0,1]]){
  const gap=axis?Math.abs(x-px):Math.abs(z-pz);
  if(gap<1.6)continue;
  for(const sign of [-1,1]){
   const fx=axis?0:sign,fz=axis?sign:0;
   const lane=localFrame(x,z,fx,fz);
   const [u,v,d]=project(...lane(0,1.4,id===3||id===4?-1.85:0));
   let score=Math.abs(u-W*.50)/W+Math.abs(v-H*.5)/H+Math.abs(d-11)*.035+Math.random()*.17;
   if(d<3)score+=20;
   if(id===6&&Math.abs(z)<5&&axis===0)score+=1;
   if(axis===0&&z>0&&pz<0)score+=.6;
   if(axis===0&&z<0&&pz>0)score+=.6;
   if(z===-3.55&&hallRewardsClaimed.size)score+=1;
   const eye=(px-projectedCamera.d*projectedCamera.sy-x)*fz-(pz-projectedCamera.d*projectedCamera.cy-z)*fx;
   choices.push({x,z,fx,fz,lane,score,slope:eye<0?.46:-.46})
  }
 }
 return {...choices.sort((a,b)=>a.score-b.score)[0],id,t:0,duration:riftLengths[id]};
}
function clipVisitor(points){
 const r=riftClip;
 for(const side of [-1,1]){
  const dist=p=>{const x=p[0]-r.x,z=p[2]-r.z;return 8.6-side*(x*r.fx+z*r.fz)-r.slope*(x*r.fz-z*r.fx)};
  const out=[];let a=points[points.length-1],da=dist(a);
  for(const b of points){
   const db=dist(b);
   if((da<0)!==(db<0)){const k=da/(da-db);out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k])}
   if(db>=0)out.push(b);a=b;da=db;
  }
  if(out.length<3)return [];
  points=out;
 }
 return points;
}
function riftRing(r,side,k){
 if(k<=.01)return;
 const t=r.t,h=r.id===6?4.7:r.id===1?4.2:3.38,w=r.id===6?2.36:1.55;
 const point=(a,b,d=0)=>{
  const u=w*b*k*Math.cos(a);
  return r.lane(u,.04+k*h*(.5+.513*b*Math.sin(a)),side*(8.6-r.slope*u+d));
 };
 const col=['#00bba4','#7294ff','#ed6c36','#00cccc','#d89546','#c45ae2','#57c4ff'][r.id];
 surfaceMaterial=6;
 poly(Array.from({length:36},(_,j)=>point(j*Math.PI/18,1,.04)),shade(col,.52));
 surfaceMaterial=0;
 for(let j=0;j<36;j++){
  const a=j*Math.PI/18,b=a+Math.PI/18;
  for(const [lo,hi,c] of [[.98,1.13,col+'4d'],[.97,1.01,'#fffada'],[.89,.97,col+'ae']])
   poly([point(a,lo),point(b,lo),point(b,hi),point(a,hi)],c);
  if(j%2===0){const p=a+2*t,q=.02+.035*(.5+.5*Math.sin(t*7+a*3));jewel(...point(p,1.1+.12*Math.sin(a*7+t),-.22),q,.067,q,'#ffffcd')}
  const path=(n,e)=>point(n*.17+t*3,n*.026+e,-.05);
  poly([path(j,0),path(j+1,0),path(j+1,.05),path(j,.05)],'#e5fffe63')
 }
}
function guestFrame(r,v,off=0,turn=0,k=1){
 const [x,,z]=r.lane(off,0,v),a=Math.atan2(r.fx,r.fz)+turn;
 const L=localFrame(x,z,Math.sin(a),Math.cos(a));
 return (u,y,w)=>L(u*k,y*k,w*k);
}
function cameoShadow(P,w,l){
 poly(Array.from({length:14},(_,j)=>P(w*Math.cos(j*Math.PI/7),.038,l*Math.sin(j*Math.PI/7))),'#1c142355')
}
function visitorKit(P){
 return [(...args)=>horseVolume(P,...args),(...args)=>localBox(P,...args),(...args)=>horseLink(P,...args)]
}
function swiftVisitor(P,t,look,blue){
 const [V,B,L]=visitorKit(P),skin=blue?'#307381':'#60964c',stripe=blue?'#efab46':'#e0c972',dark=shade(skin,.62);
 const step=t*(blue?14:11),h=1.09+.082*Math.cos(step*2);
 cameoShadow(P,.64,1.46);V(0,h,0,.4,.46,.88,skin);V(0,h-.19,.28,.32,.28,.5,stripe);
 for(let i=0;i<8;i++){
  const q=1-i/9;
  V(.21*Math.sin(t*5-i*.43)*(1-q),h+.08+i*.045,-.6-.206*i,.26*q,.24*q,.34*q,i%3?skin:dark);
 }
 L([0,h,.44],[0,h+.64,.91],.42,skin);
 const head=(u,y,v)=>P(u*Math.cos(look)+v*Math.sin(look),h+.69+y,.87+v*Math.cos(look)-u*Math.sin(look));
 const [A]=visitorKit(head);
 A(0,0,.17,.35,.36,.48,skin);A(0,-.074,.54,.31,.185,.315,skin);A(0,-.236,.49,.262,.064,.31,stripe);
 for(const s of [-1,1]){
  A(.287*s,.075,.29,.089,.105,.114,'#ffec93');A(.354*s,.08,.32,.04,.078,.052,'#161c29');
  A(.16*s,-.035,.787,.032,.03,.044,dark);
  const a=step+(s>0?Math.PI:0),d=Math.sin(a),up=.34*Math.max(0,Math.cos(a));
  const knee=[s*.315,.64+up*.35,.27+d*.31],ankle=[s*.315,.12+up,-.16+d*.56];
  L([s*.26,h,-.1],knee,.27,skin);L(knee,ankle,.136,dark);V(...ankle,.15,.096,.275,stripe);
  L([s*.28,h+.14,.45],[s*.38,h-.08,.77-d*.125],.105,skin);
  V(s*.38,h-.09,.86-d*.125,.079,.087,.155,dark);
 }
 for(let i=0;i<6;i++)V(0,h+.48-.04*i,.44-.235*i,.083,blue?.29:.115,.12,stripe);
}
function crossHen(P,t){
 const [V,B,L]=visitorKit(P),h=.44+.064*Math.sin(t*25);
 cameoShadow(P,.33,.41);V(0,h,0,.33,.33,.43,'#fff3d4');V(0,h+.28,.29,.22,.24,.21,'#fff6dd');
 for(let i=0;i<3;i++)V(0,h+.507,.16+i*.1,.057,.12,.068,'#de2d18');
 V(0,h+.24,.515,.085,.064,.113,'#ffa629');V(0,h+.135,.436,.06,.093,.055,'#e3281a');
 for(const s of [-1,1]){
  V(.157*s,h+.317,.403,.043,.046,.048,'#1c1720');
  L([.18*s,h+.34,.47],[.21*s,h+.415,.33],.042,'#652e23');
  L([s*.21,h,0],[s*.58,h+.22*Math.sin(t*21),-.22],.19,'#ecd19c');
  L([s*.12,h-.14,0],[s*.12,.064+.11*Math.max(0,s*Math.sin(t*20)),s*.23*Math.cos(t*20)],.067,'#ed8828');
  V(s*.09,h+.168,-.37,.1,.2,.13,'#583728');
 }
}
function patrolGuest(P,t){
 const [V,B,L]=visitorKit(P),scan=travelEase((t-2.2)/.4)*travelEase((5.95-t)/.55);
 const h=1.22+.045*Math.cos(t*9)*(1-scan),dark='#222d43',silver='#a7c0cc',lit='#77ffff';
 cameoShadow(P,.69,.68);B(0,h-.26,0,.87,.7,.54,dark);B(0,h-.12,.27,.54,.28,.07,silver);
 for(const s of [-1,1]){
  const d=s*Math.sin(t*6)*(1-scan);
  B(s*.24,.06+.2*Math.abs(d),d*.27,.33,.23,.47,dark);
  L([s*.24,h-.21,0],[s*.24,.28+.19*Math.abs(d),d*.27],.24,silver);
  B(s*.57,h+.1,0,.33,.35,.55,silver);L([s*.56,h+.11,0],[s*.62,h-.36,.25],.21,dark);
  V(s*.62,h-.36,.28,.15,.16,.18,silver);
 }
 // Inert sci-fi prop.
 B(.61,h-.31,.51,.28,.27,.68,dark);B(.61,h-.262,.87,.18,.16,.065,'#e99436');
 const a=scan*1.3*Math.sin((t-2.4)*2.2),F=(x,y,z)=>P(x*Math.cos(a)+z*Math.sin(a),h+y,z*Math.cos(a)-x*Math.sin(a));
 localBox(F,0,.45,0,.65,.46,.58,silver);localBox(F,0,.57,.30,.56,.14,.044,dark);
 localBox(F,0,.614,.33,.46,.055,.05,lit);
 for(let i=0;i<3;i++)B(i*.107-.107,h,.325,.061,.084,.02,lit);
 if(scan>.05){
  const d=4*scan,Y=.64-h+.47*Math.sin(t*3);
  poly([F(0,.63,.36),F(-1.3,Y,d),F(1.3,Y,d)],'#56fff962');
  poly([F(-1.3,Y,d),F(1.3,Y,d),F(1.3,Y+.036,d),F(-1.3,Y+.036,d)],lit);
 }
}
function eraVisitor(P,t,type,stop=0){
 const rider=type===1,guard=type===4,queen=type===5,laurel=type===7;
 const [V,B,L]=visitorKit(P),skin=queen?'#b77748':'#d99b72',gold='#ffd164',white='#ffefd5',red='#a22634',hair='#27202b';
 const a=t*(guard?7:10),f=Math.sin(a)*(1-stop),up=.082*Math.abs(f),suit=rider?'#163457':guard?'#89909c':white;
 const bend=guard?travelEase((t-4.25)/.77)*travelEase((6.37-t)/.8):0;
 const mount=rider?.75+.034*Math.sin(t*11):0;
 const top=1.48+mount+(rider?0:up)-.75*bend,front=.48*bend;
 cameoShadow(P,rider?.57:.42,rider?1.38:.48);
 if(rider){drawHorse(P,t*1.1);B(0,1.36,-.18,.86,.21,.78,red)}
 for(const s of [-1,1]){
  const lift=.255*Math.max(0,s*Math.cos(a))*(1-stop);
  const knee=rider?[s*.46,1.31,.23]:[.16*s,.51+.42*lift-.15*bend,.12+.205*s*f+.22*bend];
  const foot=rider?[s*.49,.88,.13]:[s*.17,.09+lift,s*.35*f];
  L([s*.17,top-.54,0],knee,.198,rider?white:skin);L(knee,foot,.139,rider?hair:skin);
  V(...foot,.114,.09,.18,'#553326');
 }
 if(!rider)B(0,top-(queen?1.16:guard?.78:.93),.065,.66,queen?.68:guard?.29:.43,.49,guard?red:white);
 L([0,top-.54,0],[0,top,front],.58,suit);
 V(0,top-.52,.03,.35,.095,.30,queen?gold:guard?'#6a392a':rider?red:white);
 if(guard||rider)for(let i=0;i<4;i++)V(0,top-i*.113,front*(1-i*.17),.34,.067,.316,guard?'#aab0b9':suit);
 if(laurel)L([-.31,top,.26],[.22,top-.53,.32],.143,red);
 const face=front+.15*bend;
 V(0,top+.276,face,.236,.297,.247,skin);V(0,top+.425,face-.04,.25,.185,.239,hair);
 for(const s of [-1,1]){
  V(.09*s,top+.3,face+.225,.03,.035,.026,hair);
  if(queen){
   V(.235*s,top+.233,face-.041,.112,.376,.216,hair);
   V(.235*s,top+.12,face+.162,.049,.097,.042,gold);
  }
  if(laurel)for(let j=0;j<7;j++)V(s*(.19+.062*Math.sin(j*.5)),top+.461+.03*Math.sin(j),face-.18+.061*j,.074,.084,.055,j%2?'#659532':'#99b738');
 }
 if(queen){
  for(let i=0;i<3;i++)V(0,top-.07+i*.061,front,.39-.045*i,.082,.34-.028*i,i===1?'#13bbbf':gold);
  V(0,top+.423,face,.327,.055,.269,gold);V(0,top+.51,face+.24,.065,.132,.071,'#0eb5b1');
 }
 if(rider){
  V(0,top+.563,0,.535,.136,.248,hair);V(0,top+.644,0,.337,.226,.194,hair);
  V(-.24,top+.671,.176,.073,.071,.043,red);
  for(const s of [-1,1])V(.344*s,top,0,.155,.091,.207,gold);
  for(let i=1;i<5;i++)V(.04,top-i*.091,.317,.033,.036,.033,gold);
 }
 const scratch=guard?travelEase((t-2.34)/.44)*travelEase((3.91-t)/.48):0;
 const drop=guard?travelEase((t-3.23)/.67):0,recover=guard?travelEase((t-5.48)/1.44):0;
 const low=drop*(1-recover);
 const hx=.46*low+.14*Math.sin(Math.PI*recover),hy=(top+.48)*(1-low)+(.20+.09*Math.abs(Math.sin((t-3.9)*10))*travelEase((4.25-t)/.38))*low+.43*Math.sin(Math.PI*recover),hz=face*(1-low)+.87*low;
 if(guard){
  V(hx,hy,hz,.317,.225,.309,'#c6c6b8');V(hx,hy-.058,hz,.361,.056,.355,gold);
  V(hx,hy+.225,hz,.073,.16,.28,red);
 }
 for(const s of [-1,1]){
  let hand=[s*.39,top-.47,front+.18-s*f*.47],elbow=[s*.44,top-.29,front-s*f*.17];
  if(rider){hand=s===1?[.046,top-.25,.35]:[-.25,top-.44,.54];elbow=[s*.48,top-.34,.13]}
  if(guard&&s===1){
   const grip=travelEase((t-4.33)/.72)*travelEase((7.51-t)/.55);
   const target=scratch?[.31,top+.37+.065*Math.sin(t*26),.14]:[hx+.15,hy,hz];
   const p=Math.max(grip,scratch);
   hand=hand.map((v,i)=>v+(target[i]-v)*p);
   elbow=[.45+.23*p,top-.24+.34*scratch+.28*recover*grip,.17+.18*p];
  }
  if(laurel&&s===1){
   const snap=Math.sin(6*t);hand=[.45,top+.28*snap,.56];elbow=[.49,top-.13,.27];
   for(let j=0;j<10;j++){
    const towel=u=>[.45,hand[1]+Math.sin(6*t-3*u)*u*.59,.56+.97*u];
    L(towel(j/10),towel((j+1)/10),.121,j===8?'#4b9fc2':'#fffdf4');
   }
  }
  L([s*.281,top,front],elbow,.174,suit);L(elbow,hand,.133,rider?suit:skin);V(...hand,.094,.1,.093,skin);
 }
}
function drawRift(){
 if(!rift||worldFinale||introActive||hallMotionReduced||!O.hidden)return;
 const r=rift,{id,t,duration:D}=r,back=id===3||id===4;
 const grow=travelEase((D-t)/.62),prev=surfaceMaterial;
 riftRing(r,-1,travelEase(t/.65)*(back?grow:travelEase((D*.59-t)/.8)));
 if(!back)riftRing(r,1,travelEase((t-D*.38)/.69)*grow);
 surfaceMaterial=-1;
 const clip=v=>{riftClip=Math.abs(v)>4.4?r:null};
 try{
  if(back){
   const depart=id===3?5.9:7.45;
   const enter=travelEase((t-.55)/1.98),exit=travelEase((t-depart-.38)/(D-depart-1));
   const v=-10+8.23*enter-8.23*exit;
   const turn=travelEase((t-depart)/.63)*Math.PI;
   const P=guestFrame(r,v,0,turn,1.16);
   clip(v);
   if(id===3)patrolGuest(P,t);
   else eraVisitor(P,t,id,enter*(1-exit));
  }else{
   const span=id===6?32:id===5||id===2?26:23;
   const v=-11.5+span*(t-.6)/(D-1.2);
   clip(v);
   if(id===0||id===2){
    const [x,,z]=r.lane(0,0,v);
    const target=Math.atan2((px-x)*r.fz-(pz-z)*r.fx,(px-x)*r.fx+(pz-z)*r.fz);
    swiftVisitor(guestFrame(r,v,0,0,id===2?.8:1.2),t,id===2?.2:Math.min(1.47,Math.max(-1.47,target))*travelEase((7-Math.abs(v))/4),id===2);
    if(id===2){clip(v-3.15);crossHen(guestFrame(r,v-3.15,.22,0,1.09),t)}
   }else if(id===6){
    ['Rentier','Wollhaarmammut','Wisent','Rentier','Wollnashorn'].forEach((name,i)=>{
     const pos=v-i*2.15;if(Math.abs(pos)>12)return;
     clip(pos);const [x,,z]=r.lane((i%2?.79:-.79),0,pos);
     cameoShadow(guestFrame(r,pos,i%2?.79:-.79),.55,1.13);
     iceAnimal({name,x,z,fx:r.fx,fz:r.fz,step:t*9+i*2},.054*Math.max(0,Math.sin(t*9+i*2)),name==='Wollhaarmammut'?.83:1);
    })
   }else{
    eraVisitor(guestFrame(r,v,0,0,id===1?1.09:1.17),t,id);
    if(id===5){clip(v-3.2);eraVisitor(guestFrame(r,v-3.2,.15,0,1.17),t,7)}
   }
  }
 }finally{riftClip=null;surfaceMaterial=prev}
}
function advanceRift(dt){
 if(!hall||worldFinale||introActive||!O.hidden||document.hidden||hallMotionReduced||!projectedCamera)return;
 if(rift){rift.t+=dt;riftAudioStep(rift);if(rift.t>=rift.duration){rift=null;riftWait=23+Math.random()*30}}
 else if((riftWait-=dt)<=0)rift=createRift(nextRift());
}

// Synthesize a small set of foley cues locally, using the existing iPad audio context.
let effectsOn=true,riftBus,noiseSample;
try{effectsOn=localStorage.getItem('chronos-visitors')!=='off'}catch{}
function setupRiftAudio(){
 const btn=document.querySelector('#riftAudio');
 function label(){
  btn.textContent=effectsOn?'Effekte an':'Effekte aus';
  btn.setAttribute('aria-pressed',String(effectsOn));
 }
 function unlock(){
  if(!effectsOn)return;
  try{
   const c=selectMusic.effectsContext();
   if(!c)return;
   if(!riftBus){riftBus=c.createGain();riftBus.connect(c.destination)}
   if(c.state!=='running')c.resume().catch(()=>{});
  }catch{}
 }
 btn.onclick=()=>{
  effectsOn=!effectsOn;
  try{localStorage.setItem('chronos-visitors',effectsOn?'on':'off')}catch{}
  label();unlock();if(riftBus)riftBus.gain.setTargetAtTime(effectsOn?1:0,riftBus.context.currentTime,.015)
 };
 for(const name of ['pointerup','touchend','keydown'])window.addEventListener(name,unlock,{passive:true,capture:true});
 label();
}
function riftCues(id,d){
 const events=[];
 const cue=(t,type,k=1)=>events.push({t,type,k});
 const line=(from,to,step,type)=>{for(let t=from;t<to;t+=step)cue(t,type,.75+.22*Math.sin(13*t))};
 cue(.06,'open');cue(d-.71,'close');
 if(id!==3&&id!==4){cue(d*.38,'open',.58);cue(d*.59-.71,'close',.5)}
 switch(id){
 case 0:line(1.2,d-.78,.28,'thud');cue(2.66,'growl');break;
 case 1:for(let t=1.6;t<d-1;t+=.59){cue(t,'hoof');cue(t+.132,'hoof',.72);cue(t+.319,'hoof',.89)}cue(3.88,'neigh');break;
 case 2:line(1.3,d-.67,.22,'step');for(const t of [2.26,2.44,2.81,3.54,3.72,4.27,5.25])cue(t,'hen');cue(3.08,'squeak');break;
 case 3:line(1.1,2.54,.46,'metal');line(6.42,8.35,.49,'metal');for(const t of [2.67,4.06,5.4])cue(t,'scan');cue(6,'servo');break;
 case 4:line(1.13,2.63,.43,'step');line(7.98,9.43,.41,'step');line(2.74,3.37,.19,'scratch');cue(3.89,'clang');cue(4.09,'clang',.35);cue(5.88,'metal',.46);cue(6.91,'clang',.25);break;
 case 5:line(1.43,6.51,.32,'step');line(2.18,7.23,.287,'step');for(const t of [2.61,3.66,4.71,5.76])cue(t,'snap',.8);break;
 case 6:line(1.42,8.2,.37,'hoof');line(2.12,8.8,.41,'thud');line(2.7,7.91,.27,'step');cue(4.1,'trumpet');break;
 }
 return events.sort((a,b)=>a.t-b.t);
}
function playRiftSound(bus,type,k,offsetTime=0){
 const c=bus.context,T=c.currentTime+offsetTime;
 function note(hz,end,len,level,wave='sine',offset=0,attack=.009){
  const at=T+offset,a=c.createGain();let source,tail;
  if(wave==='noise'){
   if(!noiseSample||noiseSample.sampleRate!==c.sampleRate){
    noiseSample=c.createBuffer(1,c.sampleRate,c.sampleRate);
    const data=noiseSample.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   }
   source=c.createBufferSource();source.buffer=noiseSample;source.loop=true;
   tail=c.createBiquadFilter();tail.type='bandpass';tail.Q.value=1.7;source.connect(tail);
  }else{source=c.createOscillator();source.type=wave;tail=source}
  tail.frequency.setValueAtTime(hz,at);tail.frequency.exponentialRampToValueAtTime(end,at+len);
  a.gain.setValueAtTime(0,at);a.gain.linearRampToValueAtTime(k*level,at+attack);a.gain.exponentialRampToValueAtTime(.00001,at+len);
  tail.connect(a);a.connect(bus);source.onended=()=>{source.disconnect();tail.disconnect();a.disconnect()};
  source.start(at);source.stop(at+len+.01);
 }
 switch(type){
 case 'open':case 'close':{
  const open=type==='open';note(open?240:1700,open?2200:180,.72,.19,'noise',0,.23);
  for(let i=0;i<3;i++){const f=[220,330,554][i];note(open?f*.67:f,open?f:f*.48,.86,.041,'sine',i*.053,.12)}break}
 case 'step':case 'thud':note(139,53,.19,type==='step'?.046:.135,'triangle');note(720,164,.18,.16,'noise');break;
 case 'hoof':note(428,164,.134,.078,'triangle',0,.002);note(1830,442,.108,.26,'noise');note(168,72,.19,.085);break;
 case 'steppeWind':note(230,580,5.4,.15,'noise',0,2.4);note(420,135,4.7,.12,'noise',1.8,1.5);break;
 case 'wolf':note(353,527,.74,.071,'sine',0,.52);note(515,326,2.34,.082,'sine',.48,.27);note(1030,660,1.96,.016,'triangle',.49,.31);break;
 case 'elk':note(154,98,1.5,.12,'triangle',0,.31);note(310,192,1.14,.074,'triangle',.08,.29);note(370,140,1.4,.094,'noise',.07,.2);break;
 case 'growl':note(223,67,.87,.09,'sawtooth',0,.15);note(530,113,.91,.27,'noise',0,.15);break;
 case 'neigh':case 'trumpet':for(let i=0;i<7;i++){const f=type==='neigh'?638-i*46:291+i*19;note(f,f*.81,.24,.051,'triangle',i*.092,.04);note(f*2,f,.195,.103,'noise',i*.092,.04)}break;
 case 'squeak':note(482,1150,.31,.043,'triangle');break;
 case 'hen':note(780,392,.16,.069,'triangle');note(1430,720,.125,.11,'noise');note(557,770,.078,.046,'triangle',.083);break;
 case 'servo':note(97,397,.52,.057,'triangle');note(490,1220,.38,.106,'noise');break;
 case 'scan':note(550,1540,.49,.032,'sine',0,.08);note(1610,860,.32,.024,'sine',.26);note(1150,1150,.125,.042,'sine',.6);break;
 case 'scratch':note(3100,830,.146,.119,'noise');break;
 case 'snap':note(425,4250,.186,.23,'noise',0,.116);note(3860,281,.098,.28,'noise',.128,.002);break;
 case 'clang':case 'metal':note(160,63,.22,.11,'triangle');note(2400,480,.11,.21,'noise');
 for(const f of [526,819,1448,2317])note(f,f*.994,type==='clang'?.8:.25,.047,'sine',0,.003);break;
 }
}
function riftAudioStep(r){
 if(!effectsOn||!riftBus||riftBus.context.state!=='running')return;
 if(!r.cues)r.cues=riftCues(r.id,r.duration);
 while(r.cues.length&&r.cues[0].t<=r.t){
  const q=r.cues.shift();
  if(r.t-q.t<.18)playRiftSound(riftBus,q.type,q.k);
 }
}
