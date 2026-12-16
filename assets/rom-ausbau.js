'use strict';

const colosseum={x:22,z:24,rx:13,rz:10.4};
let colosseumInside=false,showEntranceTime=0;
const colosseumDoor={n:'Kolosseum betreten',kind:'amphitheatre-door',x:22,z:12.3,height:2.5};
const colosseumExit={n:'Ausgang zum Stadtplatz',kind:'amphitheatre-exit',x:0,z:-14.9,height:2.15};
const colosseumLesson={
  n:'Kolosseum',x:0,z:-9.75,height:2.6,year:'Eröffnung 80 n. Chr.',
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
  colosseumInside=true;showEntranceTime=sceneTime;
  px=0;pz=-10.7;yaw=heading=walk=gait=0;
  resetCamera();cameraDistance=5.5;closePanel();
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
  [-34,10,5.1,4.7,4.9],[-33,23,4.9,4.4,6.2],[-30,32,5.6,5.0,6.7],[-39,52,6.6,5.3,5.3],
  [-29,60,5.6,4.6,4.7],[-10,52,5.7,4.9,6.0],[-10,64,5.5,4.7,5.3],
  [-4,62,5.0,5.2,5.5],[24,56,5.5,4.7,5.4],[32,56,6.3,5.2,4.8],
  [40,4,6.4,4.9,5.8],[34,-4,4.8,4.9,5.0],[-43,-16,5.9,4.6,5.8],
  [-26,-15,6.2,4.9,4.9],[-19,-23,5.2,4.6,5.3],[-35,-26,4.8,4.6,5.5]];
function romanExpansionPass(x,z){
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
      if(row===0&&i!==14&&i!==15)poly([at(a,0,.92),at(b,0,.92),at(b,2.1,.92),at(a,2.1,.92)],'#70604c');
    }
    poly([at(a,8.48),at(b,8.48),at(b,10.05),at(a,10.05)],'#c0ad8e');
    poly([at(a,9.98,1.018),at(b,9.98,1.018),at(b,10.17,1.018),at(a,10.17,1.018)],'#e0cba6');
  }
  surfaceMaterial=0;
  box(x,0,z-11.45,3.8,.14,2.5,'#aa987a');
}

function drawColosseumInside(){
  surfaceMaterial=1;
  const steps=34;
  const forward=(x,z)=>(x-px)*Math.sin(yaw)+(z-pz)*Math.cos(yaw)+projectedCamera.d;
  const edge=(a,r,y)=>[Math.cos(a)*r*1.24,y,Math.sin(a)*r];
  for(let i=0;i<steps;i++){
    const a=i/steps*Math.PI*2,b=(i+1)/steps*Math.PI*2;
    poly([[0,0,0],edge(a,15.7,0),edge(b,15.7,0)],i%2?'#b9996c':'#bea176',2);
    const [wallX,,wallZ]=edge((a+b)/2,16,0);
    if(forward(wallX,wallZ)>1.3)poly([edge(a,16,0),edge(b,16,0),edge(b,16,10),edge(a,16,10)],'#a9957b');
    for(let r=0;r<7;r++){
      const inR=12.4+r*.54,outR=inR+.54,y=1.02+r*.55;
      const [seatX,,seatZ]=edge((a+b)/2,inR,0);
      if(forward(seatX,seatZ)<.9||(i>=23&&i<=27))continue;
      poly([edge(a,inR,y),edge(b,inR,y),edge(b,outR,y),edge(a,outR,y)],shade('#d0bd9b',1-r*.029));
      poly([edge(a,inR,y-.48),edge(b,inR,y-.48),edge(b,inR,y),edge(a,inR,y)],'#a9967b');
    }
    poly([edge(a,8.2,.18),edge(b,8.2,.18),edge(b,8.2,.58),edge(a,8.2,.58)],'#8d7351');
  }
  surfaceMaterial=-1;
  for(let i=0;i<37;i++){
    const a=i*2.399, r=13+(i%5)*.51;
    if(Math.sin(a)<-.90)continue;
    const [x,y,z]=edge(a,r,1.22+(i%5)*.54);
    const frame=localFrame(x,z,-Math.cos(a),-Math.sin(a));
    const b=(...args)=>localBox(frame,...args);
    b(0,y+.04,0,.43,.48,.34,['#83544c','#777d65','#d1ba98','#64586a'][i%4]);
    b(0,y+.49,0,.25,.28,.22,'#bb9477');
    b(0,y+.72,-.025,.26,.08,.23,'#63513f');
  }
  const time=hallMotionReduced?4:colosseumStarted()%24;
  for(const [i,tone] of [[-1,'#975b49'],[1,'#657873']]){
    const d=Math.min(1,time/6);
    const salute=Math.max(0,Math.sin((time-6)*.86));
    const show=time>=6;
    const z=5.7-d*5.2+(show?Math.sin(time*.7+i)*.55:0);
    const f=localFrame(i*(show?1.67+.55*Math.sin(time*.85):2.00),z,show?-i*.52:0,show?-.85:-1);
    const b=(...args)=>localBox(f,...args);
    const stride=.14*Math.sin(time*7+i);
    for(const side of [-1,1]){
      b(side*.15,.039,side*stride,.18,.66,.20,'#a98060');
      b(side*.15,.035,side*stride+.06,.22,.11,.31,'#64503f');
    }
    b(0,.67,0,.65,.66,.32,tone);
    npcFace(f,1.35,0,'#bf9472','#75644f');
    b(0,1.64,0,.46,.12,.43,'#997d55');
    b(-.39,.76+(show?salute*.27:0),.35,.34,.65,.11,shade(tone,.81));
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
  if(forward(0,-15.65)>1.3)box(0,.01,-15.65,2.7,2.71,.12,'#60503d');
}

function drawAqueduct49(){
  const x=-55.5,start=-123,end=-32,spacing=7;
  const level=z=>3.2+(-z-32)*.037;
  for(let i=0;i<8;i++){
    const a=i*2.39,dist=5+i*2.65;
    jewel(x+Math.sin(a)*dist,4+i%3*3,start-Math.cos(a)*dist-.9,8+i%3,6+i%4*2,9,'#7c867a',a);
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
