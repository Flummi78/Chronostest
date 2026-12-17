'use strict';

const medievalDone=new Set(),medievalVisited=new Set();
let medieval=false,castleInside=false;
const mkMedieval=(n,x,z,text,task,q,a,correct,answer)=>({n,x,z,year:'Norddeutscher Modellraum · um 1400',text,task,q,a,correct,answer});
const medievalSites=[
  mkMedieval('Stadttor und Gründungsrechte',0,17,'Brücke, Straßen und Markt verbinden die Stadt mit dem Umland. Ein Stadtherr konnte einen Markt einrichten und Rechte gewähren. Die Urkunde nennt seine Entscheidungen aus seiner Sicht.',
    'Untersuche die Urkunde. Nenne zwei Vorteile des Markts für Kaufleute und Stadtherrn. Begründe mit der Spielkarte, warum eine Stadt an dieser Stelle wachsen konnte.',
    'Welche Lage begünstigt eine Marktstadt?',['Abseits aller Wege','An einem Flussübergang und an Handelswegen','Nur auf einem abgelegenen Acker'],1,'Die Brücke erleichtert den Verkehr. Der Markt zieht Kundschaft an. Der Stadtherr kann Einnahmen erzielen und seinen Einfluss stärken.'),
  mkMedieval('Marktplatz',-3,3,'Bauernfamilien bringen Lebensmittel, Handwerker bieten Waren an und Kaufleute handeln über größere Entfernungen. Marktregeln, Maße und Gewichte helfen dabei, die Waren vergleichbar zu machen.',
    'Nenne zwei Waren vom Land und ein Produkt aus dem Handwerk. Erkläre an diesen Beispielen, warum Stadt und Land aufeinander angewiesen waren.',
    'Weshalb waren vereinbarte Maße auf dem Markt sinnvoll?',['Damit Käufer Mengen vergleichen konnten','Damit niemand mehr Nahrung verkaufen konnte','Damit nur Adlige einkaufen durften'],0,'Vom Land kommen etwa Getreide, Eier und Vieh. In der Stadt entstehen zum Beispiel Lederschuhe und geschmiedete Werkzeuge. Beide Seiten nutzen den Markt.'),
  mkMedieval('Werkstatt und Zunft',-7,-7,'Viele Handwerker waren in Zünften organisiert. Eine Zunft konnte Ausbildung, Berufszugang und Arbeit regeln. Ein Geselle hatte die Lehre abgeschlossen, arbeitete aber üblicherweise in der Werkstatt eines Meisters.',
    'Lehrling, Geselle, Meister: Ordne die drei Begriffe. Erkläre aus Sicht eines Gesellen, welche Vorteile und Schwierigkeiten die Zunftregeln haben konnten.',
    'Welche Regel konnte eine Zunft bestimmen?',['Die Erbfolge des Königs','Die Wahl des Bischofs','Den Zugang zu einem Handwerk'],2,'Ein Lehrling lernte den Beruf, ein Geselle arbeitete als ausgebildeter Handwerker. Meister konnten eine Werkstatt führen. Regeln konnten Qualität sichern und zugleich den Aufstieg erschweren.'),
  mkMedieval('Rathaus und Bürgerschaft',8,-5,'In manchen Städten saßen zunächst vor allem wohlhabende Familien, die Patrizier, im Rat. Mancherorts erstritten auch Handwerker oder Zünfte politische Mitsprache. Viele Einwohner verfügten über keine vollen Bürgerrechte.',
    'Beurteile den Satz „Stadtluft macht frei“. Nenne eine Chance für Zugezogene und eine Grenze ihrer Freiheit. Begründe, warum Stadtregeln örtlich verschieden sein konnten.',
    'Welche Aussage über den Rat trifft zu?',['Alle Einwohner hatten immer das gleiche Stimmrecht','Wer im Rat mitbestimmte, hing von der jeweiligen Stadt ab','In ganz Europa gab es einen einzigen Stadtrat'],1,'Mancherorts konnten Zugezogene unter bestimmten Bedingungen persönliche Freiheit erlangen. Das brachte nicht automatisch Bürgerrecht oder einen Sitz im Rat. Stadtrecht und Machtverhältnisse waren örtlich verschieden.'),
  mkMedieval('Bauernhof und Grundherrschaft',-22,39,'Viele Familien lebten von Ackerbau und Tierhaltung. Manche bewirtschafteten Land eines adligen oder kirchlichen Grundherrn. Je nach Ort und Rechtsverhältnis leisteten sie Abgaben oder Dienste. Auch freie Bauern kamen vor.',
    'Beschreibe zwei Tätigkeiten auf der Bildquelle. Formuliere eine Frage dazu, wie sich Abgaben oder Dienste auf den Alltag einer Bauernfamilie auswirkten.',
    'Was konnte eine Abgabe an den Grundherrn sein?',['Ein Teil der Getreideernte','Ein Sitz im Stadtrat','Das Recht, den König zu wählen'],0,'Auf dem Monatsbild wird gesät und der Boden bearbeitet. Eine Frage wäre: Wie viel Getreide blieb einer Bauernfamilie nach der Abgabe für Nahrung und Aussaat?'),
  mkMedieval('Kloster und Klerus',23,39,'Zum Klerus gehörten unter anderem Priester und Bischöfe. Klöster waren religiöse Gemeinschaften. Manche Klöster oder Bischöfe verfügten auch über Land, Einkünfte und weltliche Rechte. Religion prägte den Alltag.',
    'Entnimm der Klosterregel zwei Tätigkeiten. Erkläre anschließend an einem Beispiel, wie ein Bischof oder ein Kloster auch weltliche Macht ausüben konnte.',
    'Woran erkennt man weltliche Macht der Kirche?',['Am Beten allein','Daran, dass alle Geistlichen Könige waren','An Landbesitz und Abgabenrechten'],2,'Handarbeit und Lesung sind im Regeltext genannt. Wenn ein Kloster als Grundherr Land vergab und Abgaben erhielt, hatte es neben seiner religiösen Funktion auch wirtschaftliche Macht.'),
  mkMedieval('Burgsaal und Lehnswesen',0,57,'Der König konnte bedeutenden Adligen oder Bischöfen ein Lehen übertragen. Direkte Empfänger werden im vereinfachten Lernmodell Kronvasallen genannt. Diese konnten ihrerseits weitere Vasallen belehnen. Damit waren Treue und Dienste verbunden. Auch Bischöfe konnten Lehen empfangen.',
    'Zeichne ein Modell mit König, Kronvasall und weiterem Vasallen. Beschrifte zwei Pfeile mit dem, was die Beteiligten geben oder leisten. Erkläre den Unterschied zwischen einem Vasallen und einer abgabepflichtigen Bauernfamilie.',
    'Welche Beziehung beschreibt ein Lehen am besten?',['Ein frei gekaufter Sack Getreide','Eine Verleihung von Land oder Rechten mit gegenseitigen Pflichten','Ein Lohn für einen Tag auf dem Markt'],1,'Der König kann Nutzungsrechte übertragen, der Kronvasall schuldet etwa Rat und Treue. Auch ein weiterer Vasall kann Rechte von einem Lehnsherrn erhalten. Bauernabgaben gehören zur Grundherrschaft.'),
  mkMedieval('Burgvorfeld und Belagerung',14,54,'Mauern, Türme und Tore sollten eine Burg schützen. Bei Belagerungen bedrohten Angriffe, Versorgungsmangel und Schäden auch Bewohner des Umlands. Das ausgestellte Trebuchet steht für eine mittelalterliche Belagerung.',
    'Beschreibe zwei Schutzmerkmale der Burg. Erkläre aus Sicht einer Bauernfamilie, welche Folgen eine längere Belagerung für ihren Alltag haben konnte.',
    'Was konnte eine lange Belagerung auch ohne direkten Kampf bewirken?',['Vorräte wurden knapp und Handel oder Feldarbeit konnten ausfallen','Die Felder warfen automatisch mehr Ertrag ab','Die Burg verlor ihre Mauern über Nacht'],0,'Mauern und kontrollierte Tore schützten den Zugang. Bei einer Belagerung konnten Märkte ausfallen, Wege gesperrt und Vorräte knapp werden.')
];
const medievalDoor={n:'Burg betreten',x:0,z:49.6,kind:'castle-door',height:2.9};
const medievalExit={n:'Burg verlassen',x:0,z:-10,kind:'castle-exit',height:2.6};
const medievalHallSite={...medievalSites[6],x:0,z:6,height:3.1};
const accessibleMedievalSites=[...medievalSites.filter(s=>s!==medievalSites[6]),medievalDoor];
const medievalInteriorSites=[medievalExit,medievalHallSite];
const kcMittelalter='https://cuvo.nibis.de/index.php?p=download&upload=191#page=22';
const freiburg='https://www.schule-bw.de/faecher-und-schularten/gesellschaftswissenschaftliche-und-philosophische-faecher/landeskunde-landesgeschichte/module/bp_2016/europa_im_mittelalter/stadt-buerger/freiburg/AB3-E-Konrad%20von%20Zaehringen.pdf/@@download/file/AB3-E-Konrad%20von%20Zaehringen.pdf#page=2';
Object.assign(quellenDossiers,{
  'Stadttor und Gründungsrechte':{
    title:'Ein Stadtherr richtet einen Markt ein',type:'Schriftquelle · Freiburger Gründungsprivileg, auf 1120 datiert',
    context:'In der schulischen Übertragung erklärt Konrad von Zähringen, dass er auf seinem Besitz einen Markt einrichtet. Streitfälle sollten sich am Recht der Kaufleute orientieren. Die spielbare Stadt ist ein Modell. Die Urkunde stammt aus Freiburg.',
    textUrl:freiburg,textLabel:'Gründungsprivileg in deutscher Bearbeitung',
    task:'Wer spricht in der Urkunde? Erkläre, wessen Interessen man daran gut erkennen kann.',
    solution:'Konrad spricht als Stadtherr. Die Urkunde zeigt die Rechte, die er gewährt, und seine Absicht, einen Markt einzurichten.'
  },
  'Werkstatt und Zunft':{
    title:'Mitgliedschaft und Handwerksregeln',type:'Schriftquelle · Freiburger Zunftordnung in deutscher Bearbeitung',
    context:'Die Freiburger Ordnung der Schmiedezunft zum Ross nennt verschiedene Berufe, die zu dieser Zunft gehören mussten. Sie zeigt die Regeln aus Sicht der Zunft, deren Mitglieder über den Zugang zum Handwerk mitentschieden.',
    textUrl:'https://www.schule-bw.de/faecher-und-schularten/gesellschaftswissenschaftliche-und-philosophische-faecher/landeskunde-landesgeschichte/module/bp_2016/europa_im_mittelalter/stadt-buerger/freiburg/AB18a-G-Aufgaben%20Zunft-Erg..pdf#page=1',
    textLabel:'Zunftordnung beim Landesbildungsserver Baden-Württemberg',
    task:'Erkläre, was die Pflicht zur Mitgliedschaft für jemanden bedeutete, der das Handwerk selbstständig ausüben wollte.',
    solution:'Der Handwerker musste die Mitgliedschaft und die Regeln akzeptieren. Wer ausgeschlossen blieb, hatte geringere Chancen auf eine eigene Werkstatt.'
  },
  'Bauernhof und Grundherrschaft':{
    title:'Ein Blick auf die Feldarbeit',type:'Bildquelle · Oktoberblatt der Très Riches Heures, 15. Jahrhundert',
    image:{file:'oktober.jpg',title:'Oktoberblatt aus dem Stundenbuch des Herzogs von Berry',alt:'Historisches Monatsbild mit Bauern bei Aussaat und Bodenbearbeitung vor einer Burg',credit:'Très Riches Heures, Musée Condé, Ms. 65',license:'Gemeinfrei',url:'https://commons.wikimedia.org/wiki/File:Les_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_octobre.jpg'},
    context:'Das Bild entstand für einen französischen Hochadligen. Es zeigt Feldarbeit. Wie die abgebildeten Menschen ihren Alltag empfanden, erfahren wir aus dem Bild allein nicht.',
    task:'Beschreibe, was im Vordergrund geschieht. Erkläre, welche Frage die Bildquelle offenlässt.',
    solution:'Eine Person sät aus. Eine andere bearbeitet den Boden. Das Bild verrät zum Beispiel nicht, wie viel von der Ernte die Bauernfamilien abgeben mussten.'
  },
  'Kloster und Klerus':{
    title:'Eine Klosterregel teilt den Tag ein',type:'Schriftquelle · Benediktsregel, Kapitel 48, deutsche Übertragung',
    quote:'Deshalb sollen die Brüder zu bestimmten Zeiten mit Handarbeit, zu bestimmten Stunden mit heiliger Lesung beschäftigt sein.',
    context:'Die Regel stammt aus dem frühen Mittelalter und blieb für Benediktinerklöster wichtig. Sie beschreibt, wie der Alltag geordnet sein sollte.',
    textUrl:'https://www.benediktiner.de/regel-des-hl-benedikt/regeltext-in-deutsch/kapitel-48_handarbeit/',textLabel:'Kapitel 48 auf Deutsch lesen',
    task:'Nenne zwei im Ausschnitt genannte Tätigkeiten. Was müsste man zusätzlich untersuchen, um den Alltag eines bestimmten Klosters zu kennen?',
    solution:'Der Abschnitt nennt Handarbeit und Lesung. Aufzeichnungen eines konkreten Klosters könnten Hinweise darauf geben, wie die Regel vor Ort umgesetzt wurde.'
  },
  'Burgsaal und Lehnswesen':{
    title:'Rechtsvorstellungen im Sachsenspiegel',type:'Historische Handschrift · Heidelberger Sachsenspiegel',
    context:'Der Sachsenspiegel hält mittelalterliche Rechtsvorstellungen fest. Das Lehnrecht beschreibt rechtliche Beziehungen zwischen Lehnsherr und Vasall. Im Burgsaal stellt die Figur mit Krone den König dar. Links siehst du einen adligen Kronvasallen und weiter vorne einen weiteren Vasallen. Rechts steht ein Geistlicher. Das ist eine Szene zur Orientierung. In der Geschichte gab es regional verschiedene Formen.',
    textUrl:'https://digi.ub.uni-heidelberg.de/touch/cpg164/',textLabel:'Historische Handschrift ansehen',
    task:'Nenne die beiden Seiten eines Lehnsverhältnisses. Erkläre, warum ein Rechtstext allein nicht zeigt, wie Menschen in jedem Einzelfall handelten.',
    solution:'Lehnsherr und Vasall hatten gegenseitige Pflichten. Ein Rechtstext beschreibt Regeln. Briefe, Urkunden oder Berichte können zeigen, wie sie tatsächlich angewandt wurden.'
  }
});

const medievalHouses=[
  [-12,-11,5,6,4.2],[-12,-3,5,6,5],[-12,6,5,6,4.8],[-12,13,5,5,4.4],
  [12,-12,5,5,4.8],[12,3,5,5,4.9],[12,11,5,5,4.4],
  [-6,-10,5,4,4.4],[7,-9,6,4.6,5.3],[-7,12,4,4,4.1],[6,12,4,4,4.7],
  [-22,43,9,6,3.8],[-28,42,4,5,2.4],[23,43,8,7,5.4],[29,43,4,7,4.3]
];
const medievalBoundary=108;
const medievalWallsAt={halfWidth:34,south:-39,north:18};
const medievalStreetXs=[-19,0,19];
const medievalStreetZs=[-28,-5,5];
for(const side of [-1,1]){
  // Continuous frontages around two new side streets and a southern square.
  for(const z of [-33.7,-23,-15.0,1.8,11.5]){
    const i=medievalHouses.length;
    medievalHouses.push([side*25.8,z,6.1+(i%3)*.65,5.1,4.2+(i%4)*.68]);
  }
  for(const z of [-33.7,-22.1,-15]){
    const i=medievalHouses.length;
    medievalHouses.push([side*11.3,z,5.7+(i%3)*.59,5.2,4.15+(i%4)*.54]);
  }
  for(const z of [-33.4,-20]){
    const i=medievalHouses.length;
    medievalHouses.push([side*5.7,z,4.5,4.7,4.2+(i%4)*.51]);
  }
}
for(const side of [-1,1])for(const z of [-32,-19,-10,2,12,20]){
  const i=medievalHouses.length;
  medievalHouses.push([side*39.5,z,4.7+i%3*.55,4.45,3.8+i%4*.53]);
}
medievalHouses.push([-48,12,6.6,4.2,3.8],[47,-13,7.3,4.9,3.5],[47,42,6.4,4.0,3.7],[-55,66,8.0,5.0,3.6]);
const medievalStalls=[-7,-4.5,4.5,7,9.5];
const castleBounds={x:10,z0:-12,z1:12,ceiling:7.8};
function enterMedievalCastle(){
  castleInside=true;px=0;pz=-7;yaw=heading=walk=gait=0;
  resetCamera();cameraDistance=4.2;closePanel();
}
function leaveMedievalCastle(){
  castleInside=false;px=0;pz=45;yaw=heading=Math.PI;walk=gait=0;
  resetCamera();cameraDistance=4.5;closePanel();
}
function medievalPass(x,z){
  if(castleInside) return Math.abs(x)<9.15&&z>-11&&z<11&&
    ![-1,1].some(side=>Math.abs(x-side*5.9)<1.0&&Math.abs(z+2)<2.06);
  if(z>24&&z<32&&Math.abs(x)>2.7) return false;
  const {halfWidth,south,north}=medievalWallsAt;
  if(Math.abs(Math.abs(x)-halfWidth)<.75&&z>south-.8&&z<north+.8&&Math.abs(z+5)>2.15) return false;
  if((Math.abs(z-north)<.75||Math.abs(z-south)<.75)&&Math.abs(x)<halfWidth+.8&&Math.abs(x)>2.15) return false;
  if(z>50.6&&z<63.2&&Math.abs(x)<9.05) return false;
  if(Math.hypot(x-14,z-54)<2.05) return false;
  if(Math.abs(z-5.6)<.9&&medievalStalls.some(stall=>Math.abs(x-stall)<1.02)) return false;
  return pasturePass(x,z)&&!medievalHouses.some(([a,b,w,d])=>Math.abs(x-a)<w/2+.24&&Math.abs(z-b)<d/2+.24);
}
function medievalArch(x,z,w,h,color){
  surfaceMaterial=1;
  for(const k of [-1,1]){
    box(x+k*(w/2+.53),0,z,1.05,h,.99,color);
    box(x+k*(w/2+1.06),h-.23,z,1.6,.24,1.12,'#b3a08b');
  }
  for(let i=0;i<10;i++){
    const a=i*Math.PI/10,b=(i+1)*Math.PI/10;
    for(const side of [-.51,.51]){
      const p=(angle,r)=>[x+Math.cos(angle)*r,h-1.42+Math.sin(angle)*r,z+side];
      poly([p(a,w/2),p(b,w/2),p(b,w/2+.40),p(a,w/2+.40)],shade(color,.81+i*.020));
    }
  }
  surfaceMaterial=0;
}
function medievalBuilding(x,z,w,d,h,i){
  surfaceMaterial=5;
  box(x,0,z,w,h,d,['#bba181','#c3ab8b','#a79579','#bca78b'][i%4]);
  surfaceMaterial=0;
  box(x,.02,z,w+.14,.37,d+.1,'#716656');
  const a=w/2+.18,b=d/2+.20,rise=w*.45,roof=i>=11?'#8f774a':i%3?'#765247':'#605350';
  surfaceMaterial=3;
  for(const side of [-1,1]){
    poly([[x-a,h,z+side*b],[x+a,h,z+side*b],[x+a,h+rise,z],[x-a,h+rise,z]],shade(roof,side===1?1:.87));
    poly([[x+side*a,h,z-b],[x+side*a,h,z+b],[x+side*a,h+rise,z]],'#977f5f');
    const f=z+side*(d/2+.016);
    for(const j of [-.45,0,.45]) box(x+j*w,.38,f,.13,h-.38,.11,'#664d3c');
    for(let y=.45;y<h;y+=1.75) box(x,y,f,w,.14,.12,'#624a3b');
    for(const k of [-1,1]){
      const u=x+k*w*.26;
      box(u,h*.51,f+.064*side,.60,.65,.075,'#424647');
      poly([[u-.58,.50,f+.073*side],[u-.44,.50,f+.073*side],[u+.59,h*.46,f+.073*side],[u+.44,h*.46,f+.073*side]],'#634b3b');
    }
    box(x,.4,f+.06*side,.85,1.77,.075,'#5d4534');
  }
  surfaceMaterial=0;
}
const medievalLandTiles=[];
function medievalElevation(x,z){
  const fringe=Math.min(1,Math.max(0,Math.abs(x)-109,Math.abs(z)-109)/42);
  return fringe*(2.5+3.1*Math.sin(x*.058+z*.073)+2.4*Math.cos(x*.035-z*.081));
}
function seedMedievalLand(x0,x1,z0,z1,step){
  for(let x=x0;x<x1;x+=step)for(let z=z0;z<z1;z+=step){
    const x2=Math.min(x+step,x1),z2=Math.min(z+step,z1),u=(x+x2)/2,v=(z+z2)/2;
    const river=z>=24&&z<32;
    const town=Math.abs(u)<34&&v>-39&&v<18;
    const road=Math.abs(u)<3.15||(town&&(medievalStreetXs.some(i=>Math.abs(u-i)<2.1)||medievalStreetZs.some(i=>Math.abs(v-i)<2.25)))||
      Math.abs(v+5)<2.15||Math.abs(v-36)<2.4;
    const growth=Math.sin(u*.075+v*.083)+.62*Math.cos(v*.112-u*.061);
    const field=u<-35&&u>-83&&v>46&&v<85||u>42&&u<82&&v>-38&&v<-17;
    const color=river?'#567e82':town?(road?'#8a7965':'#76664f'):road?'#9b8565':field?'#a59a67':growth>.52?'#738456':'#88935e';
    const point=(a,b)=>[a,river?-.24:medievalElevation(a,b),b];
    const corners=[point(x,z),point(x2,z),point(x2,z2),point(x,z2)];
    medievalLandTiles.push({u,v,town,road,river,corners,flat:corners.every(p=>p[1]===corners[0][1]),
      color:worldTint(color,.94+.08*Math.abs(Math.sin(u*.6+v*.5)))});
  }
}
seedMedievalLand(-64,64,-64,24,4);
seedMedievalLand(-200,200,24,32,8);
seedMedievalLand(-64,64,32,80,4);
for(const [a,b] of [[-200,-64],[64,200]]){
  seedMedievalLand(a,b,-64,24,8);
  seedMedievalLand(a,b,32,80,8);
}
seedMedievalLand(-200,200,-200,-64,12);
seedMedievalLand(-200,200,80,200,12);
function buildMedievalGround(){
  for(const {u,v,town,road,river,corners,flat,color} of medievalLandTiles){
    const dx=u-px,dz=v-pz,squared=dx*dx+dz*dz;
    if(squared>153**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-11) continue;
    surfaceMaterial=river?8:town&&road?1:5;
    if(flat)poly(corners,color,2);
    else {poly(corners.slice(0,3),color,2);poly([corners[0],corners[2],corners[3]],color,2);}
    if(town&&!road&&squared<23**2){
      surfaceMaterial=0;
      poly([[u-1.6,.014,v-.8],[u+.27,.014,v-1.15],[u+1.3,.014,v-.35],[u+.04,.014,v+.60],[u-1.48,.014,v+.22]],'#51473770',1);
    }
  }
  surfaceMaterial=0;
  for(let i=0;i<47;i++){
    const x=-70+((i*3.13+sceneTime*.74)%140),z=24.6+(i*3.31%6.9);
    poly([[x,-.21,z],[x+1.42,-.21,z],[x+1.68,-.21,z+.08],[x+.12,-.21,z+.08]],'#b1d0ca82',1);
  }
  for(let z=23.5;z<=32.5;z+=.52)box(0,0,z,5.6,.12,.48,'#8e7357');
  for(const k of [-1,1]){
    box(k*2.83,.77,28,.15,.13,9.3,'#72553d');
    for(const z of [23.65,26.5,29.3,32.4])box(k*2.83,0,z,.21,.9,.20,'#745a43');
  }
}
function medievalWalls(){
  const {halfWidth,south,north}=medievalWallsAt;
  surfaceMaterial=1;
  for(const side of [-1,1]){
    for(const [from,to] of [[south,-7.15],[-2.85,north]]){
      box(side*halfWidth,0,(from+to)/2,.96,4.1,to-from,'#908679');
      for(let z=from+1;z<to-1;z+=2.6)box(side*halfWidth,4.1,z,1.04,.57,.88,'#908271');
    }
    for(const z of [south,north]){
      box(side*(halfWidth+2.15)/2,0,z,halfWidth-2.15,3.8,.93,'#9b8e7c');
      for(let x=3.45;x<halfWidth;x+=2.25)box(side*x,3.8,z,.85,.57,1.04,'#908271');
      box(side*halfWidth,0,z,3.1,6.2,3.1,'#9c8e7b');
      box(side*halfWidth,6.04,z,3.38,.22,3.36,'#b0a18a');
    }
    for(const z of [-8,-2])box(side*halfWidth,0,z,2.1,4.65,1.12,'#9c8e7b');
    box(side*halfWidth,4.35,-5,1.05,.48,5.15,'#a1937e');
  }
  surfaceMaterial=0;
  medievalArch(0,north,4.3,4.7,'#9d8e7b');
  medievalArch(0,south,4.3,4.7,'#9d8e7b');
}
function marketStall(x,z,color){
  for(const u of [-.85,.85])for(const v of [-.54,.54])box(x+u,0,z+v,.12,2.18,.12,'#76563c');
  box(x,.76,z,1.95,.16,1.19,'#9f7b50');
  for(let i=0;i<6;i++)box(x+(i%3-1)*.52,.92,z+(i<3?-.26:.25),.26,.17,.29,i%2?'#b99b63':'#7b894b');
  for(let i=0;i<8;i++){
    const a=x-1+i*.25;
    poly([[a,2.47,z-.67],[a+.25,2.47,z-.67],[a+.25,2.12,z+.70],[a,2.12,z+.70]],i%2?color:'#d1bb94');
  }
}
function medievalPerson(x,z,cloth,role){
  const frame=localFrame(x,z,0,1);
  shadow(x,z,.58,.48);
  for(const k of [-1,1]){
    localBox(frame,k*.14,.05,0,.19,.52,.24,'#5b4535');
    horseVolume(frame,k*.36,.97,0,.115,.35,.13,cloth);
  }
  horseVolume(frame,0,.97,0,.32,.54,.22,cloth);
  npcFace(frame,1.48,0,'#bd9270','#654c3a');
  const mantle=role==='king'?'#874742':role==='clergy'?'#52545b':shade(cloth,.76);
  for(const side of [-1,1]){
    poly([frame(side*.32,1.43,-.10),frame(side*.45,.45,-.23),
          frame(side*.13,.47,-.28),frame(side*.11,1.44,-.23)],mantle);
    localBox(frame,side*.36,.65,.02,.12,.17,.13,'#b18869');
    localBox(frame,side*.14,.026,.065,.19,.10,.29,'#4e3930');
  }
  localBox(frame,0,.86,.206,.53,.065,.062,'#5b4638');
  localBox(frame,.05,.86,.248,.082,.070,.044,'#b39b6c');
  if(role==='king'){
    localBox(frame,0,1.75,0,.40,.08,.42,'#d7ad5b');
    for(const u of [-.15,0,.15]) localBox(frame,u,1.82,.15,.075,.09,.08,'#d7ad5b');
  } else horseVolume(frame,0,1.75,-.018,.225,.129,.222,role==='clergy'?'#6a5a55':'#654c3a');
  if(role==='clergy') {
    localBox(frame,0,1.16,.22,.07,.29,.04,'#bdac8f');
    localBox(frame,0,1.30,.22,.20,.06,.04,'#bdac8f');
  }
}
const farmPasture={west:-39,east:-19,south:33.25,north:44.75,gate:39};
const farmHerd=[[-35.8,37.7,0],[-31.4,41,1],[-28.05,35.65,2],[-24.8,41.75,3]];
function cowPose(x,z,i){
  const t=(hallMotionReduced?0:sceneTime)*.49+i*1.72;
  const r=1.13+(i%2)*.22;
  return {x:x+Math.cos(t)*r,z:z+Math.sin(t)*r*.78,fx:-Math.sin(t),fz:Math.cos(t),t};
}
function pasturePass(x,z){
  const f=farmPasture,gap=Math.abs(z-f.gate)<1.50;
  if(x>f.west-.19&&x<f.east+.19&&(Math.abs(z-f.south)<.29||Math.abs(z-f.north)<.29))return false;
  if(z>f.south-.19&&z<f.north+.19&&(Math.abs(x-f.west)<.29||(Math.abs(x-f.east)<.29&&!gap)))return false;
  return !farmHerd.some(seed=>{
    const c=cowPose(...seed);
    return Math.hypot((x-c.x)*.76,z-c.z)<.83&&Math.hypot((px-c.x)*.76,pz-c.z)>=.83;
  });
}
function pastureCow(x,z,i){
  const pose=cowPose(x,z,i);
  const p=localFrame(pose.x,pose.z,pose.fx,pose.fz);
  const c=['#947557','#b99a73','#765a44','#9b774f'][i%4];
  const phase=pose.t*5.7,grazing=Math.max(0,Math.sin(pose.t*.62+.4))**5;
  horseVolume(p,0,.99,-.17,.43,.43,.92,c);
  horseVolume(p,0,1.08,.44,.34,.36,.48,shade(c,1.09));
  horseVolume(p,0,.79-grazing*.29,.83,.245,.31,.38,c);
  horseVolume(p,0,.87-grazing*.35,1.17,.233,.22,.33,shade(c,1.08));
  horseVolume(p,0,.76-grazing*.35,1.43,.197,.101,.14,'#5e4d44');
  for(const k of [-1,1]){
    for(const d of [-.67,.50]){
      const a=phase+k*Math.PI*.5+(d>0?0:Math.PI),s=.16*Math.sin(a),l=.086*Math.max(0,Math.cos(a));
      const u=k*.245;
      horseLink(p,[u,.81,d],[u,.39,d+s*.6],.175,c);
      horseLink(p,[u,.39,d+s*.6],[u,.11+l,d+s],.112,shade(c,.84));
      localBox(p,u,l,d+s+.038,.147,.10,.176,'#504034');
    }
    horseVolume(p,k*.25,1.04-grazing*.35,1.13,.14,.071,.104,c);
    horseLink(p,[k*.17,1.035-grazing*.35,1.07],[k*.30,1.175-grazing*.35,1.034],.062,'#d7c8aa');
    localBox(p,k*.212,.94-grazing*.35,1.29,.032,.031,.044,'#3f312a');
  }
  horseLink(p,[0,1.17,-.99],[.12*Math.sin(phase*.48),.62,-1.23],.058,shade(c,.75));
  horseVolume(p,.12*Math.sin(phase*.48),.59,-1.23,.066,.094,.069,'#544334');
}
function pastureFence(){
  const f=farmPasture;
  for(const z of [f.south,f.north]){
    box((f.west+f.east)/2,.48,z,f.east-f.west,.12,.13,'#7c6347');
    box((f.west+f.east)/2,.82,z,f.east-f.west,.10,.13,'#987450');
    for(let x=f.west;x<=f.east;x+=2)box(x,0,z,.17,1.02,.16,'#755c40');
  }
  for(const [x,a,b] of [[f.west,f.south,f.north],[f.east,f.south,f.gate-1.6],[f.east,f.gate+1.6,f.north]]){
    box(x,.48,(a+b)/2,.13,.12,b-a,'#7c6347');
    box(x,.82,(a+b)/2,.13,.10,b-a,'#987450');
    for(let z=a;z<=b;z+=1.9)box(x,0,z,.16,1.02,.17,'#755c40');
    box(x,0,b,.16,1.02,.17,'#755c40');
  }
}

function medievalCountry(){
  for(const side of [-1,1])for(let i=0;i<23;i++){
    const x=side*(38+(i*7%21)),z=5+(i*11%56);
    if(Math.hypot(x-px,z-pz)<64)tree(x===45&&z>44?x+7:x,z);
  }
  for(let x=-37;x<=-18;x+=1.15)for(let z=46;z<=55;z+=1.18){
    if(Math.hypot(x-px,z-pz)>45)continue;
    const h=.55+.19*Math.sin(x*7+z*4);
    poly([[x-.16,0,z],[x+.18,0,z],[x+.08,h,z+.095]],'#b59d57');
    poly([[x,0,z-.2],[x,0,z+.19],[x+.07,h,z]],'#a8904e');
  }
  pastureFence();
  for(const seed of farmHerd)pastureCow(...seed);
  box(-36.3,.03,43.3,1.7,.48,.54,'#816445');
  box(-36.3,.45,43.3,1.43,.055,.34,'#679194');
  medievalPerson(-20,40,'#8a6c45','farmer');
  medievalPerson(21.3,39.2,'#514745','clergy');
  box(23,0,45,2.7,8.2,2.65,'#a0917c');
  box(23,8.2,45,3.1,.38,3.1,'#7c6054');
  for(const k of [-1,1])poly([[23-1.55,8.58,45+k*1.55],[23+1.55,8.58,45+k*1.55],[23,10.55,45]],'#725347');
}
function castleExterior(){
  surfaceMaterial=1;
  for(const x of [-7.4,7.4]){
    box(x,0,57,3.8,8.0,12.3,'#9b9285');
    box(x,7.65,57,4.12,.34,12.6,'#a89884');
    for(let z=51.4;z<63;z+=1.38)box(x,8.0,z,3.42,.64,.65,'#887f73');
  }
  for(const k of [-1,1])box(k*4.8,0,51.25,4.8,5.6,1.3,'#958b7f');
  box(0,0,61.1,14.4,6.6,1.1,'#938a7e');
  box(0,0,57,5.4,10.3,5.2,'#aca194');
  box(0,10.1,57,5.8,.34,5.6,'#a59785');
  for(const k of [-1,1])for(let x=-2.5;x<=2.5;x+=1.22)box(x,10.44,57+k*2.52,.62,.86,.54,'#978b7b');
  surfaceMaterial=0;
  medievalArch(0,51.25,4.3,5.6,'#a39482');
  box(0,0,51.94,3.8,3.62,.12,'#42362e');
}
function siegeExhibit(){
  const p=localFrame(14,54,.43,.90);
  const wood='#76593e',iron='#57504a';
  // Static, stylized reconstruction for looking at a historical silhouette.
  const timber=(...args)=>localBox(p,...args);
  timber(0,.05,0,3.8,.20,3.85,wood);
  const brace=(a,b,width,color)=>{
    const A=p(...a),B=p(...b);
    const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1;
    const u=dz/l*width,v=-dx/l*width;
    poly([[A[0]+u,A[1],A[2]+v],[B[0]+u,B[1],B[2]+v],[B[0]-u,B[1],B[2]-v],[A[0]-u,A[1],A[2]-v]],color);
    poly([[A[0]+u,A[1],A[2]+v],[B[0]+u,B[1],B[2]+v],[B[0]+u,B[1]+width,B[2]+v],[A[0]+u,A[1]+width,A[2]+v]],shade(color,.79));
  };
  for(const side of [-1,1]){
    const x=side*1.12;
    timber(x,.23,.02,.22,.21,3.38,wood);
    brace([x,.32,-1.69],[x,3.31,-.14],.13,wood);
    brace([x,.32,1.58],[x,3.31,-.14],.13,wood);
    brace([x,.74,-1.19],[x,1.22,1.02],.10,'#896849');
    timber(x,3.20,-.14,.42,.29,.43,iron);
  }
  timber(0,3.28,-.14,2.65,.18,.23,'#615043');
  timber(0,1.62,-1.22,1.29,.83,1.13,'#665748');
  timber(0,2.44,-1.23,1.38,.10,1.21,'#987450');
  brace([0,2.43,-1.21],[0,4.43,2.53],.13,'#886544');
  brace([0,4.42,2.53],[0,2.15,3.43],.022,'#ad9570');
  timber(0,2.01,3.45,.29,.18,.31,'#695848');
}
function medievalOutside(){
  buildMedievalGround();
  medievalWalls();
  medievalHouses.forEach((v,i)=>{
    const d=Math.hypot(v[0]-px,v[1]-pz);
    if(d<76) medievalBuilding(...v,i);
    else if(d<111) simpleMedievalRoof(v,i);
  });
  extendedMedievalNature();
  medievalDistricts();
  for(let i=0;i<medievalStalls.length;i++)marketStall(medievalStalls[i],5.6,i%2?'#84594b':'#627665');
  for(const [x,z,c] of [[-4.3,6.4,'#8e634a'],[2.2,6.35,'#687450'],[-6.3,-7,'#705a4c'],[8.3,-5.7,'#65556a']])medievalPerson(x,z,c,'town');
  barrel(-7.3,-5.9);barrel(-6.3,-5.7);
  medievalCountry();
  castleExterior();
  siegeExhibit();
}
const castleFinds=[
  {n:'Wandteppich im Burggemach',x:7.15,z:6.7,height:2.8,kind:'world-info',
   text:'Gewebte Wandbehänge schmückten Räume und konnten Zugluft mindern. Aufwendige Stoffe zeigten außerdem, wer sich teure Handarbeit leisten konnte.'}
];
function medievalInterior(){
  const {x,z0,z1,ceiling}=castleBounds;
  surfaceMaterial=1;
  for(let u=-x;u<x;u+=2.5)for(let v=z0;v<z1;v+=3){
    poly([[u,0,v],[u+2.5,0,v],[u+2.5,0,v+3],[u,0,v+3]],shade('#968674',.90+.1*Math.abs(Math.sin(u+v))),2);
    poly([[u,ceiling,v],[u+2.5,ceiling,v],[u+2.5,ceiling,v+3],[u,ceiling,v+3]],'#746b61');
  }
  for(const k of [-1,1]){
    for(let v=z0;v<z1;v+=3){
      poly([[k*x,0,v],[k*x,0,v+3],[k*x,ceiling,v+3],[k*x,ceiling,v]],'#897f71');
      box(k*9.67,0,v+1.5,.57,ceiling,.42,'#9c9284');
    }
    for(let u=-x;u<x;u+=2.5)
      poly([[u,0,k*z1],[u+2.5,0,k*z1],[u+2.5,ceiling,k*z1],[u,ceiling,k*z1]],'#9c8d7b');
  }
  surfaceMaterial=0;
  box(0,.01,11.86,3.2,.30,2.55,'#8b6857');
  box(0,.35,11.26,1.15,.42,.71,'#876340');
  box(0,.76,11.54,1.15,.98,.17,'#876340');
  box(0,0,z0+.05,2.4,3.2,.13,'#60483c');
  for(const side of [-1,1]){
    box(side*4.1,4.92,11.86,1.16,3.36,.1,side===1?'#79515a':'#566b6a');
    box(side*4.1,5.7,11.79,.66,.29,.022,'#c7a576');
    for(const z of [-5,0,5])fire(side*8.15,z);
  }
  for(const side of [-1,1]){
    const x=side*5.9;
    box(x,.68,-2,1.25,.16,3.9,'#876144');
    for(const z of [-3.61,-.39])box(x,.0,z,.79,.69,.36,'#6d5140');
    for(const z of [-3,-2,-1]){
      box(x,.84,z,.47,.043,.45,'#baab8e');
      jewel(x+.30,1.00,z,.125,.18,.12,'#8e6643');
    }
    box(side*9.67,1.76,6.65,.16,3.75,2.38,side>0?'#8f5a51':'#536e67');
    for(let y=1.9;y<5.4;y+=.57)box(side*9.55,y,6.65,.055,.12,2.28,'#b89764');
    for(const z of [3.3,4.6])box(side*8.46,0,z,.78,.70,.64,'#795d42');
  }
  const rug=[[-2.2,.018,-8],[2.2,.018,-8],[2.2,.018,8],[-2.2,.018,8]];
  poly(rug,'#815651',1);
  for(const side of [-1,1])box(side*1.95,.018,0,.08,.008,16,'#ba925f');
  medievalPerson(0,9.87,'#87585a','king');
  medievalPerson(-2.70,8.0,'#5d6e65','noble');
  medievalPerson(2.82,7.60,'#514745','clergy');
  medievalPerson(-3.9,5.23,'#786755','vasall');
}
function medievalMaterial(site){
  if(site===medievalSites[0])return `<section class="study-material"><h4>Orientierungskarte der Modellstadt</h4>
    <svg viewBox="0 0 310 160" role="img" aria-label="Von der Stadt führt eine Straße über eine Brücke zu Burg, Bauernhof und Kloster" style="width:100%;height:auto;max-height:210px">
    <rect width="310" height="160" fill="#dad6ba"/><path d="M0 65 H310" stroke="#759eaa" stroke-width="21"/>
    <path d="M155 140 V20 M45 44 H265" stroke="#a57e58" stroke-width="6"/><path d="M155 53 V78" stroke="#664b39" stroke-width="8"/>
    <rect x="101" y="95" width="108" height="54" fill="none" stroke="#664b39" stroke-width="3"/>
    <g fill="#302b24" style="font:13px system-ui" text-anchor="middle">
    <text x="155" y="16">Burg</text><text x="47" y="41">Bauernhof</text><text x="263" y="41">Kloster</text>
    <text x="192" y="69">Brücke</text><text x="155" y="120">Stadt und Markt</text><text x="155" y="91">Stadttor</text></g></svg></section>`;
  if(site.n===medievalHallSite.n)return '<section class="study-material"><h4>Wer gibt wem ein Lehen?</h4><ol class="study-timeline"><li>König – vergibt zum Beispiel Landrechte an einen Herzog oder Bischof.</li><li>Kronvasall – empfängt das Lehen direkt vom König und kann seinerseits weitere Vasallen belehnen.</li><li>Weiterer Vasall – empfängt Rechte von einem Lehnsherrn und schuldet ihm Treue und Dienste.</li></ol><p>Die Pfeilrichtung im Heft hängt davon ab, ob du das Lehen oder die Gegenleistung beschriftest.</p></section>';
  return '';
}

function simpleMedievalRoof([x,z,w,d,h],i){
  box(x,0,z,w,h,d,i%2?'#b4a089':'#a08c76');
  for(const k of [-1,1])
    poly([[x-w*.54,h,z+k*d*.54],[x+w*.54,h,z+k*d*.54],
      [x+w*.54,h+w*.40,z],[x-w*.54,h+w*.40,z]],i%2?'#79594a':'#6d5645');
}
const medievalGrove=[];
for(let i=0;i<320;i++){
  const x=Math.sin(i*12.391+.6)*151,z=Math.cos(i*17.937+.7)*148;
  const density=Math.sin(x*.071+z*.057)+Math.cos(z*.073-x*.065);
  if(z>21&&z<35||Math.abs(x)<6||Math.abs(z+5)<5||Math.abs(z-36)<5||
     Math.abs(x)<40&&z>-44&&z<21||density<-.27||
     medievalSites.some(site=>Math.hypot(site.x-x,site.z-z)<9)||
     Math.hypot(x-45,z-50)<8||Math.abs(x-45)<4&&z>50&&z<66||Math.hypot(x,z-56)<11||
     (x<-35&&x>-83&&z>46&&z<85)||(x>42&&x<82&&z>-38&&z<-17)) continue;
  medievalGrove.push({x,z,style:i%3,scale:.82+.06*(i%9)});
}
function extendedMedievalNature(){
  for(const {x,z,style,scale:k} of medievalGrove){
    const dx=x-px,dz=z-pz,d2=dx*dx+dz*dz;
    if(d2>144**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-5) continue;
    const y=medievalElevation(x,z);
    if(d2<47**2){
      if(style===0)pine(x,y,z,k,false);
      else if(style===1)leafTree(x,y,z,k);
      else {
        box(x,y,z,.30*k,2.9*k,.28*k,'#6e563e');
        jewel(x,y+3.1*k,z,1.3*k,1.4*k,1.27*k,'#6d8150');
        jewel(x+.93*k,y+2.7*k,z+.27*k,.93*k,1.04*k,.98*k,'#778853');
      }
    } else {
      const w=(style===0?1.26:1.55)*k,h=(style===0?5:3.95)*k,color=['#526746','#7c8760','#64744d'][style];
      poly([[x-.07,y,z],[x+.07,y,z],[x+.07,y+h*.67,z],[x-.07,y+h*.67,z]],'#716450');
      const crown=(a,b,c)=>[x+a,y+b,z+c];
      poly([crown(-w,h*.42,0),crown(w,h*.42,0),crown(w*.53,h*.83,0),crown(0,h,0),crown(-w*.57,h*.83,0)],color);
      poly([crown(0,h*.42,-w),crown(0,h*.42,w),crown(0,h*.83,w*.53),crown(0,h,0),crown(0,h*.83,-w*.57)],shade(color,.94));
    }
  }
  for(const [x0,z0] of [[-66,60],[55,-28]]){
    if(Math.hypot(x0-px,z0-pz)>68) continue;
    surfaceMaterial=5;
    for(let i=0;i<10;i++){
      const z=z0+i*1.05;
      poly([[x0,.012,z],[x0+18.5,.012,z],[x0+18.5,.012,z+.57],[x0,.012,z+.57]],i%2?'#9e8a4c':'#ad9958',1);
      if(Math.hypot(x0+9-px,z-pz)<49)for(let j=0;j<12;j++){
        const x=x0+j*1.55;
        poly([[x-.09,.02,z],[x+.11,.02,z],[x+.12+.08*Math.sin(sceneTime*1.4+i+j),.44+(j%3)*.10,z+.15]],'#ba9c59');
      }
    }
    surfaceMaterial=0;
  }
  for(const [x,z,i] of [[-48,53,0],[-58,52,1],[58,57,2],[60,51,3],[57,53,4]]){
    if(Math.hypot(x-px,z-pz)<53)pastureCow(x,z,i);
  }
  for(let i=0;i<39;i++){
    const x=-70+(i*4.12%140),z=i%2?22.9:32.75;
    if(Math.hypot(x-px,z-pz)>42||Math.abs(x)<4.1) continue;
    for(let j=0;j<3;j++){
      const u=x+j*.18;
      poly([[u-.04,.012,z],[u+.035,.012,z],[u+.10,.35+(j%2)*.24,z+.15]],'#859062');
    }
  }
}
function medievalDistricts(){
  for(const [x,z,color] of [[-13,-28,'#896952'],[14,-27,'#667257'],[25,-5,'#846d66'],[-25,-5,'#8e7757'],[-19,-19,'#586b5b'],[18,8,'#89564c']]){
    if(Math.hypot(x-px,z-pz)>56) continue;
    medievalPerson(x,z,color,'town');
    if(Math.abs(x)>19) barrel(x+1.12,z+1.05);
  }
  for(const [x,z] of [[-7,-27],[7,-29],[22,-11],[-22,10]]){
    if(Math.hypot(x-px,z-pz)<53){
      box(x,0,z,.51,.28,.46,'#9b7955');box(x+.57,0,z+.20,.42,.41,.42,'#896c49');
    }
  }
}

const medievalReading={
 'Stadttor und Gründungsrechte':{
   text:'Konrad von Zähringen ließ auf seinem Land in Freiburg einen Markt[1] einrichten. Er gab Kaufleuten besondere Rechte. Bei Streit sollte man sich an den Regeln der Kaufleute orientieren. Die Gründungsurkunde[2] zeigt, was Konrad als Stadtherr wollte.',
   notes:['Markt · Ort, an dem Menschen ihre Waren kaufen und verkaufen.', 'Gründungsurkunde · Schriftstück, das Rechte und Regeln bei einer Gründung festhält.']
 },
 'Marktplatz':{
   text:'Bauern brachten Getreide, Eier und Tiere in die Stadt. Handwerker verkauften zum Beispiel Schuhe oder Werkzeuge. Wer Lebensmittel kaufte, konnte mit einem vereinbarten Maß[1] die Mengen vergleichen. Kaufleute brachten auch Waren aus anderen Orten.',
   notes:['Maß · vereinbarte Einheit, mit der man beispielsweise die Menge von Getreide angab.']
 },
 'Werkstatt und Zunft':{
   text:'In Freiburg mussten bestimmte Handwerker Mitglieder der Schmiedezunft sein. Die Zunft[1] hatte Regeln für ihr Handwerk. Ein Geselle[2] hatte seine Lehre beendet. Eine eigene Werkstatt durfte er nicht automatisch führen.',
   notes:['Zunft · Zusammenschluss von Menschen aus einem oder mehreren Handwerken.', 'Geselle · ausgebildeter Handwerker, der häufig in einer Werkstatt arbeitete, die einem Meister gehörte.']
 },
 'Rathaus und Bürgerschaft':{
   text:'In manchen Städten bestimmten reiche Familien den Rat[1]. In anderen konnten auch Zünfte mitentscheiden. Wer in einer Stadt wohnte, hatte deshalb noch kein Bürgerrecht[2]. In Osnabrück erinnert der Bucksturm an die Stadtmauer. Der Turm aus dem 13. Jahrhundert half, die Stadt zu bewachen.',
   notes:['Rat · Gruppe von Menschen, die über Angelegenheiten der Stadt entschied.', 'Bürgerrecht · besondere Rechte, die damals nur ein Teil der Stadtbevölkerung hatte.'],
   reference:'https://erleben.osnabrueck.de/de/stadt-erleben/sehenswertes/bucksturm/',
   label:'Bucksturm bei der Stadt Osnabrück'
 },
 'Bauernhof und Grundherrschaft':{
   text:'Auf dem Oktoberbild streut eine Person Saat aus. Eine andere bearbeitet den Boden. Viele Familien lebten vom Feld und von Tieren. Wer Land eines Grundherrn[1] nutzte, musste mancherorts Abgaben[2] liefern oder für ihn arbeiten. Das Bild zeigt nicht, wie viel die Familien abgeben mussten.',
   notes:['Grundherr · Person oder Einrichtung, der Land und die damit verbundenen Rechte zustanden.', 'Abgabe · Pflichtleistung, etwa ein Teil der Ernte.']
 },
 'Kloster und Klerus':{
   text:'In der Benediktsregel[1] stehen Zeiten für Handarbeit und Lesen. Sie beschreibt, wie die Gemeinschaft ihren Tag ordnen sollte. Zum Klerus[2] zählten zum Beispiel Priester und Bischöfe. Manche Klöster oder Bischöfe besaßen Land und bekamen Abgaben. Damit hatten sie auch Einfluss außerhalb der Kirche.',
   notes:['Benediktsregel · Regeln für das Zusammenleben in einem Benediktinerkloster.', 'Klerus · Geistliche einer Kirche, etwa Priester und Bischöfe.']
 },
 'Burgsaal und Lehnswesen':{
   text:'Ein König konnte einem Herzog oder einem Bischof ein Lehen[1] geben. Wer das Lehen direkt vom König bekam, heißt im Spiel Kronvasall[2]. So ein Kronvasall konnte Rechte an weitere Vasallen vergeben. Die Empfänger schuldeten ihren Lehnsherren unter anderem Treue und Dienste. Die Handschrift Sachsenspiegel hält Rechtsregeln fest.',
   notes:['Lehen · verliehenes Land oder verliehene Rechte, verbunden mit Pflichten.', 'Kronvasall · Vasall, der sein Lehen unmittelbar vom König erhielt.']
 },
 'Burgvorfeld und Belagerung':{
   text:'Mauer, Wachturm und Tor sollten die Burg schützen. Bei einer Belagerung[1] konnten Angreifer Wege sperren. Dann kamen Lebensmittel schlechter in die Burg, und der Handel konnte ausfallen. Die Nachbildung im Spiel zeigt ein Trebuchet[2], eine mittelalterliche Wurfmaschine.',
   notes:['Belagerung · Angreifer umgeben einen Ort oder eine Burg und versuchen, die Menschen zur Aufgabe zu zwingen.', 'Trebuchet · Name für eine große Wurfmaschine des Mittelalters.']
 }
};
function medievalReadingBlock(site){
  const entry=medievalReading[site.n];
  if(!entry) return '';
  const text=esc(entry.text).replace(/\[(\d+)\]/g,(_,n)=>`<sup><a aria-label="Worterklärung ${n}" href="#ma-wort-${n}">${n}</a></sup>`);
  const notes=entry.notes.map((note,i)=>`<li id="ma-wort-${i+1}">${esc(note)}</li>`).join('');
  const ref=entry.reference?`<details><summary>Herkunft und weiterführender Link</summary><p><a href="${entry.reference}" target="_blank" rel="noopener">${entry.label}</a></p></details>`:'';
  const image=site.n==='Bauernhof und Grundherrschaft'?quellenDossiers[site.n].image:null;
  const figure=image?`<figure><img src="assets/${image.file}" alt="${esc(image.alt)}"><figcaption>${esc(image.title)}. ${esc(image.credit)}. ${esc(image.license)}.</figcaption></figure>`:'';
  return `<section class="source medieval-reading"><h3>Sachtext in einfacher Sprache</h3><p>${text}</p>${figure}
    <h4>Worterklärungen</h4><ol>${notes}</ol>${ref}</section>`;
}
