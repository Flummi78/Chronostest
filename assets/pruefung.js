'use strict';
// Each row contains an observation, three competing interpretations and a hint.
const trailQuestions = {
'Die ersten Menschen':[0,'Eine Gruppe muss Nahrung suchen und gleichzeitig kleine Kinder versorgen. Was erklärt den Vorteil der Gruppe am besten?','Sie kann Aufgaben aufteilen und Funde teilen.','Alle können gemeinsam dieselbe Aufgabe erledigen.','Ein größerer Lagerplatz verringert den Nahrungsbedarf.','Welche Lösung deckt beide Bedürfnisse gleichzeitig ab?'],
'Die ersten Werkzeuge':[1,'An einem Lagerplatz liegen viele kleine Steinsplitter. Sie passen wie ein Puzzle an einen bearbeiteten Stein. Was liegt nahe?','Die Gruppe tauschte hier fertige Gegenstände.','Die Gruppe bearbeitete hier den Stein.','Die Gruppe nutzte den Platz zum Mahlen von Korn.','Überlege, wie die Splitter entstanden sein könnten.'],
'Nomadentum':[2,'Im Frühjahr gibt es an einem Fluss viele Fische. Im Herbst reifen anderswo Nüsse. Welche Spur passt zu einem Wechsel zwischen beiden Lagern?','Zwei gleich große Feuerstellen am Fluss.','Dicke Vorratsschichten am selben Ort.','Zu jeder Jahreszeit passende Speisereste an zwei Orten.','Achte darauf, welche Funde etwas über die Jahreszeit verraten.'],
'Tiere der Steinzeit':[0,'Ein Mammut hat kleinere Ohren als ein afrikanischer Elefant. Welchen Vorteil könnte das in kalten Gebieten haben?','Über die kleinere Fläche geht weniger Wärme verloren.','Die kleinere Fläche gibt mehr Körperwärme ab.','Die Ohrgröße erleichtert das Finden von Gras im Schnee.','Vergleiche, wie viel Haut der kalten Luft ausgesetzt ist.'],
'Die Jagd':[1,'Im Schlamm sind Tierspuren zu sehen. Eine Spur überdeckt die andere. Was lässt sich daran am besten erkennen?','Welche Tiere zur gleichen Herde gehörten.','Welche Spur später entstanden ist.','Wie lange die Tiere am Wasser blieben.','Denke an zwei Fußabdrücke, die sich überlagern.'],
'Jäger und Sammler':[0,'In einer Feuerstelle liegen Tierknochen und verkohlte Nussschalen. Was ist die vorsichtigste Erklärung?','Die Gruppe beschaffte Nahrung auf verschiedene Arten.','Fleisch war der wichtigste Teil jeder Mahlzeit.','Die Gruppe hatte bereits eigene Nussbäume gepflanzt.','Welche Aussage kommt mit den wenigsten zusätzlichen Annahmen aus?'],
'Neandertaler':[2,'In einem Lager der Neandertaler findet man Asche, Holzkohle und gerötete Steine an einer Stelle. Was stützen die Funde am besten?','Dort wurde Feuer durch Reibung entzündet.','Dort wurde täglich Fleisch gegart.','Dort wurde wahrscheinlich eine Feuerstelle genutzt.','Unterscheide die Nutzung des Feuers von seiner Entstehung und seinem Zweck.'],
'Das alltägliche Leben':[1,'An einem Höhlenplatz liegen ein durchbohrter Knochen mit Öhr und bearbeitete Fellreste. Welche Tätigkeit passt am besten dazu?','Vorräte in einem Erdloch lagern.','Fellstücke mit einem Faden verbinden.','Felle über einer Feuerstelle trocknen.','Wozu könnte man das kleine Loch am Ende des Knochens brauchen?'],
'Im Langhaus':[1,'Ihr findet zwei parallele Reihen von Pfostenlöchern. Welche Frage lässt sich mit einer Messung am besten beantworten?','Wie hoch war der Dachfirst?','Wie breit war der Abstand der Pfostenreihen?','Wie viele Menschen schliefen im Haus?','Welche Teile des Gebäudes sind im Boden erhalten?'],
'Vom Wald zum Kornfeld':[0,'Nach einer knappen Ernte isst eine Familie auch ihr Saatgut. Welche Folge droht im nächsten Frühjahr?','Für die Aussaat bleiben zu wenige Körner.','Zum Roden braucht sie mehr Arbeitskräfte.','Der Acker verliert durch die Lagerung Nährstoffe.','Welche zweite Verwendung haben essbare Körner?'],
'Die Herde am Dorf':[2,'Ein Zaun und Rinderknochen sind bekannt. Welcher weitere Fund spricht besonders dafür, dass Milch verarbeitet wurde?','Ein Trog mit Spuren von Gras.','Ein zweiter Zaun um eine Weide.','Rückstände von Milchfett in einem Gefäß.','Suche eine Spur des Produkts selbst.'],
'Ton und Fäden':[1,'Bei einem Webversuch werden die Gewichte von den senkrechten Fäden gelöst. Was verändert sich zuerst?','Die Fäden nehmen weniger Farbe an.','Die Fäden hängen lockerer nebeneinander.','Die Fäden werden stärker zusammengedreht.','Denke an die Wirkung der Gewichte nach unten.'],
'Ötzi – der Mann aus dem Eis':[0,'Ötzi trug Gegenstände aus Stein und Kupfer bei sich. Warum passt das zur Kupferzeit?','Neue und ältere Werkstoffe wurden nebeneinander genutzt.','Kupfer und Bronze bezeichnen denselben Werkstoff.','Die Steinobjekte müssen aus einer anderen Fundschicht stammen.','Müssen vertraute Materialien verschwinden, sobald ein neues bekannt ist?'],
'Die Werkstatt der Bronzezeit':[2,'Eine Familie stellt besonders viele Metallgegenstände her und bekommt dafür Getreide. Was verändert sich dadurch?','Der Bedarf an Rohstoffen sinkt.','Die Familie braucht weniger Kontakte im Dorf.','Die Familie wird stärker vom Austausch abhängig.','Wer versorgt die Familie jetzt mit Nahrung?'],
'Tausch über weite Wege':[1,'Das Metall eines Fundstücks ähnelt Erz aus einer weit entfernten Region. Was bleibt trotz dieser Übereinstimmung offen?','Ob man die Stoffe miteinander vergleichen kann.','Über welche Zwischenstationen das Material gelangte.','Ob die entfernte Region als Herkunft infrage kommt.','Herkunft und Reiseweg sind zwei verschiedene Fragen.'],
'Das Rätsel von Nebra':[0,'Auf einer Scheibe erkennst du eine goldene Sichelform. Welche Aussage ist eine Deutung?','Die Sichel könnte den Mond darstellen.','Die Sichel hat zwei spitze Enden.','Die Sichel liegt neben runden Zeichen.','Welche Aussage geht über das Sichtbare hinaus?'],
'Im Kupferbergwerk':[1,'In Hallstatt wurde Salz gewonnen, am Mitterberg Kupfererz. Welche Aufgabe mussten Menschen an beiden Orten lösen?','Wie wird aus Erz ein Metall?','Wie bringt man das Material aus der Tiefe ans Tageslicht?','Wie kann man mit dem Rohstoff Lebensmittel haltbar machen?','Was ist schon unter Tage nötig, bevor der Rohstoff verarbeitet wird?'],
'Palatin':[2,'Auf dem Palatin werden Reste mehrerer Hütten entdeckt. Welche Frage bleibt offen?','Ob dort Gebäude standen.','Ob Menschen den Hügel nutzten.','Ob Romulus die Stadt gründete.','Unterscheide archäologische Spuren und Gründungssage.'],
'Forum Romanum':[1,'Eine Karte soll die größte Ausdehnung des Römischen Reichs zeigen. Welche Zeit wählst du?','Die Herrschaft des Augustus.','Die Herrschaft Trajans.','Die Zeit der Republik unter Caesar.','Wann erreichte das Reich seine größte Fläche?'],
'Legionslager':[0,'Eine Inschrift nennt eine Legion beim Bau einer Straße. Was ergänzt das an unserem Bild der Soldaten?','Sie übernahmen auch Bauarbeiten.','Sie entschieden über die Höhe der Zölle.','Sie besaßen das Land neben der Straße.','Welche Tätigkeit ist hier tatsächlich belegt?'],
'Übungsplatz':[2,'Zwei Darstellungen römischer Soldaten zeigen unterschiedliche Kleidung. Was solltest du zuerst vergleichen?','Den heutigen Aufbewahrungsort.','Den Preis der ausgestellten Stücke.','Die Zeit und die dargestellte Einheit.','Waren die beiden Gruppen zur selben Zeit im Dienst?'],
'Stadtviertel':[0,'Viele Menschen ziehen nach Rom. Grundstücke sind knapp. Warum entstehen mehrstöckige Mietshäuser?','Mehr Haushalte teilen sich dieselbe Grundfläche.','Mehr Familien können eigene Felder am Haus anlegen.','Die Bewohner brauchen weniger Wasser pro Person.','Vergleiche die Wohnfläche mit der Fläche des Grundstücks.'],
'Villa rustica':[1,'In einem Landgut liegen große Vorratsräume neben einer Presse. Welche Nutzung ist am wahrscheinlichsten?','Unterkunft für städtische Mieter.','Verarbeitung und Lagerung von Ernten.','Versammlung der Stadtverwaltung.','Welche Tätigkeiten verbinden die beiden Funde?'],
'Limes':[2,'Beiderseits des Limes liegen ähnliche Handelswaren. Welche Erklärung passt zu kontrollierten Übergängen?','Beide Seiten gehörten deshalb zur gleichen Provinz.','Die Grenze hatte ihre Funktion bereits verloren.','Waren konnten trotz der Grenze ausgetauscht werden.','Eine kontrollierte Grenze kann durchlässig sein.'],
'Gallisches Dorf':[0,'Caesar berichtet über Gallien. Warum sollte man seinen Bericht mit Funden vergleichen?','Er war selbst beteiligt und verfolgte eigene Interessen.','Ein Fund zeigt zuverlässiger, was Caesar dachte.','Ein Bericht aus der Zeit gibt auch die Sicht seiner Gegner wieder.','Aus wessen Sicht schreibt Caesar?'],
'Circus Maximus':[1,'Auf einem Plan siehst du eine lange Bahn mit einem Mittelstreifen und Wendepunkten. Welche Nutzung passt dazu?','Ein Theater mit Bühne.','Eine Rennbahn für Gespanne.','Eine Arena für Vorführungen in der Mitte.','Wo wäre Platz für mehrere lange Runden?'],
'Kolosseum':[2,'Was erleichterte den Menschen in den hinteren Reihen den Blick auf die Arena?','Die vielen Eingänge in der Außenwand.','Die Gänge unter dem Boden der Arena.','Die nach hinten ansteigenden Sitzreihen.','Denke an die Köpfe der Menschen vor dir.'],
'Therme':[0,'Unter einem Badeboden stehen viele kleine Pfeiler. Was war der Vorteil des Hohlraums?','Warme Luft konnte unter dem Boden entlangziehen.','Frisches Trinkwasser konnte dort gereinigt werden.','Das Dach des Bades konnte sich darauf abstützen.','Wie wurde der Fußboden warm?'],
'Rathaus':[1,'Eine Frau wählt im Januar 1919 erstmals die Nationalversammlung. Was zeigt das über den politischen Wandel?','Sie wählt damit direkt den Reichspräsidenten.','Mehr Menschen dürfen politisch mitbestimmen.','Sie stimmt direkt über jeden Verfassungsartikel ab.','Unterscheide die Wahl von Abgeordneten und eine Abstimmung über Gesetze.'],
'Bahnhof':[2,'Ein Soldat kehrt im Dezember 1918 heim. Warum kann der Versailler Vertrag noch nicht der Anlass gewesen sein?','Der Waffenstillstand folgte erst auf den Vertrag.','Der Vertrag regelte ausschließlich den Handel.','Die Kämpfe endeten vor der Unterzeichnung des Vertrags.','Ordne November 1918 und Juni 1919 zeitlich ein.'],
'Zeitungskiosk':[0,'Eine Zeitung meldet, dass das deutsche Heer verkleinert werden muss. Welche Bestimmung erklärt das?','Die Begrenzung auf 100.000 Mann.','Die Verpflichtung zu Reparationszahlungen.','Die Abtretung von Gebieten.','Welche Bedingung regelt unmittelbar die Größe des Heeres?'],
'Versammlungshaus':[1,'Eine Gruppe will die gewählte Regierung gewaltsam ersetzen. Was unterscheidet den Putschversuch von einer Wahl?','Die Gruppe lehnt die Regierung ab.','Die Gruppe umgeht das demokratische Verfahren.','Die Gruppe möchte politische Macht gewinnen.','Welche Ziele können auch Parteien bei einer Wahl haben?'],
'Bäckerei':[2,'Dein Lohn verdoppelt sich, der Brotpreis vervierfacht sich. Wie viel Brot kannst du jetzt für den Lohn kaufen?','Doppelt so viel.','Genauso viel.','Halb so viel.','Rechne mit vier Mark Lohn und einer Mark pro Brot.'],
'Stadttor und Gründungsrechte':[0,'Zwei Orte erhalten Marktrecht. Welcher Standort verspricht mehr Kundschaft?','Eine Brücke, an der mehrere Wege zusammentreffen.','Ein Hof mit besonders großen Vorratsräumen.','Ein Dorf mit einer besonders hohen Umzäunung.','Wo kommen Reisende ohnehin vorbei?'],
'Marktplatz':[1,'Zwei Händler bieten einen Scheffel Korn zum gleichen Preis an. Was muss für einen fairen Vergleich gleich sein?','Die Entfernung zum Markt.','Das Volumen des Scheffels.','Die Zahl ihrer Vorratssäcke.','Was bekommt der Käufer für sein Geld?'],
'Werkstatt und Zunft':[2,'Ein Handwerker möchte eine eigene Werkstatt eröffnen. Welche Gruppe konnte dafür berufliche Regeln setzen?','Die Gemeinschaft der Mönche.','Die Kaufleute einer fremden Stadt.','Die örtliche Zunft seines Handwerks.','Wer vertrat die Meister desselben Berufs?'],
'Rathaus und Bürgerschaft':[0,'Ein Tagelöhner wohnt in der Stadt, darf aber den Rat nicht wählen. Was zeigt das?','Wohnort und politische Rechte waren zweierlei.','Bewohner der Stadt mussten keinen Pflichten nachkommen.','Der Rat wurde aus allen Berufen gleich besetzt.','Wer besaß das Bürgerrecht?'],
'Bauernhof und Grundherrschaft':[1,'Ein Hof schuldet jedes Jahr fünf Säcke Korn. Warum ist das nach einer schlechten Ernte besonders schwer?','Der Anteil der Abgabe wird kleiner.','Vom Ertrag bleibt der Familie weniger übrig.','Die Zahl der geschuldeten Säcke steigt mit der Ernte.','Ziehe fünf von zehn und dann von zwanzig Säcken ab.'],
'Kloster und Klerus':[2,'Ein Kloster erhält Getreide von umliegenden Höfen. Wofür spricht das besonders?','Für die Bedeutung der Gebete.','Für die Ausbildung von Schreibern.','Für wirtschaftliche Rechte des Klosters.','Welche Rolle spielt das Kloster für die Höfe?'],
'Burgsaal und Lehnswesen':[0,'Ein Herr verleiht Rechte und erwartet dafür Treue und Dienste. Was unterscheidet das vom Kauf?','Beide Seiten bleiben durch Pflichten verbunden.','Es wird ein einmaliger Preis vereinbart.','Die Beziehung endet mit der Übergabe.','Was schulden die Beteiligten einander nach der Übergabe?'],
'Burgvorfeld und Belagerung':[1,'Der Markt fällt wochenlang aus und Getreide erreicht die Stadt kaum noch. Welche Folge ist wahrscheinlich?','Die Vorräte wachsen schneller.','Knappes Brot wird für viele teurer.','Die Ernte außerhalb der Stadt steigt.','Was bedeutet ein kleineres Angebot bei gleicher Nachfrage?']
};
function trailTask(s){
 if(s.exam)return s.exam;const row=trailQuestions[s.n];if(!row)return s;
 return {...s,q:row[1],a:row.slice(2,5),correct:row[0],hint:row[5]};
}
const duskScenes=[
 ['#101d44','#335689','#93c8d3','#9ebdc9','#446782',[.36,.54,.67],'#918571','#4e596f'],
 ['#10213b','#315e70','#e9bb78','#486c50','#294b4a',[.26,.42,.42],'#a38152','#684632'],
 ['#241735','#754363','#ffb761','#685450','#58415b',[.52,.32,.35],'#94705d','#56404a'],
 ['#1b213e','#525079','#f7a576','#59685c','#544a69',[.46,.37,.45],'#ae927c','#d4b68e'],
 ['#101833','#454275','#c78690','#375049','#323752',[.32,.30,.42],'#8a7361','#796862'],
 ['#161e43','#444d74','#e79682','#475857','#394963',[.34,.38,.49],'#898285','#604c48'],['#131641','#714674','#ffbf6a','#b37e55','#784e50',[.60,.39,.39],'#d49853','#ebc083']
].map(([a,b,c,floor,ridge,fog,path,post])=>({sky:[a,b,c],floor,ridges:[ridge,ridge],fog,far:49,sun:[.85,.89,1],path,post}));
function trailEra(){return egypt?6:stone?Math.max(0,stageIndex):roman?3:medieval?4:5}
function trailSky(){
 const x=W*(.68-.29*Math.sin(yaw)),y=H*.14;
 const halo=g.createRadialGradient(x,y,0,x,y,H*.24);
 halo.addColorStop(0,'#fffadaec');halo.addColorStop(.24,'#edffff4a');halo.addColorStop(1,'#daffff00');
 g.fillStyle=halo;g.fillRect(0,0,W,H);
 g.fillStyle='#fffae1';g.beginPath();g.arc(x,y,H*.039,0,Math.PI*2);g.fill();
 for(let i=1;i<=100;i++)g.fillRect(((i*.61803-yaw*.16)%1+1)%1*W,H*(.19+.18*Math.sin(i*53)),i%3?1:2,1.5);
}
function examScene(){
 const e=trailEra(),pal=duskScenes[e],t=hallMotionReduced?0:sceneTime,end=examList.length*6+5;
 const near=z=>Math.abs(pz-z)<29;
 surfaceMaterial=0;
 for(let z=-30;z<=end+30;z+=5)if(Math.abs(z-pz)<43){
  box(0,-.32,z,78,.27,5.02,pal.floor);
  for(const a of [-1,1]){
   const X=a*(18+Math.sin(z)*3);
   jewel(X,1,z,8,7+4*Math.sin(z*1.2),7,pal.ridges[0]);
   for(let j=0;j<3;j++){
    const x=a*(7.5+Math.abs(Math.sin(z*2+j*9+a))*6),u=z+j*1.63,k=1.1+.65*Math.cos(z+j*7);
    if(e===6){if(!j)nilPalm(x,u,k);else if(j===1&&z%10===0)nilPyramid(x+a*8,u,10,9,0,"#b57956")}else if(e===2&&j===0)jewel(x,0,u,2.1,3.8,2.4,'#674b50');
    else if(e===3)romanTree({x,z:u,style:1,scale:k},true);
    else if(e===1||e===5)leafTree(x,-.1,u,k*1.14);
    else pine(x,-.1,u,k,e===0);
   }
  }
 }
 for(let z=-9;z<end+3;z++){
  if(!near(z))continue;
  const w=2.48+.09*Math.sin(z*7);
  if(e<3){
   box(0,-.088,z,4.92,.082,1.01,shade(pal.path,.75));
   for(let j=0;j<5;j++){
    const u=(j-2)*.94+.08*Math.sin(z+j),v=z+.08*Math.cos(z*31+j);
    const r=.42+.05*Math.sin(z*45+j);
    poly(Array.from({length:7},(_,h)=>[u+r*Math.cos(h*.898),.002,v+r*Math.sin(h*.898)]),shade(pal.path,.83+.14*Math.sin(z*17+j*4)));
   }
  }else for(let j=0;j<4;j++)box((j-1.5)*w/2,-.09,z,w/2-.022,.09,.977,shade(pal.path,.88+.1*Math.sin(z*91+j*37)));
  for(const a of [-1,1]){
   const x=a*(3.52+.56*Math.sin(z*4+a));
   if(z%2===0&&Math.abs(z%6)!==4)jewel(x,0,z,.6,.22+.22*Math.cos(z),.53,e===0?'#dcecff':pal.post);
   if(z%3===0&&Math.abs(z%6)!==3)jewel(a*5,.25,z,.87,.61,.8,e===0?'#456761':'#557540');
   for(let i=0;i<5;i++){
    const u=x+.19*(i-2),h=.39+.23*Math.sin(i*91+z),v=z+.35;
    poly([[u-.09,0,v],[u+.09,0,v],[u+.14*Math.sin(i+t),h,v+.2]],e===1?'#e1b550':'#619373');
    if(i===2&&z%2)jewel(u,h,v+.2,.08,.08,.08,e===0?'#9cf4ff':'#ffd878');
   }
   if(e===5||e===3)box(a*2.56,0,z,.16,.13,1,pal.post);
  }
 }
 for(let j=0;j<examList.length;j++){
  const z=j*6+5;if(!near(z))continue;
  const opened=j<examStep,active=j===examStep;
  const lift=opened?travelEase((sceneTime-(openedGates.get(j)??-2))/.78):0;
  const gold=opened?'#67fbe1':active?'#ffdb85':'#b29166';
  for(const a of [-1,1]){
   const x=a*2.44;
   if(e===6){box(x,3.54,z,1.05,.26,.89,'#197780');box(x,3.82,z,1.17,.1,.97,gold);box(a*1.22,4,z,2.52,.47,.77,'#20465c');box(a*.88,4.23,z-.4,1.7,.1,.07,gold);if(a===1)jewel(0,4.24,z-.46,.36,.36,.11,'#fac254')}
   box(x,0,z,.52,3.6,.59,pal.post);
   for(const h of [0,.28,2.98,3.42])box(x,h,z,.69,.14,.76,h===2.98?gold:shade(pal.post,1.22));
   if(e===0)jewel(x,3.62,z,.55,.31,.52,'#d7eaf6');
   if(e===2||e===4)jewel(x,3.98,z,.31,.63,.3,'#da9054');
   if(e===1)for(let k=0;k<4;k++)box(x,2.54+k*.1,z,.59,.06,.65,'#c9a76e');
   if(e===3)for(let k=-1;k<=1;k++)box(x+.155*k,.45,z-.314,.08,2.5,.11,'#edd3ae');
   const u=a*2.17,v=z-1;
   box(u,.01,v,.12,1.47,.12,'#52382d');
   box(u,1.3,v,.31,.24,.31,'#4e4041');
   box(u,1.49,v,.35,.08,.35,gold);
   if(e===5){box(u,1.57,v,.3,.49,.3,'#ffe9ae');jewel(u,2.1,v,.33,.23,.33,'#333844')}
   else if(Math.abs(pz-z)<14)hearthFlames(u,1.56,v,.61,z+a,t);
   else jewel(u,1.78,v,.19,.39,.19,'#ffb34e');
   if(lift<1){
    const hinge=lift*Math.PI/2,C=Math.cos(hinge),S=Math.sin(hinge);
    const P=(d,y,b)=>[a*(2.18-d*C+b*S),y,z+d*S+b*C];
    for(let i=0;i<6;i++)localBox(P,.185+i*.36,.01,0,.329,3.1,.09,shade(e===0?'#495968':'#654034',.79+.2*(i%2)));
    for(let h of [.31,1.55,2.77])localBox(P,1.09,h,-.08,2.18,.11,.08,gold);
    for(let k=0;k<4;k++){
     const A=k*Math.PI/2,B=A+Math.PI/2;
     const D=(f,r)=>P(1.09+r*Math.cos(f),1.55+r*1.35*Math.sin(f),-.15);
     poly([D(A,.72),D(B,.72),D(B,.64),D(A,.64)],gold);
    }
   }
  }
  box(0,3.17,z,5.5,.41,.58,pal.post);
  box(0,3.58,z,5.58,.08,.64,gold);
  jewel(0,3.46,z-.37,.47,.54,.12,'#252137');
  ink(0,3.47,z-.51,String(j+1),.61,.55,-1,18);
 }
 for(let i=0;i<examList.length;i++){
  const z=i*6+3.1;if(Math.abs(z-pz)>13)continue;
  const a=i%2?1:-1,x=a*(4.44+.09*Math.sin(t*.6+i));
  if(e===6)nilObelisk(x,z,3.3);else if(e===0)iceAnimal({x,z,name:i%3===0?'Wollhaarmammut':i%3===1?'Rentier':'Riesenhirsch',fx:-a*Math.cos(.58+.09*Math.sin(t*.52)),fz:-Math.sin(.58+.09*Math.sin(t*.52)),step:0},0,.83);
  else if(e===1)earlyCow({x,z,i,mode:i%2?1:3,steps:0,angle:-a*2,wait:2});
  else if(i%2===0)drawHorse(localFrame(x,z,-a*.8,-.6),0);
  else if(e===2){jewel(x,.5,z,1.2,1.25,1,'#706058');jewel(x+.65,.7,z,.43,.48,.55,'#56bb98');hearthFlames(x-1,0,z,.91,i,t)}
  else {barrel(x,z);barrel(x+.7,z+.6)}
 }
 for(let j=0;j<72;j++){
  const z=pz+((j*7.37)%32)-10,u=(j%2?1:-1)*(2.8+1.6*Math.sin(j+t*.45));
  jewel(u,1.55+1.26*Math.sin(j*47+t*.63),z,.025,.048,.025,j%3?'#fff5b4':'#63ffff');
 }
 if(near(end)){
   hallRing(0,end-1,.035,1.26,1.38,'#f8cb73');
   box(0,0,end,.95,.81,.95,pal.post);
   box(0,.8,end,1.18,.14,1.18,'#dfaf62');
   jewel(0,1.68+.13*Math.sin(t*2),end,.44,.69,.44,'#ffe18c',t);
   if(examStep===examList.length)ink(0,.5,end-.49,'Ziel',.8,.4,-1,15);
 }
}
function trailGlow(){
 g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<examList.length;i++){
   const z=i*6+4;if(Math.abs(z-pz)>12||z<pz-1)continue;
   for(const a of [-1,1]){
    const [x,y,d]=project(a*2.17,1.82,z);
    if(d<1)continue;
    const r=F/d*(1.46+.085*Math.sin(7*sceneTime+i));
    const glow=g.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,'#ffca6c8c');glow.addColorStop(.35,'#ff8b353c');glow.addColorStop(1,'#ff752300');
    g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r);
   }
 }
 g.restore();
}
