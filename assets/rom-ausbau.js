'use strict';

const colosseum={x:22,z:24,rx:13,rz:10.4};
let colosseumInside=false,showEntranceTime=0;
const colosseumDoor={n:'Kolosseum betreten',kind:'amphitheatre-door',x:22,z:12.3,height:2.5};
const colosseumExit={n:'Ausgang zum Stadtplatz',kind:'amphitheatre-exit',x:0,z:-14.9,height:2.15};
const colosseumLesson={
  n:'Kolosseum',x:0,z:-9.75,height:2.6,marker:[-2.6,0,2.4],year:'Eröffnung 80 n. Chr.',
  text:'Das Kolosseum war ein ovales Amphitheater. Die Zuschauer saßen rings um die Arena. Hier fanden Gladiatorenspiele und Tierhetzen statt. Körperliche Gewalt gehörte im antiken Rom zur öffentlichen Unterhaltung.',
  q:'Wie konnten viele Zuschauer die Arena sehen?',a:['Von ansteigenden Sitzreihen ringsum','Von einem einzigen ebenerdigen Platz','Von einer Bühne nebenan'],correct:0,
  extra:['Im Spiel siehst du einen nachgestellten Einzug und eine kurze Schauvorführung. Wachposten und Zuschauer machen sichtbar, wer wo stand oder saß.',
    '<p>Beobachte außerdem die Sitzreihen und suche den nachgebauten Bühnenaufzug.</p>',
    ['Erkläre, wozu das Kolosseum diente.','Beschreibe zwei Merkmale, an denen du erkennst, dass die Arena für ein großes Publikum gebaut wurde.']]
};
const thermaeLesson={
  n:'Therme',x:13,z:45.8,height:2.15,year:'Römische Kaiserzeit',
  text:'Eine Therme war ein öffentliches Badehaus. Es gab Räume mit kaltem, warmem und heißem Wasser. Ein Ofen erwärmte Luft unter Teilen des Fußbodens.',
  q:'Wozu dienten die kleinen Pfeiler unter dem Boden?',a:['Sie ließen Platz für heiße Luft','Sie hielten die Türen offen','Sie fingen Regenwasser auf'],correct:0,
  extra:['Viele Gäste kamen auch zum Reden, zur Körperpflege und zum Sport. Der Schnitt im Modell zeigt Pfeiler und Bodenplatten.',
    '<p>Vergleiche das Becken mit dem Bereich der Fußbodenheizung.</p>',
    ['Erkläre in zwei Sätzen, wie der Boden warm wurde.','Nenne zwei Dinge, die Menschen außer Baden in einer Therme tun konnten.']]
};
const colosseumLift={n:'Bühnenaufzug',kind:'world-info',x:-8.4,z:-7.9,height:1.75,
  text:'Unter der Arena verliefen Gänge. Mit Aufzügen konnten Arbeiter Kulissen und Tiere bis zum Boden der Arena anheben. Die Holzkonstruktion hier zeigt das Prinzip in verkleinerter Form.'};
const colosseumLamp={n:'Öllämpchen auf dem Rang',kind:'world-info',x:8.9,z:-8.3,height:1.6,
  text:'Eine kleine Tonlampe spendete Licht. Sie hatte eine Öffnung für das Öl und einen Schnabel für den Docht. Solche Lampen fand man an vielen Orten im Römischen Reich.'};
const colosseumInteriorSites=[colosseumExit,colosseumLesson,colosseumLift,colosseumLamp];
const romanFinds=[
  {n:'Wasserverteiler am Aquädukt',kind:'world-info',x:-54,z:-24,height:2.1,text:'In einem Verteilerbecken sammelte sich das Wasser. Von hier führten Leitungen zu Brunnen, Bädern und weiteren Abnehmern. Diese Anlage veranschaulicht das Prinzip.'},
  {n:'Amphoren am Straßenrand',kind:'world-info',x:-9,z:33,height:1.75,text:'Amphoren waren hohe Tongefäße mit zwei Henkeln. Darin transportierte man etwa Olivenöl oder Wein.'},
  {n:'Römischer Meilenstein',kind:'world-info',x:5,z:36,height:2.35,text:'Meilensteine zeigten Entfernungen an. Manchmal nannten Inschriften auch den Kaiser, unter dem eine Straße gebaut oder ausgebessert wurde.'},
  {n:'Waren am Limes',kind:'world-info',x:54,z:-45.4,height:1.75,text:'Am Limes gingen Menschen und Waren über die Grenze. An kontrollierten Übergängen konnten Händler zum Beispiel Keramik, Glas, Metallwaren, Felle oder Vieh tauschen oder verkaufen.'}
];

const colosseumStarted=()=>sceneTime-showEntranceTime;
function enterColosseum(){
  colosseumInside=true;drawColosseumInside.lastBeat=-1;showEntranceTime=sceneTime;
  px=0;pz=-10.7;yaw=heading=walk=gait=0;
  resetCamera();cameraPitch=.15;cameraDistance=5.5;closePanel();
}
function leaveColosseum(){
  colosseumInside=false;
  px=22;pz=10.4;yaw=heading=Math.PI;
  resetCamera();cameraDistance=5.5;closePanel();
}
function colosseumInteriorPass(x,z){
  return (x/16.8)**2+(z/15.5)**2<1&&(x/10.5)**2+(z/7.9)**2>1;
}

const romanTown=[
  [-34,10,5.1,4.7,4.9],[-59,32,4.9,4.4,6.2],[-60,49,4.1,5.0,6.7],[-53,49,6.6,5.3,5.3],
  [-26,50,5.6,4.6,4.7],[-10,52,5.7,4.9,6.0],[-20,54,5.5,4.7,5.3],
  [-3,54,5.0,5.2,5.5],[24,56,5.5,4.7,5.4],[32,56,6.3,5.2,4.8],
  [40,4,6.4,4.9,5.8],[34,-4,4.8,4.9,5.0],[-43,-16,5.9,4.6,5.8],
  [-26,-15,6.2,4.9,4.9],[-19,-23,5.2,4.6,5.3],[-35,-26,4.8,4.6,5.5]];
function romanExpansionPass(x,z){
  if(Math.abs(x-42)<1.36&&Math.abs(z-34)<.69)return false;
  const u=x-colosseum.x,v=z-colosseum.z;
  if((u/13.6)**2+(v/10.9)**2<1)return false;
  if(x>4.6&&x<21.4&&z>48&&z<57)return false;
  if(x>-59.2&&x<-53.2&&z>-30.45&&z<-25.15)return false;
  if(Math.abs(z+54)<.69&&x>30.6&&x<64.45&&Math.abs(x-48)>2.35)return false;
  if(Math.abs(z+55.6)<1.76&&(Math.abs(x-36)<1.81||Math.abs(x-60)<1.81))return false;
  if(Math.abs(z+45.7)<1.32&&Math.abs(x-54)<1.46)return false;
  if(romePosts.some(([a,b])=>Math.hypot(x-a,z-b)<.46))return false;
  if(romanPeople().some(person=>Math.hypot(person.x-x,person.z-z)<.63&&
       Math.hypot(person.x-px,person.z-pz)>=.63))return false;
  return !romanTown.some(([a,b,w,d])=>Math.abs(x-a)<w/2+.24&&Math.abs(z-b)<d/2+.24);
}

function drawColosseumExterior(){
  const {x,z,rx,rz}=colosseum;
  const n=20,at=(a,y,r=1)=>[x+Math.cos(a)*rx*r,y,z+Math.sin(a)*rz*r];
  for(let i=0;i<n;i++){
    const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n,m=(a+b)/2;
    const pier=at(a,0);
    surfaceMaterial=1;
    box(pier[0],0,pier[2],.80,9.2,.87,'#bba68a');
    for(let row=0;row<3;row++){
      const y=row*2.83;
      for(let j=0;j<6;j++){
        const u=a+(b-a)*j/6,v=a+(b-a)*(j+1)/6;
        const arc=q=>y+1.29+.79*Math.sin(Math.PI*(q-a)/(b-a));
        poly([at(u,arc(u)),at(v,arc(v)),at(v,y+2.8),at(u,y+2.8)],shade('#c9b797',.91+j%3*.045));
        poly([at(u,arc(u)),at(v,arc(v)),at(v,arc(v),.96),at(u,arc(u),.96)],'#93836d');
      }
      poly([at(a,y+2.69,1.017),at(b,y+2.69,1.017),at(b,y+2.83,1.017),at(a,y+2.83,1.017)],'#e0cba6');
      if(row&&i%2===0){const p=at(m,y,1.01);box(p[0],y,p[2],.22,.55,.23,'#c7af86');}
      // Recessed gallery, fabric and silhouetted groups visible through the arches.
      surfaceMaterial=-1;
      const panel=(l,h,c,d=.80)=>poly([at(a,y+l,d),at(b,y+l,d),at(b,y+h,d),at(a,y+h,d)],c);
      panel(-.1,2.86,'#493531');panel(0,.52,'#806045',.84);
      panel(.43,.5,'#c7a77b',.85);
      if((i+row)%3===0){panel(1.81,2.48,'#983f2c',.85);panel(1.79,1.85,'#dca95e',.86)}
      for(let j=0;j<3;j++){
       const k=i*7+j*3+row*11,t=a+(b-a)*(.22+j*.27),H=y+.91+.1*Math.sin(k);
       const patch=(h,w,lo,c)=>poly([at(t-w,lo,.885),at(t+w,lo,.885),at(t+w,h,.885),at(t-w,h,.885)],c);
       patch(H,.029,y+.27,['#d5af79','#984637','#7a8171','#bd9067','#d6c3a2'][k%5]);
       patch(H+.28,.014,H,'#be885c');patch(H+.34,.016,H+.24,'#372928');
      }
      surfaceMaterial=1;
    }
    poly([at(a,8.48),at(b,8.48),at(b,10.05),at(a,10.05)],'#c0ad8e');
    poly([at(a,9.98,1.018),at(b,9.98,1.018),at(b,10.17,1.018),at(a,10.17,1.018)],'#e0cba6');
  }
  surfaceMaterial=0;
  box(x,0,z-11.45,3.8,.14,2.5,'#aa987a');
}

function drawColosseumInside(){
 const time=hallMotionReduced?8:colosseumStarted()%24;
 if(!hallMotionReduced&&effectsOn&&riftBus&&riftBus.context.state==='running'){
   const beat=Math.floor((time-6)*.86/Math.PI);
   if(time>6&&time<19&&beat%2===0&&drawColosseumInside.lastBeat!==beat){
    drawColosseumInside.lastBeat=beat;
    playRiftSound(riftBus,'metal',.32);
   }
 }
 const forward=(x,z)=>(x-px)*Math.sin(yaw)+(z-pz)*Math.cos(yaw)+projectedCamera.d;
 const count=40,arc=Math.PI*2/count;
 const edge=(i,r,h)=>[Math.cos(i*arc)*r*1.24,h,Math.sin(i*arc)*r];
 const strip=(a,b,r,y,s,h,c)=>poly([edge(a,r,y),edge(b,r,y),edge(b,s,h),edge(a,s,h)],c);
 const crowd=['#e8c99c','#bb6642','#8c4943','#e5d6b7','#466865','#85708b','#d39950','#9f8961'];
 const stir=Math.max(0,Math.sin((time-6)*.86))*(time>6&&time<19?1:0);
 surfaceMaterial=1;
 for(let i=0;i<count;i++){
  const a=i-.5,b=i+.5,[x,,z]=edge(i,17,0),aisle=i%5===0;
  surfaceMaterial=0;strip(a,b,0,0,8.2,0,i%3?'#d5af77':'#d2aa70');
  surfaceMaterial=1;strip(a,b,8.2,0,16.2,0,i%2?'#cfb38a':'#d5b993');
  strip(a,b,8.2,0,8.2,.53,'#a16a49');strip(a,b,8.2,.53,8.46,.53,'#f1dfb8');
  strip(a,b,8.46,0,8.46,.53,'#895137');
  if(forward(x,z)<-3)continue;
  if(aisle)strip(a,b,16.02,0,16.02,3.54,'#926f54');
  strip(a,b,16,0,16,1.35,'#9b5744');
  strip(a,b,16,1.35,16.36,1.35,'#f0d7ae');
  if(aisle){
   strip(i-.29,i+.29,15.95,0,15.95,2.77,'#392c26');
   for(const s of [-1,1])box(...edge(i+s*.31,15.91,0),.32,2.86,.34,'#ebd4ab');
   strip(i-.33,i+.33,15.84,2.72,15.84,2.98,'#ebd4ab');
  }
  for(let j=0;j<10;j++){
   const r=16+j*.74,h=1.36+j*.53;
   if(aisle&&j<4)continue;
   strip(a,b,r,h-.54,r,h,aisle?'#927455':j===4?'#a04837':'#b89c7c');
   strip(a,b,r,h,r+.74,h,aisle?'#b39270':j<3?'#fff0cf':'#e2cbab');
  }
  strip(a,b,23.4,6.1,23.4,11.4,i%2?'#c9ac85':'#d5b994');
  strip(a,b,23.3,10.93,23.3,11.21,'#904636');
  strip(a,b,23.3,11.23,22.94,11.5,'#ffebc4');
  strip(i-.37,i+.37,23.18,6.4,23.18,8.8,'#513c34');
  for(let j=0;j<8;j++){
   const p=(k,r)=>edge(i+.37*r*Math.cos(k*Math.PI/8),23.17,8.78+1.54*r*Math.sin(k*Math.PI/8));
   poly([p(j,1),p(j+1,1),p(0,0)],'#513c34');
   poly([p(j,1),p(j+1,1),p(j+1,1.2),p(j,1.2)],j%2?'#ecd6b6':'#fae6c6');
  }
  box(...edge(a,23,6.25),.39,4.55,.39,'#eed6b1');
  box(...edge(a,23,10.52),.68,.34,.68,'#ffe8bd');
  if(i%2===0)box(...edge(a,23,11),.18,3,.18,'#805734');
  if(i%10<8){
   const sail=k=>edge(k,13.8,11.86+.22*Math.cos(k*arc*4)+.09*Math.sin(time*1.5+k));
   poly([edge(a,23,13.32),edge(b,23,13.32),sail(b),sail(a)],i%4===0?'#ab513a':i%2?'#f7ddac':'#eec78f');
  }
  if(aisle)continue;
  if(i%5===2){
   strip(i-.28,i+.28,23.01,7.23,23.01,10.73,'#912f29');
   for(const h of [7.4,10.42])strip(i-.28,i+.28,22.96,h,22.96,h+.095,'#ffc369');
   poly([edge(i,22.9,9.97),edge(i+.14,22.9,9),edge(i,22.9,8.03),edge(i-.14,22.9,9)],'#e4ae52');
  }
  surfaceMaterial=-1;
  for(let j=0;j<10;j++){
   const seed=i*137+j*71;
   if(seed%11===0||quality===1&&j%3===2)continue;
   const angle=i+.24*Math.sin(seed),r=16.3+.74*j;
   const [u,,v]=edge(angle,r,0),h=1.37+j*.53;
   const f=localFrame(u,v,-Math.cos(angle*arc),-Math.sin(angle*arc));
   const cheer=Math.max(0,Math.sin(time*3+seed))*(.22+.78*stir);
   const y=h+.06*cheer,skin=['#c58a60','#925e43','#d19b71','#b57a50'][seed%4];
   const band=(l,t,w,c)=>poly([f(-w,l,0),f(w,l,0),f(w,t,0),f(-w,t,0)],c);
   band(y,y+.66,.28,j<2?'#f8ebd3':crowd[seed%8]);
   if(j<2)band(y+.08,y+.65,.054,'#8e3452');
   band(y+.66,y+.95,.145,skin);band(y+.9,y+1.02,.16,seed%3?'#483028':'#82543a');
   if(j<3||quality>1){
    const dark='#402b23';
    for(const side of [-1,1]){
     localBox(f,side*.084,y+.8,.012,.046,.036,.03,dark);
     if(seed%3)horseLink(f,[side*.25,y+.53,0],[side*.31,y+.19,.17],.107,skin);
    }
    localBox(f,0,y+.706,.02,.1,.036,.022,'#814537');
   }
   if(seed%3===0)for(const s of [-1,1]){
    const hand=y+.42+cheer*.94;
    poly([f(.19*s,y+.56,0),f(.31*s,y+.48,0),f(.55*s,hand,0),f(.46*s,hand+.07,0)],skin);
   }
  }
  surfaceMaterial=1;
 }
 surfaceMaterial=-1;
 for(const i of [-1,1]){
  const f=localFrame(i*3.1,6.55,0,-1);
  romanCitizen(f,0,0,'#923d32','#b48161',false);
  localBox(f,.35,0,0,.06,2.62,.06,'#78502f');
  localBox(f,.35,1.87,0,.7,.64,.07,'#b33024');
  localBox(f,.35,1.84,0,.74,.085,.09,'#f0b955');
  localBox(f,.35,2.57,0,.17,.22,.17,'#e4bc6e');
 }
  for(const [i,tone] of [[-1,'#975b49'],[1,'#657873']]){
    const d=Math.min(1,time/6,(24-time)/5);
    const salute=Math.max(0,Math.sin((time-6)*.86));
    const show=time>=6&&time<19;
    const z=5.7-d*5.2+(show?Math.sin(time*.7+i)*.55:0);
    const f=localFrame(i*(show?1.67+.55*Math.sin(time*.85):2.00),z,show?-i*.52:0,show?-.85:time>=19?1:-1);
    const b=(...args)=>localBox(f,...args);
    const stride=(show?.036:.19)*Math.sin(time*7+i);
    for(const side of [-1,1]){
      b(side*.15,.039,side*stride,.18,.66,.20,'#a98060');
      b(side*.15,.035,side*stride+.06,.22,.11,.31,'#64503f');
    }
    b(0,.67,0,.65,.66,.32,tone);
    npcFace(f,1.35,0,'#bf9472','#75644f');
    b(0,1.64,0,.46,.12,.43,'#997d55');
    const sy=.66+(show?salute*.27:0);
    b(-.39,sy,.35,.53,.73,.11,'#d4a84e');
    b(-.39,sy+.05,.42,.45,.63,.055,shade(tone,.81));
    b(-.39,sy+.29,.46,.16,.16,.08,'#f1c065');
    b(0,1.73,0,.10,.17,.48,tone);
    b(0,.71,0,.68,.11,.36,'#65432e');
    const lift=show?salute*.46:0;
    horseLink(f,[.48,1.24+lift,.20],[.59,1.69+lift,.55],.065,'#dad8cd');
    horseLink(f,[.28,1.23,.03],[.48,1.24+(show?salute*.46:0),.20],.135,'#b88c69');
  }
  surfaceMaterial=0;
  const {x,z}=colosseumLift;
  for(const u of [-.65,.65])box(x+u,0,z,.12,1.8,.13,'#755538');
  box(x,1.74,z,1.60,.14,.17,'#89643a');
  box(x,.49+.16*Math.sin(time),z,1.27,.12,1.2,'#94754d');
  for(const u of [-.48,.48])box(x+u,.63,z,.03,1.10,.04,'#504530');
  box(colosseumLamp.x,0,colosseumLamp.z,1.05,.70,.65,'#a58a64');
  jewel(colosseumLamp.x,.84,colosseumLamp.z,.32,.13,.22,'#9b694c');
  jewel(colosseumLamp.x+.19,.96,colosseumLamp.z,.035,.15,.035,'#edc576');
  for(const s of [-1,1]){
    box(s*1.52,0,-15.58,.35,3.04,.42,'#e4c695');
    box(s*1.52,2.82,-15.58,.57,.27,.54,'#f6deae');
  }
  box(0,3,-15.58,3.57,.45,.4,'#a24a32');
}

function drawAqueduct49(){
  const x=-55.5,start=-123,end=-32,spacing=7;
  const level=z=>3.2+(-z-32)*.037;
  for(let i=0;i<8;i++){
    const a=i*2.39,dist=5+i*2.65;
    jewel(x-5-Math.abs(Math.sin(a))*dist,1+i%3*1.5,start-Math.cos(a)*dist-.9,6+i%3,5+i%4,7,'#7c867a',a);
  }
  surfaceMaterial=1;
  for(let z=start;z<=end;z+=spacing){
    const y=level(z);
    box(x,0,z,2.05,y-1.42,1.36,'#b6a58c');
    box(x,0,z,2.61,.28,2.32,'#958a78');
    box(x,y-1.82,z,2.44,.22,1.57,'#dcc4a1');
    if(z+spacing>end)break;
    for(const side of [-1,1])for(let i=0;i<10;i++){
      const u=i/10,v=(i+1)/10;
      const p=t=>[x+side*.82,level(z+t*spacing)-2.46+Math.sin(Math.PI*t)*1.61,z+t*spacing];
      const a=p(u),b=p(v);
      poly([a,b,[b[0],b[1]+.47,b[2]],[a[0],a[1]+.47,a[2]]],shade('#cdb593',.96+i%3*.075));
    }
    const a=level(z),b=level(z+spacing);
    poly([[x-1.22,a-.36,z],[x-1.22,b-.36,z+spacing],[x-1.22,b+.26,z+spacing],[x-1.22,a+.26,z]],'#ae997b');
    poly([[x+1.22,a-.36,z],[x+1.22,b-.36,z+spacing],[x+1.22,b+.26,z+spacing],[x+1.22,a+.26,z]],'#ae997b');
    poly([[x-1.26,a,z],[x-1.26,b,z+spacing],[x+1.26,b,z+spacing],[x+1.26,a,z]],'#beac8e');
  }
  box(x,0,-28.3,6.4,.34,4.6,'#ad9e88');
  for(const k of [-1,1]){
    box(x+k*2.95,.32,-28.3,.51,.73,4.58,'#b9a68b');
    box(x,.32,-28.3+k*2.06,5.55,.73,.48,'#c5b498');
  }
  surfaceMaterial=8;
  box(x,.61,-28.3,5.54,.08,3.65,'#649a9c');
  surfaceMaterial=0;
  box(x,0,-31.85,1.8,3.15,1.03,'#ae997d');
  for(let j=0;j<9;j++){
    const t=(sceneTime*.74+j*.112)%1,y=2.95-2.2*t*t;
    jewel(x+Math.sin(j*2.4)*.14,y,-31.25+1.23*t,.062,.105,.057,'#c2e9ddab');
  }
}

function drawThermae(){
  surfaceMaterial=1;
  const x=13,z=52.4;
  box(x,0,z,15.8,.19,9.8,'#b6a98d');
  box(x,0,z+4.62,15.7,4.09,.55,'#cebd9f');
  for(const k of [-1,1]){
    box(x+k*7.64,0,z,.47,3.4,9.25,'#c3b294');
    for(const u of [-6.4,-3.15,3.15,6.4]){
      box(x+u,.17,z+k*4.32,.36,2.72,.36,'#e1cba5');
      box(x+u,2.92,z+k*4.32,.55,.20,.48,'#d7c09c');
    }
  }
  box(x,3.43,z+2.03,16.0,.22,5.9,'#cea888');
  box(x-3.85,0,z-2.48,5.8,.62,3.4,'#c1aa84');
  surfaceMaterial=8;
  box(x-3.85,.61,z-2.48,5.2,.07,2.81,'#78a4a4');
  surfaceMaterial=1;
  for(let u=1.8;u<6.2;u+=.71)for(let v=-3.7;v<-.65;v+=.62)
    box(x+u,.19,z+v,.32,.43,.32,'#ac755a');
  box(x+4.1,.65,z-1.23,4.8,.11,.93,'#cba582');
  surfaceMaterial=0;
}

function drawLimes49(){
  surfaceMaterial=3;
  for(let x=31;x<=64;x+=.64){
    if(Math.abs(x-48)<2.78)continue;
    const h=1.67+.12*Math.sin(x*5);
    box(x,0,-54,.46,h,.39,'#836345');
    jewel(x,h,-54,.25,.30,.23,'#a5845a');
  }
  for(const x of [36,60]){
    for(const k of [-1,1])box(x+k*1.15,0,-55.6,.34,4.42,.37,'#816445');
    box(x,3.8,-55.6,2.87,.26,2.67,'#a7875d');
    box(x,4.05,-55.6,2.48,1.16,2.24,'#ad9270');
    box(x,5.14,-55.6,2.91,.37,2.66,'#815b44');
  }
  for(const x of [45.25,50.75]){
   box(x,0,-54,.49,4.45,.64,'#795337');
   box(x,0,-54,.79,.69,.89,'#aaa293');
  }
  box(48,4.23,-54,6.3,.51,.74,'#814a2b');
  box(48,4.79,-54,6.7,.21,1.3,'#a15738');
  surfaceMaterial=0;
  const t=hallMotionReduced?0:sceneTime;
  const [first,second]=borderMerchantPositions();
  const a=localFrame(first.x,first.z,1,0),b=localFrame(second.x,second.z,-1,0);
  romanCitizen(a,t,.1,'#9c5145','#ae8568',true);
  romanCitizen(b,t+.3,.1,'#698071','#bc9978',false);
  for(let i=0;i<3;i++){
    const x=53.22+i*.77;
    horseVolume(localFrame(x,-44.97,0,1),0,.41,0,.23,.39,.24,i===0?'#ab7754':'#c79570');
  }
  box(54,.01,-46.46,1.77,.53,.73,'#946d49');
  for(let i=0;i<3;i++)jewel(42,.16+i*.18,-46.46,1.05,.17,.59,i%2?'#a58056':'#75462c');
}

function romanExpansion(){
  drawAqueduct49();
  drawColosseumExterior();
  drawThermae();
  drawLimes49();
  for(const [x,z,w,d,h] of romanTown){
    if(Math.hypot(x-px,z-pz)>90)continue;
    surfaceMaterial=1;
    box(x,0,z,w,h,d,'#c6a37f');
    for(let y=2.1;y<h-.25;y+=1.75){
      box(x,y,z,w+.14,.12,d+.14,'#dbc19b');
      for(const o of [-w*.27,w*.27])box(x+o,y+.17,z-d/2-.025,.57,.73,.075,'#736551');
    }
    surfaceMaterial=4;
    for(const k of [-1,1])poly([[x-w*.54,h,z+k*d*.54],[x+w*.54,h,z+k*d*.54],[x+w*.54,h+.91,z],[x-w*.54,h+.91,z]],'#995f49');
  }
  surfaceMaterial=0;
  for(let i=0;i<3;i++)horseVolume(localFrame(-9+i*.49,33+(i%2)*.38,0,1),0,.53,0,.24,.50,.23,'#a97955');
  box(5,0,36,.37,1.93,.36,'#c6b297');
}
