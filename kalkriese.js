'use strict';
// Kalkriese ist eine eigene Exkursion. Ihre Aufgaben ändern bestehende Rom-Prüfungen nicht.
const kalkLessons=[
[51,-99,'Varus und der Marsch',5,'Silbermünzen aus Kalkriese. Wofür brauchten Soldaten unterwegs Geld?',
'Im Jahr 9 n. Chr. wollte Kaiser Augustus die römische Herrschaft östlich des Rheins sichern. Sein Statthalter Varus sprach Recht und verlangte Abgaben. Manche Gruppen arbeiteten mit Rom zusammen, andere wehrten sich. Im Herbst zog Varus mit drei Legionen, Hilfstruppen und einem Tross Richtung Winterlager. Zum Tross gehörten Menschen, Tiere und Wagen mit Vorräten.',
'Beobachte den Zug. Warum konnten die Soldaten bei Gefahr nicht sofort alle zusammen kämpfen?',
'Wagen und Gepäck brauchten Platz. Der Zug war lang und die hinteren Gruppen konnten die Spitze nur langsam erreichen.',
'Wozu diente der Tross?',['Er versorgte die Truppe.','Er erkundete allein die Strecke.','Er bildete die vorderste Kampfreihe.'],0],
[51,-116,'Arminius und die Falle',6,'Maske eines römischen Reiterhelms. Wer sie trug, wissen wir nicht.',
'Arminius gehörte zu den Cheruskern und hatte im römischen Heer gedient. Er kannte die Befehle und die Marschordnung. Er gewann Krieger verschiedener Gruppen für einen Angriff. Römische Autoren berichten, Varus habe von einem Aufstand erfahren. Auf dem Weg dorthin hätten sich Arminius und seine Verbündeten entfernt, angeblich um Unterstützung zu holen.',
'Stell dir vor, du bist ein Kundschafter von Varus. Formuliere eine Warnung und begründe sie mit zwei Kenntnissen des Arminius.',
'Ich würde weitere Kundschafter schicken. Arminius kennt die römische Marschordnung und versteht die Befehle. Er kann die Reaktion der Truppe vorhersehen.',
'Was erklärt das Vertrauen von Varus am ehesten?',['Alle Cherusker standen hinter Rom.','Arminius hatte für Rom gedient.','Arminius war Statthalter.'],1],
[33,-120,'Zwischen Berg und Moor',2,'Geländemodell von Kalkriese. Suche die flache Seite und den Hang.',
'Im Norden lag das Große Moor, im Süden der Kalkrieser Berg. Dazwischen gab es trockene Streifen, feuchte Stellen und Bäche. Wald wechselte sich mit offenem Land ab. Probiere den Boden nördlich des Weges aus. Im Schlamm kommst du langsamer voran. Cassius Dio schrieb lange nach der Schlacht über Sturm und Regen. Ob es genau hier so regnete, wissen wir nicht.',
'Vergleiche das Gehen auf dem Weg und im Moor. Warum war Ausweichen für eine lange Kolonne schwierig?',
'Im Moor sinken die Füße ein. Am Hang kostet das Steigen Kraft. Viele Menschen und Wagen mussten deshalb denselben trockenen Streifen nutzen.',
'Was ist eine Annahme der Spielszene?',['Die Lage des Berges','Die Lage des Moores','Der Regen genau an dieser Stelle'],2],
[17,-126,'Angriff am Engpass',3,'Römische Schleuderbleie aus Kalkriese. Solche Geschosse konnten aus der Entfernung treffen.',
'Die Angreifer nutzten ihre Ortskenntnis. Im Spiel kommen sie hinter Bäumen hervor und greifen eine Gruppe von der Seite an. Vorn stockt der Zug, hinten rücken weitere Soldaten nach. Die Römer versuchen, sich mit Schilden zu schützen. Einzelne Gruppen verlieren den Anschluss. Der genaue Weg der Truppen und die Reihenfolge der Angriffe sind unbekannt.',
'Beobachte die Schilde. Erkläre, weshalb ein Angriff von der Seite die Römer hier überraschen konnte.',
'Das Unterholz verdeckte die Angreifer. Auf dem schmalen Weg konnten die Soldaten ihre Reihen kaum drehen oder einander schnell helfen.',
'Was lässt sich aus einem Schleuderblei allein schließen?',['Die genaue Uhrzeit des Angriffs','Die Art der Munition','Der Name des Schützen'],1],
[1,-119,'Der Zug zerfällt',7,'Älteres Modell eines Walls. Seine Deutung als Versteck der Angreifer ist umstritten.',
'Antike Autoren berichten von Kämpfen über mehrere Tage. Die Römer versuchten, sich zu sammeln und Lager anzulegen. Sie gaben Gepäck auf. Immer weniger Soldaten konnten zusammen weiterziehen. Die Legionen XVII, XVIII und XIX wurden als Verbände vernichtet. Varus nahm sich das Leben. Manche Menschen entkamen, andere gerieten in Gefangenschaft. Die kleinen Gruppen im Spiel zeigen keine tatsächlichen Truppenstärken.',
'Ordne in deinem Heft und erkläre einen Zusammenhang. Verlust des Zusammenhalts – langer Marsch – Angriffe auf einzelne Gruppen.',
'Auf dem langen Marsch wurden einzelne Gruppen angegriffen. Weil sie sich nicht schnell gegenseitig erreichen konnten, verlor der Zug seinen Zusammenhalt.',
'Was bedeutet die Niederlage der drei Legionen?',['Die Verbände zerfielen, es gab Überlebende.','Niemand entkam.','Alle römischen Truppen verließen Europa.'],0],
[-15,-125,'Spurensuche am Oberesch',4,'Ausgrabung in Kalkriese. Auch der genaue Fundort ist ein wichtiger Hinweis.',
'Heute untersuchen Archäologinnen und Archäologen am Oberesch Spuren im Boden. Münzen helfen bei der Datierung. Maskenteile und andere Ausrüstung weisen auf römische Truppen hin. Viele Befunde sprechen für Kämpfe im Zusammenhang mit der Varusschlacht. Ein Erdwall wurde lange als Hinterhalt gedeutet. Gräben könnten aber auch zu einem römischen Lager gehören. Neue Funde können Erklärungen verändern.',
'Trenne Fund und Deutung. Was wurde ausgegraben und welche zwei Erklärungen für die Befestigung gibt es?',
'Gefunden wurden Spuren von Wall und Gräben. Denkbar sind eine Stellung für einen Angriff oder der Schutz eines römischen Lagers. Ein Modell zeigt eine mögliche Erklärung.',
'Was hilft besonders beim Datieren?',['Die Farbe des Waldes','Die Größe des Walls','Die Prägezeit einer Münze'],2],
[-30,-117,'Was blieb nach der Schlacht?',1,'Blick auf das heutige Gelände. Wie hat sich die Landschaft verändert?',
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
const kClamp=t=>Math.max(0,Math.min(1,t)), kRoad=x=>-122+1.9*Math.sin(x/7);
function kOutside(){return roman&&!hall&&!colosseumInside&&!examMode&&!discoveryInside}
function kBlend(){return kOutside()?kEase((-pz-54)/64):0}
function kTrack(x,z){return Math.min(Math.hypot(x-48,Math.min(0,z-kRoad(48))),Math.hypot(Math.max(0,x-48),z-kRoad(x)))}
function kWet(x,z){return z<-100&&z>kRoad(x)+2.4+1.6*Math.cos(x*.23)&&x<44&&x>-46&&Math.sin(.44*x+.29*z)+Math.sin(z*.64-x*.11)>-.86}
function kHeight(x,z){
 const t=kClamp((-z-72)/9)*kClamp((x+49)/11)*kClamp((81-x)/15);
 return t*(kClamp((kRoad(x)-z-3)/25)**1.4*(14+3*Math.sin(x/9))+kClamp((kTrack(x,z)-2)/6)*(.51*Math.sin(x*.21)*Math.cos(.25*z)+.27*Math.cos(z*.5))-(kWet(x,z)?.12:0));
}
function kColor(x,z){
 if(z>-94&&Math.abs(x-48)<2.1)return "#a18a69";
 if(kTrack(x,z)<(Math.abs(x-17)<8?1.42:2.25))return '#917554';
 if(kWet(x,z))return '#41554b';
 return Math.cos(x*.36-z*.23)>.35?'#717244':'#58643d';
}
const kEase=t=>{t=kClamp(t);return t*t*(3-2*t)};
const kCarts=[[39,-123],[7,-124]];
function kCartBlocks(x,z){
 return kCarts.some(([a,b])=>Math.abs(x-a)<1.61&&Math.abs(z-b)<1.32);
}
function kLane(x,z){
 for(const [a,b] of kCarts){
  const w=kEase((5.5-Math.abs(x-a))/3.25);
  z+=w*Math.max(0,b+1.91-z);
 }
 return z;
}
const kRaid=[[11.2,1.1,2.4,1.5,2.4],[15.4,2.2,1.6,-1.7,1.8],[18.6,1.5,2.7,1.3,1.5],[21,3.8,1.8,-1.4,2.3],[13.2,5.1,1.7,.7,1.9]];
function kBattle(t){
 const p=t%16,cycle=Math.floor(t/16);
 for(let i=0;i<9;i++){
  const u=(t*1.45+i*1.95)%17.55,x=49-u;
  kMan(x,kLane(x,kRoad(x)+(i%2?.63:-.63)),-1,u*4);
 }
 for(let i=0;i<6;i++){
  const stop=4.2+i*.28,run=Math.min(p,stop)*1.48;
  const hit=i===2?5.4:i===4?7.2:i===3?10.3:40;
  const f=kClamp((p-hit)/(i===4?1.14:.84)),stumble=Math.sin(f*Math.PI);
  let x=21-run+i*1.36-(i<2?Math.max(0,p-6)*.95:0)+.36*stumble+(i===5?kEase((p-8)/3)*2:0);
  // The rear guard moves around the fallen line on the clear northern shoulder.
  const detour=i===5?kEase((p-5.3)/1.8):0;
  if(i===5)x=21-run+i*1.36-12.65*kEase((p-7.15)/8.7);
  const lane=i===5?.69+detour*1.24:i===3?.69-1.33*kEase((p-8.6)/1.65):i%2?.69:-.56;
  const z=kLane(x,kRoad(x)+lane+.14*Math.sin(i+p)*kClamp(hit-p));
  kMan(x,z,-1,run*4+i+(i===5?4*(21-run+i*1.36-x):0)+(i<2?Math.max(0,p-6)*5:0),p>stop&&i>=2&&(i!==5||p<7.15),false,f,i);
 }
 for(const [i,[start,delay,duration,curve,rest]] of kRaid.entries()){
  const a=p-delay;const speed=i===2?1.34:1;const progress=kEase(a/(duration*speed)),retreat=kEase((a-duration*speed-rest-1.6)/(2.5*speed));
  const lunge=kEase((a-duration*speed)/.4)-kEase((a-duration*speed-.45)/.7);
  const u=progress-retreat,side=i===2?-1:1;
  const x=start+curve*Math.sin(u*2.7)+.4*Math.sin(i+cycle*4)*u+.27*lunge;
  const z=kRoad(x)-side*(7.2-u*(5.2+.22*Math.sin(i+cycle))-.72*lunge);
  kMan(x,z,side,(progress+retreat)*22+i,u>.95,true,0,i,lunge,.41*curve*(1-u)+.36*Math.sin(i+cycle));
  if(i%2===0&&a>duration*speed-.45&&a<duration*speed+.15){
   const b=(a-duration*speed+.45)/.6;
   box(x,1.52+.48*Math.sin(b*Math.PI)-.6*b,z+side*2.3*b,.052,.054,.92,'#886540');
  }
 }
 for(let i=0;i<2;i++){
  const u=(t*(i?.69:1.25)+3*i)%16,x=5-u;
  kMan(x,kLane(x,kRoad(x)+(i?3.9:0)),-1,u*4);
 }
}

const kTrees=[],kLow=[];
{
 let seed=903;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<1950;i++){
  const x=rand()*117-48,z=-94-rand()*64,d=kTrack(x,z);
  if(kCartBlocks(x,z)||d<2.8||kalkLessons.some(s=>Math.hypot(s.x-x,s.z-z)<3)||Math.hypot(x+22,z+120)<9||Math.hypot(x-43,z+113)<6)continue;
  const tall=i<460&&d>(Math.abs(x-17)<10?3:6);
  (tall?kTrees:kLow).push({x,z,y:kHeight(x,z),k:.7+rand()*.77,i});
 }
}
for(let i=0;i<198;i++){
 const z=-67-27*((i*.618034)%1),d=(-z-67)/27;
 const x=48+(i%2?1:-1)*(3.65+14*((i*.3117)%1));
 if(i%11===0||i%5===0&&d>.45)kTrees.push({x,z,y:kHeight(x,z),k:.58+d*.5,i});
 else kLow.push({x,z,y:kHeight(x,z),k:.55+d*.53,i});
}
// The wall follows the former southern limit. A single cut leads into the valley.
const kSignXs=[-59,-41,-21,-1,22,38,58];
function kWallBlocked(x,z){
 return (z< -64.32&&z> -69.1&&Math.abs(x-48)>2.55)||
 (Math.abs(z+64.12)<.48&&kSignXs.some(a=>Math.abs(x-a)<.49));
}
function kBorder(){
 if(pz>0||pz< -124)return;
 const mat=surfaceMaterial;
 surfaceMaterial=0;
 const top=x=>2.22+.14*Math.sin(.63*x)+.08*Math.sin(x*2.7);
 function edge(x){
  const h=top(x);
  return [[x,-.18,-64.7],[x,h*.55,-65.35],[x,h,-65.84],[x,h+.07,-67.42],[x,-.18,-68.86]];
 }
 for(const [a,b] of [[-72,45],[51,72]]){
  for(let x=a;x<b;x+=3){
   if(Math.abs(x-px)>59)continue;
   const l=edge(x),r=edge(x+3);
   for(let j=0;j<4;j++)poly([l[j],r[j],r[j+1],l[j+1]],shade(['#654632','#805737','#65703c','#514c32'][j],1+.09*Math.sin(x)));
   if(x===a||x+3===b)poly(x===a?l:r,'#715236');
   if(Math.abs(x-px)>32||Math.abs(pz+66)>30)continue;
   const h=top(x);
   for(let j=0;j<3;j++){
    const u=x+j+.5;
    box(u,-.04,-64.92,.17,1.49+.18*Math.cos(u),.2,'#533a27');
    jewel(u,top(u)+.05,-66.24,.7,.24+.12*Math.sin(u),.79,j%2?'#65723f':'#76854c');
   }
   for(let j=0;j<5;j++)box(x+1.5,.25+j*.21,-64.81,3.02,.105,.1,j%2?'#886040':'#a4784b');
  }
 }
 for(const x of [45,51]){
  box(x,0,-66.3,.46,3.47,.5,'#583b25');
  for(const h of [.45,2.4,3.11])box(x,h,-66.3,.52,.11,.56,'#b99561');
 }
 box(48,3,-66.3,6.6,.88,.36,'#473422');
 for(const s of [-1,1])ink(48,3.44,-66.3+s*.21,s>0?'KALKRIESE':'ROM',5.9,.75,s,32);
 for(const x of kSignXs){
  if(Math.abs(px-x)>30)continue;
  box(x,0,-64.12,.21,2.7,.21,'#553921');
  box(x,1.79,-64.12,4.85,.78,.19,'#412c20');
  for(const y of [1.79,2.52])box(x,y,-64.12,4.9,.055,.22,'#daa957');
  ink(x,2.18,-63.99,x<48?'← Kalkriese':'Kalkriese →',4.46,.65,1,29);
  const dir=x<48?1:-1;
  for(const s of [-1,1]){
    const z=-62.48;
    poly([[x+dir*.85,.045,z],[x-dir*.23,.045,z+s*.66],[x-dir*.76,.045,z+s*.66],[x+dir*.32,.045,z]],'#ffda83');
  }
 }
 surfaceMaterial=mat;
}
// Match the rendered 2 m tiles and the diagonal used by romanGroundOverlook.
function kWater(x,z){
 return kWet(2*Math.floor(x/2)+1,2*Math.floor(z/2)+1);
}
function kFloor(x,z){
 const a=2*Math.floor(x/2),b=2*Math.floor(z/2),u=(x-a)/2,v=(z-b)/2;
 return (1-Math.max(u,v))*kHeight(a,b)+Math.min(u,v)*kHeight(a+2,b+2)+
 (u>v?(u-v)*kHeight(a+2,b):(v-u)*kHeight(a,b+2));
}
function kWade(x,z){
 let sum=0;
 for(const j of [-.42,0,.42])for(const i of [-.42,0,.42])if(kWater(x+i,z+j))sum++;
 return sum/9;
}
function kRipples(x,z,y,phase){
 for(const r of [.32,.53]){
  const radius=r+.057*Math.sin(phase*1.35);
  for(let i=0;i<11;i++){
   const point=(j,w)=>[x+w*Math.cos(j*Math.PI/6),y+.033,z+w*Math.sin(j*Math.PI/6)*.65];
   poly([point(i,radius),point(i+1,radius),point(i+1,radius+.035),point(i,radius+.035)],'#acc8b7');
  }
 }
}

function kPass(x,z){
 if(kWallBlocked(x,z))return false;
 if(kCartBlocks(x,z))return false;
 if(z>=-66)return true;
 if(!(z>-143&&x>-37&&x<59&&(z<-106||Math.abs(x-48)<9)))return false;
 return !kTrees.some(t=>Math.abs(t.x-x)<.48&&Math.abs(t.z-z)<.48);
}
function kWood(){
 surfaceMaterial=0;
 for(let j=0;j<11;j++){
   const z=-94-j*5;
   jewel(-61,0,z,9,3+Math.sin(j)*1.1,7,'#465b46',j);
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
function kMan(x,z,dir,phase,guard=false,enemy=false,fallen=0,i=0,strike=0,turn=0){
 if(Math.hypot(x-px,z-pz)>35)return;
 const wet=kWade(x,z),surface=kFloor(x,z);
 const base=surface-wet*(.51+.035*Math.sin(phase));
 if(wet>.44&&Math.hypot(x-px,z-pz)<23)kRipples(x,z,surface,sceneTime+i);
 phase*=1-.28*wet;
 const bend=Math.sin(Math.PI*fallen),fall=kEase((fallen-.15)/.85),back=i===4?-1:1;
 const theta=back*(1.55*fall+.13*Math.sin(3*Math.PI*fallen)*fall)+.18*strike;
 const c=Math.cos(theta),s=Math.sin(theta),rot=turn+(i===3?.95:-.34)*fall;
 const fx=enemy?Math.sin(rot):dir*Math.cos(rot),fz=enemy?dir*Math.cos(rot):Math.sin(rot);
 const f=(u,y,v)=>{
  const crouch=.32*bend+.12*strike;
  const h=y-crouch*kClamp(y/.76),forward=v*c+h*s;
  return [x+fz*u+fx*forward,base+h*c-v*s+.34*fall,z-fx*u+fz*forward];
 };
 const b=(...args)=>localBox(f,...args),v=(...args)=>horseVolume(f,...args);
 const gait=.27*Math.sin(phase)*(guard?.17:1)*(1-fall)+.19*bend;
 for(const a of [-1,1]){
 b(a*(.13+.09*fall),.09,a*gait,.18,.68,.19,enemy?'#544332':'#b28464');
 b(a*(.13+.09*fall),.02,a*gait+.05,.2,.13,.31,'#412e22');
 b(a*(.33+.18*bend+.12*fall),.91+.2*strike,-a*gait+.24*strike,.16,.51,.19,'#b78762');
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
 if(fall>.38)return;
 b(.37,.26,-gait+.24*strike,.044,1.96,.044,'#573d27');b(.37,2.22,-gait+.24*strike,.06,.21,.06,'#c4c6bf');
}
function kScenes(){
 surfaceMaterial=-1;
 const t=sceneTime;
 // The groups are illustrative snapshots, with separate synchronized loops.
 kBattle(t);
 for(const x of [8,3,-5,-11]){
 const z=kRoad(x)-1.4,y=kHeight(x,z);
 box(x,y+.04,z,.66,.09,1,'#892e28');jewel(x,y+.15,z,.14,.08,.14,'#bd9461');
 box(x+.6,y+.08,z,.06,.07,2.14,'#563e2a');
 }
 for(const [x,z] of kCarts){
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
   const x=-19+i,z=-127+j,y=kHeight(x,z);
   box(x,y-.16,z,.98,.25,.98,['#7d5739','#936948','#71523a'][(i+j)%3]);
   if((i+j)%3===1)jewel(x,y+.14,z,.14,.045,.13,'#c8b994');
  }
  for(const x of [-19.5,-14.5])for(const z of [-127.5,-124.5])box(x,kHeight(x,z)-.13,z,.075,.78,.075,'#e1c383');
  for(const i of [-1,1]){
   const x=-29+i*.9,z=-119,y=kHeight(x,z);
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
 const rain=kStorm(sceneTime);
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
 g.save();
 g.lineWidth=3;g.strokeStyle='#976343';
 for(const [a,b] of [[-66,45],[51,66]]){g.beginPath();g.moveTo(x(a),y(-66));g.lineTo(x(b),y(-66));g.stroke()}
 g.strokeStyle='#f0c987';g.lineWidth=2;g.beginPath();g.moveTo(x(-66),y(-62));g.lineTo(x(66),y(-62));g.stroke();
 g.fillStyle='#49625a';g.fillRect(x(-37),y(-106),x(59)-x(-37),y(-143)-y(-106));
 g.strokeStyle='#d5b776';g.lineWidth=3;g.beginPath();g.moveTo(x(48),y(-53));g.lineTo(x(48),y(kRoad(48)));
 for(let j=48;j>=-34;j--)g.lineTo(x(j),y(kRoad(j)));g.stroke();
 g.fillStyle='#ffe39c';g.font='bold 11px system-ui';g.textAlign='center';g.fillText('Kalkriese',x(9),y(-104));g.restore();
}
let kNotice=false;
function kHud(){
 if(!kOutside()){kNotice=false;return}
 const here=pz<-88;
 const h=document.querySelector('#hud b'),d=document.querySelector('#progress');
 const title=here?'Kalkriese · 9 n. Chr.':'CHRONOS · IMPERIUM ROMANUM · 5.4.5';
 if(h.textContent!==title)h.textContent=title;
 const progress=here?'Spuren · '+kalkLessons.filter(stationFinished).length+' / 7':'Gelöst: '+done.size+' / '+count();
 if(d.textContent!==progress)d.textContent=progress;
 if(pz>-60)kNotice=false;
 if(here&&!kNotice&&!introActive&&O.hidden){
 kNotice=true;resetMovement();show('<div class="learn-kicker">Schauplatzwechsel · 9 n. Chr.</div><h2>Die Varusschlacht bei Kalkriese</h2><p>Du betrittst den Schauplatz eines echten historischen Ereignisses nahe Osnabrück. Du reist gerade durch Raum und Zeit. Der Limes hinter dir entstand erst später.</p><p>Folge dem Weg nach Süden und dann nach Westen. Beobachte, wie der Zug der Römer auseinanderbricht. Die Szenen zeigen einen möglichen Verlauf der mehrtägigen Kämpfe. Als Zeitreisender kannst du durch die nachgestellten Szenen laufen. Wir wissen nicht genau, wo jeder Angriff stattfand.</p><p>Untersuche die sieben nummerierten Stationen. Die hellblauen Punkte auf der Karte werden nach Abschluss grün. Dieser Lernweg ist freiwillig.</p><button onclick="closePanel()">Spurensuche beginnen</button>');
 }
}

// Atmosphere uses the same unlocked Web Audio context as the hall effects.
let kMix=null,kLast=-1;
const kStorm=t=>kClamp(Math.sin(t*.24)+.26);
function kAudio(){
 const amount=kBlend();
 if(!amount||!effectsOn||document.hidden||!riftBus||riftBus.context.state!=='running'||!O.hidden||introActive||worldFinale){
  if(kMix){
   const old=kMix,c=old.bus.context;
   old.bus.gain.setTargetAtTime(0,c.currentTime,.075);
   for(const node of old.loops)node.stop(c.currentTime+.4);
   old.loops[0].onended=()=>old.bus.disconnect();kMix=null;
  }
  kLast=-1;return;
 }
 const c=riftBus.context,now=c.currentTime,t=sceneTime,rain=kStorm(t);
 if(!kMix){
  const bus=c.createGain();bus.gain.value=0;bus.connect(riftBus);
  const noise=c.createBuffer(1,3*c.sampleRate,c.sampleRate),d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const loops=[];
  function layer(type,hz,q){
   const n=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();
   n.buffer=noise;n.loop=true;f.type=type;f.frequency.value=hz;f.Q.value=q;
   v.gain.value=0;n.connect(f);f.connect(v);v.connect(bus);n.start(0,Math.random()*2);loops.push(n);
   return [v.gain,f.frequency];
  }
  kMix={bus,loops,wind:layer('bandpass',380,1.55),water:layer('highpass',2100,.5),rumble:layer('lowpass',98,1.4),next:0};
 }
 const m=kMix;
 if(now>=m.next){
  const gust=.5+.3*Math.sin(t*1.44)+.2*Math.cos(t*2.7);
  const ramp=(param,val)=>param.setTargetAtTime(val,now,.18);
  ramp(m.bus.gain,amount);ramp(m.wind[0],.17+.18*gust+.23*rain);
  ramp(m.wind[1],230+gust*250+rain*110);ramp(m.water[0],.063*rain);
  ramp(m.rumble[0],.51*rain**3*(.35+gust));m.next=now+.12;
 }
 const distance=Math.hypot(px-16,pz+122),level=kClamp(1-distance/34);
 if(kLast>=0&&t-kLast<.6&&level>0){
  const event=sec=>Math.floor((t-sec)/16)>Math.floor((kLast-sec)/16);
  for(const sec of [3.9,4.6,5.88,7.88,10.94])if(event(sec)){
   playRiftSound(m.bus,'clang',level*.74);playRiftSound(m.bus,'metal',level*.34,.17);
  }
  for(const sec of [2.4,6.6,10.1])if(event(sec)){
   const i=(Math.floor(t/16)+[2.4,6.6,10.1].indexOf(sec))%3;
   const data=atob(kCalls[i]),clip=c.createBuffer(1,data.length/2,10000),a=clip.getChannelData(0);
   let peak=.001;
   for(let j=0;j<a.length;j++){a[j]=((data.charCodeAt(2*j)|(data.charCodeAt(2*j+1)<<8))<<16>>16)/32768;peak=Math.max(peak,Math.abs(a[j]))}
   const speed=.93+Math.random()*.24;
   for(const [delay,gain] of [[0,.37],[.21,.084],[.39,.038]]){
    const src=c.createBufferSource(),v=c.createGain();src.buffer=clip;src.playbackRate.value=speed;
    v.gain.value=level*gain/peak;src.connect(v);v.connect(m.bus);
    src.onended=()=>{src.disconnect();v.disconnect()};src.start(now+delay);
   }
  }
 }
 kLast=t;
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)kAudio()});

const kCalls=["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/v8DAAcACAD0//n/DgAIAPj/AQAFAAYADgATAAcA/f8CAAEACwAJAAIABAAEAAkACgAdAA4A+/8NAAQACwAXAA0ADAAaAAwA+P8NABkA+f/t/wwAAQD1/xAAEAD6//T///8JAPv/+f/y//T/AgDy/+v/8f/7//T/5f/l/+X/3//f/+f/6v/k/9b/4f/r/+X/6v/q/+H/5v/y/+7/+v8EAPv/9/8FAA4ADwAaABcAJQAgABgAMwA0ACUALAA1ACAAJQA1AC8AKQAZAB4ALgAqAB0AIwAdAAsAFgAOAP///v/3//z//f/x//P/9v/p/+X/6v/h/+H/3P/X/+X/2P/T/+T/4P/W/+T/5v/l/+D/3f/q/+b/4v/u//v/6//o//H/+P8CAPb/9f/8/wIAAQARABkADQAQAA8AFwAVABUAGQAUABQAEQAXABwAIAAbAA4AEAAQABIAFwAXABMABgAJAA4ABQAEAAMA+f/1//r//v///wEA+//7//n/9/8BAPv/7v/v//P/7//4/wAA+P/5//b/8f/1//f/9f/y//D/8v/3//r/AAAGAPv/8/////3/9//+//v///8CAPv/CQANAAgACQAKAA4ABwAFAAkADwANAAIACgATAAoACwAQAAoAAAABAAMAAQAAAP7//////wIAAgADAAcA///5//n//v8BAPf/9f/4//X/9v/1//v/+f/0//f/+v/9//b/+f8AAP3/+v/3//v////4//n////8//n/+v8EAAMAAgABAAAAAQD8/wIACAAFAP7/BAALAAkACgANAAoACQAGAAMACAAGAAgACwAJAAYABQAHAAYABgD+//3/AQD5//z//v/6//v//P/7//j/+v/7//n/9v/6//r/9//0//X/+v/4//n/+//8/wAA/v/9/wEAAgABAAEABQAHAAMABQAIAAYAAwAIAAsACwAGAAUACAAHAAYACAAGAAMABAAFAAcABwAFAAQAAwD9//z//v8BAP7//P/8//z//P/6//v/+f/5//r/+f/7//n/+P/3//n/+P/5//j/+v/+//z//v////3//v/7//v//v8CAAAAAAACAP//AgAEAAQABQADAAMABAADAAUABQAFAAUABwAIAAQABQAGAAIABAACAAQABAADAAEAAgAEAAIAAwAFAAUAAQD//wMABgADAAMAAwADAAIA/v8BAAQAAwD////////9/wEA///+/wEAAAD///3/AAAAAAAAAAD6//3//v/7//v/+//8//v/+v/7//v//P/8//r//P/8//r//P/9//z/+//+////AAAAAP/////9//3//v8BAAAAAAABAAEAAQACAAIAAQACAAAA//8AAAEAAQABAAIAAwACAAEABAAFAAIAAAAAAAAAAgADAAAAAQABAAEAAAD//wEAAQACAAAAAgADAAMABAADAAQAAgACAAQAAwADAAMAAQADAAIAAwADAAAAAQAAAAAAAgABAAEAAAD9/////v/+/wAA//////3///////z//P/+/////v/9//7//v/+//7//f/+//7//f////7//f//////AAD///7///8AAAAAAAAAAAEA/////wEAAgAAAAAAAAABAAAA//8AAAAAAAAAAAAAAAAAAAEAAAAAAAEAAAAAAAAA///+/wAA/////wEA//8AAAEAAAABAAIAAAAAAAEAAgABAAEAAQACAAMAAgABAAEAAgABAAIAAwADAAIAAQAAAAAAAQAAAAAA//8AAAAA/v/+////AAD+//7//v/+//7//v////////////7//v/+////AAD+//7/AAAAAP///v8BAAEAAAAAAAEAAQAAAAAAAQABAAEAAAABAAEAAgABAAEAAgACAAIAAQABAAIAAQABAAEAAQABAAAAAAAAAP7///8AAAAA//////////////////////////////////8=", "xv+2/z4AfwBUAPf/OwD3AEUAgf98/5v/6//B/8X/dgDd/5T/fwBNAP//VwDW/7r/DwCp/5b/LP8g/24AbwB8/yoAOwCj/2X/S/88AC4Am/8XAHYANgC8/0v/O/9N/5b/3v/M/9H/pf8SAKUAYAAtAGQAu/+A/zwAggCIAEgASgD4/xcAGQG/AUIBcgBdAMz/oP/P/6MAHQGs/8v/1gDW/6n/HwA9AJ8A4/9Q////JwCw/6//BgC0/8v+g/7a/vv+r/5X/6IAZgDO/+f/dgCIAG3/g/+JAOkAkgBZAO8AogEmAZEAvwDrAE4AOAC7AK8A7wC1AJYA4QDTAAcAaQDtAD0AAgCBAJMA2f+F/8L/2//o/+T/LgCZAK3/c/7N/tH+Zv7S/kP/Jf/I/m7+jf7W/pH+mP70/uT+Qf9L/9/+QP/9/5r/8/6u/qb+hv/P/9/+Ff9GAPX/2/7p/k7/bf8h/+P+MwBZAYUA9P/iADEBMQHkAVQCYAKkAq8CawLfAmoDmANQBPcEMQXfBScKqQ2aDBkMwQtoCdMGDwTfAoMCI//p+rj41Pat8yvxRPCT77fuX+4j7+fwLvL08hT1lPcr+ZL7/P1Y//oAdgHNAFMBCwJfAkwD0APuA0sEHAQFBKgEtgWnBjAHtQdUCHcIyAflB8wIewj7BvEFWwWHBDcD4wHyAfkBJQCc/mX+YP7u/aH8bPyc/W39y/y0/Zj+Zv51/pn/DQAjA4IJmQsFDH8NwgwfC80I6wUZBUwDbP6J+tb3n/Po7qXrK+qm6Szosedq6brqxOtu7QzwxfNZ92T6pf2yANkCRARnBRIHLAiMCO0Jywp3CrAKCgvbCvoKiQsUDL8MzwwhDN4LsgslCq4IyghhCGoGygR2A60B7/+c/XX8CP24+z36WPpP+ZX4qfj4+D/7Nv3I/bD/vgFKAj4CfwZpDjYRlhEDFHsThA8OCiwFggOK/6v45vRD8eXq+eRp4R3g1t8T3zHgzePC5nXpsu0J88v4xP3MATIG9gnIC/UMkg1iDW4N3Qz5C9oLpQsHC3wKtwneCKoIqwj7CD4JmwmHCoUKBApyCYwIbAd1Ba8D2AIQAQD/+v1l/CP7QPo/+c35ePrN+dT5xPpy+8f7RvzY/SYArwFnAscH3A9JESkRNRT2EwEQsQrkBbYDXP+G97vyRu+y6J/itN8l3jTdLN1s3/zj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rv/h/wsATACEAKwASQHxATYCkAL3Ag4D0wJiAtgBOQFiAJj/6/5R/sX9RP0C/c38i/x6/JD8m/zB/P38U/26/Q7+f/7x/kX/k//j/xcAKgBIAHIAjACoAL0A4AAIAQYBEQE/AVEBOgFRAXYBaAFqAXEBcAFqAU8BOQElAewAqgCTAGQADwDm/83/nf94/23/af9Y/0T/S/9e/03/Qv9m/43/nf+z/+L/DgAWACYAMgA5AEUATwBKAFcAyAAAAfMAEQEyASkBAAHVAL4AjABGABoAAQDb/7f/o/+O/37/Yf9H/0X/Qf8q/yv/KP8j/zv/QP89/03/Sv88/zX/N/88/0L/Uf9W/23/nv/A/8f/1v/1/xIAIAAyAEUATgBiAHsAjACcAKoAqgDDANIAxQDIAMAAsgCoAJkAggBtAGQAUgAvACEAKwAWAPP/9/8CAPT/5P/g/+P/5v/r/97/2//j/9z/2P/V/8j/xP/S/9P/zP/P/9T/2P/X/9H/3f/d/9T/3P/Z/9D/3//n/97/5//1//7/BAALABMAGAAcABwAEQAMAAkAAAD4/wAABQADAPn/AAAUABEABAAMABUAEQAZACIAJAAcAB4AGQARABQACwAGAA8AGAAVAAgABwAIAAgA+//3//v/9f/0//L/6P/x//////////n/+f8BAP//AQD3//T/+//7//H/6P/t//z/BQAFAAYADQALAAgAFwAUAA0ADgAWABYAEAATAAcABQAFAAoABQD0//3/AgDu/+j/6//i/9n/3P/r/+z/6v/y//f/9P/6/wkAAAD//xAAFgAFAAQAEgASAAAA9v/7//H/6f/p/9//3v/h/+r/8//n/+b/9v/4//H/6v/q/+r/5v/o//L////5//3/FAAbABoAIQAgAB8AJAAqACgAGQAhACoAHQAWABkAHwAlAB4AHAAfAB4AEQAVABMADAAGAP7/CAD9//H/7//k/9n/2P/S/8b/w//A/8L/yP/J/9X/4v/l//f/BQAKABcAHwAdACMALwAsACsAIQAfACEAJAAdABcAFgASABMADwANAAIABQALAAAABAAFAP//AQALAAgA9//v//X/7v/e/+P/8//p/+v/9P/w//n//f8DAAcACgAHABIADwABAPv//v8KAAMAAAAAAAcA/v/6/wAA8//v//L/7v/y//v/9//7/wEAAgACAP//BwAPAAUA+v/2////CAAJAAMADAASAA4ACwD9/wYAAgDy/+r/6//s/+r/5f/u//X/6f/d/9r/2P/V/8//zv/f/+7/9//x//b/DAASAB4AHwAaACsALwAfACAAIQAkACgAIgAsACsAHQAaABYAEgACAAIABQD5//X/+v/6//T/+P/4//7/BgALAAIA//8HAP3/AAD5//D/8v/v/+H/2//b/9j/3P/W/9L/2//r//f//P8BAAsAEwAZABgAIgAnACIAGgAdAB4AFQAJAAAA/f/9//X/9v8BAAYA///+/wAA9//9/wQABwD///T/8P/o/+X/6P/q/+L/4//z//f/+////xAAGQAWABoAKAAsABwAIQAlABMACgAKAP//+//9//f/9//8////AwABAAsAFAAaABUACQASAAwA+//y/+3/9P/t/+7/7//o/+j/3//g/9//3//f/+H/6P/z//v/BAAMAAgABAAGAAsADwAaABkAGQAlACwAIQAWAB8AFwAFAPr////6//T/7f/j/9z/3//i/+L/4//Z/9v/5P/n/+L/8f8BAAIADQAYACQAJwAdACAAHQARAAcACQAOAAgADwATAAkACAAAAP3/AwD9//j/9//y/+z/7P/h/9r/4P/k/9//1v/V/+X/6P/d/9//7P/2/wEABAAPABkAEgAPABUAGwAeAB4AGwAeACQAKgAfABUAEwANAAwACQAJAAcABAAEAAEAEAAQAAkADgAIAA8AGwAdACEAKQAkABMADwAaAA4A/f8JAAMA+f8EAAcA+f/y//r//f/v//L/7f/m//H/6v/Z/9T/4//k/9D/x//K/8T/wP+//8L/xv/B/8L/w//I/9X/2P/W/+L/8//z//z/DQAYABcAIwAxADcARQBLAF4AXgBZAGkAagBeAF8AYgBKAEAAQwA7ACwAFgAUABwAHAARAA0ACwAGAAkA9v/i/+H/4P/h/93/0//Y/97/1//S/9b/1f/b/9X/zP/d/9H/xf/R/9T/y//W/93/5P/c/9b/5v/h/9z/6P/5/+r/3v/a/+L/9P/p/9//5v///wQADgAeACQAMQAwADgAMwA0AD4ANgA1AC8AKgApADQANQAbABUAHAAeACQALAAxABgAFQAeAP7/7P/0/+f/2v/g/+v/5//x//f//P/9////GAATAPX/8P/7/+z/8f8BAPb/9f/x/9v/z//Q/9j/zv/H/9P/2f/V/97/+f/u/9n/8//8/+n/7//x/wEAEQABABIAIgAnADEALQBDAEQAMgAyAEEASAArACAANQAuAB8AHgAUAAMA/f/6/+v/5//o/+j/5f/x//f/8/8EAAoA///4/wQAEAD4/+H/5f/e/9X/xf/J/8//yv/S/9n/6P/f/+H/+P8HAAIA7v/t/wMA+f/l/+7/7//s/+L/9//9//3/AAD+/wQA+f8AABMAHwASAB4AOQBCADwAQABAAEsASQAvAC0ALAAxADEAJAAXAAoABQD8//T/3v/U/+D/yv+9/8P/uP+2/8D/y//D/8T/2P/d/9D/3//s/+j/2v/W/+f/6//r//f/AAAYACMAGgAkADcAQAA6AEIAVQBJADwARgBDAC0ALQA7AD4AKwAVABgAFgALAAgAAgD6///////9//r/9//2//f/5f/U/8//3//c/8v/y//K/83/wv++/73/y//c/9//4v/j/+L/3v/o//D/9f/3//3/FQAWABUAGAAXAB4AGQAQABEAJgApABwAIQAcAB0AIAAfACEAIwAiACEAGwAZABcAEQASABsAJQASAAEACAD7//X/7v/v//r/9v/r/+j/9//0//T/AwAVABAA+f8BABcAEQAEAAUACwAMAPP/6P/0/wAA9P/n/+7/5//t/+z/5P/y//z/+//u//T/9//2//j/6//q//X/7v/j/+T/7f/w/+v/7//y//n/AQD5//z/BAAAAAIACAAJAAUADQAUABUAFAASABEACwAHAAcADwANAAoADgAPAAsABwAGAAMABgAEAPz/9//7//7/+f///wcABAD8/wQAEQAKAPv/9f/y//r/BADz/+7/+P/4//b/7P/3/wMAEQA="];
