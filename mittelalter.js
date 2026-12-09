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
  if(castleInside) return Math.abs(x)<9.15&&z>-11&&z<11;
  if(z>24&&z<32&&Math.abs(x)>2.7) return false;
  if(Math.abs(Math.abs(x)-15)<.75&&z>-16.8&&z<18.8) return false;
  if((Math.abs(z-18)<.75||Math.abs(z+16)<.75)&&Math.abs(x)<15.8&&Math.abs(x)>2.15) return false;
  if(z>50.6&&z<63.2&&Math.abs(x)<9.05) return false;
  if(Math.hypot(x-14,z-54)<2.05) return false;
  if(Math.abs(z-5.6)<.9&&medievalStalls.some(stall=>Math.abs(x-stall)<1.02)) return false;
  return !medievalHouses.some(([a,b,w,d])=>Math.abs(x-a)<w/2+.24&&Math.abs(z-b)<d/2+.24);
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
function buildMedievalGround(){
  for(let x=-84;x<84;x+=4)for(let z=-68;z<80;z+=4){
    if((x+2-px)**2+(z+2-pz)**2>103**2) continue;
    const river=z>=24&&z<32;
    const town=Math.abs(x+2)<15&&z>=-16&&z<18;
    const road=Math.abs(x+2)<4||Math.abs(z-36)<4||(town&&Math.abs(z)<5);
    const color=river?'#567e82':town?(road?'#897c68':'#786a55'):road?'#9b8565':'#788751';
    const y=river?-.24:0;
    surfaceMaterial=river?0:town&&road?1:5;
    poly([[x,y,z],[x+4,y,z],[x+4,y,z+4],[x,y,z+4]],shade(color,.92+.1*Math.abs(Math.sin(x*5+z*2))),2);
    if(town&&!road&&Math.hypot(x-px,z-pz)<26){
      surfaceMaterial=0;
      poly([[x+.22,.014,z+.7],[x+2.35,.014,z+.45],[x+3.45,.014,z+1.3],[x+2.15,.014,z+2.2],[x+.28,.014,z+1.8]],'#51473770',1);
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
  surfaceMaterial=1;
  for(const k of [-1,1]){
    box(k*15,0,1,.96,4.1,34,'#908679');
    for(const z of [-16,18]){
      box(k*8.94,0,z,12.12,3.8,.93,'#9b8e7c');
      for(let x=3.45;x<15;x+=2.05)box(k*x,3.8,z,.85,.57,1.04,'#908271');
    }
    for(const z of [-15.6,17.7]){
      box(k*14.75,0,z,2.85,5.65,2.73,'#9c8e7b');
      box(k*14.75,5.45,z,3.10,.23,3.08,'#b0a18a');
    }
  }
  surfaceMaterial=0;
  medievalArch(0,18,4.3,4.7,'#9d8e7b');
  medievalArch(0,-16,4.3,4.7,'#9d8e7b');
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
  horseVolume(frame,0,1.61,0,.19,.24,.20,'#bd9270');
  if(role==='king'){
    localBox(frame,0,1.75,0,.40,.08,.42,'#d7ad5b');
    for(const u of [-.15,0,.15]) localBox(frame,u,1.82,.15,.075,.09,.08,'#d7ad5b');
  } else horseVolume(frame,0,1.75,-.018,.225,.129,.222,role==='clergy'?'#6a5a55':'#654c3a');
  if(role==='clergy') {
    localBox(frame,0,1.16,.22,.07,.29,.04,'#bdac8f');
    localBox(frame,0,1.30,.22,.20,.06,.04,'#bdac8f');
  }
}
function pastureCow(x,z,i){
  const a=sceneTime*.52+i,p=localFrame(x+Math.sin(a*.5)*.8,z+Math.cos(a*.5)*.65,0,1);
  const c=i%2?'#947557':'#b99a73';
  horseVolume(p,0,.88,-.15,.36,.38,.86,c);
  horseVolume(p,0,.92,.78,.28,.24,.32,'#967758');
  for(const k of [-1,1]){
    for(const d of [-.59,.48])localBox(p,k*.23,0,d,.12,.63,.13,c);
    localBox(p,k*.22,1.12,.78,.09,.12,.095,'#d5c7a6');
  }
}
function medievalCountry(){
  for(const side of [-1,1])for(let i=0;i<23;i++){
    const x=side*(38+(i*7%21)),z=5+(i*11%56);
    if(Math.hypot(x-px,z-pz)<64)tree(x,z);
  }
  for(let x=-37;x<=-18;x+=1.15)for(let z=46;z<=55;z+=1.18){
    if(Math.hypot(x-px,z-pz)>45)continue;
    const h=.55+.19*Math.sin(x*7+z*4);
    poly([[x-.16,0,z],[x+.18,0,z],[x+.08,h,z+.095]],'#b59d57');
    poly([[x,0,z-.2],[x,0,z+.19],[x+.07,h,z]],'#a8904e');
  }
  for(const x of [-33,-18])for(let z=33;z<=38;z+=2.3)box(x,0,z,.12,.9,.13,'#755c40');
  for(const z of [33,38])for(let x=-32.7;x<=-18;x+=2.6)box(x,0,z,.12,.90,.13,'#755c40');
  for(const z of [33,38])box(-25.5,.57,z,15,.10,.10,'#7c6347');
  for(const x of [-33,-18])box(x,.57,35.5,.10,.10,5,'#7c6347');
  for(let i=0;i<3;i++)pastureCow(-30+i*3.3,35.3,i);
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
  const wood='#74604c';
  // Static silhouette for observing what a medieval depiction represents.
  localBox(p,0,.08,0,3.55,.29,2.93,wood);
  for(const x of [-.88,.88]){
    poly([p(x,0,-1.7),p(x,3.34,-.03),p(x,0,1.46),p(x,0,1.08),p(x,2.73,-.03),p(x,0,-1.29)],wood);
  }
  poly([p(-.16,1.85,-1.24),p(-.14,3.68,1.91),p(.15,3.76,1.94),p(.16,1.93,-1.23)],'#8d734e');
  localBox(p,0,.97,-1.14,.73,.60,.71,'#594e43');
}
function medievalOutside(){
  buildMedievalGround();
  medievalWalls();
  medievalHouses.forEach((v,i)=>medievalBuilding(...v,i));
  for(let i=0;i<medievalStalls.length;i++)marketStall(medievalStalls[i],5.6,i%2?'#84594b':'#627665');
  for(const [x,z,c] of [[-4.3,6.4,'#8e634a'],[2.2,6.35,'#687450'],[-6.3,-7,'#705a4c'],[8.3,-5.7,'#65556a']])medievalPerson(x,z,c,'town');
  barrel(-7.3,-5.9);barrel(-6.3,-5.7);
  medievalCountry();
  castleExterior();
  siegeExhibit();
}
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
  if(site.n==='Rathaus und Bürgerschaft')return '<section class="study-material"><h4>Spurensuche in Osnabrück</h4><p>Der Bucksturm gehörte zur mittelalterlichen Stadtmauer. Finde im Foto ein Merkmal, das ihn als Teil einer Befestigung erkennbar macht.</p><p><a href="https://erleben.osnabrueck.de/de/stadt-erleben/sehenswertes/bucksturm/" target="_blank" rel="noopener">Bucksturm bei der Stadt Osnabrück</a></p></section>';
  return '';
}
