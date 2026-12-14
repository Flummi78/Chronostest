'use strict';
// Zeitweg: drei direkt verbundene Felder mit jeweils 132 × 132 Spieleinheiten.
const timeChapters=['Altsteinzeit','Jungsteinzeit','Bronzezeit'];
const timeDates=['ca. 2,6 Mio. – 9600 v. Chr.','ca. 5500 – 2200 v. Chr.','ca. 2200 – 800 v. Chr.'];
const ageOfX=x=>x<66?0:x<198?1:2;
function farmLesson(n,x,z,photo,caption,text,context,tasks,sample,q,a,correct,takeaway){
 return {n,x,z,photo,caption,text,context,extra:['','',tasks],sample,q,a,correct,takeaway,year:timeChapters[ageOfX(x)],color:'#bd8245',height:2.9};
}
const fieldLessons=[
farmLesson('Im Langhaus',101,18,'haus','So könnte ein Haus ausgesehen haben. Suche die Holzpfosten unter dem Dach.',
'Eine Familie kocht am offenen Feuer. Im hinteren Teil steht Vieh hinter einem Gatter. Das ist unsere mögliche Geschichte zum Haus. Was lässt sich davon überprüfen? Im Boden bleiben oft dunkle Flecken zurück, wo Holzpfosten standen. Viele Flecken in Reihen zeigen, wie lang ein Haus war. Im Spiel siehst du Wände aus Zweigen und Lehm. Durch eine Öffnung im Giebel zieht Rauch ab.',
'Die genaue Raumaufteilung und der Rauchabzug sind Vermutungen. Ob Tiere regelmäßig mit im Langhaus lebten, ist für die frühe Jungsteinzeit unklar. Eindeutige Viehboxen kennen wir aus späteren Häusern der Bronzezeit. Wer sesshaft wurde, blieb länger an einem Ort. Das erleichterte das Lagern von Korn. Bei einer schlechten Ernte konnte eine Familie aber nicht einfach ihre Felder mitnehmen.',
['Vergleiche das Hausmodell mit dem Spiel. Was verraten Pfostenspuren, was bleibt offen?','Stell dir vor, du musst zwischen einem festen Haus und einem beweglichen Lager wählen. Begründe deine Wahl mit einem Vorteil und einem Nachteil.'],
['Pfostenreihen zeigen den Grundriss. Ein Stall und die genaue Dachöffnung sind damit noch nicht bewiesen.','Ich wähle das Haus. Ich kann Vorräte lagern, bin aber auf die Ernte vor Ort angewiesen.'],'Welche Spur zeigt den Grundriss?',['Rauch über dem Dach','Reihen von Pfostenlöchern','Ein Getreidekorn'],1,'Wir unterscheiden Spuren im Boden und die Deutung beim Nachbauen.'),
farmLesson('Vom Wald zum Kornfeld',122,-13,'heu','Rekonstruktion einer Sichel aus Holz und Feuerstein. Wo sitzt die Schneide?',
'Im Frühjahr brauchst du Platz und Licht für deine Saat. Menschen fällten Bäume und entfernten Sträucher. Das nennt man Rodung. Manchmal verbrannten sie getrocknete Pflanzenreste. Das Feuer räumte Flächen frei, die Asche lieferte für kurze Zeit Nährstoffe. Diese Brandrodung war eine Möglichkeit. Nicht jedes Feld entstand so. Im Spiel zeigen drei Streifen Wald, Stümpfe und dunklen Boden.',
'Auf den Feldern wuchsen Einkorn und Emmer, zwei frühe Weizenarten. Mit einer Sichel schnitt man die Halme. Körner für das nächste Jahr mussten trocken bleiben. Forschende finden verkohlte Körner und Holzkohle. Ein Waldbrand kann ebenfalls Kohle hinterlassen. Darum prüfen sie mehrere Spuren zusammen.',
['Erkläre die Schritte vom Wald bis zur Ernte. Nutze das Bild der Sichel.','Unter einem Feld liegt Holzkohle. Beweist das Brandrodung? Begründe und nenne eine weitere hilfreiche Spur.'],
['Menschen rodeten den Wald, säten Korn und schnitten die Halme mit der gebogenen Sichel.','Nein. Auch ein natürlicher Brand hinterlässt Kohle. Getreidereste aus derselben Zeit wären ein Hinweis auf Anbau.'],'Weshalb blieb Korn übrig?',['Als Saat für das nächste Jahr','Damit kein Licht aufs Feld fiel','Weil es nicht essbar war'],0,'Mehrere Spuren zusammen erlauben bessere Schlüsse als ein einzelner Fund.'),
farmLesson('Die Herde am Dorf',139,19,'rind','Heutiges Rind auf einer Weide. Welche Bedürfnisse erkennst du? Das Foto zeigt keine jungsteinzeitliche Rasse.',
'Nahe beim Dorf grasen Rinder. Schafe und Ziegen lieferten ebenfalls Fleisch und Häute. Manche Gemeinschaften nutzten Milch. Wer Tiere hält, braucht jeden Tag Wasser und Futter. Im Winter wächst kaum Gras. Die Menschen mussten rechtzeitig Futter sammeln oder geeignete Weideplätze finden. Zäune schützten auch die Felder vor hungrigen Tieren.',
'Über viele Generationen wählten Menschen Tiere aus, die sich gut halten ließen. Dadurch veränderten sich die Herden. Knochen aus Siedlungen verraten, welche Arten vorhanden waren. Reste von Milchfett in Gefäßen können Milchnutzung belegen. Auch Menschen in Dörfern jagten und sammelten weiter.',
['Vergleiche Jagd und Tierhaltung. Nenne einen Vorteil und eine neue tägliche Pflicht.','Stell dir vor, die Weide trocknet aus. Wie versorgst du die Herde, ohne die Ernte zu verlieren?'],
['Bei einer Herde sind Tiere in der Nähe. Ich muss ihnen aber täglich Wasser und Futter geben.','Ich führe sie zu einer anderen Weide mit Wasser und halte sie durch einen Zaun vom Korn fern.'],'Was spricht für Milchnutzung?',['Ein Zaun','Ein Pfostenloch','Milchfett in einem Topf'],2,'Viehhaltung ermöglichte planbarere Versorgung und verlangte tägliche Arbeit.'),
farmLesson('Ton und Fäden',154,-12,'krug','Funde aus der Schweiz. Suche einen Hohlraum zum Aufbewahren und eine ebene Fläche zum Mahlen.',
'Wer länger an einem Ort lebte, konnte schwere Mahlsteine und zerbrechliche Töpfe leichter behalten. Aus Ton formten Menschen Gefäße. Sie ließen den Ton trocknen und brannten ihn im Feuer. So wurde er hart. Ein großer Topf konnte Korn aufnehmen, in einem anderen ließ sich Brei kochen.',
'Auf dem Webplatz hängen Fäden senkrecht. Tongewichte ziehen sie straff. Ein zweiter Faden wird abwechselnd davor und dahinter geführt. So entsteht Stoff. Flachs ist eine Pflanze, deren Fasern sich zu Fäden drehen lassen. Stoff verrottet häufig. Gewichte aus gebranntem Ton können Jahrtausende überdauern.',
['Wähle zwei Dinge aus dem Foto. Erkläre an ihrer Form, wofür sie geeignet waren.','Warum können wir auf Webarbeit schließen, auch wenn der Stoff fehlt?'],
['In die Vertiefung eines Topfes passt Vorrat. Auf einer breiten Steinfläche lassen sich Körner zerreiben.','Tongewichte können erhalten bleiben. Sie hielten die Fäden straff.'],'Wozu dienten die Gewichte?',['Zum Ernten','Zum Spannen der Fäden','Zum Färben'],1,'Die Form eines Fundes liefert Hinweise auf seine Verwendung.'),
farmLesson('Die Werkstatt der Bronzezeit',222,14,'himmel','Himmelsscheibe von Nebra. Unterscheide das Grundmaterial von der goldenen Verzierung.',
'Ötzi kannte Kupfer. Viel später verbreitete sich in Mitteleuropa ein neues Material. Handwerker mischten Kupfer und Zinn. Eine solche Metallmischung heißt Legierung. Zinnbronze ist meist härter als reines Kupfer. Sie ließ sich in Formen gießen. So entstanden zum Beispiel Armringe. Auch Stein, Holz und Ton blieben in Gebrauch.',
'Vom Erz im Gestein bis zum fertigen Schmuck waren viele Arbeitsschritte nötig. Manche Menschen übten bestimmte Arbeiten besonders häufig und wurden darin geschickt. Das nennt man Spezialisierung. Wer lange in der Werkstatt arbeitete, brauchte auch Nahrung und Hilfe aus anderen Haushalten. Die Scheibe auf dem Foto besteht aus Bronze mit Goldauflagen. Die grüne Schicht entstand erst im Lauf der Zeit.',
['Vergleiche Ötzis Kupfer mit Zinnbronze. Wie unterscheiden sich die Materialien?','Erkläre an einem Beispiel, warum die Werkstatt auf andere Menschen angewiesen war.'],
['Kupfer ist ein einzelnes Metall. Bronze aus Kupfer und Zinn ist eine meist härtere Mischung.','Ein Handwerker braucht Erz und Essen. Andere Menschen beschaffen Rohstoffe oder bauen Korn an.'],'Was bedeutet Spezialisierung?',['Eine Arbeit besonders gut beherrschen','Alles allein herstellen','Immer weiterziehen'],0,'Spezialisierte Arbeit verbindet Menschen mit unterschiedlichen Aufgaben.'),
farmLesson('Tausch über weite Wege',261,-15,'korn','Einkorn auf einem heutigen Pflanzenfoto. Welchen Teil könnte eine Bauernfamilie als Vorrat transportieren?',
'In einem Dorf wächst Getreide. Anderswo gibt es Kupfererz. Zinn ist wiederum an anderen Orten zu finden. Wie konnten Menschen an alle diese Dinge kommen? Sie tauschten Waren und gaben Geschenke weiter. Manche Stücke gelangten über viele Zwischenstationen von einem Gebiet in ein anderes. Wege durch Täler und Fahrten auf Flüssen verbanden Siedlungen.',
'Stell dir einen Tausch vor. Deine Familie hat einen Sack Korn übrig. Eine Nachbarin kennt Reisende mit Metall. Ihr könnt Korn gegen einen Ring tauschen. Das ist ein Beispiel. Das Foto beweist diesen Handel nicht. Für echte Hinweise untersuchen Forschende winzige Bestandteile im Metall und vergleichen sie mit Erzen aus verschiedenen Regionen.',
['Erfinde eine Tauschkette mit drei Beteiligten. Was erhält jede Person?','Ein Ring enthält Metall aus einem fernen Gebirge. Muss die Person, die ihn trug, selbst dort gewesen sein? Erkläre.'],
['Ich gebe einer Händlerin Korn. Sie gibt mir einen Ring. Die Händlerin tauscht das Korn in der Werkstatt gegen neuen Schmuck.','Nein. Metall oder Ring können über viele Hände weitergereicht worden sein.'],'Was kann ein Metallvergleich zeigen?',['Den Namen des Besitzers','Den genauen Tauschpreis','Eine mögliche Herkunft'],2,'Rohstoffe reisten oft weiter als einzelne Menschen.'),
farmLesson('Das Rätsel von Nebra',305,14,'ort','Der Fundort auf dem Mittelberg heute. Vergleiche ihn mit der Scheibe unten.',
'Um 1600 v. Chr. wurde auf dem Mittelberg bei Nebra im heutigen Sachsen-Anhalt eine Bronzescheibe zusammen mit anderen Gegenständen niedergelegt. Auf der Scheibe siehst du goldene Punkte, eine Sichel und eine runde Fläche. Viele Forschende deuten die Punkte als Sterne. Die runde Fläche könnte die Sonne oder den Vollmond zeigen.',
'Die Scheibe wurde mehrfach verändert. Heute fehlen Teile. Warum Menschen sie vergruben, wissen wir nicht sicher. Die Finder gruben ohne Erlaubnis. Dadurch gingen Hinweise auf die Lage der Dinge verloren. Bei einer wissenschaftlichen Grabung werden Fundort, Tiefe und Nachbarfunde genau dokumentiert.',
['Beschreibe zwei sichtbare Formen. Schreibe danach eine mögliche Deutung und markiere sie mit „vielleicht“.','Warum ist ein Foto vom Fundort allein zu wenig? Nenne zwei Dinge, die ein Grabungsteam festhalten sollte.'],
['Ich sehe eine Sichel und goldene Punkte. Vielleicht stellen die Punkte Sterne dar.','Das Foto zeigt den Ort heute. Man muss außerdem die Tiefe und die Lage der anderen Funde festhalten.'],'Welche Aussage ist eine Beobachtung?',['Die Scheibe war ein Geschenk.','Auf der Scheibe sind Punkte.','Die Scheibe gehörte einem König.'],1,'Beobachten und Deuten sind zwei verschiedene Schritte.')
];
const timePictures={
 haus:['Rekonstruktion eines Langhauses im Modell','Silar','by-sa/3.0'],
 krug:['Jungsteinzeitliche Funde · Bernisches Historisches Museum','Sandstein','by/3.0'],
 rind:['Rind heute · Vergleichsfoto','Ikiwaner','by-sa/3.0'],
 heu:['Nachbau einer Sichel · Neanderthal Museum','Ökologix / Fährtenleser','gemeinfrei'],
 himmel:['Himmelsscheibe von Nebra · Foto des Originals','WFS.Berlin','CC0'],
 korn:['Einkorn · Vergleichsfoto','USDA','gemeinfrei'],
 ort:['Mittelberg bei Nebra heute','Medien-GbR.de','by-sa/3.0']
};
function timePhoto(k,caption){
 const [title,credit,lic]=timePictures[k];
 const license=lic.includes('/')?'<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/'+lic+'/deed.de">CC '+lic.replace('/',' ').toUpperCase()+'</a>':lic;
 return '<figure class="learn-art"><img loading="eager" style="width:100%;height:auto;max-height:300px;object-fit:contain;background:#efe5d2" src="assets/zeit-'+k+'.jpg" alt="'+title+'"><figcaption><b>'+title+'</b> · '+credit+' · '+license+' · Wikimedia Commons</figcaption></figure><p class="source">'+caption+'</p>';
}
function timeVisual(s){
 if(s===mineLesson)return '<h3>Unter Tage · Fund oder Rekonstruktion?</h3>'+timePhoto('mal',s.caption)+timePhoto('welt','So könnte die Arbeit im Salzbergwerk Hallstatt ausgesehen haben. Suche die Lichtquellen und die Menschen, die Lasten tragen.')+timePhoto('sack','Achte auf die Riemen. Wo lag das Gewicht der Last?')+timePhoto('pick','Auch dieses Arbeitsgerät stammt aus Hallstatt. Wie unterscheidet sich sein Material von dem des Sacks?');
 if(s===forgeLesson)return '<h3>Schmiede und Gießerei</h3>'+timePhoto('metall','Dieses Kupfer kommt in der Natur bereits als Metall vor. Vergleiche seine Farbe mit der Scheibe.')+timePhoto('himmel',s.caption);
 return '<div class="learn-kicker">'+s.year+' · '+timeDates[ageOfX(s.x)]+'</div>'+timePhoto(s.photo,s.caption)+(s.photo==='ort'?timePhoto('himmel','Was kannst du sehen, was vermutest du?'):'');
}
const timeExtras=[
 [98,29,'Spuren im Stall','Hier leben Menschen und Vieh unter einem Dach. Das ist eine mögliche Rekonstruktion. Suche das Gatter. Welche Bodenspuren könnten die Pfosten hinterlassen?'],
 [106,22,'Wie zieht der Rauch ab?','Warme Luft steigt auf. Im Spiel kann Rauch durch die Giebelöffnung entweichen. Das Dach selbst hat sich nicht erhalten. Zeige, was wir beim Nachbau ergänzen mussten.'],
 [121,-30,'Schwarze Erde','Asche enthält Pflanzennährstoffe. Wind und Regen können sie forttragen. Vergleiche die Stümpfe mit den dunklen Resten. Was würdest du vor einer Ausgrabung fotografieren?'],
 [156,-24,'Gewichte am Webstuhl','Die Gewichte halten die senkrechten Fäden straff. Suche die waagerechten Fäden. Was würde ohne Gewichte passieren?'],
 [171,20,'Ein kleiner Speicher','Auf Pfosten lagern Vorräte über dem feuchten Boden. Finde zwei Gefahren für Getreide. Denke an Regen und Mäuse.'],
 [243,25,'Ein Ring mit Geschichte','Ein beschädigter Armring ließ sich einschmelzen. Das sparte wertvolles Metall. Was benutzt du heute ein zweites Mal?'],
 [286,-19,'Der Grabhügel','Unter manchen Hügeln der Bronzezeit liegen Gräber. Beigaben sind Dinge, die Menschen den Toten mitgaben. Warum wissen wir dadurch noch nicht sicher, welchen Beruf jemand hatte?']
].map(([x,z,n,text])=>({x,z,n,text,height:2.1,kind:'stone-info'}));
const timeSigns=[[0,10,0],[72,7,1],[202,7,2]];
const stock=[[144,27,1],[151,31,2],[145,36,3],[121,12,4],[177,-13,5],[99,31,6],[103,32,7],[274,23,8],[278,28,9]];
const timber='#75492c',straw='#ca9949',earth='#d7ad75';
function epochSigns(){
 for(const [x,z,i] of timeSigns){
  if(Math.hypot(x-px,z-pz)>90)continue;
  const y=terrain(x,z);
  for(const a of [-4,4])box(x+a,y-1.6,z,.37,6.6,.37,timber);
  box(x,y+1.6,z,10.5,3.35,.24,'#233e39');
  for(const h of [1.6,4.87])box(x,y+h,z,10.65,.14,.31,'#d7ad66');
  for(const side of [-1,1]){
   const line=(h,t,size)=>ink(x,y+h,z+side*.15,t,9.95,size,side,39);
   line(4.16,timeChapters[i].toUpperCase(),1.1);
   line(3.2,timeDates[i],.93);
   line(2.26,['Weltweit · danach Mittelsteinzeit','Ötzi · um 3300 v. Chr.','Nebra · um 1600 v. Chr.'][i],.63);
  }
 }
}
function timeMap(x,y){
 if(px>310){
  g.fillStyle='#695443';g.fillRect(10,10,153,153);
  g.fillStyle='#c9a16f';g.fillRect(x(300),y(5),126,20);g.fillRect(x(331),y(25),20,100);g.fillRect(x(351),y(10),30,40);
  g.fillStyle='#ade8ba';g.fillRect(x(310),y(5),3,20);
  g.font='bold 12px sans-serif';g.textAlign='left';g.fillText('Ausgang',x(301),y(9));return;
 }
 g.fillStyle='#beaa65';g.fillRect(x(59),y(1),286,3);
 for(const u of [66,198]){
  g.fillStyle='#f9de8d';g.fillRect(x(u)-1,y(66),2,138);
 }
 g.fillStyle='#ba8960';g.fillRect(x(94),y(35),15,26);
 g.fillStyle='#dfb747';g.fillRect(x(86),y(-9),28,32);
 g.fillStyle='#70994d';g.fillRect(x(135),y(41),23,20);
}
const shedList=[[81,35],[160,44],[193,-38],[217,-37],[245,-32],[269,40],[299,37],[280,18]];
function summerPass(x,z){
 if(timeSigns.some(([a,b])=>Math.abs(a-x)<5.5&&Math.abs(z-b)<.5))return false;
 if(x<66)return true;
 if(!tunnel(x,z,1.42)||x>364.7||([354,362].some(u=>Math.abs(x-u)<.65)&&Math.abs(Math.abs(z)-7)<.65))return false;
 if(farmPets.some(a=>Math.hypot(x-a.x,z-a.z)<.87&&Math.hypot(px-a.x,pz-a.z)>Math.hypot(x-a.x,z-a.z)))return false;
 if(Math.abs(x-106.8)<.54&&Math.abs(z-15)<2.33)return false;
 if([216,227].some(a=>[11,18].some(b=>Math.hypot(x-a,z-b)<.62))||Math.hypot(x-219,z-14)<1||Math.hypot(x-225,z-15)<1.14)return false;
 if(x<211&&Math.abs(z)>37&&summerWood.some(t=>Math.abs(t.x-x)<.8&&Math.hypot(t.x-x,t.z-z)<.32+t.h*.04&&Math.hypot(t.x-x,t.z-z)<Math.hypot(t.x-px,t.z-pz)))return false;
 const near=(a,b,w,d)=>Math.abs(a-x)<w&&Math.abs(b-z)<d;
 if(near(101,22,7.5,13.4)){
  if((Math.abs(x-101)>6.48&&Math.abs(x-101)<7.46)||
   (Math.abs(x-101)>1.65&&(Math.abs(z-9)<.48||Math.abs(z-35)<.48))||
   (Math.abs(z-26)<.43&&x<105.4)||near(101,18,1.22,1.22)||near(95.2,17,1.13,5)||near(106,22,1,1))return false;
  if([97,105].some(a=>[13,20,26,34].some(b=>near(a,b,.47,.47))))return false;
 }
 if(near(146,30,11.4,10.4)&&(Math.abs(x-146)>10.6||Math.abs(z-30)>9.6)&&!(z<21&&Math.abs(x-146)<1.76))return false;
 if(shedList.some(([a,b])=>near(a,b,4.4,3.45)))return false;
 if(fieldLessons.slice(1).some(s=>near(s.x,s.z,1.87,1.38))||near(156,-24,2.4,.7)||near(171,20,2.4,2.3)||Math.hypot(x-286,z+23)<4.4)return false;
 if(stock.some(seed=>{const a=cowPose(...seed);return Math.hypot(x-a.x,z-a.z)<1.37&&Math.hypot(px-a.x,pz-a.z)>Math.hypot(x-a.x,z-a.z)}))return false;
 return true;
}
function farmCamera(d,target,pitch){
 const dx=-Math.sin(yaw),dz=-Math.cos(yaw);
 for(let t=.28;t<d;t+=.15){
  const x=px+dx*t,z=pz+dz*t,y=target+t*Math.tan(pitch),u=Math.abs(x-101);
  if(x>=310.65&&(!tunnel(x,z,1.13)||x>364.74||y>pitY(x,z)+4.67))return Math.max(.45,t-.25);
  if(x>215&&x<228&&Math.abs(z-14.5)<4.6&&y>5.28-.45*Math.abs(z-14.5))return Math.max(.45,t-.25);
  if((u<7.38&&z>8.6&&z<35.4&&(u>6.56||((z<9.44||z>34.56)&&(u>1.63||y>3.1))||y>6.94-u*.55))||
    shedList.some(([a,b])=>Math.abs(a-x)<4.4&&Math.abs(b-z)<3.5&&y<5.7))
   return Math.max(.45,t-.25);
 }
 return d;
}
function longHome(){
 homeTools();
 const X=101;
 for(const side of [-1,1]){
  const x=X+side*7;
  box(x,0,22,.24,3.35,26,earth);
  for(let z=9;z<=35;z+=2)box(x,0,z,.39,3.6,.31,timber);
  for(const z of [9,35]){
   box(X+side*4.5,0,z,5,3.35,.25,earth);
   box(X+side*2,0,z,.35,3.5,.4,timber);
   poly([[X,3.36,z],[X+side*7,3.36,z],[X+side*1,6.8,z],[X,5.25,z]],straw);
   box(X,3.21,z,14,.26,.38,timber);
  }
  poly([[X,7.5,8],[X,7.5,36],[X+side*7.9,3,36],[X+side*7.9,3,8]],straw);
  const p=localFrame(X,0,0,1);
  for(let i=0;i<56;i++){
   const z=8+i*.5;
   horseLink(p,[0,7.51,z],[side*7.93,3,z],i%4?.065:.14,i%3?'#ddb46a':'#aa7b37');
  }
  for(const z of [13,20,26,34]){
    box(X+4*side,0,z,.31,5.29,.31,timber);
    horseLink(p,[0,7.32,z],[side*7,3.32,z],.21,timber);
  }
  box(X+4*side,5,22,.26,.23,26,timber);
 }
 box(X,7.41,22,.34,.32,28.3,timber);
 box(X,.018,22,13.9,.04,26,'#ae8050');
 for(let i=0;i<9;i++)box(94.4+i*1.3,0,26,.17,1.39,.17,timber);
 for(const y of [.37,.87,1.19])box(99.6,y,26,10.6,.11,.14,'#905e32');
 for(let i=0;i<3;i++){
  box(95.3,.09,14+i*3,1.62,.24,2.51,straw);
  jewel(95.3,.38,14+i*3,.7,.14,.96,'#956346');
  stoneBasket(106,.07,21+i,.8);
 }
 fire(101,18);
 for(let i=0;i<8;i++){
   const t=(sceneTime*.17+i/8)%1;
   jewel(101+.25*Math.sin(t*7),.76+5.25*t,18-10*t*t,.13+t*.23,.24,.14+t*.23,'#dddad355');
 }
 medievalPerson(103,17,'#91502d','farmer');medievalPerson(99,23,'#725942','farmer');
}
function littleRoof(x,z){
 const p=localFrame(x,z,0,1);
 localBox(p,0,0,0,8,2.6,6,earth);
 for(const side of [-1,1]){
  poly([p(-4.55,5,0),p(4.55,5,0),p(4.55,2.34,side*3.6),p(-4.55,2.34,side*3.6)],straw);
  poly([p(side*4,2.6,-3),p(side*4,2.6,3),p(side*4,5,0)],earth);
  for(const u of [-3.88,-1,1,3.88])localBox(p,u,0,side*3,.2,2.63,.24,timber);
  localBox(p,0,0,side*3,1.8,2.21,.09,'#49362b');
 }
 localBox(p,0,4.95,0,9.33,.23,.22,timber);
}
function farmNature(){
 grove();
 for(let j=0;j<380;j++){
   const x=69+(j*83%306)+Math.sin(j)*3,z=-80+(j*57%161);
   if(x<205&&Math.abs(z)>40)continue;
   if(x>279&&x<310&&z>29&&z<61)continue;
   if(x>223&&x<253&&z>32&&z<63)continue;
   if(x>=309)continue;
   if(Math.hypot(px-x,pz-z)>77||Math.abs(z)<8||Math.abs(z)<49&&!(z < -16&&x>125&&x<145))continue;
   if(shedList.some(([a,b])=>Math.hypot(a-x,b-z)<6))continue;
   const y=terrain(x,z),k=1.1+.36*Math.cos(j);
   if(j%3===0)leafTree(x,y,z,k);
   else{
    box(x,y,z,.47,k*3.6,.47,timber);
    jewel(x,y+k*3.65,z,2*k,2.16*k,1.76*k,j%2?'#709439':'#537639');
    jewel(x+1.16*k,y+k*3.09,z+.64,k,k*1.45,k,'#97ad45');
   }
 }
 for(const [a,b] of [[85,-42],[162,-45],[225,33],[270,-44],[282,31]]){
  if(Math.hypot(px-a-13,pz-b-14)>91)continue;
  for(let i=0;i<13;i++){
   const x=a+i*2;
   box(x,.014,b+14,1.96,.6,28,i%2?'#e4b53b':'#d7a236');
   if(Math.abs(x-px)>38)continue;
   for(let j=0;j<32;j++){
    const z=b+.6+j*.85,u=x+.78*Math.sin(j*25+i*41),h=.89+.19*Math.sin(i+j);
    const sway=.13*Math.sin(sceneTime*1.6+z+i);
    poly([[u-.08,.59,z],[u+.08,.59,z],[u+.08+sway,h,z],[u+sway,h+.25,z],[u-.08+sway,h,z]],j%3?'#ffe174':'#bc8223');
   }
  }
 }
 for(let x=69;x<310;x+=4){
   if(Math.abs(x-px)>105)continue;
   for(const z of [-3.7,3.7])for(let i=0;i<3;i++){
    const u=x+i*.7,v=z+.51*Math.sin(u);
    jewel(u,.11,v,.11,.14,.12,i===0?'#fff5b8':'#eab244');
   }
 }
}
function timeVillage(){
 highlands();if(px>321)return;bronzeHearth();
 for(const a of farmPets)if(Math.hypot(px-a.x,pz-a.z)<52)petModel(a);
 epochSigns();
 if(px< -42)return;
 farmNature();
 if(Math.abs(px-101)<100)longHome();
 for(const [x,z] of shedList)if(Math.hypot(px-x,pz-z)<95)littleRoof(x,z);
 for(const s of stock)if(Math.hypot(s[0]-px,s[1]-pz)<51)pastureCow(...s);
 if(Math.abs(px-146)<88){
  for(const z of [20,40]){
   for(let x=135;x<=157;x+=2)if(z===40||Math.abs(x-146)>2)box(x,0,z,.19,1.52,.19,timber);
   for(const y of [.42,1.1])if(z===40)box(146,y,z,22,.15,.13,timber);else for(const x of [139.5,152.5])box(x,y,z,9,.15,.13,timber);
  }
  for(const x of [135,157]){
   for(let z=20;z<=40;z+=2)box(x,0,z,.21,1.52,.21,timber);
   for(const y of [.42,1.1])box(x,y,30,.14,.15,20,timber);
  }
  box(139,0,19,3,.6,1.2,timber);box(139,.6,19,2.77,.04,.99,'#619aa2');
  for(let i=0;i<18;i++){
   const x=115+i%4*2.7,z=-20-Math.floor(i/4)*4+Math.sin(i);
   box(x,0,z,.78,.62,.75,i>7?'#453731':timber);
   box(x,.62,z,.69,.035,.68,i>7?'#342722':'#d6ae77');
   if(i>7)jewel(x,.03,z,1.68,.105,1.57,'#54423a');
   else box(x+.56,.29,z+1.23,2.44,.52,.56,timber);
  }
  for(const x of [154,158])box(x,0,-24,.19,3.55,.18,timber);
  box(156,3.28,-24,4.52,.22,.21,timber);
  for(let i=0;i<16;i++){
   const x=154.32+i*.22;
   box(x,.34,-24,.038,2.91,.039,'#ffecb6');
   jewel(x,.36,-24,.097,.18,.1,'#a3583b');
  }
  for(let i=0;i<17;i++)box(156,3.13-i*.076,-24.03,3.54,.073,.06,i%4?'#b1693c':'#f1cb85');
  for(const x of [169.5,172.5])for(const z of [18.5,21.5])box(x,0,z,.32,1.5,.32,timber);
  box(171,1.32,20,3.93,2.1,3.94,earth);box(171,3.42,20,4.41,.63,4.46,straw);
 }
 for(const [x,z,c] of [[104,5,'#ad6936'],[124,-13,'#936446'],[142,18,'#ae805e'],[152,-24,'#935039'],[157,-10,'#614531'],[224,14,'#745535'],[259,-14,'#a44728'],[263,-14,'#68594b'],[305,17,'#896637']])
  if(Math.hypot(x-px,z-pz)<47)medievalPerson(x,z,c,'farmer');
 for(const [x,z] of [[122,-13],[154,-12],[222,14],[243,25],[261,-15],[305,14]]){
  if(Math.hypot(px-x,pz-z)>78)continue;
  box(x,.75,z,3.1,.19,1.61,timber);
  for(const d of [-1,1])box(x+d,0,z,.23,.78,1.23,timber);
  if(x===122||x===261){
    for(const d of [-.8,.65])stoneBasket(x+d,.94,z,.75);
    for(let i=0;i<15;i++)jewel(x-.8+.31*Math.cos(i),1.31+i*.014,z+.26*Math.sin(i),.08,.054,.06,'#e3b448');
    if(x===261)for(let i=0;i<3;i++)box(x+.25,.95+i*.114,z-.52,.81,.11,.39,'#b47949');
  }else if(x===154){
    for(const k of [-1,0,1]){
     jewel(x+k,1.23,z,.46,.49,.43,k?'#b86138':'#9a4f30');
     hallRing(x+k,z,1.65,.23,.35,'#ebac6c',14);
     jewel(x+k,1.63,z,.24,.046,.24,'#492c21');
     hallRing(x+k,z,1.35,.4,.48,'#eed298',14);
    }
    fire(158,-14);
  }else if(x===305){
    for(let i=0;i<40;i++){
     const a=i*Math.PI/20,b=a+Math.PI/20;
     poly([[x,2,z],[x+1.16*Math.sin(a),2+1.16*Math.cos(a),z],[x+1.16*Math.sin(b),2+1.16*Math.cos(b),z]],'#347974');
    }
    for(const d of [-.04,.04]){
     jewel(x-.37,2,z+d,.31,.31,.025,'#ffd15e');
     for(let i=0;i<20;i++)jewel(x+.91*Math.sin(i*2.4),2+.91*Math.cos(i*2.4),z+d,.045,.045,.024,'#ffe091');
     for(let i=0;i<15;i++)jewel(x+.21+.35*Math.sin(i*.22),2+.46*Math.cos(i*.22),z+d,.067,.067,.026,'#ffda75');
    }
  }else{
    for(const d of [-.77,.65])for(let i=0;i<3;i++)hallRing(x+d,z,1+i*.06,.33,.41,'#dea05b',18);
    if(x===222){fire(219,14);box(x,.94,z,.51,.22,1.19,'#776457');}
  }
 }
 if(Math.abs(px-286)<74){
  jewel(286,-.05,-23,4,2.47,4,'#779348');
  for(let i=0;i<18;i++)jewel(286+4*Math.sin(i*.35),.21,-23+4*Math.cos(i*.35),.49,.42,.49,'#9b8d72');
 }
}

// Dauerhafte, unregelmäßige Baumgruppen. Der Wald wächst über den Kartenrand hinaus.
const summerWood=(()=>{
 let state=29576,random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const trees=[];
 for(const side of [-1,1])for(let a=65;a<207;a+=4.5)for(let b=38;b<126;b+=4.6){
   const x=a+random()*4,z=side*(b+random()*4);
   if(Math.abs(z)<49+7*Math.sin(x*.117+side)+3*Math.cos(.32*x)||random()<.13)continue;
   if(z<0&&((x>81&&x<114&&z>-46)||(x>158&&x<191&&z>-49)))continue;
   if(shedList.some(([u,v])=>Math.hypot(u-x,v-z)<7))continue;
   const h=4.4+random()*4.6;
   trees.push({x,z,h,r:h*(.32+.13*random()),i:Math.floor(random()*5),a:random()*6});
 }
 return trees;
})();
function grove(){
 if(px< -42||px>322)return;
 const palette=['#618534','#7c9f39','#426d39','#96ae43','#55792f'];
 for(const {x,z,h,r,i,a} of summerWood){
  const dx=x-px,dz=z-pz,d=dx*dx+dz*dz;
  if(d>119**2||dx*projectedCamera.sy+dz*projectedCamera.cy< -projectedCamera.d-7)continue;
  const y=stoneElevation(x,z),col=palette[i];
  const crown=(u,b,v,w,c)=>{
    const rim=j=>[u+w*Math.cos(a+j*Math.PI/3),b+w*.18*Math.sin(2*(j%6)+a),v+w*Math.sin(a+j*Math.PI/3)];
    for(let j=0;j<6;j++){
      const m=rim(j),n=rim((j+1)%6);
      poly([m,n,[u+.14*w,b+w*.94,v]],c);
      poly([n,m,[u,b-.69*w,v]],palette[(i+2)%5]);
    }
  };
  if(d>=78**2)poly([[x-.48,y-.5,z],[x+.48,y-.5,z],[x+.31,y+h,z],[x-.31,y+h,z]],"#634a33");else box(x,y-.41,z,h*.077,h*1.04,h*.077,i%2?'#694c31':'#7a5a3f');
  crown(x,y+h,z,r,col);
  if(d<58**2){
    crown(x+r*.51,y+h*.81,z+r*.39,r*.76,col);
    crown(x-r*.55,y+h*.86,z-r*.29,r*.71,palette[(i+1)%5]);
    if(i!==3)crown(x+1.1,y+.59,z-.9,1.08,'#799839');
  }
  if(d<29**2){
    jewel(x+.14*r,y+h+.28*r,z,.84*r,.75*r,.89*r,col,a);
    const frame=localFrame(x,z,Math.sin(a),Math.cos(a));
    for(const s of [-1,1])horseLink(frame,[0,y+h*.36,0],[s*r*.55,y+h*.81,0],.17,'#68472f');
  }
 }
 for(let i=0;i<180;i++){
  const x=70+(i*53%132),z=(i%2?1:-1)*(8+((i*37)%45));
  if(Math.hypot(x-px,z-pz)>34||z<0&&z<-12||z>0&&z<42&&(x<110||x>132))continue;
  if(Math.hypot(x-154,z+12)<6||Math.hypot(x-186,z-12)<5)continue;
  const y=stoneElevation(x,z);
  if(i%3===0&&Math.abs(z)>42){
    crownShrub(x,y,z,i);
  }else if(i%4===0){
    for(let n=0;n<3;n++)jewel(x+.19*n,y+.23,z+.18*Math.cos(n),.09,.07,.08,i%8?'#efae37':'#ffecd0');
  }
  for(let j=0;j<6;j++){
    const u=x+.3*Math.sin(j),v=z+.35*Math.cos(j);
    poly([[u-.09,y-.03,v],[u+.09,y-.03,v+.05],[u+.21*Math.sin(i+j),y+.23+.21*Math.cos(j),v+.13]],j%2?'#799131':'#b0c655');
  }
 }
}
function crownShrub(x,y,z,i){
 for(let n=0;n<3;n++){
   const h=.5+.24*Math.cos(i+n);
   jewel(x+.45*n,y+.32,z+.31*Math.sin(n+i),.63,h,.55,n===1?'#91b147':'#668632',i);
 }
}

// Dorf und Bergbau
Object.assign(timePictures,{
 mal:['Malachit aus Katanga (Kongo), polierter Schnitt · Vergleichsstück','Rob Lavinsky, iRocks.com','by-sa/3.0'],
 metall:['Gediegenes Kupfer · Vergleichsstück','Jurii, images-of-elements.com','by/3.0'],
 sack:['Tragsack aus Rinderhaut · Bronzezeit, Salzbergwerk Hallstatt','Andreas W. Rausch, NHM Wien','by/3.0'],
 pick:['Bronzepickel aus dem Salzbergwerk Hallstatt','Andreas W. Rausch, NHM Wien','by/3.0'],
 welt:['Arbeit unter Tage in Hallstatt · moderne Rekonstruktion','D. Groebner und Hans Reschreiter, NHM Wien','by/3.0']
});
const mineLesson=farmLesson('Im Kupferbergwerk',363,0,'mal','Suche die grünen Bänder. Die polierte Fläche zeigt das Mineral besonders deutlich. So glatt sieht die Felswand im Berg nicht aus.',
'Im Stollen ist es dunkel. Jemand hält ein Licht, andere lösen Gestein und tragen es nach draußen. In den Alpen, etwa am Mitterberg, gewannen Menschen der Bronzezeit Kupfererz. Erz ist Gestein, aus dem sich Metall gewinnen lässt. Malachit ist ein grünes Mineral, das Kupfer enthält. Nicht jedes Kupfererz ist grün.',
'Schon in der Jungsteinzeit gruben Menschen bei Arnhofen in Bayern nach einem besonderen Stein, dem Hornstein. Später wurde Kupfer für Bronze wichtig. Auch Salz war wertvoll. Aus dem Salzbergwerk Hallstatt in Österreich blieben sogar Dinge aus Leder erhalten. Wir nutzen diese Funde zum Vergleich. Sie stammen aus einem anderen Bergwerk als unser Spielmodell.',
['Vergleiche das Foto des Tragsacks mit dem gezeichneten Bergwerk. Wie konnten die Menschen Lasten bewegen? Was ist Fund und was ist Vermutung?','Stell dir vor, du arbeitest unter Tage. Beschreibe zwei Schwierigkeiten und erkläre, wie dein Team sie gemeinsam lösen könnte.'],
['Der erhaltene Sack zeigt, dass Menschen Lasten tragen konnten. Die Zeichnung zeigt eine mögliche Arbeitsteilung. Wer genau was trug, wissen wir dadurch nicht.','Im Dunkeln brauchen wir Licht. Eine Person leuchtet, während die anderen arbeiten. Beim Tragen wechseln wir uns ab, weil das Gestein schwer ist.'],
'Was haben die Bergwerke von Hallstatt und Mitterberg gemeinsam?',['Beide lieferten nur Salz.','In beiden arbeiteten Menschen unter Tage.','Beide entstanden vor den ersten Menschen.'],1,'Bergbau gab es bereits vor der Bronzezeit. Funde aus verschiedenen Bergwerken helfen uns beim Vergleichen.');
fieldLessons.push(mineLesson);
const forgeLesson=fieldLessons[4];
forgeLesson.context+=' In der Gießerei entstanden Gegenstände in Formen. In der Schmiede bearbeiteten Menschen Metall durch Hämmern. Bronze wurde für Schmuck, Werkzeuge wie Sicheln und auch für Waffen verwendet. Wer über Metall verfügte, konnte damit Reichtum zeigen.';
forgeLesson.extra[2][1]='Nenne zwei verschiedene Verwendungen für Bronze und erkläre, warum die Werkstatt Hilfe aus anderen Haushalten brauchte.';
forgeLesson.sample[1]='Aus Bronze entstanden Schmuck und Werkzeuge. Andere Menschen lieferten Rohstoffe und versorgten die Handwerker mit Nahrung.';
const farmPets=[
 ['Hund',111,9,'Hunde lebten schon vor den ersten Bauerndörfern mit Menschen zusammen. Im Dorf konnten sie vor fremden Besuchern warnen. Sie brauchten dafür Nahrung und Fürsorge.','Warum passt ein Hund auch zu Menschen, die umherziehen?','Er kann die Gruppe begleiten und sie warnen. Dafür braucht er keinen festen Stall.'],
 ['Schaf',139,25,'Schafe lieferten Fleisch und Felle. Erst im Lauf der Zeit wurden besonders wollige Tiere häufiger. Die frühen Schafe sahen anders aus als viele heutige Rassen.','Warum wäre ein dicker Wollpullover kein sicherer Beweis für die Kleidung der ersten Bauern?','Frühe Schafe hatten noch nicht das dichte Wollkleid heutiger Wollschafe.'],
 ['Ziege',152,25,'Ziegen fressen auch Blätter und Zweige. Menschen hielten sie wegen ihres Fleisches und nutzten mit der Zeit auch ihre Milch.','Warum sollte die Ziege von jungen Obstbäumen fernbleiben?','Sie könnte junge Triebe abfressen.'],
 ['Schwein',128,16,'Hausschweine stammen vom Wildschwein ab. Sie konnten im Wald nach Eicheln und Wurzeln suchen. Im Dorf lieferten sie Fleisch.','Was könnte passieren, wenn ein Schwein auf ein frisch bestelltes Feld läuft?','Beim Wühlen könnte es die Saat ausgraben.']
].map(([n,x,z,text,question,hint],i)=>({n,x,z,text,question,hint,i,height:1.85,kind:'stone-info'}));
timeExtras.push(...farmPets,{n:'Das Fellgestell',x:106,z:15,height:2.9,kind:'stone-info',text:'Eine Tierhaut ist feucht und kann verderben. Auf einem Rahmen lässt sie sich ausbreiten und trocknen. Suche die Schnüre am Rand. Wozu könnten Menschen das Fell später brauchen?',hint:'Als Unterlage, Decke oder für Kleidung.'});
function petModel(s){
 const {x,z,i}=s, dog=i===0,wool=i===1,goat=i===2,pig=i===3;
 const t=hallTime()*2.2+i,angle=i*1.76+.74;
 const p=localFrame(x,z,Math.sin(angle),Math.cos(angle));
 const b=(...v)=>horseVolume(p,...v),link=(a,b,w,c)=>horseLink(p,a,b,w,c);
 const fur=['#aa6337','#e8d8ae','#ae865b','#945944'][i],dark=['#523b2b','#534237','#514134','#693c2f'][i];
 const y=pig?.54:.68,nod=.06*Math.sin(t)+(dog?.14:pig?-.13:.04);
 b(0,y,0,pig?.34:.27,wool?.35:.28,.55,fur);
 for(const d of [-1,1]){
  for(const a of [-1,1]){
   b(.16*d,y*.5,.32*a,.082,y*.5,.09,goat?dark:fur);
   b(.16*d,.055,.32*a,.081,.072,.113,dark);
   if(wool)b(.154*d,y+.08,.22*a,.21,.286,.31,'#f1e7ca');
  }
  b(.094*d,y+.29+nod,.585,.027,.03,.03,'#201e18');
  link([d*.11,y+.30+nod,.45],[d*(dog?.15:.31),y+(dog?.53:.23)+nod,.39],.092,dark);
  if(goat)link([d*.085,y+.32+nod,.43],[d*.16,y+.65+nod,.2],.067,'#ded1ac');
 }
 b(0,y+.105+nod*.5,.385,.18,.234,.194,fur);
 b(0,y+.226+nod,.47,.168,.17,.19,wool?dark:fur);
 b(0,y+.164+nod,.64,.121,.092,.146,pig?'#be8368':dark);
 b(0,y+.19+nod,.776,.079,.056,.045,pig?'#e09582':'#33291f');
 link([0,y+.136,-.41],[.19*Math.sin(t*2),y+(dog?.48:.23),dog?-.81:-.61],dog?.097:.054,fur);
}
function homeTools(){
 const x=106.8;
 for(const z of [13,17])box(x,0,z,.13,2.52,.13,timber);
 for(const y of [.36,2.36])box(x,y,15,.14,.12,4.35,timber);
 for(let i=0;i<2;i++){
  const z=14+i*2;
  for(let j=0;j<14;j++){
   const v=n=>{const a=n*Math.PI/7,r=.77+.13*Math.cos(a*4);return [x-.095,1.39+Math.sin(a)*r,z+Math.cos(a)*r]};
   poly([[x-.18,1.36,z],v(j),v(j+1)],j%4===0?'#ab7547':'#ba8658');
   if(j%2){const a=v(j);horseLink(localFrame(x,15,0,1),[-.095,a[1],a[2]-15],[0,a[1]>1.39?2.36:.4,a[2]-15],.029,'#ede0ac')}
  }
 }
 box(94.4,2.56,20,.17,.15,6,timber);
 for(let j=0;j<5;j++){
  const z=18+j;
  box(94.51,1.72,z,.045,.85,.047,'#d7b577');
  if(j%2)stoneBasket(94.68,1.52,z,.51);
  else jewel(94.51,1.68,z,.085,.24,.14,'#bf884e');
 }
}
function highlands(){
 if(px<188)return;
 // Felsband mit durchgehendem Stollen auf Höhe des Zeitwegs
 const rock=['#665c52','#807365','#71675c','#958371','#a99d87'];
 for(let i=-13;i<=13;i++){
  const z=i*8,peak=32+11*Math.sin(i*7.7)+7*Math.cos(i*3.4);
  if(px<311)jewel(361+9*Math.sin(i*2),0,z,29,peak,17,rock[(i+15)%5],i);
  if(i===0)continue;
  const u=Math.sign(i),a=u*(5+8*(Math.abs(i)-1)),b=a+8*u;
  const edge=v=>311+Math.min(6,(Math.abs(v)-5)*.24)+Math.sin(v*1.6)*Math.min(3,(Math.abs(v)-5)*.17);
  const pos=(v,r)=>[edge(v)+[0,0,6,16,30][r],[-1,6.6,13+2*Math.cos(v),22+7*Math.sin(v*.35),14][r],v];
  for(let j=0;j<4;j++){
   const A=pos(a,j),B=pos(b,j),C=pos(b,j+1),D=pos(a,j+1);
   poly([A,B,C],rock[(Math.abs(i)+j)%4]);
   poly([A,C,D],rock[(Math.abs(i)+j+1)%5]);
  }
  if(Math.abs(a)>10&&Math.abs(a)<61)jewel(edge(a)-.2,0,a,2.4,2+1.6*Math.cos(i),3,rock[2],i);
 }
 for(const s of [-1,1]){
  const a=s*5;
  poly([[311,6.6,a],[311,6.6,0],[317,14,0],[317,13+2*Math.cos(a),a]],rock[3]);
  poly([[317,13+2*Math.cos(a),a],[317,14,0],[327,24,0],[327,22+7*Math.sin(a*.35),a]],rock[1]);
  poly([[327,22+7*Math.sin(a*.35),a],[327,24,0],[341,14,0],[341,14,a]],rock[2]);
 }
 if(px<235)return;
 mineRooms();
 poly([[308,0,-28],[311,0,-28],[311,0,28],[308,0,28]],"#93834c");
 box(311,5.31,0,.33,.81,7.3,'#493122');
 ink(310.8,5.69,0,'KUPFERBERGWERK',6.9,.61,1,39,true);
}
function pitY(x,z){
 return -.20*Math.min(40,Math.max(0,x-311))-.21*Math.max(0,Math.abs(z)-5)*(x>330&&x<342?1:0);
}
function tunnel(x,z,m=.98){
 return x<310.65||x<366-m&&(
  Math.abs(z)<5-m||
  x>331+m&&x<341-m&&Math.abs(z)<25-m||
  x>351+m&&Math.abs(z)<10-m);
}
const veins=[
 [336,23.5,'Malachit · die grüne Spur','Die grünen Streifen stehen für Malachit. Dieses Mineral enthält Kupfer. Die kräftigen Farben sind im Spiel übertrieben, damit du die Spur verfolgen kannst.','Woran unterscheidet sich die Wand vom Foto?','Das Foto zeigt ein aufgeschnittenes und poliertes Stück mit Bändern. Im Fels sind unregelmäßige Flecken zu sehen.','mal'],
 [336,-23.5,'Kupferkies · goldener Glanz','Hier siehst du ein Modell von Kupferkies. Dieses Mineral glänzt messinggelb und enthält Kupfer, Eisen und Schwefel. Am Mitterberg war Kupferkies ein wichtiges Erz.','Zeigt die Farbe allein, welches Metall darin steckt?','Nein. Grün und Messinggelb sehen sehr verschieden aus. Beide Mineralien enthalten Kupfer.'],
 [317,3.8,'Licht im Berg','Unter der Erde fehlt das Tageslicht. Menschen nutzten brennende Holzspäne. Wie lange sie arbeiten konnten, hing auch vom Licht und der frischen Luft ab.','Warum brauchte die Gruppe Menschen, die draußen blieben?','Sie konnten Holz und Vorräte beschaffen und das abgebaute Material übernehmen.'],
 [355,-7,'Lasten unter Tage','Das Bild zeigt einen Tragsack aus dem Salzbergwerk Hallstatt. Salzhaltige Umgebung kann Leder lange erhalten. Für unser Kupferbergwerk nutzen wir diesen Fund als Vergleich.','Warum ist ein solcher Fund besonders wertvoll?','Leder vergeht oft im Boden. Der Sack verrät uns etwas über den Transport.','sack']
].map(([x,z,n,text,question,hint,picture])=>({x,z,n,text,question,hint,picture,height:2.1,kind:'stone-info'}));
timeExtras.push(...veins);
function mineRooms(){
 // Helle Steine markieren den Rückweg zur Oberfläche.
 const guide=(x,z,dx,dz)=>{
   const p=(u,v)=>{const a=x+dx*u-dz*v,b=z+dz*u+dx*v;return [a,pitY(a,b)+.047,b]};
   for(const side of [-1,1])poly([p(.65,0),p(-.34,.57*side),p(-.63,.51*side),p(.26,0)],'#f5dea3');
 };
 for(const x of [315,322,329,336,343,349,356,361])guide(x,0,-1,0);
 for(const d of [-1,1])for(const z of [8,14,20])guide(336,d*z,0,-d);

 const colors=['#57463d','#776050','#66584c','#83725b','#685044'];
 const point=(x,z,h)=>[x,pitY(x,z)+h,z];
 const visited=new Set();
 function cell(x,z){
  const key=x+'/'+z;
  if(visited.has(key))return;
  visited.add(key);
  const a=[[x,z],[x+5,z],[x+5,z+5],[x,z+5]],k=Math.abs(x*13+z*17);
  const plane=h=>a.map(([u,v])=>point(u,v,h));
  poly(plane(.014),k%3?'#897058':'#79624d');
  poly(plane(5.85),'#4b4039');
  jewel(x+2.5,pitY(x+2.5,z+2.5)+6.12,z+2.5,4,.86,4,'#554942',k);
  for(let i=0;i<4;i++){
   const [u,v]=a[i],[r,s]=a[(i+1)%4],mx=(u+r)/2,mz=(v+s)/2;
   if(mx===311&&Math.abs(mz)<5)continue;
   if(tunnel(mx+(s-v)*.05,mz-(r-u)*.05,0))continue;
   const c=colors[(k+i)%5];
   poly([point(u,v,-.2),point(r,s,-.2),point(r,s,6),point(u,v,6)],c);
   for(let j=0;j<3;j++){
    const t=.42+.14*Math.sin(k+j),bx=u+(r-u)*t,bz=v+(s-v)*t;
    jewel(bx,pitY(bx,bz)+1+j*1.86,bz,u===r?.62:3.1,1.56,v===s?.62:3.1,colors[(i+j+k)%5],0);
   }
  }
  for(let j=0;j<3;j++){
   const u=x+2.5+2*Math.cos(k+j),v=z+2.5+2*Math.sin(k*j);
   jewel(u,pitY(u,v)+.04,v,.24,.13,.18,colors[j],k);
  }
 }
 for(let x=311;x<351;x+=5)for(let z=-5;z<5;z+=5)cell(x,z);
 for(let x=331;x<341;x+=5)for(let z=-25;z<25;z+=5)cell(x,z);
 for(let x=351;x<366;x+=5)for(let z=-10;z<10;z+=5)cell(x,z);
 // Holzrahmen nur an einzelnen Engstellen
 function frame(x,z,side,index){
  const y=pitY(x,z),p=localFrame(x,z,side?0:1,side?1:0);
  for(const s of [-1,1]){
   localBox(p,s*4,y-.22,0,.36,5.36,.42,timber);
   horseLink(p,[s*4,y+3.51,0],[s*2.6,y+5.06,0],.26,'#ae8055');
  }
  localBox(p,0,y+4.96,0,8.52,.38,.45,'#946440');
  const [u,b,v]=p(index%2?3.7:-3.7,y+1.9,0);
  box(u,b-.76,v,.13,.77,.13,'#6c422c');
  hearthFlames(u,b,v,.39,index,hallTime());
  hallRing(u,v,y+.06,.02,1.19,'#ffb64330',12);
 }
 for(const [i,x] of [311.4,317,325,345,351].entries())frame(x,0,false,i);
 for(const side of [-1,1])for(const z of [8,17])frame(336,z*side,true,z);
 for(const side of [-1,1]){
  const y=pitY(336,25*side);
  for(let i=0;i<36;i++){
   const d=-3.6+.20*i;
   const h=y+2.17+.29*d+.17*Math.sin(i*.82);
   const v=side*(24.22+.04*Math.cos(i));
   poly([[336+d,h-.14,v],[336.27+d,h-.21,v],[336.28+d,h+.19,v],[336+d,h+.14,v]],side>0?'#37775e':'#bf9742');
   jewel(336+d,h+.32*Math.sin(i*3.2),v,.12+.17*Math.abs(Math.sin(i)),.18,.19,
    side>0?(i%2?'#439170':'#86bc85'):(i%2?'#c6a346':'#edc858'),i);
  }
  stoneBasket(338,pitY(338,side*21),side*21,1.02);
 }
 for(const [x,z] of [[355,-7],[356,-7],[363,0],[364,1.5],[364,-1.5]])stoneBasket(x,pitY(x,z),z,1.17);
 for(let i=0;i<28;i++)jewel(365.22,-5.66+.35*Math.sin(i*.66),-3.5+i*.25,.24,.14+.14*Math.cos(i)*Math.cos(i),.21,i%3?'#5e986c':'#bd963e',i);
 for(let i=0;i<12;i++)jewel(363+.26*Math.cos(i),-7.29+.14*Math.sin(i),.31*Math.sin(i*3),.19,.18,.21,i%2?'#41735d':'#998253');
 for(const z of [-7,7])for(const x of [354,362]){
  box(x,-8,z,.41,5.61,.44,timber);
  box(x,-3.04,z,6.54,.44,.53,'#a77649');
  hearthFlames(x,-6.2,z*.94,.48,x,hallTime());
  box(x,-6.95,z*.94,.12,.76,.14,timber);
 }
}
function bronzeHearth(){
 if(Math.hypot(px-222,pz-14)>79)return;
 for(const x of [216,227])for(const z of [11,18]){
  box(x,0,z,.29,3.76,.29,timber);
  box(x,0,z,.58,.42,.58,'#6a5a4a');
 }
 for(const s of [-1,1]){
  poly([[215,5.57,14.5],[228,5.57,14.5],[228,3.61,14.5+4.5*s],[215,3.61,14.5+4.5*s]],'#9c6839');
  for(let x=215;x<=228;x+=.5)horseLink(localFrame(x,14.5,0,1),[0,5.61,0],[0,3.66,s*4.5],.1,'#c3894a');
 }
 box(221.5,5.53,14.5,13.4,.22,.25,timber);
 box(225,.02,15,1.28,1.06,1.03,timber);
 box(225,1.08,15,1.46,.44,1.23,'#655f57');
 for(let j=0;j<4;j++)box(225,1.52+j*.075,15,.74,.075,.36,'#c98b57');
 for(let i=0;i<7;i++)jewel(218+.63*Math.cos(i),.29+.17*Math.sin(i),16+.61*Math.sin(i),.38,.29,.34,i%2?'#629279':'#575449');
 stoneBasket(218,.03,16,.91);
 medievalPerson(223.8,16,'#814536','farmer');
}
