'use strict';


// A walkable model district, not a reconstruction of Rome's street plan.
const crossings=[-40,40];
const riverLessons=[
 {n:'Die Brückenbauer',x:-30,z:111,kind:'district',height:4.1,bank:true,year:'Römische Republik und Kaiserzeit',
 text:'Wie kommen Menschen mit einem schweren Karren über den Tiber? Auf einer Fähre müssen sie warten. Eine Brücke verbindet die Ufer dauerhaft. Schau dir von der Seite die keilförmigen Steine an. Sie drücken im Bogen gegen ihre Nachbarn. So gelangt die Last zu den Pfeilern und den festen Enden am Ufer. Durch die Öffnungen fließt der Tiber weiter.',
 context:'In Rom führt die Ponte Fabricio seit 62 v. Chr. zur Tiberinsel. Ihre beiden großen Bögen sind ein Vorbild für die Brücken im Spiel. Die Spielkarte zeigt eine vereinfachte Stadt.',
 task:'Stell dir vor, du erklärst einem Lehrling die Brücke. Verfolge die Last eines Wagens vom Weg bis zum Boden und erkläre, wozu die Öffnungen dienen.',
 takeaway:'Der Wagen drückt auf die Fahrbahn. Die Bogensteine leiten den Druck weiter zu Pfeilern und Ufern. Durch die Bögen kann Wasser abfließen.',
 q:'Was stützt den fertigen Steinbogen?',a:['Nur der oberste Stein trägt die ganze Last.','Die Steine drücken gegeneinander und stützen sich an den Seiten ab.','Der Fluss drückt die Brücke nach oben.'],correct:1},
 {n:'Getreide für Rom',x:29,z:111,kind:'district',bank:true,height:7.8,year:'Römische Kaiserzeit',
 text:'Für die vielen Menschen in Rom reichte die Ernte aus der Umgebung nicht aus. Handelsschiffe brachten unter anderem Getreide aus Nordafrika nach Italien. An der Tibermündung luden Arbeiter die Fracht auf kleinere Flussschiffe um. Diese konnten den Tiber hinauffahren. Lasttiere oder Menschen zogen Schiffe auch mit Seilen vom Ufer aus. Das nennt man Treideln.',
 context:'Am Kai, der befestigten Uferkante, trugen Arbeiter die Säcke in Speicher. Dort musste das Korn trocken bleiben. Erst in einer Mühle wurde daraus Mehl. Damit konnten Bäcker Brot backen. Ein Vorrat half, wenn ein Schiff bei Sturm zu spät kam.',
 task:'Ein Sturm hält die nächsten Schiffe auf. Zeichne den Weg des Korns von Nordafrika bis zur Bäckerei mit Pfeilen in dein Heft. Erkläre hier, wie der Speicher den Familien hilft.',
 takeaway:'Nordafrika → Seeschiff → Tibermündung → Flussschiff → Speicher → Mühle → Bäckerei. Mit trocken gelagertem Getreide können die Mühlen und Bäckereien auch bei einer Lieferpause weiterarbeiten.',
 q:'Weshalb wurde die Ladung an der Mündung umgeladen?',a:['Kleinere Schiffe eigneten sich besser für den Fluss.','Das Korn musste bereits auf See gemahlen werden.','Die Speicher lagen alle in Nordafrika.'],correct:0}
];
function riverStudy(s){
 const bridge=s===riverLessons[0],source=bridge?'https://de.wikipedia.org/wiki/Pons_Fabricius':'https://de.wikipedia.org/wiki/Ostia_Antica';
 const art=bridge?`<path fill="#bc9267" fill-rule="evenodd" d="M25 67H495V162H25Z M55 162A92 80 0 0 1 239 162Z M281 162A92 80 0 0 1 465 162Z"/>
 ${[147,373].map(x=>Array.from({length:15},(_,j)=>{const a=j*Math.PI/15;return '<path d="M'+(x+92*Math.cos(a))+' '+(162-80*Math.sin(a))+'L'+(x+106*Math.cos(a))+' '+(162-94*Math.sin(a))+'" stroke="#745236" stroke-width="2"/>'}).join('')).join('')}
 <path d="M108 28h78l-8 22h-62" fill="#783b28"/><circle cx="125" cy="58" r="9"/><circle cx="171" cy="58" r="9"/>
 <path d="M148 81Q58 82 41 142l-5-14m5 14 12-9M148 81Q238 82 253 142l-14-10m14 10 4-16" stroke="#9e3823" stroke-width="5" fill="none"/>
 <text x="322" y="46">Last des Wagens</text><text x="260" y="196">Pfeiler</text>`:
 `<path d="M24 130L190 130 163 156H54Z M228 135H324L307 155H240Z" fill="#6a3926"/><path d="M104 130V28H100V130Z"/><path d="M109 31L180 116H109Z" fill="#fff3d4"/>
 <path d="M357 155V86H501V155Z" fill="#dbb67a"/><path d="M345 87L430 46 511 87Z" fill="#98432c"/>
 ${[375,409,443,477].map(x=>'<rect x="'+x+'" y="95" width="12" height="60" fill="#804329"/>').join('')}
 <text x="103" y="195">Seeschiff</text><text x="267" y="195">Flussschiff</text><text x="427" y="195">Speicher</text><text x="209" y="109">→</text><text x="337" y="120">→</text>`;
 return `<figure class="learn-art"><svg role="img" aria-label="${bridge?'Druck im Steinbogen vom Wagen zu beiden Stützen':'Transport vom Seeschiff über das Flussschiff zum Speicher'}" viewBox="0 0 520 215" style="display:block;width:100%;max-height:270px;background:#d3e2e0;font:bold 20px system-ui;text-anchor:middle;fill:#33251f"><path fill="#60939c" d="M0 148H520V166H0Z"/>${art}</svg><figcaption>Modellzeichnung · ${bridge?'Die Pfeile zeigen, wohin der Druck wirkt.':'Wo muss das Getreide umgeladen werden?'}</figcaption></figure><details><summary>Für Interessierte</summary><a target="_blank" rel="noopener" href="${source}">${bridge?'Die Ponte Fabricio in Rom':'Die Speicher der Hafenstadt Ostia'}</a></details>`;
}
const riverBlocks=[];
for(const [row,z] of [112,133,151].entries()){
 for(const [col,x] of [-56,-29,-12,12,29,56].entries()){
  if(row===0&&(col===1||col===4)||row===1&&col===2||row===1&&col===3)continue;
  const i=row*6+col;
  riverBlocks.push([x+(i%3-1)*1.3,z+(i%2),i%3===0?10:8,7,i%3===0?4.1:6.7+(i%2)*2.2,i]);
 }
}
const riverTrees=[[-50,105],[-49,116],[-22,116],[20,110],[48,112],[50,115],[-52,136],[-23,134],[22,136],[48,137],[-24,148],[19,150],[5,150],[-6,149],[14,128],[20,130]];
const riverSolid=[...riverBlocks,[-30,111,6.6,2.4],[29,111,11,7.8],[13,134,5,5],[-13,108,3,2],[9,108,3,2],...riverTrees.map(([x,z])=>[x,z,.5,.5])];
function bridgeY(x,z){return Math.abs(Math.abs(x)-40)<=3.2?Math.max(0,Math.min(3.35,(z-64)*.27,(104-z)*.27)):0}
function riverPass(x,z){
 if(z<64)return true;
 const d=Math.abs(Math.abs(x)-40);
 if(z>71.62&&z<96.38)return d<2.22;
 if(z>64.12&&z<103.88&&d>=2.22&&d<3.36)return false;
 return !riverSolid.some(([u,v,w,h])=>Math.abs(x-u)<w*.5+.35&&Math.abs(z-v)<h*.5+.35);
}
function bridge(x){
 if(Math.hypot(x-px,84-pz)>99)return;
 surfaceMaterial=1;
 const pt=(s,z,h)=>[x+s,bridgeY(x,z)+h,z];
 for(let z=64;z<104;z++){
  poly([pt(-2.87,z,.028),pt(2.87,z,.028),pt(2.87,z+1,.028),pt(-2.87,z+1,.028)],z%2?'#c9b798':'#c3af8b',2);
  for(const s of [-1,1]){
   const u=2.86*s,v=2.47*s;
   const face=(a,b,c,d,col)=>poly([pt(...a),pt(...b),pt(...c),pt(...d)],col);
   for(const w of [u,v])face([w,z,-.11],[w,z+1,-.11],[w,z+1,.73],[w,z,.73],z%2?'#c9b28d':'#d7c49f');
   face([u,z,.73],[u,z+1,.73],[v,z+1,.73],[v,z,.73],'#f2dfb6');
   if(z%5===0||z===103)box(x+2.67*s,bridgeY(x,z),z,.55,1.04,.55,'#ac8f68');
   if(z<72||z>=96)poly([[x+u,0,z],[x+u,0,z+1],pt(u,z+1,0),pt(u,z,0)],'#ad9674');
  }
 }
 for(const z of [72,84,96]){
  box(x,-.35,z,6.4,bridgeY(x,z)+.35,2.05,'#a39075');box(x,.62,z,6.7,.25,2.1,'#c8af85');
  for(const s of [-1,1])poly([[x+3*s,0,z-1],[x+4.4*s,0,z],[x+3*s,0,z+1],[x+3*s,1.48,z]],'#877863');
 }
 for(const mid of [78,90]){
  const arch=(a,r)=>[mid-(5+r)*Math.cos(a),.58+(1.85+r)*Math.sin(a)];
  for(let i=0;i<18;i++){
   const a=i*Math.PI/18,b=(i+1)*Math.PI/18;
   const [l,h]=arch(a,0),[r,k]=arch(b,0),[L,H]=arch(a,.48),[R,K]=arch(b,.48);
   poly([[x-2.85,h,l],[x+2.85,h,l],[x+2.85,k,r],[x-2.85,k,r]],'#756551');
   for(const s of [-1,1]){
    const u=x+s*2.85;
    poly([[u,h,l],[u,k,r],[u,K,R],[u,H,L]],i%2?'#ebd3a6':'#c4a676');
    poly([[u,H,L],[u,K,R],[u,bridgeY(x,R),R],[u,bridgeY(x,L),L]],'#ae9271');
   }
  }
 }
 surfaceMaterial=0;
}
function riverHouse(x,z,w,d,h,i){
 const dist=Math.hypot(x-px,z-pz);
 if(dist>96)return;
 const plaster=['#d9b685','#deb989','#e2ccb0','#c99166','#d9c39d'][i%5];
 surfaceMaterial=1;
 box(x,0,z,w,h,d,plaster);
 box(x,.05,z,w+.14,.77,d+.14,i%2?'#944c36':'#a96846');
 surfaceMaterial=4;
 for(const s of [-1,1]){
  poly([[x-w*.54,h,z+s*(d/2+.5)],[x+w*.54,h,z+s*(d/2+.5)],[x+w*.54,h+1.5,z],[x-w*.54,h+1.5,z]],i%2?'#a34f36':'#b96240');
  poly([[x+s*w/2,h,z-d/2],[x+s*w/2,h,z+d/2],[x+s*w/2,h+1.5,z]],plaster);
 }
 surfaceMaterial=0;
 if(dist>52)return;
 for(const s of [-1,1]){
  const front=z+s*(d/2+.1);
  box(x,0,front,1.52,2.38,.13,'#553b29');
  for(const a of [-1,1]){
   box(x+a*.83,0,front,.17,2.54,.21,'#ead6b0');
   box(x+a*w*.31,1,front,1.49,1.21,.13,'#503a2a');
   if(i%3!==0)box(x+a*w*.31,.89,front,1.71,.15,.4,'#ecd3ab');
  }
  if(i%3===0||i===20){
   box(x,2.59,front,w+.38,.21,1.8,'#955035');
   for(const a of [-.42,-.19,.19,.42])box(x+a*w,0,front+s*.75,.25,2.59,.25,'#ecdbb7');
  }
  for(let y=3.35;y<h-1;y+=2.35){
   box(x,y-.51,z,w+.2,.14,d+.28,'#ebd3a8');
   for(const a of [-.32,0,.32]){
    box(x+a*w,y,front,.88,1.14,.11,'#594333');
    if(dist<26)for(const e of [-1,1])box(x+a*w+e*.54,y,front,.23,1.14,.14,'#667055');
   }
   for(const a of [-1,1])box(x+s*(w/2+.03),y,z+a*d*.25,.79*.1,1.15,.88,'#594333');
  }
 }
}
function riverQuarter(){
 crossings.forEach(bridge);
 if(pz<12)return;
 if(pz>58)for(let i=0;i<38;i++){const x=i*4-74,z=166+Math.sin(i*3.4)*3;if(Math.hypot(x-px,z-pz)<108)romanTree({x,z,style:i%3,scale:1.35+.24*Math.cos(i)},pz<109)}
 for(const h of riverBlocks)riverHouse(...h);
 riverHouse(29,111,10,6,4.85,20);
 for(const [x,z] of riverTrees)if(Math.hypot(x-px,z-pz)<56)romanTree({x,z,style:x%2?1:0,scale:1.26},false);
 if(pz<54)return;
 surfaceMaterial=0;
 for(const x of [-53,-29,-17,-5,7,19,31,53]){
  box(x,0,96.6,.33,1.04,.36,'#65432e');box(x,.81,96.6,.45,.13,.44,'#bea47a');
 }
 for(const s of [-1,1]){
  box(0,-.58,84+s*12,140,.62,.22,'#977f62');
  for(let x=-64;x<=64;x+=4)if(Math.abs(Math.abs(x)-40)>4)box(x,.02,84+s*12.23,3.98,.26,.52,'#d7c6a9');
 }
 if(Math.hypot(px+30,pz-111)<47){
  for(const a of [-1,1])box(-30+a*2.7,0,111,.92,.78,1.9,'#a48f68');
  for(let j=0;j<13;j++){
   const point=(i,r,z)=>[-30+r*Math.cos(i*Math.PI/13),.68+r*.82*Math.sin(i*Math.PI/13),111+z];
   
   for(const s of [-.72,.72])poly([point(j,2.23,s),point(j+1,2.23,s),point(j+1,3.1,s),point(j,3.1,s)],j===6?'#a75534':j%2?'#dbbd85':'#b39269');
   for(const r of [2.23,3.1])poly([point(j,r,-.72),point(j,r,.72),point(j+1,r,.72),point(j+1,r,-.72)],'#ad9673');
  }
 }
 if(Math.hypot(px-29,pz-111)<42){
  for(let j=0;j<6;j++){
   const x=25.3+(j%3)*.82,z=106.95;
   jewel(x,.43+Math.floor(j/3)*.78,z,.42,.49,.39,'#c7a667');
   amphora(31+j%3,106.98+.53*Math.floor(j/3),'#ab593d');
  }
 }
 if(Math.hypot(px-13,pz-134)<46){
  box(13,0,134,5,.65,5,'#c5aa83');box(13,.65,134,4.51,.05,4.51,'#598f96');
  box(13,.7,134,.86,2.24,.86,'#e0c599');
  for(let i=0;i<14;i++){
   const u=(sceneTime*1.1+i/14)%1;
   jewel(13+1.9*u,2.64-1.94*u*u,134,.085,.09,.08,'#c2e9ee');
  }
 }
 for(const x of [-13,9])if(Math.abs(px-x)<38)marketStall(x,108,x<0?'#ab5139':'#af853b');
 for(const [i,[x,z]] of [[-48,122],[7,143],[-21,102],[30,122]].entries()){
  const phase=sceneTime*.065+i*1.83,X=x+Math.sin(phase)*(i===3?19:14);
  if(Math.hypot(X-px,z-pz)>38)continue;
  const frame=localFrame(X,z,Math.sign(Math.cos(phase))||1,0);
  romanCitizen(frame,sceneTime+i,.2*Math.abs(Math.cos(phase)),['#925039','#547183','#c38e4a','#726177'][i],'#bc8b62',i===1);
  if(i===2)horseVolume(frame,.16,1.57,-.3,.32,.44,.28,'#cbaa73');
 }
}
function riverMap(x,y){
 g.save();g.fillStyle='#578899';g.fillRect(x(-72),y(96),x(72)-x(-72),y(72)-y(96));
 g.fillStyle='#c2a678';
 for(const z of [62,102,122,142])g.fillRect(x(-66),y(z+2),x(66)-x(-66),y(z-2)-y(z+2));
 for(const u of [-40,0,40])g.fillRect(x(u-2),y(158),x(u+2)-x(u-2),y(u?60:96)-y(158));
 g.fillStyle='#906e58';for(const [a,b,w,d] of riverBlocks)g.fillRect(x(a-w/2),y(b+d/2),x(w)-x(0),y(0)-y(d));
 g.fillStyle='#fff4c9';g.font='bold 11px system-ui';g.textAlign='center';g.fillText('Tiber',x(0),y(81));g.restore();
}

const romView = 162;
const romanScenes = {
  'Palatin':{
    title:'Vom Pfostenloch zur Hütte',
    art:'<path d="M56 172 L215 130 L384 169 L223 218 Z" fill="#b28e68"/><ellipse cx="153" cy="170" rx="12" ry="6" fill="#523b2e"/><ellipse cx="218" cy="151" rx="12" ry="6" fill="#523b2e"/><ellipse cx="269" cy="182" rx="12" ry="6" fill="#523b2e"/><ellipse cx="207" cy="202" rx="12" ry="6" fill="#523b2e"/><g class="rom-motion"><path d="M153 170 V103 L218 86 V151 M269 182 V116 L207 138 V202 M153 103 L205 45 L269 116 M205 45 L218 86" stroke="#815738" stroke-width="8" fill="none"/></g>',
    caption:'Skizze zur Deutung eines Bodenfunds. Die dunklen Stellen können Spuren von Pfosten sein.',
    task:'Zeige, welche Teile beobachtet werden können und welche Teile ergänzt wurden. Vergleiche dann das Modell mit der Sage von Livius.',
    answer:'Die dunklen Bodenverfärbungen sind im Modell der Befund. Pfosten und Dach sind eine mögliche Rekonstruktion. Die Sage erzählt von Figuren und Handlungen, die Pfostenlöcher allein nicht belegen können.'
  },
  'Forum Romanum':{
    title:'Ein Platz mit mehreren Funktionen',
    art:'<path d="M34 185 H406 L365 206 H75Z" fill="#bca285"/><g fill="#e1ceb0" stroke="#98816a" stroke-width="3"><path d="M40 104 L100 57 L160 104Z"/><rect x="49" y="106" width="102" height="72"/><rect x="278" y="81" width="122" height="97"/></g><path d="M68 113v61m32-61v61m32-61v61m180-56v61m32-61v61m32-61v61" stroke="#8a6c58" stroke-width="8"/><rect x="183" y="146" width="60" height="28" fill="#98674b"/><g class="rom-motion" fill="#62766b"><circle cx="205" cy="133" r="8"/><circle cx="230" cy="127" r="8"/><circle cx="249" cy="139" r="8"/></g><g text-anchor="middle" fill="#3c372f"><text x="100" y="199">Tempel</text><text x="213" y="228">Platz</text><text x="338" y="199">Basilika</text></g>',
    caption:'Vereinfachte Darstellung eines Forums mit Tempel, offenem Platz und Basilika.',
    task:'Vergleiche das Modell mit dem Foto der Ruinen. Welche Aussage über die Nutzung lässt sich aus einem Foto allein schwer treffen?',
    answer:'Das Foto zeigt zum Beispiel erhaltene Säulen oder Mauerreste. Aus den Ruinen allein geht etwa nicht hervor, worüber Menschen an einem bestimmten Tag auf dem Platz verhandelten.'
  },
  'Legionslager':{
    title:'So war eine Legion gegliedert',
    art:'<path d="M220 73V103M220 161V181" stroke="#8c715a" stroke-width="5"/><g fill="#ab6753"><rect x="118" y="20" width="204" height="55" rx="12"/><rect x="118" y="100" width="204" height="55" rx="12"/><rect x="118" y="178" width="204" height="55" rx="12"/></g><g class="rom-motion" stroke="#dfb878" stroke-width="5" fill="none"><rect x="111" y="13" width="218" height="69" rx="15"/><rect x="111" y="93" width="218" height="69" rx="15"/><rect x="111" y="171" width="218" height="69" rx="15"/></g><g fill="#fff4e2" text-anchor="middle"><text x="220" y="55">Legion</text><text x="220" y="135">Kohorten</text><text x="220" y="213">Zenturien</text></g>',
    caption:'Die Grafik zeigt die Gliederung vom großen Verband zur kleineren Einheit.',
    task:'Erkläre die drei Ebenen von oben nach unten. Wer führte eine Zenturie?',
    answer:'Eine Legion umfasste Kohorten. Die Kohorten waren in Zenturien unterteilt. Ein Zenturio führte eine Zenturie.'
  },
  'Übungsplatz':{
    title:'Ausrüstung erkennen',
    art:'<path d="M46 96 Q120 71 193 96 L181 195 Q118 230 58 194Z" fill="#b46046" stroke="#714b3d" stroke-width="6"/><circle cx="119" cy="148" r="20" fill="#d2af64"/><g class="rom-motion"><path d="M259 133 Q259 56 319 54 Q380 55 385 124 L358 142 H267Z" fill="#a2aaa0" stroke="#5d6663" stroke-width="6"/><path d="M275 134V168H294V138m54-4v30h22v-33" fill="#959d95" stroke="#5d6663" stroke-width="6"/></g><text x="120" y="237" text-anchor="middle">Schild</text><text x="322" y="202" text-anchor="middle">Helm</text>',
    caption:'Schematische Beispiele für Schild und Helm. Ausrüstung konnte sich je nach Einheit und Zeit unterscheiden.',
    task:'Ordne beiden Gegenständen ihre Schutzfunktion zu. Warum ist eine Zeichnung von Ausrüstung noch kein Fund?',
    answer:'Der Schild schützte Teile des Körpers, der Helm den Kopf. Die Zeichnung erklärt mögliche Formen. Ein Originalfund ist ein tatsächlich erhaltener Gegenstand oder ein Teil davon.'
  },
  'Stadtviertel':{
    title:'Mietshaus und Stadthaus im Vergleich',
    art:'<path d="M44 69 L121 29 L198 69Z" fill="#9e6750"/><rect x="52" y="70" width="138" height="126" fill="#c59671"/><path d="M57 107H185 M57 145H185" stroke="#764e40" stroke-width="4"/><g fill="#5a6966"><rect x="73" y="83" width="24" height="15"/><rect x="137" y="83" width="24" height="15"/><rect x="73" y="118" width="24" height="16"/><rect x="137" y="118" width="24" height="16"/><rect x="109" y="162" width="27" height="34"/></g><path d="M242 186V85H397V186Z M287 154H352V112H287Z" fill="#bea184" fill-rule="evenodd"/><rect class="rom-motion" x="290" y="116" width="59" height="35" rx="5" fill="#83a6a2"/><text x="120" y="222" text-anchor="middle">Insula</text><text x="320" y="222" text-anchor="middle">Domus</text>',
    caption:'Links ein mehrgeschossiges Mietshaus, rechts ein wohlhabendes Stadthaus mit Innenbereich in der Draufsicht.',
    task:'Nenne einen sichtbaren Unterschied. Formuliere eine Frage dazu, wie Menschen mit unterschiedlich viel Geld wohnten.',
    answer:'Im Modell hat die Insula mehrere Stockwerke. Die Domus ist um einen Innenbereich herum angelegt. Eine mögliche Frage: Wie viele Personen teilten sich in einem Mietshaus einen Raum?'
  },
  'Villa rustica':{
    title:'Vom Feld zum Stadtmarkt',
    art:'<path d="M27 180H413" stroke="#a08a6b" stroke-width="9"/><g stroke="#ad8b42" stroke-width="5"><path d="M54 174v-66m22 66v-88m22 88v-65M54 133l-13-15m35 11l-15-16m37 22l13-14"/></g><path d="M160 112l45-37 47 37v60h-92Z" fill="#a57255"/><rect x="193" y="121" width="24" height="51" fill="#6a5343"/><g class="rom-motion"><rect x="260" y="150" width="42" height="19" fill="#806143"/><circle cx="270" cy="178" r="10" fill="#6c5241"/><circle cx="294" cy="178" r="10" fill="#6c5241"/></g><path d="M337 129h69l-8-28h-53Z" fill="#b87855"/><path d="M347 129v42m49-42v42" stroke="#7b5b40" stroke-width="6"/><g text-anchor="middle"><text x="77" y="224">Ernte</text><text x="204" y="224">Lager</text><text x="371" y="224">Markt</text></g>',
    caption:'Das Schaubild verbindet Landwirtschaft, Lagerung, Transport und Verkauf.',
    task:'Verfolge den Weg des Getreides. Erkläre, wozu der Ort in der Mitte diente.',
    answer:'Nach der Ernte konnte Getreide zunächst im Lager aufbewahrt und später auf den Markt gebracht werden. Vorräte erlaubten, Ernte und Verkauf zeitlich zu trennen.'
  },
  'Limes':{
    title:'Eine Grenze mit kontrollierten Übergängen',
    art:'<path d="M22 161 H417" stroke="#9e8865" stroke-width="13"/><path d="M22 144 H190 M254 144 H417" stroke="#6b5543" stroke-width="11" stroke-dasharray="7 3"/><path d="M213 31 V223" stroke="#cfac78" stroke-width="34"/><path d="M238 137h36V68h-36Z" fill="#978269"/><path d="M232 72l24-28 25 28Z" fill="#8d5947"/><g class="rom-motion"><path d="M201 179 V120 L194 130 M201 120 L208 130 M227 122 V180 L220 170 M227 180 L234 170" fill="none" stroke="#5b776d" stroke-width="4"/></g><text x="74" y="114">Grenzanlage</text><text x="285" y="90">Wachturm</text><text x="220" y="241" text-anchor="middle">Übergang</text>',
    caption:'Modellskizze einer Grenzanlage mit Wachturm, Weg und Übergang.',
    task:'Erkläre, wie eine Grenze Wege kontrollieren und trotzdem Kontakt ermöglichen konnte.',
    answer:'Wachposten konnten kontrollieren, wer einen Übergang benutzte. An solchen Übergängen waren Begegnungen und Warentransport möglich.'
  },
  'Gallisches Dorf':{
    title:'Vom Pfosten zur Spur im Boden',
    art:'<path d="M26 158 H414 V222 H26Z" fill="#b38e6b"/><path d="M26 158H414" stroke="#736149" stroke-width="5"/><g fill="#78563b"><path d="M82 187V63l10-17 10 17v124Z"/><path d="M131 186V63l10-17 10 17v123Z"/><path d="M179 187V63l10-17 10 17v124Z"/></g><path d="M216 112h41m-10-10 10 10-10 10" fill="none" stroke="#8a6d55" stroke-width="5"/><g class="rom-motion" fill="#634d3d"><ellipse cx="283" cy="177" rx="12" ry="8"/><ellipse cx="329" cy="177" rx="12" ry="8"/><ellipse cx="376" cy="177" rx="12" ry="8"/></g><text x="140" y="215" text-anchor="middle">Zaunpfosten</text><text x="328" y="215" text-anchor="middle">Mögliche Spuren</text>',
    caption:'Schematischer Bodenschnitt zu einem Holzzaun. Der Hinkelstein im Spiel markiert die Lernstation.',
    task:'Welche Spuren könnte ein Holzzaun hinterlassen? Was kann man daraus über ein Dorf schließen?',
    answer:'Eine Reihe dunkler Stellen kann auf ehemalige Pfosten hinweisen. Ihre Anordnung kann den Verlauf eines Zauns zeigen. Die Lebensgeschichte der Bewohner lässt sich daraus allein nicht bestimmen.'
  }
};

function romanMaterial(site){
  const scene=romanScenes[site.n];
  if(!scene) return '';
  const effect=site.n==='Villa rustica'?' rom-cart':site.n==='Palatin'?' rom-reconstruct':'';
  const drawing=(animated)=>`<svg class="rom-diagram${animated?' rom-animated'+effect:''}" viewBox="0 0 440 250" role="img" aria-label="${esc(scene.title)}">
    <rect width="440" height="250" rx="10" fill="#e8dcc5"/><g font-family="system-ui,sans-serif" font-size="16" fill="#3c372f">${scene.art}</g></svg>`;
  return `<section class="study-material rom-material"><h4>${esc(scene.title)}</h4><figure>${drawing(false)}<figcaption>${esc(scene.caption)}</figcaption></figure>
  ${romPhotos[site.n]?'':'<details><summary>Animation ansehen</summary>'+drawing(true)+'</details>'}<p><strong>Bildauftrag</strong><br>${esc(scene.task)}</p>
  <details><summary>Lösungshinweis aufklappen</summary><p>${esc(scene.answer)}</p></details></section>`;
}
quellenDossiers.Palatin.image={
  file:'kapitolwolf.jpg',title:'Kapitolinische Wölfin mit Romulus und Remus',alt:'Bronzegruppe mit einer Wölfin und zwei Kindern',
  credit:'Fotografie: inharecherche',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',
  url:'https://commons.wikimedia.org/wiki/File:4._La_Lupa_Capitolina.jpg'
};
quellenDossiers.Limes={
  title:'Ein Tor an der Grenze',type:'Fotografie · Rekonstruktion des Kastells Saalburg',
  image:{file:'saalburg.jpg',title:'Kastell Saalburg mit Mauer, Graben und Haupttor',alt:'Rekonstruiertes römisches Kastelltor mit zwei Türmen',
    credit:'Fotografie: Holger Weinandt (Schaengel)',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',
    url:'https://commons.wikimedia.org/wiki/File:Saalburg.jpg'},
  context:'Das Foto zeigt einen modernen Wiederaufbau auf dem Gelände eines ehemaligen römischen Kastells. Das Tor eignet sich zum Vergleich mit dem vereinfachten Lernmodell.',
  task:'Beschreibe zwei Merkmale, die den Zugang kontrollierbar machten.',
  solution:'Mauer und Graben erschwerten einen freien Zugang. Durch das Tor konnte kontrolliert werden, wer das Kastell betrat.'
};

const romanGroundTiles=[];
let romanRelief=false;
function hillLevel(x,z){
 if(z>=116)return Math.max(0,Math.min(1,(z-116)/12,(180-z)/20,(92-Math.abs(x))/20))*3.9;
 if(x>=-28||z<=16||z>=64)return 0;
 return 4.5*Math.min(1,(-28-x)/12,(z-16)/12,(64-z)/12,Math.max(0,(92+x)/20));
}
// Sample the same diagonal as the two ground triangles on a corner slope.
function hillY(x,z){
 if(z>=116||x>=-28||z<=16||z>=64||x<=-40||z>=28&&z<=52)return hillLevel(x,z);
 const u=4*Math.floor(x/4),v=4*Math.floor(z/4),a=(x-u)/4,b=(z-v)/4;
 return (1-Math.max(a,b))*hillLevel(u,v)+Math.min(a,b)*hillLevel(u+4,v+4)+Math.abs(a-b)*(a>b?hillLevel(u+4,v):hillLevel(u,v+4));
}
const cypresses=[[-54,17],[-54,23],[-54,29],[-42,17],[-42,23],[-42,29],
 [-34,37],[-26,37],[-19,37],[34,65],[46,65],[6,116],[-6,116],[6,128],[-6,128],[46,139],[46,146]];
function gardenRome(){
 const t=hallMotionReduced?0:sceneTime;
 for(const [i,[x,z]] of cypresses.entries()){
  const d=Math.hypot(x-px,z-pz);if(d>96)continue;
  const h=5.7+Math.sin(i*9)*.84,n=d>39?5:8;
  box(x,-.1,z,.23,1.52,.23,'#735133');
  const ring=(j,l)=>{const a=j*Math.PI*2/n,r=[.29,.89,.73,.45,.02][l],v=[.15,.32,.61,.8,1][l];
   return [x+r*Math.cos(a)+v*v*.085*Math.sin(t+i),v*h,z+r*Math.sin(a)]};
  for(let j=0;j<n;j++)for(let l=0;l<4;l++)
   poly([ring(j,l),ring(j+1,l),ring(j+1,l+1),ring(j,l+1)],shade(i%2?'#385943':'#34543e',.69+l*.14+.18*Math.cos(j*6.28/n)));
 }
 for(const [x,z] of [[-60,24],[-37,45.8],[-24,47],[-21,34],[34,58],[53,63],[19,115],[-21,110],[-49,127],[21,147],[53,142+5],[-8,156]]){
  if(Math.hypot(px-x,pz-z)>44)continue;
  for(let j=-2;j<=2;j++){
   const u=x+j*.67,v=z+.42*Math.cos(j*4);
   jewel(u,.3,v,.65,.42+.14*Math.cos(j*5),.59,j%2?'#728248':'#536b3e');
   if(Math.hypot(px-x,pz-z)<20)for(let k=0;k<3;k++)jewel(u+.24*(k-1),.68+.12*Math.cos(j*5),v+.17*Math.sin(k*3.8+j),.078,.075,.08,j%2?'#f5cb75':'#f0dfc6');
  }
 }
}
function romanElevation(x,z){
  if(z>=64&&z<=180&&Math.abs(x)<=72)return hillLevel(x,z);
  if(x<=-28&&x>=-72&&z>=16&&z<=64)return hillLevel(x,z);
  if(z<=-72)return kHeight(x,z);
  const outside=Math.max(0,Math.abs(x)-68,Math.abs(z)-67);
  return Math.min(outside/25,1)*(.9+.74*Math.sin(x*.068+z*.097)+1.2*Math.cos(z*.092-x*.05));
}
function seedRomanGround(x0,x1,z0,z1,step){
  for(let x=x0;x<x1;x+=step)for(let z=z0;z<z1;z+=step){
    const e=Math.min(x+step,x1),n=Math.min(z+step,z1),u=(x+e)/2,v=(z+n)/2;
    const field=u>11&&u<34&&v>45&&v<67||u<-31&&u>-60&&v<-38&&v>-60;
    const landscape=Math.sin(u*.066+v*.083)+.46*Math.cos(v*.125-u*.11);
    const road=(u===-46&&v>=16&&v<=60)||(Math.abs(u)<68&&((v>=60&&v<64)||(v>=64&&v<72&&Math.abs(Math.abs(u)-40)<3)||(v>=96&&([102,122,142].some(j=>Math.abs(v-j)<2)||[-40,0,40].some(j=>Math.abs(u-j)<3)))))||(v===-62&&Math.abs(u)<68)||(v<-54&&v>=-72&&Math.abs(u-48)<=2)||z<64&&z>=-64&&e>-65&&x<65&&
      (weimarRoadXs.some(line=>Math.abs(u-line)<3.15)||weimarRoadZs.some(line=>Math.abs(v-line)<3.35));
    const color=v<-72&&u>-48&&u<84?kColor(u,v):road?'#b09a80':field?'#a69958':landscape>.40?'#849357':landscape<-.50?'#788852':'#939a67';
    const a=[x,romanElevation(x,z),z],b=[e,romanElevation(e,z),z],c=[e,romanElevation(e,n),n],d=[x,romanElevation(x,n),n];
    romanGroundTiles.push({u,v,road,a,b,c,d,flat:a[1]===0&&b[1]===0&&c[1]===0&&d[1]===0,
      color:shade(color,.97+.055*Math.abs(Math.sin(u*.61+v*.25)))});
  }
}

function romanGroundOverlook(){
  for(const {u,v,road,a,b,c,d,flat,color} of romanGroundTiles){
    const dx=u-px,dz=v-pz;
    if(dx*dx+dz*dz>romView**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-11) continue;
    surfaceMaterial=v<-72&&kWet(u,v)?8:road?1:5;
    if(flat) poly([a,b,c,d],color,2);
    else{poly([a,b,c],color,2);poly([a,c,d],color,2);}
  }
  surfaceMaterial=0;
}

const romanPlants=[];
function seedRomanPlants(stations){
  seedRomanGround(-72,72,-72,72,4);
  seedRomanGround(-180,-72,-72,72,12);
  seedRomanGround(72,180,-72,72,12);
  seedRomanGround(-180,-48,-180,-72,12);
  seedRomanGround(84,180,-180,-72,12);
  seedRomanGround(-48,84,-180,-156,12);
  seedRomanGround(-48,84,-156,-72,2);
  seedRomanGround(-72,72,96,164,4); seedRomanGround(-180,-72,96,180,12);seedRomanGround(72,180,96,180,12);seedRomanGround(-72,72,164,180,4);
  for(let i=0;i<354;i++){
    const x=Math.sin(i*21.133+.7)*127,z=Math.cos(i*13.437+1.6)*119;
    if((x>27&&x<65&&z<-31&&z>-59)||z>69&&z<97||Math.abs(x)<4||weimarRoadXs.some(line=>Math.abs(x-line)<4.4)||
      weimarRoadZs.some(line=>Math.abs(z-line)<4.4)||
      stations.some(site=>Math.hypot(site.x-x,site.z-z)<(site.n==='Gallisches Dorf'||site.n==='Kolosseum'||site.n==='Circus Maximus'?20:9))||
      Math.abs(z-23)<4&&x>-27&&x<8||Math.abs(x+55.5)<3&&z<-28||romanTown.some(([a,b,w,d])=>Math.abs(x-a)<w/2+2&&Math.abs(z-b)<d/2+2)) continue;
    const grove=Math.sin(x*.091+z*.077)+Math.cos(z*.083);
    if(Math.abs(x)<60&&Math.abs(z)<60&&grove<-.18) continue;
    romanPlants.push({x,z,style:i%5,scale:.76+(i%11)*.057});
  }
  for(const [x,z,style] of [[-8,6,2],[8,7,0],[39,17,1],[5,30,2],[-10,27,1],[-20,18,0],[-7,34,2],[-7,47,1],[9,36,0],[24,34,2],[-37,-31,2],
      [-32,-49,2],[-25,-53,2],[-30,-57,2],[39,65,0],[-53,61,1],[55,60,1]]){
    romanPlants.push({x,z,style,scale:1.04});
  }
}
function romanTree({x,z,style,scale},far){
  const y=romanElevation(x,z)-(romanRelief?hillY(x,z):0),k=scale;
  const color=style===0?'#465e43':style===1?'#536947':style===2?'#7a855a':'#5f754b';
  const trunkHeight=(style===1?4.1:2.9)*k,trunk=style===2?'#756d52':'#655440';
  if(far) poly([[x-.09,y,z],[x+.09,y,z],[x+.09,y+trunkHeight,z],[x-.09,y+trunkHeight,z]],trunk);
  else box(x,y,z,.22*k,trunkHeight,.24*k,trunk);
  if(far){
    const crown=style===1?5.0:3.58,w=style===1?.73:1.76,h=style===1?2.16:1.16;
    const a=[x-w*k,y+crown*k,z],b=[x+w*k,y+crown*k,z];
    const c=[x,y+(crown+h)*k,z],d=[x,y+(crown-h)*k,z];
    poly([a,c,b,d],color);
    poly([[x,y+crown*k,z-w*k],c,[x,y+crown*k,z+w*k],d],shade(color,.90));
    return;
  }
  if(style===1){
    jewel(x,y+3.45*k,z,.63*k,1.51*k,.65*k,color);
    jewel(x+.12*k,y+4.90*k,z,.73*k,2.14*k,.68*k,shade(color,1.12));
  } else {
    const crown=style===0?3.91:3.22,r=style===0?1.64:1.27,h=style===0?1.06:.86;
    jewel(x,y+crown*k,z,r*k,h*k,r*k,color);
    jewel(x+.83*k,y+(crown-.22)*k,z-.29*k,.99*k,.70*k,1.0*k,shade(color,1.11));
    jewel(x-.72*k,y+(crown-.34)*k,z+.72*k,.86*k,.64*k,.78*k,shade(color,.91));
  }
}
function romanNature(){
  for(const plant of romanPlants){
    if(cypresses.some(([a,b])=>Math.abs(a-plant.x)<2.5&&Math.abs(b-plant.z)<2.5))continue;if(plant.z>=60&&Math.abs(plant.x)<69)continue;if(plant.z<=-59&&plant.z>=-69)continue;if(plant.z<-66&&plant.x>-48)continue;const dx=plant.x-px,dz=plant.z-pz,squared=dx*dx+dz*dz;
    if(squared>romView**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-6) continue;
    romanTree(plant,squared>56**2);
  }
  for(let i=0;i<63;i++){
    const x=Math.sin(i*12.23)*59,z=Math.cos(i*10.79)*61;
    if(Math.hypot(x-px,z-pz)>35||weimarRoadXs.some(street=>Math.abs(x-street)<4)||
      weimarRoadZs.some(street=>Math.abs(z-street)<4)||romanSites.some(s=>Math.hypot(x-s.x,z-s.z)<7)) continue;
    if(i%3===0)jewel(x,.25,z,.57,.40,.48,'#889162');
    else for(let j=0;j<4;j++){
      const xx=x+j*.18,lean=.12*Math.sin(sceneTime*1.7+i+j*.4);
      poly([[xx-.04,.012,z],[xx+.055,.012,z],[xx+lean,.35+(j%3)*.10,z+.10]],i%2?'#92945b':'#6a8053');
    }
  }
}
function amphora(x,z,color){
 if(quality===4&&Math.hypot(x-px,z-pz)<22){
  for(const s of [-1,1])for(let i=0;i<=9;i++){
   const a=i*Math.PI/9;jewel(x+s*(.105+.14*Math.sin(a)),.719+.145*Math.cos(a),z,.035,.038,.033,shade(color,.85))
  }
  jewel(x,.945,z,.094,.008,.089,'#523321')
 }
  jewel(x,.46,z,.26,.43,.25,color);
  box(x,.66,z,.19,.25,.19,shade(color,.9));
  box(x,.87,z,.26,.07,.25,shade(color,.79));
}
function romanSpring(){
  const x=5,z=19;
  const outline=(r,i,y)=>[x+r*Math.cos(i*Math.PI/6),y,z+r*Math.sin(i*Math.PI/6)];
  for(let i=0;i<12;i++){
    const a=outline(1.48,i,0),b=outline(1.48,i+1,0),c=outline(1.48,i+1,.45),d=outline(1.48,i,.45);
    poly([a,b,c,d],shade('#b5a68e',.86+i%4*.048));
    poly([d,c,outline(1.22,i+1,.45),outline(1.22,i,.45)],'#cab99a');
    poly([[x,.40,z],outline(1.22,i,.40),outline(1.22,i+1,.40)],'#659597');
  }
  box(x,0,z,.31,1.37,.31,'#b0a18a');
  for(let i=0;i<4;i++){
    const d=(sceneTime*.74+i*.23)%1;
    const q=.23+d*.63,y=1.38+d*(.26-1.10*d);
    poly([[x+q,y,z-.030],[x+q+.04,y-.045,z-.030],[x+q+.04,y-.045,z+.035],[x+q,y,z+.035]],'#d5e9dcb0');
  }
}
function romanStreetDetails(){
  for(const x of [-23,-5,4]){
    const z=20.44;
    for(const y of [2.83,5.08,7.14])for(const u of [-1.34,1.34]){
      box(x+u,y-.08,z,.98,.14,.18,'#cfb699');
      box(x+u,y,z,.72,.68,.08,'#63534b');
      box(x+u,y,z-.05,.048,.68,.034,'#a69076');
    }
    for(const u of [-1.28,1.28]){
      box(x+u,0,z,.89,1.89,.12,'#74574a');
      box(x+u,1.84,z-.06,1.06,.15,.23,'#bc9e7d');
    }
  }
  for(const [x,z] of [[-5,8],[6,9],[7,16],[-10,22],[10,32]]){
    if(Math.hypot(x-px,z-pz)>48) continue;
    box(x,.02,z,1.43,.20,.85,'#a19883');
    box(x,.20,z,1.19,.25,.67,'#b5a68d');
    for(let i=0;i<4;i++){
      const u=x-.42+i*.27;
      jewel(u,.51,z+.05,.19,.26,.23,i%2?'#77844f':'#899663');
      if(i%2===0) jewel(u,.74,z+.12,.057,.085,.057,'#bd9461');
    }
  }
}
function romanDailyLife(){
  romanStreetDetails();
  if(Math.hypot(px-5,pz-19)<65)romanSpring();
  for(const [x,z,i] of [[-23,13,0],[-22,16,1],[8,22,2],[43,46,3],[46,17,4],[-34,-43,5],[-44,-38,6]]){
    if(Math.hypot(x-px,z-pz)>57) continue;
    const color=i%2?'#bb7754':'#9e6347';
    amphora(x,z,color);amphora(x+.63,z+.37,shade(color,1.12));
    box(x-.77,0,z+.50,.87,.40,.59,'#927351');
  }
  for(const [x,z] of [[-25,9],[-8,16],[7,32],[-42,-37],[42,34]]){
    if(Math.hypot(x-px,z-pz)<56)bench(x,z);
  }
  if(Math.hypot(px+23,pz-11)<55)marketStall(-23,11,'#aa654f');
  for(let row=0;row<5;row++)for(let col=0;col<8;col++){
    const x=-54+col*1.16,z=-50+row*1.86;
    if(Math.hypot(x-px,z-pz)>49) continue;
    const sway=.12*Math.sin(sceneTime*1.6+col*.3+row);
    poly([[x-.09,0,z],[x+.065,0,z],[x+sway,.56+(col%3)*.14,z+.13]],'#aa9254');
    poly([[x,0,z-.11],[x,0,z+.10],[x-sway*.6,.66,z]],'#b2a065');
  }
}

const romanGuides=[
 ['Livia','Auf dem Forum wird heute verhandelt.','Am Forum findest du den Zeitstrahl. Suche westlich der großen Nordstraße.','Hinter dem Forum wartet Cäsar. Er erzählt aus seiner Sicht.'],
 ['Titus','Hörst du den Jubel von der Rennbahn?','Der Circus liegt südöstlich vom Startplatz. Untersuche den Eingang auf der Nordseite.','Zum Limes geht es östlich am Circus vorbei und dann nach Süden.'],
 ['Marcia','Nach der Arbeit gehe ich ins Bad.','Folge der Nordstraße bis zur Querstraße. Östlich liegt die Therme.','Schau unter den Boden des Bads. Zwischen den Pfeilern strömte heiße Luft.'],
 ['Felix','Die Ränge im Kolosseum sind heute voll.','Der Eingang zum Kolosseum liegt auf der Südseite. Betritt es und untersuche die Arena.','Im Circus fahren Wagen. Im Kolosseum sitzt das Publikum rund um die Arena.'],
 ['Daria','Heute kommt Getreide vom Land.','Die Villa rustica liegt im Südwesten. Dort kannst du den Weg des Getreides verfolgen.','Im gallischen Dorf führt das Tor im Norden zum Stein in der Mitte.'],
 ['Aurelia','Ist das die Lieferung mit den Krügen?','Am Grenztor südlich von mir findest du den großen Marker für den Limes.','Die kleine Lichtkugel bei den Gefäßen gibt dir Beispiele für Handelswaren.'],
 ['Bero','Ich möchte Felle gegen Keramik tauschen.','Gehe zum Durchgang zwischen den Türmen. Am Tor kannst du die Hauptaufgabe öffnen.','Die hellen Kugeln sind freiwillig. Die großen Marker zählen für den Abschluss.']
].map(([n,voice,...tips])=>({n,voice,tips,kind:'talk'}));
function romeSpeakers(){
 const traders=borderMerchantPositions();
 return romanGuides.map((s,i)=>Object.assign(s,i<5?promenade(romanCivilianClocks[i]):traders[i-5]));
}
function romanChat(){
 let spoken=false;
 for(const s of romeSpeakers()){
  if(conversation?.speaker===s&&conversation.until>sceneTime){streetLabel(s.x,2.52,s.z,s.tips[s.tip],15,true);return}
 }
 for(const [i,s] of romanGuides.entries())if(!spoken&&Math.hypot(s.x-px,s.z-pz)<11&&(sceneTime+i*5)%18<5){
  streetLabel(s.x,2.52,s.z,s.voice,12,true);spoken=true;
 }
}
const romePosts=[
 [4,5,'← Forum','Kolosseum →'],[4,-5,'← Villa rustica','Circus →'],
 [-10,8,'← Cäsar','← Forum'],[-19,38,'← Palatin','Therme →'],
 [4,38,'Therme →','Legionslager →'],[32,9,'← Kolosseum','Übungsplatz →'],
 [26,-32,'← Gallisches Dorf','Limes →'],[43,-38,'← Dorf','Grenzweg →'],
 [40,-50,'Limes →','Kalkriese ↓'],[-18,-31,'← Villa rustica','Dorf →'],[-28,-5,'Tiber ↑','Circus →']
];
function romanSigns(){
 for(const [x,z,...labels] of romePosts){
  if(Math.hypot(x-px,z-pz)>55)continue;
  const foot=z<-72?kFloor(x,z):0;
  box(x,foot-.1,z,.21,3.64,.21,'#674833');
  box(x,foot-.1,z,.64,.66,.58,'#b49570');
  for(const [j,label] of labels.entries()){
   const h=foot+3-j*.87;
   box(x,h-.38,z,5.1,.76,.26,'#742f22');
   for(const y of [h-.35,h+.35])box(x,y,z,5.13,.052,.29,'#e4b460');
   ink(x,h,z-.17,label,4.78,.65,-1,25);
   ink(x,h,z+.17,label.replace(/[←→]/g,a=>a==='←'?'→':'←'),4.78,.65,1,25);
  }
 }
}
function romeMap(x,y){
 g.fillStyle='#867557';
 for(const u of weimarRoadXs)g.fillRect(x(u)-1.5,y(65),3,y(-65)-y(65));
 for(const v of weimarRoadZs)g.fillRect(x(-65),y(v)-1.5,x(65)-x(-65),3);
 g.strokeStyle='#e3ba84';g.lineWidth=1.5;
 for(const [a,b,w,h] of [[29,-20,21,10],[22,24,13,10]]){
  g.beginPath();g.ellipse(x(a),y(b),x(a+w)-x(a),y(b)-y(b+h),0,0,Math.PI*2);g.stroke();
 }
 g.fillStyle='#e3ba84';g.fillRect(x(31),y(-54),x(64)-x(31),2);
}
const romPhotos={
 'Circus Maximus':['Circus Maximus Rome.jpg','Die Rennbahn heute','Woran erkennst du noch die lang gestreckte Form?'],
 'Kolosseum':['Rome - Colosseum, interior overview.jpg','Blick ins Kolosseum','Vergleiche die Ränge mit der Spielwelt. Welche Teile fehlen heute?'],
 'Therme':['202610071203a Roemervilla Keller Hypokaustum.jpg','Bodenheizung einer römischen Villa als Vergleich','Wo konnte die warme Luft entlangströmen?'],
 'Gaius Julius Cäsar':['César (13667960455).jpg','Darstellung Cäsars','Was zeigt dir ein Porträt über das Aussehen? Was sagt es über die Macht der Person aus?']
};
function romePhoto(s){
 const photo=romPhotos[s.n],local=quellenDossiers[s.n]?.image;
 if(local||!photo)return '';
 const [file,label,task]=photo;
 const [id,by,lic]={
  'Circus Maximus':[18,'Tom Corser','by-sa/3.0'],
  'Kolosseum':[28,'SRP1998','by/4.0'],
  'Therme':[12,'© Hartmann Linge','by/4.0'],
  'Gaius Julius Cäsar':[15,'Gautier Poupeau','by/2.0']
 }[s.n];
 const url='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(" ","_"))+'?uselang=de';
 return `<figure class="learn-art"><img style="display:block;width:100%;max-height:300px;object-fit:contain;background:#272721" src="assets/rom-${id}.jpg" alt="${label}"><figcaption>${label} · ${by}, <a href="${url}" target="_blank" rel="noopener">Wikimedia Commons</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/${lic}/deed.de">CC ${lic.replace('/',' ').toUpperCase()}</a> · verkleinert</figcaption><p><strong>Schau genau hin</strong> ${task}</p></figure>`;

}
function initializeRome(list){
 const byName=n=>list.find(s=>s.n===n);
 for(const [n,h] of Object.entries({'Legionslager':6,'Forum Romanum':7,'Stadtviertel':9,'Villa rustica':6,'Palatin':6,'Gallisches Dorf':5,'Übungsplatz':3.7}))byName(n).height=h;
 const forum=byName('Forum Romanum');
 forum.extra[2][0]='Ordne die Ereignisse vom ältesten zum jüngsten. Beginne mit der höchsten Jahreszahl vor Christus. Trajan (117 n. Chr.), Beginn der Republik nach der Überlieferung (509 v. Chr.), Augustus (27 v. Chr.), Zerstörung Karthagos (146 v. Chr.).';
 byName('Limes').sample=['Von einem Turm aus konnten Menschen das Grenzgebiet überblicken und Reisende bemerken.','Keramik und Felle konnten den Besitzer wechseln. Am Übergang kamen Händler zusammen, obwohl der Verkehr kontrolliert wurde.'];
 byName('Limes').extra[1]='<p>Am Tor treffen sich zwei Händler. Auf der einen Seite liegen Felle, auf der anderen stehen Tonkrüge. Der Grenzort im Spiel steht stellvertretend für einen Ort fern der Stadt Rom.</p>';
 const oval=(cx,cy,rx,ry,c)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
 romanScenes['Circus Maximus']={title:'Eine Runde im Circus',caption:'Schematischer Blick von oben auf die Rennbahn.',art:'<rect x="17" y="24" width="406" height="191" rx="95" fill="#946041"/><rect x="35" y="43" width="370" height="153" rx="76" fill="#f3ce8c"/><rect x="94" y="106" width="252" height="25" rx="12" fill="#bc8857"/><path d="M95 77H340Q387 119 340 162H95Q46 119 95 77" stroke="#923726" stroke-width="4" fill="none"/><path d="M240 67l20 10-20 10M200 152l-20 10 20 10" fill="#923726"/>'+oval(98,119,10,10,'#792e23')+oval(341,119,10,10,'#792e23')+text(220,124,'Mittelmauer')+text(220,238,'An den roten Punkten wenden die Wagen.'),task:'Fahre die Runde mit dem Finger nach.',answer:'Die Wagen fahren auf der anderen Seite der Mauer zurück.'};
 romanScenes.Kolosseum={title:'Ein Oval voller Zuschauer',caption:'Vereinfachter Grundriss des Amphitheaters.',art:[0,1,2,3,4,5].map(i=>oval(220,118,200-i*20,104-i*10,['#9e6544','#be875a','#deb077','#efc790','#c98e5d','#f7dda4'][i])).join('')+text(220,123,'Arena')+text(220,68,'Ränge')+text(220,242,'Zuschauer saßen rings um die Arena.'),task:'Vergleiche die Arena mit der Rennbahn.',answer:'Hier fehlt die lange Mittelmauer. Alle blicken zur Mitte.'};
 romanScenes.Therme={title:'Wärme unter den Füßen',caption:'Modell einer römischen Fußbodenheizung im Schnitt.',art:rect(25,94,390,19,'#9b5836')+rect(25,205,390,12,'#8e694e')+[0,1,2,3,4].map(i=>rect(71+i*73,113,19,92,'#b3714c')).join('')+text(220,66,'Beheizter Fußboden')+text(220,240,'Warme Luft zwischen den Pfeilern')+'<path d="M23 174H390l-14 -10m14 10-14 10" stroke="#b84219" stroke-width="5" fill="none"/>',task:'Was trägt den Boden und wo ist Platz für Luft?',answer:'Die Pfeiler halten den Boden. Die Luft fließt durch die Zwischenräume.'};
}
