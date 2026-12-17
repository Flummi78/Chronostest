'use strict';
// Kalkriese ist eine eigene Exkursion. Ihre Aufgaben ändern bestehende Rom-Prüfungen nicht.
const kalkLessons=[
[51,-75,'Varus und der Marsch',5,'Silbermünzen aus Kalkriese. Wofür brauchten Soldaten unterwegs Geld?',
'Im Jahr 9 n. Chr. wollte Kaiser Augustus die römische Herrschaft östlich des Rheins sichern. Sein Statthalter Varus sprach Recht und verlangte Abgaben. Manche Gruppen arbeiteten mit Rom zusammen, andere wehrten sich. Im Herbst zog Varus mit drei Legionen, Hilfstruppen und einem Tross Richtung Winterlager. Zum Tross gehörten Menschen, Tiere und Wagen mit Vorräten.',
'Beobachte den Zug. Warum konnten die Soldaten bei Gefahr nicht sofort alle zusammen kämpfen?',
'Wagen und Gepäck brauchten Platz. Der Zug war lang und die hinteren Gruppen konnten die Spitze nur langsam erreichen.',
'Wozu diente der Tross?',['Er versorgte die Truppe.','Er erkundete allein die Strecke.','Er bildete die vorderste Kampfreihe.'],0],
[51,-92,'Arminius und die Falle',6,'Maske eines römischen Reiterhelms. Wer sie trug, wissen wir nicht.',
'Arminius gehörte zu den Cheruskern und hatte im römischen Heer gedient. Er kannte die Befehle und die Marschordnung. Er gewann Krieger verschiedener Gruppen für einen Angriff. Römische Autoren berichten, Varus habe von einem Aufstand erfahren. Auf dem Weg dorthin hätten sich Arminius und seine Verbündeten entfernt, angeblich um Unterstützung zu holen.',
'Stell dir vor, du bist ein Kundschafter von Varus. Formuliere eine Warnung und begründe sie mit zwei Kenntnissen des Arminius.',
'Ich würde weitere Kundschafter schicken. Arminius kennt die römische Marschordnung und versteht die Befehle. Er kann die Reaktion der Truppe vorhersehen.',
'Was erklärt das Vertrauen von Varus am ehesten?',['Alle Cherusker standen hinter Rom.','Arminius hatte für Rom gedient.','Arminius war Statthalter.'],1],
[33,-96,'Zwischen Berg und Moor',2,'Geländemodell von Kalkriese. Suche die flache Seite und den Hang.',
'Im Norden lag das Große Moor, im Süden der Kalkrieser Berg. Dazwischen gab es trockene Streifen, feuchte Stellen und Bäche. Wald wechselte sich mit offenem Land ab. Probiere den Boden nördlich des Weges aus. Im Schlamm kommst du langsamer voran. Cassius Dio schrieb lange nach der Schlacht über Sturm und Regen. Ob es genau hier so regnete, wissen wir nicht.',
'Vergleiche das Gehen auf dem Weg und im Moor. Warum war Ausweichen für eine lange Kolonne schwierig?',
'Im Moor sinken die Füße ein. Am Hang kostet das Steigen Kraft. Viele Menschen und Wagen mussten deshalb denselben trockenen Streifen nutzen.',
'Was ist eine Annahme der Spielszene?',['Die Lage des Berges','Die Lage des Moores','Der Regen genau an dieser Stelle'],2],
[17,-102,'Angriff am Engpass',3,'Römische Schleuderbleie aus Kalkriese. Solche Geschosse konnten aus der Entfernung treffen.',
'Die Angreifer nutzten ihre Ortskenntnis. Im Spiel kommen sie hinter Bäumen hervor und greifen eine Gruppe von der Seite an. Vorn stockt der Zug, hinten rücken weitere Soldaten nach. Die Römer versuchen, sich mit Schilden zu schützen. Einzelne Gruppen verlieren den Anschluss. Der genaue Weg der Truppen und die Reihenfolge der Angriffe sind unbekannt.',
'Beobachte die Schilde. Erkläre, weshalb ein Angriff von der Seite die Römer hier überraschen konnte.',
'Das Unterholz verdeckte die Angreifer. Auf dem schmalen Weg konnten die Soldaten ihre Reihen kaum drehen oder einander schnell helfen.',
'Was lässt sich aus einem Schleuderblei allein schließen?',['Die genaue Uhrzeit des Angriffs','Die Art der Munition','Der Name des Schützen'],1],
[1,-95,'Der Zug zerfällt',7,'Älteres Modell eines Walls. Seine Deutung als Versteck der Angreifer ist umstritten.',
'Antike Autoren berichten von Kämpfen über mehrere Tage. Die Römer versuchten, sich zu sammeln und Lager anzulegen. Sie gaben Gepäck auf. Immer weniger Soldaten konnten zusammen weiterziehen. Die Legionen XVII, XVIII und XIX wurden als Verbände vernichtet. Varus nahm sich das Leben. Manche Menschen entkamen, andere gerieten in Gefangenschaft. Die kleinen Gruppen im Spiel zeigen keine tatsächlichen Truppenstärken.',
'Ordne in deinem Heft und erkläre einen Zusammenhang. Verlust des Zusammenhalts – langer Marsch – Angriffe auf einzelne Gruppen.',
'Auf dem langen Marsch wurden einzelne Gruppen angegriffen. Weil sie sich nicht schnell gegenseitig erreichen konnten, verlor der Zug seinen Zusammenhalt.',
'Was bedeutet die Niederlage der drei Legionen?',['Die Verbände zerfielen, es gab Überlebende.','Niemand entkam.','Alle römischen Truppen verließen Europa.'],0],
[-15,-101,'Spurensuche am Oberesch',4,'Ausgrabung in Kalkriese. Auch der genaue Fundort ist ein wichtiger Hinweis.',
'Heute untersuchen Archäologinnen und Archäologen am Oberesch Spuren im Boden. Münzen helfen bei der Datierung. Maskenteile und andere Ausrüstung weisen auf römische Truppen hin. Viele Befunde sprechen für Kämpfe im Zusammenhang mit der Varusschlacht. Ein Erdwall wurde lange als Hinterhalt gedeutet. Gräben könnten aber auch zu einem römischen Lager gehören. Neue Funde können Erklärungen verändern.',
'Trenne Fund und Deutung. Was wurde ausgegraben und welche zwei Erklärungen für die Befestigung gibt es?',
'Gefunden wurden Spuren von Wall und Gräben. Denkbar sind eine Stellung für einen Angriff oder der Schutz eines römischen Lagers. Ein Modell zeigt eine mögliche Erklärung.',
'Was hilft besonders beim Datieren?',['Die Farbe des Waldes','Die Größe des Walls','Die Prägezeit einer Münze'],2],
[-30,-93,'Was blieb nach der Schlacht?',1,'Blick auf das heutige Gelände. Wie hat sich die Landschaft verändert?',
'Rom schickte erneut Truppen. Germanicus führte in den Jahren 14 bis 16 n. Chr. Feldzüge östlich des Rheins. Danach gab Rom den Plan auf, große Gebiete bis zur Elbe dauerhaft zu beherrschen. Handel und Kontakte gingen weiter. Viel später machten manche Menschen aus Arminius einen deutschen Nationalhelden namens Hermann. Im Jahr 9 gab es aber keinen deutschen Nationalstaat. Im Museum kannst du die Funde selbst untersuchen.',
'Jemand behauptet, nach der Schlacht seien die Römer sofort für immer verschwunden. Widerlege das mit einem Ereignis und einem Beispiel aus dem Alltag.',
'Germanicus kehrte mit Truppen zurück. Auch später handelten Menschen auf beiden Seiten des Rheins miteinander.',
'Warum ist „Deutschland gegen Rom“ irreführend?',['Der Rhein war damals unbekannt.','Verschiedene Gruppen hatten unterschiedliche Interessen.','Arminius kannte das römische Heer nicht.'],1]
].map(([x,z,n,pic,caption,text,task,takeaway,q,a,correct],i)=>({x,z,n,pic,caption,text,task,takeaway,q,a,correct,kind:'district',height:2.9,kalk:i+1,year:'9 n. Chr.'}));
function kalkPhoto(s){
 const [author,lic,file]=kalkCredits[s.pic-1];
 const link=(url,label)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>';
 const museum='https://www.kalkriese-varusschlacht.de/';
 return `<div class="chapter">Kalkriese · Spur ${s.kalk} von 7 · Rekonstruktion</div>
 <figure class="learn-art"><img style="display:block;width:100%;max-height:310px;object-fit:contain;background:#242d28" src="assets/kalk-${s.pic}.jpg" alt="${s.caption}"><figcaption>${s.caption}<br>${link('https://commons.wikimedia.org/wiki/File:'+file+'?uselang=de',author+' · Wikimedia Commons')} · ${link('https://creativecommons.org/licenses/by-sa/'+lic+'/deed.de','CC BY-SA '+lic)} · verkleinert</figcaption></figure>
 <details><summary>Mehr erfahren im Museum Kalkriese</summary><p>${link(museum+'die-varusschlacht.html','Die Varusschlacht')} · ${link(museum+'museum-park.html','Museum und Park')} · ${link(museum+'museum-park/ausstellungen/die-ausstellung-zur-varusschlacht.html','Originalfunde')} · ${link(museum+'die-varusschlacht/archaeologie-aktuell.html','Neue Ausgrabungen')}</p></details>`;
}
const kalkCredits=[["Stahlkocher", "3.0", "Kalkriese_Ort_der_Varusschlacht.jpg"], ["Fewskulchor", "3.0/de", "Gel%C3%A4ndemodell_Kalkriese.jpg"], ["Stahlkocher", "3.0", "Roemische_Schleuderbleie_Varus_Kalkriese.jpg"], ["Stahlkocher", "3.0", "Ausgrabung_bei_Kalkriese.jpg"], ["Carole Raddato", "2.0", "Cache_of_silver_dinarii_discovered_in_1987_on_the_site_of_the_Battle_of_Teutoburg_Forest%2C_Museum_und_Park_Kalkriese%2C_Germany_%289702930988%29.jpg"], ["Carole Raddato", "2.0", "Cavalry_Face-Mask_Helmet%2C_Museum_und_Park_Kalkriese%2C_Germany_%289603021153%29.jpg"], ["JordiCuber", "4.0", "Kalkrieser_Germanenwall_Modell.jpg"]];
const kClamp=t=>Math.max(0,Math.min(1,t)), kRoad=x=>-98+1.9*Math.sin(x/7);
function kOutside(){return roman&&!hall&&!colosseumInside&&!examMode&&!discoveryInside}
function kBlend(){return kOutside()?kClamp((-pz-57)/31):0}
function kTrack(x,z){return Math.min(Math.hypot(x-48,Math.min(0,z-kRoad(48))),Math.hypot(Math.max(0,x-48),z-kRoad(x)))}
function kWet(x,z){return z<-76&&z>kRoad(x)+2.4+1.6*Math.cos(x*.23)&&x<44&&x>-46&&Math.sin(.44*x+.29*z)+Math.sin(z*.64-x*.11)>-.86}
function kHeight(x,z){
 const t=kClamp((-z-72)/9)*kClamp((x+49)/11)*kClamp((81-x)/15);
 return t*(kClamp((kRoad(x)-z-3)/25)**1.4*(14+3*Math.sin(x/9))+kClamp((kTrack(x,z)-2)/6)*(.51*Math.sin(x*.21)*Math.cos(.25*z)+.27*Math.cos(z*.5))-(kWet(x,z)?.12:0));
}
function kColor(x,z){
 if(kTrack(x,z)<(Math.abs(x-17)<8?1.42:2.25))return '#917554';
 if(kWet(x,z))return '#41554b';
 return Math.cos(x*.36-z*.23)>.35?'#717244':'#58643d';
}
const kTrees=[],kLow=[];
{
 let seed=903;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<1950;i++){
  const x=rand()*117-48,z=-70-rand()*64,d=kTrack(x,z);
  if(d<2.8||kalkLessons.some(s=>Math.hypot(s.x-x,s.z-z)<3)||Math.hypot(x+22,z+96)<9||Math.hypot(x-43,z+89)<6)continue;
  const tall=i<460&&d>(Math.abs(x-17)<10?3:6);
  (tall?kTrees:kLow).push({x,z,y:kHeight(x,z),k:.7+rand()*.77,i});
 }
}
function kPass(x,z){
 if(z>=-66)return true;
 if(!(z>-119&&x>-37&&x<59&&(z<-82||Math.abs(x-48)<7)))return false;
 return !kTrees.some(t=>Math.abs(t.x-x)<.48&&Math.abs(t.z-z)<.48);
}
function kWood(){
 surfaceMaterial=0;
 for(let j=0;j<11;j++){
   const z=-70-j*5;
   jewel(-52,1,z,11,6+Math.sin(j)*1.6,8,'#465b46',j);
 }
 for(const {x,y,z,k,i} of kTrees){
 const d=Math.hypot(px-x,pz-z);
 if(d>56||(x-px)*projectedCamera.sy+(z-pz)*projectedCamera.cy< -12)continue;
 const tone=['#485934','#67723b','#375139','#797037','#535f32'][i%5];
 if(d>29){
 poly([[x-.24,y-.32,z],[x+.24,y-.32,z+.02],[x+.12,y+4.8*k,z+.18],[x-.12,y+4.8*k,z]],'#554733');
 for(const a of [0,1])poly([[x-2*k*a,y+3*k,z-2*k*(1-a)],[x,y+8*k,z],[x+2*k*a,y+3*k,z+2*k*(1-a)]],tone);
 continue;
 }
 if(i%5===1){leafTree(x,y-.23,z,k*1.52);continue}
 box(x,y-.35,z,.38*k,5.8*k,.39*k,'#594634');
 jewel(x,y+5.9*k,z,2.1*k,2.3*k,2*k,tone,i);
 if(d<18)for(const s of [-1,1]){
 const u=s*Math.cos(i),v=s*Math.sin(i);
 poly([[x,y+2*k,z],[x+1.7*k*u,y+4.4*k,z+1.7*k*v],[x,y+3*k,z+.18]],'#483c30');
 jewel(x+1.34*u*k,y+4.5*k,z+1.34*v*k,1.4*k,1.34*k,1.48*k,s<0?tone:'#576733',i);
 }
 }
 for(const {x,y,z,k,i} of kLow){
 if(Math.hypot(x-px,z-pz)>21)continue;
 if(kWet(x,z)){
 for(let j=0;j<4;j++)poly([[x+j*.1,y-.2,z],[x+j*.1+.08,y-.2,z+.02],[x+j*.16+.09*Math.sin(sceneTime*2+i),y+.66*k,z+.13]],'#9e9953');
 }else if(i%4===0)jewel(x,y+.21,z,.8*k,.66*k,.75*k,i%3?'#3f582f':'#84713b',i);
 else for(let j=-1;j<2;j++)poly([[x-.11,y-.09,z],[x+.11,y-.09,z+.12],[x+j*.28,y+.36*k,z+j*.28]],i%2?'#9b964a':'#708043');
 }
}
function kMan(x,z,dir,phase,guard=false,enemy=false,fallen=0){
 if(Math.hypot(x-px,z-pz)>35)return;
 const base=kHeight(x,z)-(kWet(x,z)?.14:0),c=Math.cos(fallen),s=Math.sin(fallen);
 const f=(u,y,v)=>enemy?[x+u,base+y,z+v]:[x+dir*(v*c+y*s),base+y*c-v*s+.55*s,z-dir*u];
 const b=(...args)=>localBox(f,...args),v=(...args)=>horseVolume(f,...args);
 const gait=.27*Math.sin(phase)*(guard?.17:1);
 for(const a of [-1,1]){
 b(a*.13,.09,a*gait,.18,.68,.19,enemy?'#544332':'#b28464');
 b(a*.13,.02,a*gait+.05,.2,.13,.31,'#412e22');
 b(a*.33,.91,-a*gait,.16,.51,.19,'#b78762');
 }
 b(0,.68,0,.54,.79,.38,enemy?'#716043':'#8c3530');
 b(0,1,0,.56,.45,.4,enemy?'#66533f':'#92918b');
 b(0,.93,0,.58,.09,.43,'#523825');
 v(0,1.64,0,.21,.23,.21,'#c89b73');
 v(0,1.78,-.04,.24,.17,.24,enemy?'#76492c':'#a7a69c');
 if(enemy){b(0,1.52,-.17,.43,.27,.15,'#76492c');v(-.35,1,.29,.45,.45,.07,'#4e644e')}
 else{
 b(0,1.76,.18,.47,.055,.15,'#c1ad79');
 b(-.33,.58,guard?.43:.29,.64,1,.1,'#932921');
 for(const a of [-1,1])b(-.33+a*.27,.59,guard?.49:.35,.035,.97,.03,'#e1b254');
 v(-.33,1.09,guard?.51:.37,.113,.108,.07,'#d7ad60');
 }
 b(.37,.26,-gait,.044,1.96,.044,'#573d27');b(.37,2.22,-gait,.06,.21,.06,'#c4c6bf');
}
function kScenes(){
 surfaceMaterial=-1;
 const t=sceneTime;
 // The groups are illustrative snapshots, with separate synchronized loops.
 for(let i=0;i<9;i++){
 const u=(t*1.45+i*1.95)%17.55;
 kMan(49-u,kRoad(49-u)+(i%2?.63:-.63),-1,u*4);
 }
 const p=t%14,run=Math.min(p,5)*1.45;
 for(let i=0;i<6;i++){
 const x=21-run+i*1.36+(i<2?Math.max(0,p-6)*-.88:0);
 const hit=(i===2||i===4)?kClamp((p-5-i*.45)*2.1)*1.48:0;
 kMan(x,kRoad(x)+(i%2?.57:-.45),-1,run*4+i,p>4,false,hit);
 }
 for(let i=0;i<4;i++){
 let x=13+i*2.35,u=kClamp((p-2-i*.4)/2.6)*kClamp((13-p)/3);
 kMan(x,kRoad(x)-6.7+u*5,1,u*19,u>.92,true);
 if(u>.75&&p<8){const a=(p*1.25+i*.23)%1;box(x,1.58+.46*Math.sin(a*Math.PI)-.64*a,kRoad(x)-2+2.6*a,.052,.054,.92,'#886540')}
 }
 for(let i=0;i<2;i++){
 const u=(t*(i?.69:1.25)+3*i)%16,x=5-u;
 kMan(x,kRoad(x)+(i?3.9:0),-1,u*4);
 }
 for(const x of [8,3,-5,-11]){
 const z=kRoad(x)-1.4,y=kHeight(x,z);
 box(x,y+.04,z,.66,.09,1,'#892e28');jewel(x,y+.15,z,.14,.08,.14,'#bd9461');
 box(x+.6,y+.08,z,.06,.07,2.14,'#563e2a');
 }
 for(const [x,z] of [[39,-99],[7,-100]]){
 const y=kHeight(x,z);
 box(x,y+.53,z,2.15,.22,1.27,'#64452a');
 for(const a of [-1,1]){box(x,y+.75,z+a*.61,2.15,.38,.09,'#89643a');
 for(const e of [-1,1])jewel(x+e*.72,y+.42,z+a*.74,.43,.43,.095,'#533820')}
 for(const a of [-1,1])jewel(x+.46*a,y+1,z,.46,.52,.5,'#c5ad7f');
 }
 surfaceMaterial=0;
 // A modern excavation window, beyond the narrated battle.
 if(px<12&&pz<-68){
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const x=-19+i,z=-103+j,y=kHeight(x,z);
   box(x,y-.16,z,.98,.25,.98,['#7d5739','#936948','#71523a'][(i+j)%3]);
   if((i+j)%3===1)jewel(x,y+.14,z,.14,.045,.13,'#c8b994');
  }
  for(const x of [-19.5,-14.5])for(const z of [-103.5,-100.5])box(x,kHeight(x,z)-.13,z,.075,.78,.075,'#e1c383');
  for(const i of [-1,1]){
   const x=-29+i*.9,z=-95,y=kHeight(x,z);
   box(x,y-.2,z,1.66,1.14,.91,'#68513c');box(x,y+.94,z,1.7,.08,.94,'#d4ba91');
   if(i===1)for(let n=0;n<6;n++)jewel(x+.46*Math.cos(n*4),y+1.05,z+.23*Math.sin(n*4),.15,.048,.15,'#a4a599');
   else {jewel(x,y+1.36,z,.33,.41,.25,'#837865');for(const a of [-1,1])box(x+a*.12,y+1.42,z+.22,.13,.06,.05,'#282820');}
  }
 }
 for(const a of kalkLessons){
 const {x,z}=a,y=kHeight(x,z);
 box(x,y-.15,z,.19,1.94,.18,'#493522');box(x,y+1,z,1.14,.75,.19,'#513021');
 for(const dir of [-1,1])ink(x,y+1.39,z+.11*dir,'0'+a.kalk,.93,.6,dir,22);
 }
}
function kWeather(){
 const m=kBlend();if(!m)return;
 g.save();
 const rain=kClamp(Math.sin(sceneTime*.24)+.26);
 g.globalAlpha=m;g.fillStyle='rgba(151,168,173,.14)';g.fillRect(0,0,W,H);
 for(let i=0;i<4;i++){
 const u=((sceneTime*.027+i*.31)%1)*1.8-.4;
 const fog=g.createRadialGradient(W*u,H*.43,0,W*u,H*.43,W*.46);
 fog.addColorStop(0,'rgba(215,228,228,.22)');fog.addColorStop(1,'rgba(200,218,218,0)');
 g.fillStyle=fog;g.fillRect(0,0,W,H);
 }
 if(rain>0){
 g.globalAlpha=m*rain*.46;g.strokeStyle='#e2f5fc';g.beginPath();
 for(let i=0;i<130;i++){
 let x=W*((i*.618+sceneTime*.14)%1),y=H*((i*.447+sceneTime*(.93+i%4*.19))%1);
 g.moveTo(x,y);g.lineTo(x+2,y+7+i%9)
 }g.stroke();
 }
 g.restore();
}
function kMap(x,y){
 g.save();g.fillStyle='#49625a';g.fillRect(x(-37),y(-82),x(59)-x(-37),y(-119)-y(-82));
 g.strokeStyle='#d5b776';g.lineWidth=3;g.beginPath();g.moveTo(x(48),y(-53));g.lineTo(x(48),y(kRoad(48)));
 for(let j=48;j>=-34;j--)g.lineTo(x(j),y(kRoad(j)));g.stroke();
 g.fillStyle='#ffe39c';g.font='bold 11px system-ui';g.textAlign='center';g.fillText('Kalkriese',x(9),y(-80));g.restore();
}
let kNotice=false;
function kHud(){
 if(!kOutside()){kNotice=false;return}
 const here=pz<-66;
 const h=document.querySelector('#hud b'),d=document.querySelector('#progress');
 const title=here?'Kalkriese · 9 n. Chr.':'CHRONOS · IMPERIUM ROMANUM · 5.3.3';
 if(h.textContent!==title)h.textContent=title;
 const progress=here?'Spuren · '+kalkLessons.filter(stationFinished).length+' / 7':'Gelöst: '+done.size+' / '+count();
 if(d.textContent!==progress)d.textContent=progress;
 if(pz>-60)kNotice=false;
 if(here&&!kNotice&&!introActive&&O.hidden){
 kNotice=true;resetMovement();show('<div class="learn-kicker">Schauplatzwechsel · 9 n. Chr.</div><h2>Die Varusschlacht bei Kalkriese</h2><p>Du betrittst den Schauplatz eines echten historischen Ereignisses nahe Osnabrück. Du reist gerade durch Raum und Zeit. Der Limes hinter dir entstand erst später.</p><p>Folge dem Weg nach Süden und dann nach Westen. Beobachte, wie der Zug der Römer auseinanderbricht. Die Szenen zeigen einen möglichen Verlauf der mehrtägigen Kämpfe. Als Zeitreisender kannst du durch die nachgestellten Szenen laufen. Wir wissen nicht genau, wo jeder Angriff stattfand.</p><p>Untersuche die sieben nummerierten Stationen. Die hellblauen Punkte auf der Karte werden nach Abschluss grün. Dieser Lernweg ist freiwillig.</p><button onclick="closePanel()">Spurensuche beginnen</button>');
 }
}
