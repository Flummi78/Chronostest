'use strict';
// Zeitweg: Altsteinzeit und zwei anschließende Abschnitte mit je 66 × 148 Spieleinheiten.
const timeChapters=['Altsteinzeit','Jungsteinzeit','Bronzezeit'];
const timeDates=['ca. 2,6 Mio. – 9600 v. Chr.','ca. 5500 – 2200 v. Chr.','ca. 2200 – 800 v. Chr.'];
const ageOfX=x=>x<66?0:x<132?1:2;
function farmLesson(n,x,z,photo,caption,text,context,tasks,sample,q,a,correct,takeaway){
 return {n,x,z,photo,caption,text,context,extra:['','',tasks],sample,q,a,correct,takeaway,year:timeChapters[ageOfX(x)],color:'#bd8245',height:2.9};
}
const fieldLessons=[
farmLesson('Im Langhaus',101,18,'haus','So könnte ein Haus ausgesehen haben. Suche die Holzpfosten unter dem Dach.',
'Eine Familie kocht am offenen Feuer. Im hinteren Teil steht Vieh hinter einem Gatter. Das ist unsere mögliche Geschichte zum Haus. Was lässt sich davon überprüfen? Im Boden bleiben oft dunkle Flecken zurück, wo Holzpfosten standen. Viele Flecken in Reihen zeigen, wie lang ein Haus war. Im Spiel siehst du Wände aus Zweigen und Lehm. Durch eine Öffnung im Giebel zieht Rauch ab.',
'Die genaue Raumaufteilung und der Rauchabzug sind Vermutungen. Ob Tiere regelmäßig mit im Langhaus lebten, ist für die frühe Jungsteinzeit unklar. Eindeutige Viehboxen kennen wir aus späteren Häusern der Bronzezeit. Wer sesshaft wurde, blieb länger an einem Ort. Das erleichterte das Lagern von Korn. Bei einer schlechten Ernte konnte eine Familie aber nicht einfach ihre Felder mitnehmen.',
['Vergleiche das Hausmodell mit dem Spiel. Was verraten Pfostenspuren, was bleibt offen?','Stell dir vor, du musst zwischen einem festen Haus und einem beweglichen Lager wählen. Begründe deine Wahl mit einem Vorteil und einem Nachteil.'],
['Pfostenreihen zeigen den Grundriss. Ein Stall und die genaue Dachöffnung sind damit noch nicht bewiesen.','Ich wähle das Haus. Ich kann Vorräte lagern, bin aber auf die Ernte vor Ort angewiesen.'],'Welche Spur zeigt den Grundriss?',['Rauch über dem Dach','Reihen von Pfostenlöchern','Ein Getreidekorn'],1,'Wir unterscheiden Spuren im Boden und die Deutung beim Nachbauen.'),
farmLesson('Vom Wald zum Kornfeld',92,-13,'heu','Rekonstruktion einer Sichel aus Holz und Feuerstein. Wo sitzt die Schneide?',
'Im Frühjahr brauchst du Platz und Licht für deine Saat. Menschen fällten Bäume und entfernten Sträucher. Das nennt man Rodung. Manchmal verbrannten sie getrocknete Pflanzenreste. Das Feuer räumte Flächen frei, die Asche lieferte für kurze Zeit Nährstoffe. Diese Brandrodung war eine Möglichkeit. Nicht jedes Feld entstand so. Im Spiel zeigen drei Streifen Wald, Stümpfe und dunklen Boden.',
'Auf den Feldern wuchsen Einkorn und Emmer, zwei frühe Weizenarten. Mit einer Sichel schnitt man die Halme. Körner für das nächste Jahr mussten trocken bleiben. Forschende finden verkohlte Körner und Holzkohle. Ein Waldbrand kann ebenfalls Kohle hinterlassen. Darum prüfen sie mehrere Spuren zusammen.',
['Erkläre die Schritte vom Wald bis zur Ernte. Nutze das Bild der Sichel.','Unter einem Feld liegt Holzkohle. Beweist das Brandrodung? Begründe und nenne eine weitere hilfreiche Spur.'],
['Menschen rodeten den Wald, säten Korn und schnitten die Halme mit der gebogenen Sichel.','Nein. Auch ein natürlicher Brand hinterlässt Kohle. Getreidereste aus derselben Zeit wären ein Hinweis auf Anbau.'],'Weshalb blieb Korn übrig?',['Als Saat für das nächste Jahr','Damit kein Licht aufs Feld fiel','Weil es nicht essbar war'],0,'Mehrere Spuren zusammen erlauben bessere Schlüsse als ein einzelner Fund.'),
farmLesson('Die Herde am Dorf',73,19,'rind','Heutiges Rind auf einer Weide. Welche Bedürfnisse erkennst du? Das Foto zeigt keine jungsteinzeitliche Rasse.',
'Nahe beim Dorf grasen Rinder. Schafe und Ziegen lieferten ebenfalls Fleisch und Häute. Manche Gemeinschaften nutzten Milch. Wer Tiere hält, braucht jeden Tag Wasser und Futter. Im Winter wächst kaum Gras. Die Menschen mussten rechtzeitig Futter sammeln oder geeignete Weideplätze finden. Zäune schützten auch die Felder vor hungrigen Tieren.',
'Über viele Generationen wählten Menschen Tiere aus, die sich gut halten ließen. Dadurch veränderten sich die Herden. Knochen aus Siedlungen verraten, welche Arten vorhanden waren. Reste von Milchfett in Gefäßen können Milchnutzung belegen. Auch Menschen in Dörfern jagten und sammelten weiter.',
['Vergleiche Jagd und Tierhaltung. Nenne einen Vorteil und eine neue tägliche Pflicht.','Stell dir vor, die Weide trocknet aus. Wie versorgst du die Herde, ohne die Ernte zu verlieren?'],
['Bei einer Herde sind Tiere in der Nähe. Ich muss ihnen aber täglich Wasser und Futter geben.','Ich führe sie zu einer anderen Weide mit Wasser und halte sie durch einen Zaun vom Korn fern.'],'Was spricht für Milchnutzung?',['Ein Zaun','Ein Pfostenloch','Milchfett in einem Topf'],2,'Viehhaltung ermöglichte planbarere Versorgung und verlangte tägliche Arbeit.'),
farmLesson('Ton und Fäden',112,-14,'krug','Funde aus der Schweiz. Suche einen Hohlraum zum Aufbewahren und eine ebene Fläche zum Mahlen.',
'Wer länger an einem Ort lebte, konnte schwere Mahlsteine und zerbrechliche Töpfe leichter behalten. Aus Ton formten Menschen Gefäße. Sie ließen den Ton trocknen und brannten ihn im Feuer. So wurde er hart. Ein großer Topf konnte Korn aufnehmen, in einem anderen ließ sich Brei kochen.',
'Auf dem Webplatz hängen Fäden senkrecht. Tongewichte ziehen sie straff. Ein zweiter Faden wird abwechselnd davor und dahinter geführt. So entsteht Stoff. Flachs ist eine Pflanze, deren Fasern sich zu Fäden drehen lassen. Stoff verrottet häufig. Gewichte aus gebranntem Ton können Jahrtausende überdauern.',
['Wähle zwei Dinge aus dem Foto. Erkläre an ihrer Form, wofür sie geeignet waren.','Warum können wir auf Webarbeit schließen, auch wenn der Stoff fehlt?'],
['In die Vertiefung eines Topfes passt Vorrat. Auf einer breiten Steinfläche lassen sich Körner zerreiben.','Tongewichte können erhalten bleiben. Sie hielten die Fäden straff.'],'Wozu dienten die Gewichte?',['Zum Ernten','Zum Spannen der Fäden','Zum Färben'],1,'Die Form eines Fundes liefert Hinweise auf seine Verwendung.'),
farmLesson('Die Werkstatt der Bronzezeit',159,14,'himmel','Himmelsscheibe von Nebra. Unterscheide das Grundmaterial von der goldenen Verzierung.',
'Ötzi kannte Kupfer. Viel später verbreitete sich in Mitteleuropa ein neues Material. Handwerker mischten Kupfer und Zinn. Eine solche Metallmischung heißt Legierung. Zinnbronze ist meist härter als reines Kupfer. Sie ließ sich in Formen gießen. So entstanden zum Beispiel Armringe. Auch Stein, Holz und Ton blieben in Gebrauch.',
'Vom Erz im Gestein bis zum fertigen Schmuck waren viele Arbeitsschritte nötig. Manche Menschen übten bestimmte Arbeiten besonders häufig und wurden darin geschickt. Das nennt man Spezialisierung. Wer lange in der Werkstatt arbeitete, brauchte auch Nahrung und Hilfe aus anderen Haushalten. Die Scheibe auf dem Foto besteht aus Bronze mit Goldauflagen. Die grüne Schicht entstand erst im Lauf der Zeit.',
['Vergleiche Ötzis Kupfer mit Zinnbronze. Wie unterscheiden sich die Materialien?','Erkläre an einem Beispiel, warum die Werkstatt auf andere Menschen angewiesen war.'],
['Kupfer ist ein einzelnes Metall. Bronze aus Kupfer und Zinn ist eine meist härtere Mischung.','Ein Handwerker braucht Erz und Essen. Andere Menschen beschaffen Rohstoffe oder bauen Korn an.'],'Was bedeutet Spezialisierung?',['Eine Arbeit besonders gut beherrschen','Alles allein herstellen','Immer weiterziehen'],0,'Spezialisierte Arbeit verbindet Menschen mit unterschiedlichen Aufgaben.'),
farmLesson('Tausch über weite Wege',149,-19,'korn','Einkorn auf einem heutigen Pflanzenfoto. Welchen Teil könnte eine Bauernfamilie als Vorrat transportieren?',
'In einem Dorf wächst Getreide. Anderswo gibt es Kupfererz. Zinn ist wiederum an anderen Orten zu finden. Wie konnten Menschen an alle diese Dinge kommen? Sie tauschten Waren und gaben Geschenke weiter. Manche Stücke gelangten über viele Zwischenstationen von einem Gebiet in ein anderes. Wege durch Täler und Fahrten auf Flüssen verbanden Siedlungen.',
'Stell dir einen Tausch vor. Deine Familie hat einen Sack Korn übrig. Eine Nachbarin kennt Reisende mit Metall. Ihr könnt Korn gegen einen Ring tauschen. Das ist ein Beispiel. Das Foto beweist diesen Handel nicht. Für echte Hinweise untersuchen Forschende winzige Bestandteile im Metall und vergleichen sie mit Erzen aus verschiedenen Regionen.',
['Erfinde eine Tauschkette mit drei Beteiligten. Was erhält jede Person?','Ein Ring enthält Metall aus einem fernen Gebirge. Muss die Person, die ihn trug, selbst dort gewesen sein? Erkläre.'],
['Ich gebe einer Händlerin Korn. Sie gibt mir einen Ring. Die Händlerin tauscht das Korn in der Werkstatt gegen neuen Schmuck.','Nein. Metall oder Ring können über viele Hände weitergereicht worden sein.'],'Was kann ein Metallvergleich zeigen?',['Den Namen des Besitzers','Den genauen Tauschpreis','Eine mögliche Herkunft'],2,'Rohstoffe reisten oft weiter als einzelne Menschen.'),
farmLesson('Das Rätsel von Nebra',177,31,'ort','Der Fundort auf dem Mittelberg heute. Vergleiche ihn mit der Scheibe unten.',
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
 [84,-30,'Schwarze Erde','Asche enthält Pflanzennährstoffe. Wind und Regen können sie forttragen. Vergleiche die Stümpfe mit den dunklen Resten. Was würdest du vor einer Ausgrabung fotografieren?'],
 [117,-26,'Gewichte am Webstuhl','Die Gewichte halten die senkrechten Fäden straff. Suche die waagerechten Fäden. Was würde ohne Gewichte passieren?'],
 [118,20,'Ein kleiner Speicher','Auf Pfosten lagern Vorräte über dem feuchten Boden. Finde zwei Gefahren für Getreide. Denke an Regen und Mäuse.'],
 [169,22,'Ein Ring mit Geschichte','Ein beschädigter Armring ließ sich einschmelzen. Das sparte wertvolles Metall. Was benutzt du heute ein zweites Mal?'],
 [182,-23,'Der Grabhügel','Unter manchen Hügeln der Bronzezeit liegen Gräber. Beigaben sind Dinge, die Menschen den Toten mitgaben. Warum wissen wir dadurch noch nicht sicher, welchen Beruf jemand hatte?']
].map(([x,z,n,text])=>({x,z,n,text,height:n==='Ein kleiner Speicher'?5.2:2.1,kind:'stone-info'}));
const timeSigns=[[0,10,0],[72,7,1],[134,7,2]];

const timber='#75492c',straw='#ca9949',earth='#d7ad75';
function epochSigns(){
 for(const [x,z,i] of timeSigns){
  if(Math.hypot(x-px,z-pz)>90)continue;
  const y=terrain(x,z), metal='#c48848',dark='#503621';
  for(const d of [-1,1]){
   const u=x+d*4.04;
   box(u,y-.8,z,.21,4.92,.22,i===0?'#65412b':timber);
   if(i===2)box(u,y+3.83,z,.28,.36,.29,metal);
   for(const h of [1.32,3.69]){
    for(let n=0;n<3;n++)box(u,y+h+n*.062,z,.28,.044,.27,i===2?metal:'#d6ae77');
    box(x+d*3.86,y+h+.05,z,.46,.075,.09,i===2?metal:'#dfc19a');
   }
  }
  if(i===0){
   // The hide is tensioned at the four corners, with an uneven hem.
   for(let j=0;j<20;j++){
    const hem=k=>[x-3.77+k*.377,y+1.12+.09*Math.sin(2.1*k)+.21*Math.pow(k/10-1,4),z];
    const top=k=>[x-3.77+k*.377,y+3.87+.13*Math.pow(k/10-1,2),z];
    poly([hem(j),hem(j+1),top(j+1),top(j)],'#77472d');
    for(const d of [-1,1])box(x-3.58+j*.377,y+3.74,z+d*.022,.18,.033,.03,'#e1ba86');
   }
  }else{
   for(let j=0;j<3;j++)box(x,y+1.14+j*.92,z,7.53,.909,.17,i===2?'#314943':[dark,'#604027','#5b3821'][j]);
   for(const d of [-1,1]){
    if(i===2)box(x,y+(d>0?3.85:1.13),z,7.69,.105,.23,metal);
    for(const h of [1.45,2.5,3.6])jewel(x+d*3.6,y+h,z,.085,.085,.142,i===2?'#f0b765':'#ad7748');
   }
  }
  for(const side of [-1,1]){
   const line=(h,t,size)=>ink(x,y+h,z+side*.13,t,6.87,size,side,39);
   line(3.35,timeChapters[i].toUpperCase(),.76);
   line(2.51,timeDates[i],.77);
   line(1.63,['Danach folgt die Mittelsteinzeit','Ötzi · um 3300 v. Chr.','Nebra · um 1600 v. Chr.'][i],.52);
  }
 }
}
function timeMap(x,y){
 if(px>198){
  g.fillStyle='#695443';g.fillRect(10,10,153,153);
  g.fillStyle='#c9a16f';g.fillRect(x(188),y(5),126,20);g.fillRect(x(219),y(25),20,100);g.fillRect(x(239),y(10),30,40);
  g.fillStyle='#ade8ba';g.fillRect(x(198),y(5),3,20);
  g.font='bold 12px sans-serif';g.textAlign='left';g.fillText('Ausgang',x(189),y(9));return;
 }
 g.fillStyle='#beaa65';g.fillRect(x(59),y(1),139,3);
 for(const u of [66,132]){
  g.fillStyle='#f9de8d';g.fillRect(x(u)-1,y(74),2,148);
 }
 g.fillStyle='#ba8960';g.fillRect(x(94),y(35),15,26);
 g.fillStyle='#dfb747';g.fillRect(x(94),y(-32),25,13);
 g.fillStyle='#70994d';g.fillRect(x(69),y(41),23,20);
 if(epochAllowed(1)){
  g.save();g.lineWidth=2;g.strokeStyle='#e3bc85';g.beginPath();g.moveTo(x(108),y(0));g.lineTo(x(108),y(-17));g.lineTo(x(112),y(-27));g.lineTo(x(112),y(-66));g.stroke();
  g.fillStyle='#cedde3';g.font='bold 11px sans-serif';g.textAlign='right';g.fillText('Ötzi',x(104),y(-67));g.restore()
 }
}
const shedList=[[78,-13],[73,-27],[101,-25],[120,36],[123,-19],[143,17],[143,31],[155,36],[169,39],[143,-35],[159,-35],[170,-17],[180,10],[183,-8]];
function summerPass(x,z){
 if(timeSigns.some(([a,b])=>Math.abs(a-x)<4.46&&Math.abs(z-b)<.5))return false;
 if(x<53)return true;
 if(!tunnel(x,z,1.42)||x>252.7||([242,250].some(u=>Math.abs(x-u)<.65)&&Math.abs(Math.abs(z)-7)<.65))return false;
 if(farmPets.some(a=>Math.hypot(x-a.x,z-a.z)<.87&&Math.hypot(px-a.x,pz-a.z)>Math.hypot(x-a.x,z-a.z)))return false;
 if(Math.abs(x-106.8)<.54&&Math.abs(z-15)<2.33)return false;
 if([153,164].some(a=>[11,18].some(b=>Math.hypot(x-a,z-b)<.62))||Math.hypot(x-156,z-14)<1||Math.hypot(x-162,z-15)<1.14)return false;
 if(x<211&&Math.abs(z)>37&&summerWood.some(t=>Math.abs(t.x-x)<.8&&Math.hypot(t.x-x,t.z-z)<.32+t.h*.04&&Math.hypot(t.x-x,t.z-z)<Math.hypot(t.x-px,t.z-pz)))return false;
 const near=(a,b,w,d)=>Math.abs(a-x)<w&&Math.abs(b-z)<d;
 if(near(101,22,7.5,13.4)){
  if((Math.abs(x-101)>6.48&&Math.abs(x-101)<7.46)||
   (Math.abs(x-101)>1.65&&(Math.abs(z-9)<.48||Math.abs(z-35)<.48))||
   (Math.abs(z-26)<.43&&x<105.4)||near(101,18,1.22,1.22)||near(95.2,17,1.13,5)||near(106,22,1,1))return false;
  if([97,105].some(a=>[13,20,26,34].some(b=>near(a,b,.47,.47))))return false;
 }
 if(near(80,30,11.4,10.4)&&(Math.abs(x-80)>10.6||Math.abs(z-30)>9.6)&&!(z<21&&Math.abs(x-80)<1.76))return false;
 if(shedList.some(([a,b])=>near(a,b,4.4,3.45)))return false;
 if(fieldLessons.slice(1,-1).some(s=>near(s.x,s.z,1.87,1.38))||near(117,-26,2.4,.7)||near(118,20,2.4,2.3)||Math.hypot(x-182,z+27)<4.4)return false;
 if(herd.some(a=>{return Math.hypot(x-a.x,z-a.z)<1.37&&Math.hypot(px-a.x,pz-a.z)>Math.hypot(x-a.x,z-a.z)}))return false;
 return true;
}
function farmCamera(d,target,pitch){
 const dx=-Math.sin(yaw),dz=-Math.cos(yaw);
 for(let t=.28;t<d;t+=.15){
  const x=px+dx*t,z=pz+dz*t,y=target+t*Math.tan(pitch),u=Math.abs(x-101);
  if(z< -45&&x>68&&x<164&&y<stoneElevation(x,z)+.42)return Math.max(.45,t-.25);
  if(x>=198.65&&(!tunnel(x,z,1.13)||x>252.74||y>pitY(x,z)+4.67))return Math.max(.45,t-.25);
  if(x>152&&x<165&&Math.abs(z-14.5)<4.6&&y>5.28-.45*Math.abs(z-14.5))return Math.max(.45,t-.25);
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
 earlyWorker(103,17,-1,'basket');earlyWorker(99,23,2,'sew');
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
 if(Math.hypot(px-112,pz+50)<87){
  const trail=(i,k)=>{
    const z=-2-i,x=108+4*Math.max(0,Math.min(1,(i-15)/10))+k*(1.22+.12*Math.sin(i*.7));
    return [x,stoneElevation(x,z)+.044,z]
  };
  for(let i=0;i<62;i++)poly([trail(i,-1),trail(i,1),trail(i+1,1),trail(i+1,-1)],i<46?'#b99b6d':'#ac9f85');
  for(const z of [-5,-29,-48]){
   const x=z===-5?105:109,y=stoneElevation(x,z);
   box(x,y,z,.16,2.4,.16,'#65432e');box(x,y+1.6,z,4.2,.87,.17,'#513929');
   for(const side of [-1,1])ink(x,y+2.035,z+.094*side,side>0?'Ötzi · Alpen ↑':'Dorf ↑',3.76,.59,side,32)
  }
  for(let i=0;i<15;i++){
   const x=112+(i%2?1:-1)*(2.1+.65*Math.sin(i)),z=-31-2.1*i;
   jewel(x,stoneElevation(x,z)+.13,z,.4,.29,.39,i%3?'#817868':'#bcb7a6')
  }
 }
 grove();
 for(const [x,z] of [[69,13],[89,17],[114,29],[123,12],[99,-8],[131,-22],[137,40],[154,26],[175,16],[182,-15],[188,39],[155,-25],[87,-41]])leafTree(x,0,z,1.08);
 for(const [a,b] of [[94,-45],[68,-46]]){
  if(Math.hypot(px-a-13,pz-b-14)>91)continue;
  for(let i=0;i<13;i++){
   const x=a+i*2;if(a===94&&Math.abs(x-112)<=2)continue;
   box(x,.014,b+6,1.96,.6,12,i%2?'#e4b53b':'#d7a236');
   if(Math.abs(x-px)>38)continue;
   for(let j=0;j<14;j++){
    const z=b+.6+j*.85,u=x+.78*Math.sin(j*25+i*41),h=.89+.19*Math.sin(i+j);
    const sway=.13*Math.sin(sceneTime*1.6+z+i);
    poly([[u-.08,.59,z],[u+.08,.59,z],[u+.08+sway,h,z],[u+sway,h+.25,z],[u-.08+sway,h,z]],j%3?'#ffe174':'#bc8223');
   }
  }
 }
 for(let x=69;x<198;x+=4){
   if(Math.abs(x-px)>105)continue;
   for(const z of [-3.7,3.7])for(let i=0;i<3;i++){
    const u=x+i*.7,v=z+.51*Math.sin(u)+2.2*Math.sin(x*.29);
    jewel(u,.11,v,.11,.14,.12,i===0?'#fff5b8':'#eab244');
   }
 }
}
function timeVillage(){
 highlands();if(px>209)return;bronzeHearth();if(px>0)villageLife();
 for(const a of farmPets)if(Math.hypot(px-a.x,pz-a.z)<52)petModel(a);
 epochSigns();
 if(px< -42)return;
 farmNature();
 if(Math.abs(px-101)<100)longHome();
 for(const [x,z] of shedList)if(Math.hypot(px-x,pz-z)<95)littleRoof(x,z);

 if(Math.abs(px-80)<88){
  for(const z of [20,40]){
   for(let x=69;x<=91;x+=2)if(z===40||Math.abs(x-80)>2)box(x,0,z,.19,1.52,.19,timber);
   for(const y of [.42,1.1])if(z===40)box(80,y,z,22,.15,.13,timber);else for(const x of [73.5,86.5])box(x,y,z,9,.15,.13,timber);
  }
  for(const x of [69,91]){
   for(let z=20;z<=40;z+=2)box(x,0,z,.21,1.52,.21,timber);
   for(const y of [.42,1.1])box(x,y,30,.14,.15,20,timber);
  }
  box(73,0,19,3,.6,1.2,timber);box(73,.6,19,2.77,.04,.99,'#619aa2');
  for(let i=0;i<18;i++){
   const x=79+i%4*2.7,z=-20-Math.floor(i/4)*4+Math.sin(i);
   box(x,0,z,.78,.62,.75,i>7?'#453731':timber);
   box(x,.62,z,.69,.035,.68,i>7?'#342722':'#d6ae77');
   if(i>7)jewel(x,.03,z,1.68,.105,1.57,'#54423a');
   else box(x+.56,.29,z+1.23,2.44,.52,.56,timber);
  }
  for(const x of [115,119])box(x,0,-26,.19,3.55,.18,timber);
  box(117,3.28,-26,4.52,.22,.21,timber);
  for(let i=0;i<16;i++){
   const x=115.32+i*.22;
   box(x,.34,-26,.038,2.91,.039,'#ffecb6');
   jewel(x,.36,-26,.097,.18,.1,'#a3583b');
  }
  for(let i=0;i<17;i++)box(117,3.13-i*.076,-26.03,3.54,.073,.06,i%4?'#b1693c':'#f1cb85');
  for(const x of [116.5,119.5])for(const z of [18.5,21.5])box(x,0,z,.32,1.5,.32,timber);
  box(118,1.32,20,3.93,2.1,3.94,earth);box(118,3.42,20,4.41,.63,4.46,straw);
 }
 for(const [x,z,c] of [[104,5,'#ad6936'],[94,-13,'#936446'],[76,18,'#ae805e'],[110,-14,'#935039'],[116,-24,'#614531'],[147,-18,'#a44728'],[179,30,'#896637']])
  if(Math.hypot(x-px,z-pz)<47)earlyWorker(x,z,x<100?-1:1,x%2?'basket':'sew',c);
 for(const [x,z] of [[92,-13],[112,-14],[159,14],[169,22],[149,-19],[177,31]]){
  if(Math.hypot(px-x,pz-z)>78)continue;
  box(x,.75,z,3.1,.19,1.61,timber);
  for(const d of [-1,1])box(x+d,0,z,.23,.78,1.23,timber);
  if(x===92||x===149){
    for(const d of [-.8,.65])stoneBasket(x+d,.94,z,.75);
    for(let i=0;i<15;i++)jewel(x-.8+.31*Math.cos(i),1.31+i*.014,z+.26*Math.sin(i),.08,.054,.06,'#e3b448');
    if(x===149)for(let i=0;i<3;i++)box(x+.25,.95+i*.114,z-.52,.81,.11,.39,'#b47949');
  }else if(x===112){
    for(const k of [-1,0,1]){
     jewel(x+k,1.23,z,.46,.49,.43,k?'#b86138':'#9a4f30');
     hallRing(x+k,z,1.65,.23,.35,'#ebac6c',14);
     jewel(x+k,1.63,z,.24,.046,.24,'#492c21');
     hallRing(x+k,z,1.35,.4,.48,'#eed298',14);
    }
    fire(115,-15);
  }else if(x===177){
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
    if(x===159){fire(156,14);box(x,.94,z,.51,.22,1.19,'#776457');}
  }
 }
 if(Math.abs(px-182)<74){
  jewel(182,-.05,-27,4,2.47,4,'#779348');
  for(let i=0;i<18;i++)jewel(182+4*Math.sin(i*.35),.21,-27+4*Math.cos(i*.35),.49,.42,.49,'#9b8d72');
 }
}

// Dauerhafte, unregelmäßige Baumgruppen. Der Wald wächst über den Kartenrand hinaus.
const summerWood=(()=>{
 let state=29576,random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const trees=[];
 for(const side of [-1,1])for(let a=65;a<195;a+=4.5)for(let b=38;b<126;b+=4.6){
   const x=a+random()*4,z=side*(b+random()*4);
   if(Math.abs(z)<49+7*Math.sin(x*.117+side)+3*Math.cos(.32*x)||random()<.13)continue;
   if(z<0&&((x>67&&x<121&&z>-46)||(x>158&&x<191&&z>-49)))continue;
   if(shedList.some(([u,v])=>Math.hypot(u-x,v-z)<7))continue;
   const h=4.4+random()*4.6;
   trees.push({x,z,h,r:h*(.32+.13*random()),i:Math.floor(random()*5),a:random()*6});
 }
 // Junge Bäume vor dem geschlossenen Bestand. Die Wege und Felder bleiben frei.
 const fringe=[];
 for(const side of [-1,1])for(let row=0;row<8;row++){
  const depth=38+row*3.8;
  for(let x=55;x<116;x+=3.8){
   if(random()>.14+.1*row)continue;
   const X=x+random()*2.7,Z=side*(depth+random()*2.9);
   if(side<0&&Math.abs(Z)<47&&X>=66||Math.hypot(X-87,Z+41)<3)continue;
   if(shedList.some(([u,v])=>Math.hypot(X-u,Z-v)<7)||trees.some(t=>Math.hypot(X-t.x,Z-t.z)<3.7))continue;
   const h=1.5+row*.43+random()*1.5;
   fringe.push({x:X,z:Z,h,r:h*.37,i:Math.floor(random()*5),a:random()*6});
  }
 }
 return fringe.concat(trees.filter(({x,z,a})=>{
  const density=Math.min(1,.17+Math.max(0,Math.abs(z)-44)/31+Math.max(0,x-69)/80);
  return x>117||a/6<density;
 })).filter(t=>!(t.z< -43&&Math.abs(t.x-112)<(t.z< -56?11:5))&&stoneElevation(t.x,t.z)<6);
})();
function grove(){
 if(px< -42||px>322)return;
 const palette=['#618534','#7c9f39','#426d39','#96ae43','#55792f'];
 for(const {x,z,h,r,i,a} of summerWood){
  const dx=x-px,dz=z-pz,d=dx*dx+dz*dz;
  if(d>119**2||dx*projectedCamera.sy+dz*projectedCamera.cy< -projectedCamera.d-7)continue;
  const y=stoneElevation(x,z),col=palette[i];
  const forward=dx*projectedCamera.sy+dz*projectedCamera.cy+projectedCamera.d;
  const lateral=dx*projectedCamera.cy-dz*projectedCamera.sy;
  if(Math.abs(lateral)>Math.max(0,forward)*W/(2*F)+15)continue;
  if(d>(quality===1?38:quality===2?55:85)**2){
   // Compact silhouettes preserve the distant treeline at each resolution.
   const point=(u,v)=>[x+projectedCamera.cy*u,y+v,z-projectedCamera.sy*u];
   poly([point(-.24,-.55),point(.24,-.55),point(.17,h),point(-.17,h)],'#624833');
   if(i===2){
    for(let n=0;n<2;n++)poly([point(-r*(1-n*.25),h*(.35+.32*n)),point(r*(1-n*.25),h*(.35+.32*n)),point(0,h*(1.06+.34*n))],n?'#527c43':'#43623b');
   }else{
    poly([point(-r,h),point(-.72*r,h-.72*r),point(.62*r,h-.83*r),point(r,h),point(.32*r,h+.87*r),point(-.56*r,h+.73*r)],col);
    poly([point(-r,h),point(-.72*r,h-.72*r),point(.62*r,h-.83*r),point(.86*r,h-.36*r),point(-.42*r,h+.04*r)],palette[(i+2)%5]);
   }
   continue;
  }
  if(i===2&&d<62**2){pine(x,y,z-.01,h*.29,false);continue}
  if(i===0&&d<45**2){leafTree(x,y,z,h*.32);continue}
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
  if(d<(quality===1?17:quality===2?23:29)**2){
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
const mineLesson=farmLesson('Im Kupferbergwerk',251,0,'mal','Suche die grünen Bänder. Die polierte Fläche zeigt das Mineral besonders deutlich. So glatt sieht die Felswand im Berg nicht aus.',
'Im Stollen ist es dunkel. Jemand hält ein Licht, andere lösen Gestein und tragen es nach draußen. In den Alpen, etwa am Mitterberg, gewannen Menschen der Bronzezeit Kupfererz. Erz ist Gestein, aus dem sich Metall gewinnen lässt. Malachit ist ein grünes Mineral, das Kupfer enthält. Nicht jedes Kupfererz ist grün.',
'Schon in der Jungsteinzeit gruben Menschen bei Arnhofen in Bayern nach einem besonderen Stein, dem Hornstein. Später wurde Kupfer für Bronze wichtig. Auch Salz war wertvoll. Aus dem Salzbergwerk Hallstatt in Österreich blieben sogar Dinge aus Leder erhalten. Wir nutzen diese Funde zum Vergleich. Sie stammen aus einem anderen Bergwerk als unser Spielmodell.',
['Vergleiche das Foto des Tragsacks mit dem gezeichneten Bergwerk. Wie konnten die Menschen Lasten bewegen? Was ist Fund und was ist Vermutung?','Stell dir vor, du arbeitest unter Tage. Beschreibe zwei Schwierigkeiten und erkläre, wie dein Team sie gemeinsam lösen könnte.'],
['Der erhaltene Sack zeigt, dass Menschen Lasten tragen konnten. Die Zeichnung zeigt eine mögliche Arbeitsteilung. Wer genau was trug, wissen wir dadurch nicht.','Im Dunkeln brauchen wir Licht. Eine Person leuchtet, während die anderen arbeiten. Beim Tragen wechseln wir uns ab, weil das Gestein schwer ist.'],
'Was haben die Bergwerke von Hallstatt und Mitterberg gemeinsam?',['Beide lieferten nur Salz.','In beiden arbeiteten Menschen unter Tage.','Beide entstanden vor den ersten Menschen.'],1,'Bergbau gab es bereits vor der Bronzezeit. Funde aus verschiedenen Bergwerken helfen uns beim Vergleichen.');
fieldLessons.push(mineLesson);
const forgeLesson=fieldLessons[4];forgeLesson.height=6.7;fieldLessons[0].height=8.5;
forgeLesson.context+=' In der Gießerei entstanden Gegenstände in Formen. In der Schmiede bearbeiteten Menschen Metall durch Hämmern. Bronze wurde für Schmuck, Werkzeuge wie Sicheln und auch für Waffen verwendet. Wer über Metall verfügte, konnte damit Reichtum zeigen.';
forgeLesson.extra[2][1]='Nenne zwei verschiedene Verwendungen für Bronze und erkläre, warum die Werkstatt Hilfe aus anderen Haushalten brauchte.';
forgeLesson.sample[1]='Aus Bronze entstanden Schmuck und Werkzeuge. Andere Menschen lieferten Rohstoffe und versorgten die Handwerker mit Nahrung.';
const farmPets=[
 ['Hund',111,9,'Hunde lebten schon vor den ersten Bauerndörfern mit Menschen zusammen. Im Dorf konnten sie vor fremden Besuchern warnen. Sie brauchten dafür Nahrung und Fürsorge.','Warum passt ein Hund auch zu Menschen, die umherziehen?','Er kann die Gruppe begleiten und sie warnen. Dafür braucht er keinen festen Stall.'],
 ['Schaf',73,25,'Schafe lieferten Fleisch und Felle. Erst im Lauf der Zeit wurden besonders wollige Tiere häufiger. Die frühen Schafe sahen anders aus als viele heutige Rassen.','Warum wäre ein dicker Wollpullover kein sicherer Beweis für die Kleidung der ersten Bauern?','Frühe Schafe hatten noch nicht das dichte Wollkleid heutiger Wollschafe.'],
 ['Ziege',86,25,'Ziegen fressen auch Blätter und Zweige. Menschen hielten sie wegen ihres Fleisches und nutzten mit der Zeit auch ihre Milch.','Warum sollte die Ziege von jungen Obstbäumen fernbleiben?','Sie könnte junge Triebe abfressen.'],
 ['Schwein',124,16,'Hausschweine stammen vom Wildschwein ab. Sie konnten im Wald nach Eicheln und Wurzeln suchen. Im Dorf lieferten sie Fleisch.','Was könnte passieren, wenn ein Schwein auf ein frisch bestelltes Feld läuft?','Beim Wühlen könnte es die Saat ausgraben.']
].map(([n,x,z,text,question,hint],i)=>({n,x,z,text,question,hint,i,height:1.85,kind:'stone-info'}));
timeExtras.push(...farmPets,{n:'Das Fellgestell',x:106,z:15,height:2.9,kind:'stone-info',text:'Eine Tierhaut ist feucht und kann verderben. Auf einem Rahmen lässt sie sich ausbreiten und trocknen. Suche die Schnüre am Rand. Wozu könnten Menschen das Fell später brauchen?',hint:'Als Unterlage, Decke oder für Kleidung.'});
function petModel(s){
 const {x,z,i}=s, dog=i===0,wool=i===1,goat=i===2,pig=i===3;
 const t=hallTime()*2.2+i,angle=dog?s.angle||0:i*1.76+.74;
 const p=localFrame(x,z,Math.sin(angle),Math.cos(angle));
 const b=(...v)=>horseVolume(p,...v),link=(a,b,w,c)=>horseLink(p,a,b,w,c);
 const fur=['#aa6337','#e8d8ae','#ae865b','#945944'][i],dark=['#523b2b','#534237','#514134','#693c2f'][i];
 const y=pig?.54:.68,nod=.06*Math.sin(t)+(dog?.14:pig?-.13:.04);
 b(0,y,0,pig?.34:.27,wool?.35:.28,.55,fur);
 for(const d of [-1,1]){
  for(const a of [-1,1]){
   const stride=dog&&s.run?.15*Math.sin(sceneTime*12+a*d*1.57):0;
   link([.16*d,y,.32*a],[.16*d,.08,.32*a+stride],.136,goat?dark:fur);
   b(.16*d,.055,.32*a+stride,.081,.072,.113,dark);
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
 if(px<76)return;
 // Felsband mit durchgehendem Stollen auf Höhe des Zeitwegs
 const rock=['#665c52','#807365','#71675c','#958371','#a99d87'];
 const edge=v=>199+Math.min(6,(Math.abs(v)-5)*.24)+Math.sin(v*1.6)*Math.min(3,(Math.abs(v)-5)*.17);
 // Das Gelände endet bei x=196 für |z|<28. Die Böschung folgt denselben
 // Stützpunkten wie die Felswand und läuft ein Stück in den Stein hinein.
 surfaceMaterial=5;
 for(let z=-28;z<28;z+=4){
   poly([[196,0,z],[199,0,z],[199,0,z+4],[196,0,z+4]],Math.abs(z+2)<4?'#c5a263':worldTint('#97ad50',.97+.04*Math.sin(z)),2);
 }
 surfaceMaterial=0;
 for(let i=-13;i<=13;i++){
  const z=i*8,peak=32+11*Math.sin(i*7.7)+7*Math.cos(i*3.4);
  if(px<199)jewel(249+9*Math.sin(i*2),0,z,29,peak,17,rock[(i+15)%5],i);
  if(i===0)continue;
  const u=Math.sign(i),a=u*(5+8*(Math.abs(i)-1)),b=a+8*u;
  if(Math.abs(a)<45){
   const foot=v=>[edge(v)+.55,.14+.045*(edge(v)-199),v];
   const base=v=>[199,0,v];
   const lip=v=>[Math.abs(v)===5?199:197+1.35*Math.cos(v),.03,v];
   poly([base(a),base(b),foot(b)],'#93834c',2);
   poly([base(a),foot(b),foot(a)],'#a39464',2);
   poly([lip(a),lip(b),base(b),base(a)],'#93834c',2);
   if(Math.abs(b)===45)poly([base(b),[foot(b)[0],-.15,b],foot(b)],rock[2],2);
  }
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
  poly([[199,5.84,0],[199,5.84,a],[199,6.6,a],[199,6.6,0]],rock[1]);
  poly([[199,6.6,a],[199,6.6,0],[205,14,0],[205,13+2*Math.cos(a),a]],rock[3]);
  poly([[205,13+2*Math.cos(a),a],[205,14,0],[215,24,0],[215,22+7*Math.sin(a*.35),a]],rock[1]);
  poly([[215,22+7*Math.sin(a*.35),a],[215,24,0],[229,14,0],[229,14,a]],rock[2]);
 }
 if(px<92)return;
 mineRooms();

 box(199,5.31,0,.33,.81,7.3,'#493122');
 ink(198.8,5.69,0,'KUPFERBERGWERK',6.9,.61,1,39,true);
}
function pitY(x,z){
 return -.20*Math.min(40,Math.max(0,x-199))-.21*Math.max(0,Math.abs(z)-5)*(x>218&&x<230?1:0);
}
function tunnel(x,z,m=.98){
 return x<198.65||x<254-m&&(
  Math.abs(z)<5-m||
  x>219+m&&x<229-m&&Math.abs(z)<25-m||
  x>239+m&&Math.abs(z)<10-m);
}
const veins=[
 [224,23.5,'Malachit · die grüne Spur','Die grünen Streifen stehen für Malachit. Dieses Mineral enthält Kupfer. Die kräftigen Farben sind im Spiel übertrieben, damit du die Spur verfolgen kannst.','Woran unterscheidet sich die Wand vom Foto?','Das Foto zeigt ein aufgeschnittenes und poliertes Stück mit Bändern. Im Fels sind unregelmäßige Flecken zu sehen.','mal'],
 [224,-23.5,'Kupferkies · goldener Glanz','Hier siehst du ein Modell von Kupferkies. Dieses Mineral glänzt messinggelb und enthält Kupfer, Eisen und Schwefel. Am Mitterberg war Kupferkies ein wichtiges Erz.','Zeigt die Farbe allein, welches Metall darin steckt?','Nein. Grün und Messinggelb sehen sehr verschieden aus. Beide Mineralien enthalten Kupfer.'],
 [205,3.8,'Licht im Berg','Unter der Erde fehlt das Tageslicht. Menschen nutzten brennende Holzspäne. Wie lange sie arbeiten konnten, hing auch vom Licht und der frischen Luft ab.','Warum brauchte die Gruppe Menschen, die draußen blieben?','Sie konnten Holz und Vorräte beschaffen und das abgebaute Material übernehmen.'],
 [243,-7,'Lasten unter Tage','Das Bild zeigt einen Tragsack aus dem Salzbergwerk Hallstatt. Salzhaltige Umgebung kann Leder lange erhalten. Für unser Kupferbergwerk nutzen wir diesen Fund als Vergleich.','Warum ist ein solcher Fund besonders wertvoll?','Leder vergeht oft im Boden. Der Sack verrät uns etwas über den Transport.','sack']
].map(([x,z,n,text,question,hint,picture])=>({x,z,n,text,question,hint,picture,height:n==='Ein kleiner Speicher'?5.2:2.1,kind:'stone-info'}));
timeExtras.push(...veins);
function mineRooms(){
 // Helle Steine markieren den Rückweg zur Oberfläche.
 const guide=(x,z,dx,dz)=>{
   const p=(u,v)=>{const a=x+dx*u-dz*v,b=z+dz*u+dx*v;return [a,pitY(a,b)+.047,b]};
   for(const side of [-1,1])poly([p(.65,0),p(-.34,.57*side),p(-.63,.51*side),p(.26,0)],'#f5dea3');
 };
 for(const x of [203,210,217,224,231,237,244,249])guide(x,0,-1,0);
 for(const d of [-1,1])for(const z of [8,14,20])guide(224,d*z,0,-d);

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
   if(mx===199&&Math.abs(mz)<5)continue;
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
 for(let x=199;x<239;x+=5)for(let z=-5;z<5;z+=5)cell(x,z);
 for(let x=219;x<229;x+=5)for(let z=-25;z<25;z+=5)cell(x,z);
 for(let x=239;x<254;x+=5)for(let z=-10;z<10;z+=5)cell(x,z);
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
 for(const [i,x] of [199.4,205,213,233,239].entries())frame(x,0,false,i);
 for(const side of [-1,1])for(const z of [8,17])frame(224,z*side,true,z);
 for(const side of [-1,1]){
  const y=pitY(224,25*side);
  for(let i=0;i<36;i++){
   const d=-3.6+.20*i;
   const h=y+2.17+.29*d+.17*Math.sin(i*.82);
   const v=side*(24.22+.04*Math.cos(i));
   poly([[224+d,h-.14,v],[224.27+d,h-.21,v],[224.28+d,h+.19,v],[224+d,h+.14,v]],side>0?'#37775e':'#bf9742');
   jewel(224+d,h+.32*Math.sin(i*3.2),v,.12+.17*Math.abs(Math.sin(i)),.18,.19,
    side>0?(i%2?'#439170':'#86bc85'):(i%2?'#c6a346':'#edc858'),i);
  }
  stoneBasket(226,pitY(226,side*21),side*21,1.02);
 }
 for(const [x,z] of [[243,-7],[244,-7],[251,0],[252,1.5],[252,-1.5]])stoneBasket(x,pitY(x,z),z,1.17);
 for(let i=0;i<28;i++)jewel(253.22,-5.66+.35*Math.sin(i*.66),-3.5+i*.25,.24,.14+.14*Math.cos(i)*Math.cos(i),.21,i%3?'#5e986c':'#bd963e',i);
 for(let i=0;i<12;i++)jewel(251+.26*Math.cos(i),-7.29+.14*Math.sin(i),.31*Math.sin(i*3),.19,.18,.21,i%2?'#41735d':'#998253');
 for(const z of [-7,7])for(const x of [242,250]){
  box(x,-8,z,.41,5.61,.44,timber);
  box(x,-3.04,z,6.54,.44,.53,'#a77649');
  hearthFlames(x,-6.2,z*.94,.48,x,hallTime());
  box(x,-6.95,z*.94,.12,.76,.14,timber);
 }
}
function bronzeHearth(){
 if(Math.hypot(px-159,pz-14)>79)return;
 for(const x of [153,164])for(const z of [11,18]){
  box(x,0,z,.29,3.76,.29,timber);
  box(x,0,z,.58,.42,.58,'#6a5a4a');
 }
 for(const s of [-1,1]){
  poly([[152,5.57,14.5],[165,5.57,14.5],[165,3.61,14.5+4.5*s],[152,3.61,14.5+4.5*s]],'#9c6839');
  for(let x=152;x<=165;x+=.5)horseLink(localFrame(x,14.5,0,1),[0,5.61,0],[0,3.66,s*4.5],.1,'#c3894a');
 }
 box(158.5,5.53,14.5,13.4,.22,.25,timber);
 box(162,.02,15,1.28,1.06,1.03,timber);
 for(let i=0;i<7;i++)jewel(155+.63*Math.cos(i),.29+.17*Math.sin(i),16+.61*Math.sin(i),.38,.29,.34,i%2?'#629279':'#575449');
 stoneBasket(155,.03,16,.91);
 activeForge();
}
const campGear={boots:false,cloak:false};
const campFinds=[
 {n:'Warme Fellstiefel',gear:'boots',x:-18,z:12,text:'Fell hält Luft zwischen den Haaren fest. Diese Luftschicht schützt die Füße vor Kälte.'},
 {n:'Ein Fell für die Schultern',gear:'cloak',x:-21.4,z:12,text:'Ein Umhang aus Fell schützt vor Wind. Eine Schnur hält ihn an den Schultern zusammen.'},
 {n:'Wie wächst ein Lager?',x:28,z:33,text:'Schau dir das halb gedeckte Zelt an. In manchen eiszeitlichen Lagern verwendeten Menschen große Knochen und Stoßzähne. Häute konnten vor Wind schützen. Die genaue Form des Dachs kennen wir nicht. Dieses Modell zeigt eine Möglichkeit.',question:'Was könnte man bei einer Ausgrabung nach vielen Jahrtausenden noch finden?',hint:'Knochen und Steine bleiben oft länger erhalten als Häute oder Schnüre.'},
 {n:'Ein Dorf verändert sich',x:149,z:29,text:'Vergleiche das Langhaus mit den Häusergruppen hier. Im Modell liegen Vorräte, Wohnhäuser und Werkstätten an eigenen Höfen. Familien konnten sich auf einzelne Arbeiten spezialisieren. Nicht alle Dörfer sahen so aus.',question:'Wer versorgte die Menschen im Bergwerk mit Nahrung?',hint:'Bäuerliche Haushalte konnten Getreide oder Vieh gegen andere Güter tauschen.'},
 {n:'Vom Erz zum Metall',x:166,z:12,text:'Das grüne Gestein kommt aus dem Bergwerk. Beim Verhütten wird aus dem Erz Metall gewonnen. In der Werkstatt konnten Menschen Kupfer mit Zinn zu Bronze verbinden, sie gießen und Werkstücke durch Hämmern formen.'}
].map(s=>({...s,kind:'stone-info',height:2.24}));
timeExtras.push(...campFinds);
function gearPanel(s){
 show(`<h2>${s.n}</h2><p>${s.text}</p><p>Probiere die Kleidung hier aus. Nach allen drei Prüfungen findest du das Set in der Halle.</p><button id="fur556">${campGear[s.gear]?'Ablegen':'Anziehen'}</button><button onclick="closePanel()">Zurück</button>`);
 P.querySelector('#fur556').onclick=()=>{if(!stone||hall||O.hidden)return;campGear[s.gear]=!campGear[s.gear];fitting556=campGear.boots||campGear.cloak?'camp':'';closePanel()}
}
const herd=[
 [74,34,2,0],[82,32,2.7,0],[87,36,1.3,1],[78,26,2,1],[85,29,0,2],[74,22,0,3],
 [116,39,2.7,0],[130,28,2.2,1],[159,-9,3,0],[165,-10,1.8,1],[184,26,0,2],[190,18,3,0],[99,31,0,2],[103,32,0,3]
].map(([x,z,r,mode],i)=>({x,z,r,mode,i,homeX:x,homeZ:z,t:0,angle:mode===3?Math.PI:.87*i,wait:i%4,steps:0}));
function herdStep(dt){
 const dog=farmPets[0];
 for(const a of [...herd,dog]){
  const pup=a===dog,calf=a.mode===1;
  if(a.mode>=2)continue;
  a.wait=(a.wait||0)-dt;
  if(a.wait>0)continue;
  if(!a.run){
    if(pup){
      const goals=[[78,4],[87,12],[94,4],[108,5],[120,4],[128,-2],[89,-5],[113,-5]];
      [a.tx,a.tz]=goals[Math.floor(Math.random()*goals.length)];
    }else{
      const angle=Math.random()*6.28;
      a.tx=a.homeX+a.r*Math.cos(angle);a.tz=a.homeZ+a.r*Math.sin(angle);
    }
    a.run=true;a.walkTime=0;
  }
  const dx=a.tx-a.x,dz=a.tz-a.z,d=Math.hypot(dx,dz),v=dt*(pup?3.9:calf?1.72:.6);
  a.walkTime+=dt;
  const x=a.x+dx*v/(d||1),z=a.z+dz*v/(d||1);
  if(d<v+.03||a.walkTime>12||Math.hypot(px-x,pz-z)<(pup?1:1.75)||herd.some(b=>a!==b&&Math.hypot(x-b.x,z-b.z)<1.9)||
   (pup&&(Math.abs(z-7)<1&&Math.abs(x-72)<6||x>93&&x<109&&z>8||Math.hypot(x-124,z-16)<2))){
    a.wait=pup?.55:calf?1+Math.random()*2:3+Math.random()*6;a.run=false;continue;
  }
  const delta=Math.atan2(dx,dz)-(a.angle||0);
  a.angle=(a.angle||0)+Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*7);
  a.x=x;a.z=z;a.steps=(a.steps||0)+v*(calf?5:3.3);
 }
}
function villageLife(){
 for(const a of herd)if(Math.hypot(px-a.x,pz-a.z)<52)earlyCow(a);
 for(const [x,z] of [[74,20.55],[188,23]]){
  box(x,0,z,3,.43,1,timber);box(x,.44,z,2.8,.03,.87,'#80bfca');
 }
 // Paths follow the village yards. The main lane remains clear.
 for(const path of [[[64,0],[70,0],[81,6],[91,4],[101,8],[110,3],[122,8],[132,0],[136,0],[144,0],[158,-4],[171,-2],[184,0],[198,0]],[[82,6],[80,21]],[[92,4],[93,-10],[107,-8],[113,-13],[118,-24]],[[111,4],[113,19],[121,26],[132,20],[149,27],[171,28],[177,29]],[[136,0],[148,-8],[149,-17],[158,-25],[173,-24]],[[144,0],[150,9],[159,10],[171,6],[184,0]]]){
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],d=Math.hypot(u-x,v-z),a=(v-z)/d*1.35,b=(x-u)/d*1.35;
   poly([[x+a,.034,z+b],[u+a,.034,v+b],[u-a,.034,v-b],[x-a,.034,z-b]],'#cda86d');
   jewel(u,.026,v,1.36,.018,1.36,'#cda86d');
  }
 }
 for(const [x,z] of shedList){
  if(Math.hypot(px-x,pz-z)>44)continue;
  const high=x>132;
  for(let i=0;i<5;i++)box(x+2,.25+i*.42,z+3.06,2.7,.095,.13,high?'#8a5939':'#b4844d');
  if(high){
   box(x,2.22,z+3.18,7.8,.24,.35,'#90462c');
   for(const side of [-1,1]){
    box(x+3.24*side,0,z+4.42,.19,2.14,.19,timber);
    poly([[x,2.8,z+3.19],[x+3.5*side,2.8,z+3.19],[x+3.5*side,2.1,z+4.62],[x,2.1,z+4.62]],'#ac7544');
    for(let i=0;i<4;i++)box(x+side*(1.78+i*.33),.6+i*.11,z+3.81,.26,.114,.28,'#b67543');
   }
  }
  stoneBasket(x-2,0,z+3.75,.85);
  for(let i=0;i<3;i++)box(x+2,.15+i*.22,z+3.81,1.6,.2,.24,timber);
 }
 for(const [x,z] of [[149,29],[115,23],[88,9],[152,-25]]){
  stoneBasket(x,0,z,.92);stoneBasket(x+1.15,0,z+.24,.67);
  for(let i=0;i<8;i++)jewel(x+.24*Math.cos(i),.55,z+.23*Math.sin(i),.127,.11,.12,'#d7a643');
 }
}

function earlyCow(a){
 const {x,z,i,angle,mode}=a,rest=mode===2,calf=mode===1;
 const frame=localFrame(x,z,Math.sin(angle),Math.cos(angle)),size=calf?.61:1;
 const p=(u,y,v)=>frame(u*size,(y-(rest?.55:0))*size,v*size);
 const c=['#935737','#cb9863','#80533d','#995f41'][i%4];
 const motion=a.run?1:0,phase=a.steps,grazing=mode===3?.65*Math.min(1,Math.max(0,1.3+1.6*Math.sin(sceneTime*.72))):rest||a.run?0:Math.min(1,Math.max(0,Math.sin(a.wait*1.28)*1.6))*Math.min(1,a.wait*2);
  horseVolume(p,0,.99,-.17,.43,.43,.92,c);
  horseVolume(p,0,1.08,.44,.34,.36,.48,shade(c,1.09));
  horseVolume(p,0,.79-grazing*.46,.83,.245,.31,.38,c);
  horseVolume(p,0,.87-grazing*.60,1.17,.233,.22,.33,shade(c,1.08));
  horseVolume(p,0,.76-grazing*.60,1.43,.197,.101,.14,'#5e4d44');
  for(const k of [-1,1]){
    if(rest)horseVolume(p,k*.28,.76,-.07,.19,.15,.57,shade(c,.84));else for(const d of [-.67,.50]){
      const a=phase+k*Math.PI*.5+(d>0?0:Math.PI),s=motion*.16*Math.sin(a),l=motion*.086*Math.max(0,Math.cos(a));
      const u=k*.245;
      horseLink(p,[u,.81,d],[u,.39,d+s*.6],.175,c);
      horseLink(p,[u,.39,d+s*.6],[u,.11+l,d+s],.112,shade(c,.84));
      localBox(p,u,l,d+s+.038,.147,.10,.176,'#504034');
    }
    horseVolume(p,k*.25,1.04-grazing*.60,1.13,.14,.071,.104,c);
    if(!calf)horseLink(p,[k*.17,1.035-grazing*.60,1.07],[k*.30,1.175-grazing*.60,1.034],.062,'#d7c8aa');
    localBox(p,k*.212,.94-grazing*.60,1.29,.032,.031,.044,'#3f312a');
  }
  horseLink(p,[0,1.17,-.99],[.12*Math.sin(phase*.48),.62,-1.23],.058,shade(c,.75));
  horseVolume(p,.12*Math.sin(phase*.48),.59,-1.23,.066,.094,.069,'#544334');
}
function earlyWorker(x,z,angle,job,tone='#8a5836',phase=0){
 const base=terrain(x,z),frame=localFrame(x,z,Math.sin(angle),Math.cos(angle));
 const p=(u,y,v)=>frame(u,y+base,v),b=(...a)=>horseVolume(p,...a),line=(a,c,r,col)=>horseLink(p,a,c,r,col);
 const smith=job==='smith',hunter=job==='hunter',pick=job==='berries',low=!smith&&!hunter;
 const t=sceneTime,beat=smith?(1-Math.cos(t*5))*.5:Math.sin(t*3+x);
 const skin='#bf8056',hair='#45302a',h=low?.63:hunter?.959+.029*Math.cos(2*phase):.99,bend=low?.28+.065*beat:smith?.13-.04*beat:.05;
 for(const d of [-1,1]){
  const hip=[d*.145,h,0],knee=[d*.18,low?.19:.54,low?.39:.065],foot=[d*.17,.12,low?-.19:-.04];
  if(hunter){
   const f=d*Math.sin(phase),lift=Math.max(0,d*Math.cos(phase));
   foot[2]=.34*f;const at=frame(foot[0],0,foot[2]);
   foot[1]=.12+.174*lift+terrain(at[0],at[2])-base;
   knee[1]=(foot[1]+h)*.5+.036*lift;
   knee[2]=.17*f+.082+.14*lift;
  }
  line(hip,knee,.215,tone);line(knee,foot,.17,'#614534');
  b(foot[0],foot[1]-.03,foot[2],.122,.094,.19,'#483429');
 }
 b(0,h+.19,bend*.48,.316,.436,.222,tone);b(0,h+.38,bend,.36,.19,.205,tone);
 b(0,h+.03,.045,.324,.078,.232,'#533629');
 b(0,h+.676,bend+.066,.203,.246,.191,skin);b(0,h+.795,bend+.036,.219,.164,.208,hair);
 b(0,h+.608,bend+.24,.048,.052,.065,skin);
 for(const d of [-1,1]){
  b(.079*d,h+.68,bend+.244,.02,.026,.018,'#322c22');
  const shoulder=[d*.29,h+.4,bend],hand=smith?[.15*d,d>0?1.47+.4*beat:1.37,.59]:hunter?[d*.32,1.05,d<0?.12+.255*Math.sin(phase):.17]:[d*.19,.39+.115*beat+(pick?.29:0),.78+.18*beat*d];
  const elbow=[d*.399,(hand[1]+h+.4)/2-.115,(hand[2]+bend)*.44];
  line(shoulder,elbow,.187,tone);line(elbow,hand,.137,skin);b(...hand,.082,.084,.085,skin);
  if(smith&&d===1){
   line(hand,[.13,hand[1]+beat*.31,.91],.062,timber);
   localBox(p,.13,hand[1]-.12+beat*.31,.91,.23,.19,.14,'#413930');
  }
  if(hunter&&d===1){
   line([.32,0,.07],[.32,2.24,.29],.055,timber);
   b(.32,2.29,.29,.05,.16,.052,'#928573');
  }
  if(job==='hide'&&d===1)b(hand[0],hand[1]-.109,hand[2],.076,.164,.094,'#82766a');
  if(job==='sew'&&d===1)line(hand,[-.17,.34,.69],.021,'#eed0a6');
 }
 if(pick||job==='basket')stoneBasket(x-.66,base,z,.84);
 if(hunter)b(-.29,1.04,-.23,.155,.238,.15,'#926343');
}
let lastHammer=-1;
function activeForge(){
 const t=sceneTime,strike=Math.floor(t*5/(Math.PI*2)),flash=Math.exp(-((t*5)%(Math.PI*2))*3);
 earlyWorker(162,14.05,0,'smith','#7a4930');
 box(162,1.068,15,1.46,.21,1.23,'#534942');
 box(162,1.284,15,.71,.085,.32,'#ffb341');
 for(let i=0;i<8;i++){
  const h=(t*.42+i/8)%1;
  jewel(156+h*h*2,.8+h*8,14+.48*Math.sin(6*h),.27+h,.51+h,.32+h,'#8e827644');
  const q=(t*5)%(Math.PI*2);
  if(q<1.6)jewel(162+Math.sin(i*8)*q*.52,1.38+q*(1.55-q)*.8,15+.28*q*Math.cos(i),.025,.057,.024,'#ffd56c');
 }
 for(let i=0;i<4;i++)hallRing(156,14,.05,.02+i*.54,.64+i*.54,'#ff842f42',18);
 jewel(156,.36,14,.81,.19,.8,Math.sin(t*9)>.1?'#ffde72':'#fa963c');
 jewel(162,1.359,15,.32+flash*.2,.069,.17,'#fff084');
 if(lastHammer!==strike){
  lastHammer=strike;
  if(O.hidden&&!introActive)selectMusic.forgeHit?.(Math.max(0,1-Math.hypot(px-162,pz-15)/20));
 }
 for(let i=0;i<6;i++)box(153.7+i*.51,.17,18,.48,.34,.37,i%2?'#5e5041':'#705a42');
 for(let j=0;j<3;j++)for(let i=0;i<5-j;i++)box(164,j*.27,17-i*.32,1.35,.25,.28,timber);
 for(let i=0;i<5;i++){
  const x=154+i*1.35;
  box(x,2.43,18,.046,1.32,.05,'#513830');
  hallRing(x,18,2.39,.16,.26,'#d49156',12);
 }
 box(158.5,3.54,18,11.3,.24,.28,timber);
 // Separate clay furnace and charcoal supply beside the workshop.
 for(let k=0;k<8;k++)jewel(167,.19+.26*k,12,1.17-.081*k,.35,1.15-.08*k,'#af5e37');
 jewel(166.06,.53,12,.23,.362,.38,'#ff9732');
 for(let i=0;i<10;i++)jewel(168+.51*Math.sin(i),.19+.06*(i%3),13+.54*Math.cos(i),.3,.21,.23,'#453a35');
}
function campScenes(){
 if(px>95)return;
 const near=(x,z)=>Math.hypot(px-x,pz-z)<43;
 if(near(-25,18)){earlyWorker(-26.8,18,1.57,'sew');earlyWorker(-24,19,-2,'basket','#ad7747')}
 if(near(12,-35)){
  for(const [x,z] of [[15,-33],[10,-30]]){
   const y=terrain(x,z);jewel(x,y+.58,z,.94,.79,.78,'#5c7935');
   for(let j=0;j<13;j++)jewel(x+.71*Math.sin(j),y+.77+.24*Math.cos(j*2.7),z+.63*Math.cos(j),.089,.091,.092,'#b52e32');
   earlyWorker(x,z-1.28,0,'berries','#9d6841');
  }
 }
 if(near(45,-20))for(let i=0;i<2;i++){
  const t=sceneTime*.47+i*.49;
  earlyWorker(43+i*3+3.4*Math.sin(t),-15+i*2+2*Math.cos(t),Math.atan2(3.4*Math.cos(t),-2*Math.sin(t)),'hunter',i?'#816044':'#a7865b',12*t+.8*Math.sin(2*t)+i*1.6);
 }
 if(near(-40,35)){
  const y=terrain(-35,36);
  iceAnimal({name:'Wollhaarmammut',x:-35,z:36,fx:1,fz:0,step:0,fallen:true},y,.91);
  for(const [x,z] of [[-36,34],[-34,33.8]]){
   const h=terrain(x,z);
   jewel(x,h+.16,z+.84,.84,.114,.61,x===-36?'#996442':'#a94e37');
   earlyWorker(x,z,0,'hide',x===-36?'#ab7a43':'#75513a');
  }
  stoneBasket(-37,terrain(-37,34),34);
 }
 if(near(28,33)){
  const y=terrain(28,33),p=localFrame(28,33,0,1);
  const arc=(i,j)=>{let a=i*Math.PI/6;return [Math.cos(a)*(2.58-j*j*.15),y+.825*j,Math.sin(a)*(2.58-j*j*.15)]};
  for(let i=0;i<12;i++){
   for(let j=0;j<4;j++){
    const a=arc(i,j),b=arc(i,j+1);
    horseLink(p,a,b,.116,i%2?'#d7c6a4':'#e5d9b8');
    if(i<6)poly([p(...a),p(...b),p(...arc(i+1,j+1)),p(...arc(i+1,j))],i%2?'#9d734d':'#875a3a');
   }
   const [u,h,v]=arc(i,0);jewel(28+u,h,33+v,.38,.29,.33,'#938378');
  }
 }
 for(const s of campFinds.slice(0,2)){
  const {x,z}=s,y=terrain(x,z);
  box(x,y,z,1.56,.54,.88,timber);
  if(s.gear==='boots')for(const d of [-.3,.3]){
   jewel(x+d,y+.72,z,.214,.19,.33,'#73422c');box(x+d,y+.68,z,.35,.36,.34,'#86593b');jewel(x+d,y+1,z,.24,.13,.24,'#ecd2a2');
  }else{
   for(const d of [-.63,.63])box(x+d,y,z,.089,1.81,.11,timber);
   box(x,y+1.76,z,1.57,.097,.14,timber);
   for(let i=-4;i<=4;i++)box(x+i*.141,y+.65+.024*i*i,z,.149,1.21-.024*i*i,.165,i%2?'#a87849':'#90613e');
  }
 }
}
