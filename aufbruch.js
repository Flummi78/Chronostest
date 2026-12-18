'use strict';

const deeperWeimar=[
  'Stell dir eine Familie vor, in der die Mutter zum ersten Mal selbst wählen darf. Ihr Mann stimmt für eine andere Partei. Beide dürfen ihre Stimme geheim abgeben. Bei der Wahl im Januar 1919 geht es darum, wer die Regeln für den neuen Staat ausarbeitet. Die gewählten Abgeordneten treffen sich in Weimar, weil es in Berlin schwere Unruhen gibt. Die neue Verfassung schützt unter anderem die freie Meinungsäußerung. Sie gibt aber auch dem Reichspräsidenten weitreichende Rechte. In einer Krise kann er per Notverordnung regieren. Überlege, warum die Verteilung der Macht wichtig ist.',
  'Auf dem Bahnsteig warten Familien mit ganz unterschiedlichen Erwartungen. Ein Vater hat jahrelang an der Front gelebt. Seine Tochter erkennt ihn kaum wieder. In seiner früheren Fabrik werden jetzt andere Waren hergestellt und er muss Arbeit suchen. Viele Frauen haben während des Krieges Lohnarbeit übernommen. Nun sollen manche ihre Stelle für einen Heimkehrer räumen. Die Niederlage hatte auch militärische Gründe. Die deutsche Heeresleitung selbst forderte im Herbst 1918 einen Waffenstillstand. Wer später allein Politiker oder die Bevölkerung verantwortlich machte, verschwieg diese wichtige Tatsache.',
  'In der Zeitung steht, dass Deutschland bei den Verhandlungen kaum mitentscheiden konnte. Die deutschen Vertreter mussten abwägen. Bei einer Ablehnung drohte die Fortsetzung des Krieges. In Frankreich waren ganze Dörfer und Fabriken zerstört. Viele Menschen dort wollten Entschädigung und Schutz vor einem erneuten Angriff. In Deutschland fürchteten Familien, dass die Lasten des Vertrags ihren Alltag noch schwerer machen würden. Gegner der Republik nutzten den Ärger und griffen die Politiker an, die den Vertrag unterzeichnet hatten. Achte beim Lesen darauf, wessen Sicht eine Zeitung wiedergibt.',
  'Wie kann eine Demokratie sich wehren? Als Gegner der Republik 1920 in Berlin die Regierung übernehmen wollten, stellten viele Beschäftigte die Arbeit ein. Züge fuhren nicht mehr und Behörden arbeiteten kaum noch. Der Generalstreik trug dazu bei, dass der Kapp-Putsch scheiterte. 1922 ermordeten Rechtsextreme den jüdischen Außenminister Walther Rathenau. 1923 versuchten Hitler und seine Anhänger in München erneut, die Republik zu stürzen. Vergleiche die Rolle der Bevölkerung 1920 mit dem Eingreifen der Polizei 1923. An der Zeitungstafel östlich des Marktes erfährst du mehr.',
  'Eine Familie bekommt am Morgen ihren Wochenlohn. Ein Kind geht damit sofort zum Bäcker. Wer bis abends wartet, kann für denselben Geldbetrag vielleicht nur noch halb so viel kaufen. Manche Betriebe zahlen den Lohn deshalb häufiger aus. Besonders hart trifft die Inflation Menschen mit festen Renten und Ersparnissen. Wer dagegen hohe Schulden in Mark hat, kann sie mit entwertetem Geld leichter zurückzahlen. Die Rentenmark hilft im November 1923, die Preise zu stabilisieren. Verlorenes Erspartes erhalten die Menschen dadurch aber nicht zurück. Rechne mit den Beispielzahlen in der Tabelle.'
];
weimarSites.forEach((site,i)=>site.context=deeperWeimar[i]);

const fieldReport={
  n:'Marsch auf die Feldherrnhalle',kind:'report',x:10,z:16,height:4,year:'München · 8. und 9. November 1923',
  text:'Die Zeitungstafel in Weimar berichtet über München. Adolf Hitler war der Vorsitzende der NSDAP. Er lehnte die Demokratie ab, verbreitete Hass gegen jüdische Menschen und wollte eine Diktatur errichten. Ein Putsch ist der Versuch, die Regierung mit Gewalt zu stürzen.',
  context:'Am Abend des 8. November unterbrachen Hitler und seine Anhänger eine Versammlung im Münchner Bürgerbräukeller. Hitler erklärte die Regierung für abgesetzt. Bayerische Politiker, die er unter Druck gesetzt hatte, stellten sich gegen ihn. Am nächsten Tag marschierten Hitler, Erich Ludendorff und ihre Anhänger durch die Innenstadt. An der Feldherrnhalle stoppte die Polizei den Zug. Menschen starben, darunter vier Polizisten. Der Putsch scheiterte.',
  extra:['Am 1. April 1924 verurteilte ein Gericht Hitler wegen Hochverrats zu fünf Jahren Festungshaft. Hochverrat bedeutet hier den gewaltsamen Angriff auf die staatliche Ordnung. Schon im Dezember 1924 kam er auf Bewährung frei. Im Prozess hatte er für seine Ziele werben können. Später stellte die NSDAP den gescheiterten Putsch als Heldengeschichte dar. Wer dabei nur die Anhänger Hitlers ehrt, verschweigt den Angriff auf die Demokratie und seine Opfer.','',[
    'Ordne die Ereignisse vom 8. und 9. November in zwei Sätzen. In welcher Stadt geschah das?',
    'Vergleiche das Urteil mit der tatsächlichen Haftzeit. Warum kann man das Urteil und seine Umsetzung als milde bezeichnen?']],
  sample:['In München störten die Putschisten zuerst eine Versammlung und erklärten die Regierung für abgesetzt. Am Folgetag stoppte die Polizei den Marsch an der Feldherrnhalle.','Das Urteil lautete auf fünf Jahre. Hitler war bereits Ende 1924 wieder frei und verbüßte nur einen kleinen Teil der Strafe.'],
  takeaway:'Hitlers Versuch, die Demokratie mit Gewalt zu beseitigen, scheiterte 1923 in München.',
  source:'https://www.dhm.de/lemo/biografie/adolf-hitler'
};
const goldenSites=[
  {n:'Bank · Geld für den Aufschwung',sign:'BANK',x:88,z:22,color:'#f2cb85',year:'1924',
   text:'Eine Druckerei braucht eine neue Maschine. Ihre Bank leiht ihr Geld. Das ist ein Kredit. Die Druckerei kann mehr Aufträge annehmen und stellt zwei Menschen ein. Aus ihren Einnahmen zahlt sie den Kredit mit Zinsen zurück. Viele Betriebe und Städte nutzten in den Zwanzigerjahren Kredite aus dem Ausland, besonders aus den USA.',
   context:'Der Dawes-Plan regelte 1924 die deutschen Reparationszahlungen neu. Sie sollten anfangs niedriger sein und später steigen. Eine internationale Anleihe half beim Neustart. Das Vertrauen wuchs. Doch manche Kredite liefen nur kurze Zeit. Eine Fabrik brauchte dagegen Jahre, bis sich eine Maschine bezahlt machte. Wenn die Bank das Geld früh zurückforderte, konnte sogar ein Betrieb mit vielen Aufträgen in Schwierigkeiten geraten.',
   tasks:['Erkläre mit der Druckerei, wie ein Kredit Arbeitsplätze schaffen kann.','Was passiert, wenn der Kredit schon vor dem Verkauf der gedruckten Bücher zurückgezahlt werden muss?'],
   sample:['Die Druckerei kauft vom Kredit eine Maschine. Für die zusätzlichen Aufträge braucht sie Beschäftigte.','Die Einnahmen fehlen noch. Der Betrieb kann vielleicht seine Löhne oder den Kredit nicht bezahlen.'],
   q:'Was regelte der Dawes-Plan neu?',a:['Die Arbeitszeit im Kino','Die deutschen Reparationszahlungen','Die Wahl des Reichspräsidenten'],correct:1,
   takeaway:'Kredite ermöglichten Investitionen und machten Teile der Wirtschaft abhängig von ausländischem Geld.',
   source:'https://www.dhm.de/lemo/kapitel/weimarer-republik/aussenpolitik/dawesplan'},
  {n:'Postamt · Annäherung in Europa',sign:'POST',x:136,z:22,color:'#9ecdc1',year:'1925–1926',
   text:'Stell dir vor, du liest einen Brief aus Frankreich. Der Absender erinnert sich an die Zerstörungen des Krieges und hat Angst vor einem neuen Angriff. In Deutschland empfinden gleichzeitig viele Menschen den Versailler Vertrag als ungerecht. Wie können die Regierungen trotz dieser Gegensätze wieder miteinander sprechen?',
   context:'Die Außenminister Gustav Stresemann aus Deutschland und Aristide Briand aus Frankreich verhandelten mit weiteren Staaten. In den Verträgen von Locarno erkannte Deutschland 1925 seine Westgrenzen zu Frankreich und Belgien an. Für die Grenzen im Osten gab es keine gleichartige Garantie. 1926 trat Deutschland dem Völkerbund bei. Dort sollten Staaten Streit durch Gespräche lösen. Stresemann und Briand erhielten im selben Jahr den Friedensnobelpreis.',
   tasks:['Welche Sorge konnte die Anerkennung der Westgrenzen in Frankreich verringern?','Schreibe eine Postkarte aus dem Jahr 1926. Nenne einen Grund für Hoffnung und eine offene Frage.'],
   sample:['Die Anerkennung sollte Frankreich mehr Sicherheit vor einem Angriff geben.','Liebe Ada, Deutschland kann im Völkerbund wieder mitreden. Werden sich die Staaten auch über die Grenzen im Osten einigen?'],
   q:'Was änderte sich 1926?',a:['Deutschland trat dem Völkerbund bei.','Der Krieg begann.','Die Monarchie kehrte zurück.'],correct:0,
   takeaway:'Verhandlungen halfen, nach dem Krieg Vertrauen aufzubauen. Konflikte blieben bestehen.'},
  {n:'Lichtspielhaus · Freizeit für alle?',sign:'KINO',x:88,z:2,color:'#eb9985',year:'1927',
   text:'Der Saal wird dunkel. Auf der Leinwand bewegt sich eine riesige Maschine. Im Kinosaal begleitet ein Musiker den Stummfilm. 1927 kommt der Film „Metropolis“ ins Kino. Er zeigt eine erfundene Zukunftsstadt, in der die einen im Luxus leben und andere unter der Erde hart arbeiten. Was könnte diese Geschichte über die Sorgen der damaligen Menschen verraten?',
   context:'Viele Großstädte boten Kinos, Tanzlokale und Sportveranstaltungen. Jazz aus den USA prägte auch deutsche Tanzmusik. Das Radio brachte Nachrichten und Musik in Wohnungen. Karten, Geräte und Gebühren kosteten aber Geld. Auf dem Land waren die Wege zum nächsten Kino oft weit. Wer wenig verdiente oder nach der Arbeit die Familie versorgte, hatte weniger Möglichkeiten. Der Ausdruck „golden“ passt daher zu bestimmten Erfahrungen besser als zu anderen.',
   tasks:['Nenne zwei Freizeitangebote und erkläre, für wen der Zugang schwierig war.','Zeigt „Metropolis“ den Alltag von 1927? Unterscheide eine Erfindung und eine mögliche Sorge.'],
   sample:['Ein Kinobesuch kostete Eintritt, ein Radio Geld. Wer wenig verdiente, musste auf beides vielleicht verzichten.','Die Zukunftsstadt ist erfunden. Die Angst vor großer sozialer Ungleichheit konnte damals aber real sein.'],
   q:'Warum waren die Zwanziger nicht für alle golden?',a:['Es gab keine Filme.','Wer wenig Geld hatte, konnte sich vieles kaum leisten.','Musik war verboten.'],correct:1,
   takeaway:'Neue Medien veränderten die Freizeit. Einkommen und Wohnort bestimmten mit, wer teilnehmen konnte.',
   source:'https://www.dhm.de/lemo/kapitel/weimarer-republik/alltagsleben'},
  {n:'Café · Das Ende des Aufschwungs',sign:'CAFÉ',x:136,z:-5,color:'#f4d28a',year:'1929',
   text:'Am Tisch liegt eine Zeitung vom Herbst 1929. In New York sind die Kurse vieler Aktien stark gefallen. Eine Aktie ist ein Anteil an einer Firma. Weshalb macht sich eine Bedienung in einem deutschen Café über Nachrichten aus den USA Gedanken?',
   context:'Amerikanische Geldgeber vergaben weniger neue Kredite und forderten Geld zurück. Deutsche Unternehmen konnten schwerer neue Maschinen kaufen oder Löhne zahlen. Firmen entließen Beschäftigte. Viele Familien sparten deshalb bei Kinokarten und Cafébesuchen. Dadurch fehlte auch dort Geld. Die Krise verschärfte sich in den folgenden Jahren. Die NSDAP nutzte die Angst und bot einfache Feindbilder an. Ihr Wahlerfolg war keine zwangsläufige Folge der Krise. Menschen und Parteien trafen politische Entscheidungen.',
   tasks:['Beschreibe in drei Schritten, wie die Krise bis zum Café gelangen konnte.','Vergleiche die Hoffnungen von 1924 mit den Risiken von 1929. Nutze das Beispiel der Bank.'],
   sample:['Weniger Kredite führten zu Problemen in Betrieben. Menschen verloren Arbeit. Weniger Gäste gaben Geld im Café aus.','1924 ermöglichten Kredite neue Arbeitsplätze. 1929 zeigte sich, wie gefährlich die Abhängigkeit von kurzfristigen Krediten war.'],
   q:'Warum gingen die Einnahmen des Cafés zurück?',a:['Die Gäste hatten weniger Geld.','Das Kino war geschlossen.','Die Straßen wurden gesperrt.'],correct:0,
   takeaway:'Die Weltwirtschaftskrise traf ab 1929 auch Menschen ohne eigene Aktien.',
   source:'https://www.dhm.de/lemo/kapitel/weimarer-republik/industrie-und-wirtschaft/weltwirtschaftskrise'}
];
for(const site of goldenSites){
  site.kind='district';site.height=8.6;
  site.extra=['', '', site.tasks];
}
const bonusSites=[
  ['Die vergessene Fahrkarte',-38,46,'Am Bahnhof liegt eine Fahrkarte von 1918. Ein Soldat kehrt zurück, doch seine alte Arbeitsstelle gibt es nicht mehr. Viele Betriebe stellten nach Kriegsende von Rüstung auf zivile Waren um.','Schreibe dem Heimkehrer einen Rat. Welche Fähigkeit könnte er in einem neuen Beruf einsetzen?','Wer in einer Werkstatt gearbeitet hat, könnte Fahrräder reparieren.'],
  ['Lohnumschlag am Markt',-7,8,'Ein Lohnumschlag trägt zwei Auszahlungszeiten. Während der Inflation 1923 sank der Wert des Geldes so schnell, dass manche Betriebe mehrmals am Tag zahlten.','Warum eilte ein Familienmitglied mit dem Lohn zum Markt?','Wenige Stunden später konnte dieselbe Summe weniger wert sein.'],
  ['Das Radio im Park',92,30,'Mehrere Nachbarn sitzen 1926 um ein Radio. Der regelmäßige deutsche Rundfunk begann 1923 in Berlin. Empfangsgeräte und Gebühren waren teuer. Also hörten manche Menschen gemeinsam.','Erfinde eine Einladung zum gemeinsamen Radioabend. Erkläre darin den Vorteil.','Kommt heute zum Konzert aus dem Radio. Ein Gerät reicht für uns alle.']
].map(([n,x,z,text,task,answer])=>({n,x,z,kind:'bonus',height:2.1,text,task,sample:[answer],takeaway:answer}));
const additions=[fieldReport,...goldenSites,...bonusSites];
const signs=[
 [6,6,'Rathaus ←   |   Osten →'],[25,18,'Zur Brücke →'],[40,6,'1924–29 →'],[61,18,'Goldene Zwanziger →'],
 [82,6,'← Weimar   |   Kino →'],[105,18,'← Bank   |   Post →'],[-42,36,'Bahnhof ←'],[-7,18,'← Rathaus   |   Zeitung →'],
 [119,6,'← Kino   |   Café →'],[105,36,'← Radiopark'],[145,18,'← Postamt'],[82,-29,'← Weimar']
];
const avenues=[76,112,152],crossStreets=[-35,12,42];
const districtBlocks=[];
for(const [z,front,row] of [
 [-53,1,[87,99,124,138,163]],[-44,1,[88,126,139]],[-25,-1,[86,99,124,136,163]],
 [-12,1,[99,123,138]],[2,1,[100,124,163]],[22,-1,[100,124,163]],
 [33,1,[125,138,163]],[65,-1,[76,90,104,121,136,152,166]]
]){
  for(const x of row)districtBlocks.push({x,z,front});
}
for(const x of [180,195,211])for(const z of [-55,-43,-24,-12,1,23,33,65])districtBlocks.push({x,z,front:1});
function inWeimar(){return !egypt&&!hall&&!stone&&!roman&&!medieval&&!examMode;}
function inExtension(x,z){return x>=66&&x<168&&z> -60&&z<50;}
const boulevardTrees=[];
for(const x of [70,82,106,118,146,158]){
  for(const z of [-54,-46,-26,-16,-6,2,22,32])if(!signs.some(([u,v])=>Math.hypot(u-x,v-z)<5))boulevardTrees.push([x,z]);
}
for(const x of [85,91,97,102])for(const z of [27,36])boulevardTrees.push([x,z]);
const terrace=[126,132,138];
const textMeshes=new Map();
// Ink is built once in the plane of the panel so the depth buffer also hides it behind walls.
function ink(x,y,z,label,width,height,side,range,west=false){
  if(Math.hypot(x-px,z-pz)>range)return;
  const eye=west?x-(px-projectedCamera.d*projectedCamera.sy):pz-projectedCamera.d*projectedCamera.cy;
  if((eye-(west?0:z))*side<=0)return;
  const key=[x,y,z,label,side].join('/');
  if(!textMeshes.has(key)){
    const c=document.createElement('canvas');
    c.width=420;c.height=26;
    const ctx=c.getContext('2d');ctx.font='bold 20px sans-serif';ctx.fillText(label,1,20);
    const w=Math.min(420,Math.ceil(ctx.measureText(label).width)+3),data=ctx.getImageData(0,0,w,26).data;
    const unit=Math.min(width/w,height/26),runs=[];
    const pt=(i,j)=>west?[x,y+(13-j)*unit,z-(i-w/2)*unit]:[x-side*(i-w/2)*unit,y+(13-j)*unit,z];
    for(let j=0;j<26;j++){
      let i=0;
      while(i<w){
        if(data[4*(j*w+i)+3]<106){i++;continue;}
        const a=i++;
        while(i<w&&data[4*(j*w+i)+3]>=106)i++;
        runs.push([pt(a,j),pt(i,j),pt(i,j+1),pt(a,j+1)]);
      }
    }
    textMeshes.set(key,runs);
  }
  const depth=project(x,y,z)[2]-.12;
  for(const run of textMeshes.get(key))poly(run,'#fff6ca',0,depth);
}
function boulevardPaving(){
  function strip(x,z,w,d,color,level){
    poly([[x,level,z],[x+w,level,z],[x+w,level,z+d],[x,level,z+d]],color,1);
  }
  surfaceMaterial=1;
  for(let x=72;x<280;x+=8)for(const z of crossStreets){
    if(Math.hypot(x-px,z-pz)>128)continue;
    strip(x,z-4,8,8,'#b8a186',.028);
    for(const k of [-1,1])strip(x,z+k*5-1,8,2,'#d7c7ae',.019);
  }
  for(const x of avenues)for(let z=-112;z<48;z+=8){
    if(Math.hypot(x-px,z-pz)>128)continue;
    strip(x-4,z,8,8,'#b8a186',.032);
    for(const k of [-1,1])strip(x+k*5-1,z,2,8,'#d7c7ae',.021);
  }
  for(const s of goldenSites)strip(s.x-6,s.z<12?s.z+2:s.z-7,12,5,'#e3ceac',.024);
  strip(120,-2,23,10,'#d6b590',.022);
  strip(82,29,24,2,'#d9b685',.021);
  strip(92,26,2,12,'#d9b685',.023);
  surfaceMaterial=0;
}
function districtClear(x,z){
  return !districtBlocks.some(p=>Math.abs(p.x-x)<4.4&&Math.abs(p.z-z)<3.7)
    && !goldenSites.some(p=>Math.abs(p.x-x)<4.3&&Math.abs(p.z-z)<3.4);
}
function safeTree(x,z){
  return !signs.some(([u,v])=>Math.hypot(u-x,v-z)<4)&&!districtBlocks.some(p=>Math.abs(p.x-x)<5.6&&Math.abs(p.z-z)<4.8)&&Math.abs(z-railZ)>4&&Math.abs(x-32)>6&&
    !weimarBlocks.some(b=>Math.abs(x-b.x)<b.hx+2.6&&Math.abs(z-b.z)<b.hz+2.6)&&
    !sites.some(s=>Math.abs(x-s.x)<(s.kind?3:7.6)&&Math.abs(z-s.z)<6);
}

function steelBridge(){
  const ink='#41555d',rim='#819398';
  for(const x of [27,37])box(x,-.48,railZ,1.3,.73,4.7,'#938c78');
  for(const z of [railZ-1.6,railZ+1.6]){
    box(32,-.15,z,12,.46,.29,ink);
    box(32,3.98,z,12,.22,.24,ink);
    for(let i=0;i<7;i++){
      const x=26+2*i;
      box(x,.2,z,.2,3.84,.22,ink);
      box(x,.23,z,.41,.38,.27,rim);
      box(x,4,z,.18,.16,3.3,ink);
      if(i<6)for(const dz of [-.08,.08]){
        const a=i%2?.33:4,b=4.33-a;
        poly([[x-.11,a,z+dz],[x+.11,a,z+dz],[x+2.11,b,z+dz],[x+1.89,b,z+dz]],rim);
      }
    }
  }
}
function drawBoulevard(){
  if(px>38){
    for(const [x,z,cloth] of [[94,4,'#863d36'],[142,4,'#31535d']]){
      citizen(x,z,cloth);
    }
  }
  for(const [x,z,label] of signs){
    if(Math.hypot(x-px,z-pz)>70)continue;
    box(x,0,z,.14,3.04,.14,'#334640');
    box(x,2.24,z,4.35,.76,.18,'#194968');
    for(const y of [2.26,2.94])box(x,y,z,4.31,.04,.20,'#fff2cb');
    const back=label.replace(/[←→]/g,a=>a==='←'?'→':'←');
    ink(x,2.62,z-.105,label,4.08,.61,-1,26);
    ink(x,2.62,z+.105,back,4.08,.61,1,26);
  }
  for(const site of [fieldReport,...bonusSites]){
    const {x,z}=site;
    if(site===fieldReport){
      for(const dx of [-1,1])box(x+dx,0,z,.16,2.38,.2,'#48352a');
      box(x,.87,z,2.52,1.44,.2,'#75503a');
      for(const dx of [-.56,.56]){
        box(x+dx,.98,z,1,1.2,.23,'#eedfc3');
        for(let i=0;i<6;i++)box(x+dx,1.94-i*.14,z,.79,i===0?.1:.035,.25,'#4e4840');
      }
    }else{
      box(x,0,z,1,.65,.76,'#886345');
      box(x,.65,z,.76,.08,.53,'#ffecbb');
      if(x===92){
        box(x,.7,z,.78,.6,.48,'#543627');
        jewel(x,.99,z-.23,.22,.22,.038,'#bd9863');
      }
    }
  }
  if(px< -64)return;
  boulevardPaving();
  for(const [i,site] of [...goldenSites,...districtBlocks].entries()){
    const {x,z,sign}=site;
    const front=site.front??(z>12?-1:1);
    const dist=Math.hypot(x-px,z-pz);
    if(dist>123||(x-px)*projectedCamera.sy+(z-pz)*projectedCamera.cy < -projectedCamera.d-7)continue;
    if(!sign&&i%3===0){
      weimarBuilding({x,z,faceX:0,faceZ:front,w:7.8,d:5.9,h:5.6,wall:blockColors[i%blockColors.length],roof:roofColors[i%roofColors.length],seed:i});
      continue;
    }
    const p=localFrame(x,z,0,front);
    const b=(...args)=>localBox(p,...args);
    const paint=site.color||['#a8c9bc','#f4bd97','#f0dfab','#e9b3a5'][i%4];
    const h=sign?6.6:5+i%4;
    surfaceMaterial=5;
    b(0,0,0,7.8,h,5.9,paint);
    surfaceMaterial=0;
    b(0,0,0,7.96,.29,6.03,'#95897b');
    b(0,h-.28,0,7.96,.15,6.06,'#fff2d6');
    b(2.4,h+.29,-1.7,.67,1.05,.68,'#9b6150');
    if(dist<45){
      for(const side of [-1,1])for(let row=1;row<h-1;row+=2){
        for(const offset of [-1.6,0,1.6]){
          b(side*3.92,row,offset,.09,1.25,1,'#476479');
          b(side*3.98,row,offset,.13,.09,1.16,'#fff0cf');
        }
        for(const dx of [1,2.8])b(side*dx,row,-2.98,1.16,1.25,.1,'#49647a');
      }
    }
    b(0,h,0,8.1,.3,6.1,'#fff2d6');
    if(Math.hypot(x-px,z-pz)>60)continue;
    b(0,.01,2.97,1.46,2.38,.15,'#395562');
    for(const dx of [-2.57,2.57]){
      b(dx,.41,2.97,2.36,1.72,.1,'#486473');
      b(dx,.42,3.05,.076,1.72,.1,'#ffebc3');
    }
    for(let row=3.63;row<h-1;row+=1.84)for(const dx of [-2.7,-.9,.9,2.7]){
      b(dx,row,2.98,1.32,1.18,.1,'#577682');
      b(dx,row,3.05,1.5,.1,.22,'#fff3d4');
    }
    if(dist<36){
      b(0,2.35,3.1,1.87,.13,.42,'#fff3d4');
      b(.47,1.12,3.08,.08,.28,.09,'#f1bd61');
      for(const dx of [-2.57,2.57]){
        b(dx,1.72,3.04,2.38,.085,.12,'#ffecce');
        b(dx,.29,3.08,2.54,.12,.32,'#eee0cc');
      }
      for(let row=3.63;row<h-1;row+=1.84)for(const dx of [-2.7,-.9,.9,2.7]){
        b(dx,row,3.05,.065,1.2,.09,'#f5e1bc');
        b(dx,row+.78,3.05,1.36,.055,.09,'#f5e1bc');
      }
    }
    if(!sign)continue;
    ink(x,2.83,z+front*3.365,sign,4,.54,front,38);
    if(sign==='POST'){
      b(2.5,0,4,.82,1.46,.65,'#efaf35');
      b(2.5,1.04,4.34,.58,.11,.08,'#49362d');
      b(2.5,1.04,3.66,.58,.11,.08,'#49362d');
    }
    b(0,2.52,3.08,7.94,.75,.53,'#274352');
    for(let j=0;j<15;j++){
      b((j-7)*.51,2.36,3.40,.51,.19,1,j%2?'#fff0c1':sign==='BANK'?'#286963':sign==='POST'?'#c0882a':'#c94c43');
      b((j-7)*.5,3.13,3.37,.11,.11,.07,'#ffde84');
    }
    if(sign==='KINO'){
      for(let j=0;j<3;j++)b(0,6.85+j*.24,0,5-j*1.1,.25,3,'#b74536');
      for(const dx of [-3.6,3.6])b(dx,3.3,3,.18,3.3,.2,'#ffcc6d');
    }
    if(sign==='BANK')for(const dx of [-3.6,-1.1,1.1,3.6])b(dx,0,3.14,.28,2.5,.29,'#fff2d5');
  }
  for(const [x,z] of boulevardTrees)tree(x,z);
  for(const x of [84,96,104,120,128,144,160]){
    if(Math.abs(x-px)>52)continue;
    for(const z of [7,17,-30,37])lamp(x,z);
    for(const z of [7,17])box(x,3.5,z,.07,1.1,.07,"#403734");
    box(x,4.55,12,.04,.04,10,'#403734');
    for(let i=0;i<9;i++){
      const z=7.2+i*1.1;
      poly([[x,4.55,z],[x,4.55,z+.9],[x,3.97,z+.45]],['#efae39','#278e90','#ca5046'][i%3]);
    }
  }
  for(const x of [86,99,128,138]){
    const z=x<110?33:-19;
    if(Math.hypot(x-px,z-pz)>38)continue;
    bench(x,z);
    for(const off of [-2,2]){
      box(x+off,0,z,.86,.46,.86,'#ab6242');
      box(x+off,.46,z,.96,.16,.96,'#ce8663');
      for(let j=0;j<6;j++){
        const u=x+off+.3*Math.cos(j),v=z+.3*Math.sin(j);
        box(u,.62,v,.22,.21,.23,'#53834b');
        box(u,.82,v,.17,.13,.17,j%2?'#fff0c1':'#e15454');
      }
    }
  }
  for(const x of terrace){
    if(Math.hypot(x-px,4-pz)>52)continue;
    box(x,.03,4,.16,.9,.16,'#65432e');box(x,.92,4,1.4,.11,1.4,'#fff0c8');
    for(const side of [-1,1]){
      box(x+side*1.1,.04,4,.61,.53,.62,'#9b4537');
      box(x+side*1.4,.55,4,.08,.56,.63,'#753e28');
      box(x+side*.4,1.03,4,.18,.18,.18,'#fff8dd');
    }
    box(x,1,4,.085,1.8,.085,'#675538');
    for(let j=0;j<12;j++){
      const edge=a=>[x+1.85*Math.sin(a),2.42,4+1.85*Math.cos(a)];
      poly([[x,2.9,4],edge(j*Math.PI/6),edge((j+1)*Math.PI/6)],j%2?'#fdf1d0':'#e26f51');
    }
  }
}
const streetVoices=[
 ['1918 · Hoffentlich kommt mein Bruder mit dem nächsten Zug.','1919 · Heute darf ich zum ersten Mal die Nationalversammlung wählen!','1923 · Mein Lohn reicht kaum noch für Brot.'],
 ['1919 · Wer wird wohl in Weimar die Verfassung schreiben?','1920 · Wenn wir streiken, kommt der Putsch vielleicht zum Stillstand.','1923 · Was ist da in München passiert? Ich hole die Zeitung.']
];
const directions=[
 ['Über die Brücke nach Osten kommst du zum Kino.','Die Zeitungstafel steht westlich vom Kiosk.','Zum Bahnhof geht es nach Nordwesten.'],
 ['Fülle alle Schreibfelder aus. Prüfe dann deine Antworten.','Im Menü Figur / Grafik kannst du die Seiten tauschen.','Suche am Markt nach einem Lohnumschlag.']
];
streetVoices.push(['1927 · Im Kino spielt heute eine Pianistin!','Für den Tanzabend habe ich lange gespart.'],['1929 · Seit der Krise kommen weniger Gäste.','Mein Bruder findet keine Arbeit mehr.']);
directions.push(['Beim Kino kannst du über die Freizeit schreiben.','Hinter der Bank steht im Park ein Radio.'],['Das Postamt liegt auf der anderen Straßenseite.','Nach Westen über die Brücke geht es zurück.']);
const speakers=weimarWalkers.map((walker,i)=>({n:['Grete','Paul'][i],kind:'talk',i,walker}));
speakers.push({n:'Rosa',x:94,z:4,i:2,kind:'talk'},{n:'Max',x:142,z:4,i:3,kind:'talk'});
let conversation=null;
function nearbySpeakers(){
  for(const speaker of speakers)if(speaker.walker)Object.assign(speaker,walkingPose(speaker.walker));
  return speakers;
}
function talkTo(speaker){
  const w=speaker;
  w.tip=((w.tip??-1)+1)%(speaker.tips||directions[speaker.i]).length;
  conversation={speaker,until:sceneTime+6};
  resetMovement();
}
function streetLabel(x,y,z,text,limit,chat=false){
  if(Math.hypot(px-x,pz-z)>limit)return;
  const [u,v,d]=project(x,y,z);
  if(d<1||u<0||u>W||v<0||v>H)return;
  g.save();
  g.font=chat?'bold 15px system-ui':'bold 13px system-ui';
  g.textAlign='center';
  const lines=[''];
  for(const word of text.split(' ')){
    const index=lines.length-1, next=(lines[index]+' '+word).trim();
    if(g.measureText(next).width>Math.min(246,W-36))lines.push(word);
    else lines[index]=next;
  }
  const width=Math.max(...lines.map(line=>g.measureText(line).width))+20;
  const cx=Math.max(width/2+5,Math.min(W-width/2-5,u));
  const top=Math.max(5,v-lines.length*19-9);
  g.fillStyle=chat?'#fff6dd':'#174053';
  g.fillRect(cx-width/2,top,width,lines.length*19+8);
  if(chat){g.beginPath();g.moveTo(cx-7,v-2);g.lineTo(cx+7,v-2);g.lineTo(u,v+9);g.fill();}
  g.fillStyle=chat?'#372a24':'#fff7e2';
  lines.forEach((line,i)=>g.fillText(line,cx,top+18+i*19));
  g.restore();
}
function streetOverlay(){
  for(const speaker of nearbySpeakers()){
    const {x,z,i}=speaker;
    if(conversation?.speaker===speaker&&conversation.until>sceneTime)
      streetLabel(x,2.45,z,directions[i][speaker.tip],13,true);
    else if((sceneTime+7*i)%14<6)
      streetLabel(x,2.45,z,streetVoices[i][Math.floor((sceneTime+7*i)/14)%streetVoices[i].length],15,true);
  }
}
function streetMap(x,y){
  const rect=(a,b,w,h,color)=>{g.fillStyle=color;g.fillRect(x(a),y(b+h),x(a+w)-x(a),y(b)-y(b+h));};
  rect(66,-60,102,110,'#567553');
  for(const u of weimarRoadXs)rect(u-2,-66,4,132,'#897964');
  for(const v of weimarRoadZs)rect(-66,v-2,234,4,'#897964');
  for(const u of avenues)rect(u-3,-60,6,108,'#c7a86f');
  for(const v of crossStreets)rect(66,v-3,102,6,'#c7a86f');
  for(const b of [...weimarBlocks,...districtBlocks])rect(b.x-2,b.z-2,4,4,'#b8a186');
  rect(28,-66,8,132,'#5aa5c5');
  for(const v of weimarRoadZs)rect(27,v-2,10,4,'#e1c19d');
  rect(-66,53,234,2,'#adb5b3');rect(trainX()-30,52,33,4,'#131d25');
  for(const w of weimarWagons){const p=wagonPosition(w.distance);rect(p.x-2,p.z-2,4,4,'#efa27d');}
}
function roadBlocked(x,z){
  if(Math.abs(x-32)<4.34&&!weimarRoadZs.some(v=>Math.abs(z-v)<2.47))return true;
  if(!districtClear(x,z))return true;
  if(x>65&&(terrace.some(u=>Math.abs(u-x)<1.9&&Math.abs(z-4)<.95)||boulevardTrees.some(([u,v])=>Math.hypot(u-x,v-z)<.55)))return true;
  if(Math.hypot(x-94,z-4)<.84||Math.hypot(x-142,z-4)<.84)return true;
  if(weimarWalkers.some(w=>{const p=walkingPose(w);return Math.hypot(p.x-x,p.z-z)<.83;}))return true;
  return weimarWagons.some(w=>cartTouches(w.distance,x,z));
}
function cartTouches(distance,x,z){
  for(const offset of [-1,-.3,.5,1.2,1.9,2.6,3.3,4.1]){
    const p=wagonPosition(distance+offset);
    if(Math.hypot(p.x-x,p.z-z)<(offset<1.6?1.31:.97))return true;
  }
  return false;
}
function sewingBear(){
  const {x,z,k}=bearCorner,frame=localFrame(x,z,.6,-.8);
  const p=(u,y,v)=>frame(u*k,y*k,v*k);
  const ball=(...args)=>horseVolume(p,...args);
  const honey='#efb73b',cream='#ffe2a3',dark='#462e25',paw=.09*Math.sin(hallTime()*3);
  ball(0,.51,0,.46,.52,.34,honey);
  for(const s of [-1,1]){
    ball(s*.33,.21,.33,.2,.22,.29,honey);
    ball(s*.33,.21,.56,.14,.15,.07,cream);
    ball(s*.31,1.38,0,.166,.156,.13,honey);
    ball(s*.31,1.38,.085,.097,.097,.075,'#c47d43');
  }
  ball(0,1.09,0,.48,.41,.41,honey);
  ball(0,1,.36,.25,.16,.13,cream);
  ball(0,1.07,.49,.078,.051,.041,dark);
  for(const s of [-1,1])ball(s*.16,1.18,.378,.035,.046,.036,dark);
  ball(0,.83,0,.45,.10,.39,'#238f89');
  ball(-.31,.53,.32,.16,.19,.16,honey);
  ball(.31,.61+paw,.39,.15,.18,.16,honey);
  ball(0,.42,.49,.15,.2,.14,'#998cc1');
  ball(0,.61,.49,.16,.14,.15,'#c8b3db');
  for(const s of [-1,1]){
    ball(s*.08,.78,.49,.045,.14,.055,'#c8b3db');
    ball(s*.058,.63,.63,.018,.02,.018,dark);
  }
  horseLink(p,[.28,.67+paw,.57],[.08,.46+paw,.61],.02,'#eae2d4');
  for(let i=0;i<9;i++){
    const thread=t=>p(.07+.22*t,.42+(.26+paw)*t-.1*Math.sin(t*Math.PI),.64);
    poly([thread(i/9),thread((i+1)/9),thread((i+1)/9).map((v,k)=>k===1?v+.015:v)],'#713942');
  }
}
function siteIntro(site){
  if(site.n==='Gustav Stresemann')return `<figure class="archive"><img src="assets/stresemann.jpg" alt="Gustav Stresemann im Anzug"><figcaption>Gustav Stresemann · Bundesarchiv, Bild 146-1989-040-27 · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/3.0/de/deed.de">CC BY-SA 3.0 DE</a></figcaption></figure>`;
  if(!additions.includes(site))return '';
  const category=site.kind==='bonus'?'Nebenauftrag':site.kind==='report'?'Zeitungsmeldung aus München':'Goldene Zwanziger';
  return `<p class="chapter"><b>${category} · ${site.year||'Spurensuche'}</b>
    ${site.source?`<br><a href="${site.source}" target="_blank" rel="noopener">Zum Weiterlesen · Deutsches Historisches Museum</a>`:''}</p>`;
}
function districtJournal(){
  const list=group=>group.map(s=>'<li>'+(writing['weimar:'+s.n]?.finished?'✓ ':'○ ')+s.n+'</li>').join('');
  return `<section class="district-list"><h3>Goldene Zwanziger</h3>
    <p>Gehe vom Zeitungskiosk über die mittlere Brücke nach Osten. Folge der Straße bis zu den bunten Häusern. Auf der Karte sind diese Lernorte hellblau, Nebenaufträge rosa und fertige Stationen grün.</p>
    <ul>${list(goldenSites)}</ul><h3>Zeitungsmeldung und Nebenaufträge</h3><ul>${list([fieldReport,...bonusSites])}</ul>
    <p>Die fünf ursprünglichen Hauptstationen schalten den Prüfungspfad frei. Alle weiteren Aufträge sind freiwillig. Die Gespräche auf der Straße sind erfunden.</p></section>`;
}

const readingContexts={
  'Stadttor und Gründungsrechte':'Stell dir vor, du kommst mit einem Wagen voller Tuch zum Tor. Wer darf von dir eine Abgabe verlangen? Eine Urkunde konnte bestimmen, welche Rechte die Stadt besaß. Wer so eine Urkunde liest, erfährt, welche Regeln gelten sollten. Ob sich alle daran hielten, zeigen erst weitere Zeugnisse, etwa ein Streit vor Gericht.',
  'Marktplatz':'Ein Händler bietet Stoff an, eine Bäuerin verkauft Käse. Beide müssen wissen, was ein Maß bedeutet. Eine Elle konnte von Stadt zu Stadt unterschiedlich lang sein. Ein öffentliches Vergleichsmaß half dabei, Streit zu klären. Der Markt war auch ein Ort, an dem Reisende Neuigkeiten erzählten.',
  'Werkstatt und Zunft':'In einer Werkstatt arbeiteten oft mehrere Menschen zusammen. Ein Lehrling lernte bei einem Meister. Nach der Ausbildung konnte er als Geselle gegen Lohn arbeiten. Eine eigene Werkstatt kostete Geld. Regeln der Zunft konnten die Qualität sichern, aber auch Menschen den Zugang zum Beruf erschweren.',
  'Rathaus und Bürgerschaft':'Wer in der Stadt wohnte, besaß nicht automatisch das Bürgerrecht. Je nach Stadt musste man dafür Geld zahlen oder einen Eid ablegen. Auch unter den Bürgern waren die Rechte unterschiedlich verteilt. Achte deshalb bei dem Wort „Bürger“ darauf, wer in einer Quelle mitgemeint ist und wer fehlt.',
  'Bauernhof und Grundherrschaft':'Nach der Ernte musste eine Familie einen Teil des Getreides für die nächste Aussaat zurücklegen. Dazu kamen Abgaben. Was übrig blieb, sollte für den Winter reichen. Eine schlechte Ernte konnte deshalb gleich zwei Probleme bringen. Es gab weniger zu essen und weniger Saatgut für das nächste Jahr.',
  'Kloster und Klerus':'In manchen Klöstern wurden Bücher von Hand abgeschrieben. Das kostete viel Zeit. Ein Verzeichnis über Äcker und Abgaben konnte ebenfalls im Kloster entstehen. Solche Aufzeichnungen verraten, was das Kloster erwartete. Wie die Bauernfamilien selbst darüber dachten, steht darin oft nicht.',
  'Burgsaal und Lehnswesen':'Ein Lehen konnte auch ein Recht sein, zum Beispiel die Einnahmen aus einem Zoll. Ein Vasall versprach seinem Herrn Treue und Dienste. Dafür erhielt er unter anderem Schutz. Ein Adliger konnte zugleich Vasall eines mächtigeren Herrn und selbst Lehnsherr sein. Die genauen Rechte unterschieden sich je nach Zeit und Ort.',
  'Burgvorfeld und Belagerung':'Eine Burg war auch Wohnort, Lager und Verwaltungssitz. Dort lebten Menschen mit verschiedenen Berufen. Viele Vorräte stammten von Höfen in der Umgebung. Wenn ein Konflikt die Feldarbeit unterbrach, konnten seine Folgen noch Monate später spürbar sein. Überlege, wie unterschiedlich eine Familie auf dem Hof und eine Familie in der Burg darüber berichten würden.',
  'Palatin':'Eine Geschichte kann wichtig sein, auch wenn sich ihr Ablauf nicht beweisen lässt. Wer Romulus als Gründer erzählt, gibt der Stadt einen gemeinsamen Anfang. Eine Verfärbung im Boden kann dagegen verraten, wo einmal ein Holzpfosten stand. Aus mehreren Pfostenspuren lässt sich manchmal der Grundriss einer Hütte erschließen.',
  'Forum Romanum':'Auf einem öffentlichen Platz trafen Menschen mit ganz verschiedenen Anliegen zusammen. Eine Person wollte etwas verkaufen, eine andere einen Rechtsstreit klären. Mit dem Wachstum des Reiches kamen Waren aus immer weiter entfernten Gegenden nach Rom. Der Fund einer Amphore kann etwas über diese Verbindungen verraten.',
  'Legionslager':'Rund um viele Lager entstanden Siedlungen. Menschen stellten Schuhe her, verkauften Lebensmittel oder transportierten Waren. Ein Lager veränderte damit auch die Arbeit in der Umgebung. Für manche Menschen bedeutete die römische Herrschaft Verdienst, für andere Zwang und den Verlust ihrer Selbstständigkeit.',
  'Übungsplatz':'Inschriften auf Grabsteinen nennen manchmal den Namen, die Herkunft und die Dienstjahre eines Menschen. Daraus lässt sich ablesen, wie weit er von seiner Heimat entfernt lebte. Ob er sich an seinem neuen Wohnort wohlfühlte, lässt sich daraus allein kaum erkennen.',
  'Stadtviertel':'Wer in einem oberen Stockwerk wohnte, musste Wasser häufig über Treppen hinauftragen. Im Erdgeschoss lagen oft Geschäfte und Werkstätten. Ein wohlhabender Haushalt konnte einen Innenhof und mehrere Wohnräume haben. Die Adresse allein verrät deshalb wenig darüber, wie bequem jemand lebte.',
  'Villa rustica':'Zwischen der Getreideernte und dem Brot auf einem Markt lagen viele Arbeitsschritte. Jemand musste das Korn trocknen, lagern, transportieren und mahlen. Daran waren freie und versklavte Menschen beteiligt. Die Besitzer eines Landguts konnten am Verkauf verdienen, während andere kaum über ihr Leben bestimmen durften.',
  'Limes':'Eine Münze jenseits der Grenze ist ein Hinweis auf Kontakte. Sie könnte beim Handel den Besitzer gewechselt haben, verschenkt worden oder mit einer reisenden Person dorthin gekommen sein. Um diese Möglichkeiten zu prüfen, untersuchen Forschende auch den Fundort und die Dinge, die daneben lagen.',
  'Gallisches Dorf':'Holz und Stroh vergehen im Boden meist schneller als Keramik. Von einer Siedlung bleiben deshalb oft nur Gruben, Scherben und dunkle Flecken. Wenn Forschende ein Haus nachbauen, müssen sie manche Lücken mit begründeten Vermutungen füllen. Achte darauf, welche Einzelheiten im Spiel besonders fantasievoll wirken.',
  'Circus Maximus':'Zuschauer feuerten unterschiedliche Rennmannschaften an. Die Teams ließen sich an Farben erkennen. Ein Erfolg brachte einem beliebten Wagenlenker Ruhm. Die Begeisterung ähnelte in mancher Hinsicht einem heutigen Sportfest. Die gesellschaftliche Stellung vieler Beteiligter und ihre Rechte waren jedoch ganz anders.',
  'Kolosseum':'Die Plätze im Publikum waren nach gesellschaftlichem Rang verteilt. Wo eine Person sitzen durfte, zeigte also auch ihre Stellung in der Stadt. Veranstalter konnten öffentliche Spiele nutzen, um Anerkennung zu gewinnen. Denke beim Blick auf die Ränge auch an die Menschen, die zu Auftritten gezwungen wurden.',
  'Therme':'Zum Baden gehörten Räume mit unterschiedlicher Temperatur. Manche Besucher trafen Bekannte oder trieben Sport. Für den Betrieb brauchte man Wasser und Brennstoff. Während sich die Gäste ausruhten, mussten andere Menschen die Anlage reinigen und die Räume warm halten.',
  'Die ersten Menschen':'Knochen, Fußspuren und Gegenstände erzählen jeweils einen Teil der Geschichte. Ein Fund allein sagt wenig darüber aus, wie eine ganze Gruppe lebte. Deshalb vergleichen Forschende viele Fundplätze. Auch heute ändern neue Entdeckungen manchmal die Vorstellungen über unsere frühen Verwandten.',
  'Die ersten Werkzeuge':'Stein kann sehr lange erhalten bleiben. Materialien wie Holz, Pflanzenfasern oder Leder verschwinden dagegen oft im Boden. Ein Fundplatz mit vielen Steinen kann dadurch einen falschen Eindruck erzeugen. Die Menschen konnten im Alltag viel mehr Materialien verwendet haben, als wir heute dort finden.',
  'Nomadentum':'Ein Lagerplatz mit Wasser und vielen Beeren konnte im Sommer günstig sein. Einige Monate später waren die Beeren verschwunden und Tiere weitergezogen. Gruppen konnten im Lauf des Jahres an bekannte Orte zurückkehren. Wer die Landschaft gut kannte, wusste, wo zu welcher Zeit Nahrung zu finden war.',
  'Tiere der Steinzeit':'Kälte allein erklärt die Tierwelt nicht. Ein großes Tier brauchte auch genug Nahrung. Wo trockene Gräser und Kräuter wuchsen, fanden andere Tiere Futter als in einem dichten Wald. Forschende vergleichen Tierknochen mit winzigen Pflanzenresten, um eine frühere Landschaft zu beschreiben.',
  'Die Jagd':'Eine Gruppe konnte nicht sicher sein, ob sie am Abend Fleisch hatte. Die Suche kostete Zeit und Kraft. Beeren, Nüsse oder andere essbare Pflanzen waren je nach Jahreszeit ebenfalls wichtig. An vielen Fundorten bleiben Knochen besser erhalten als Pflanzenreste. Das beeinflusst unser Bild vom Essen.',
  'Jäger und Sammler':'Eine Spur an einem Zahn kann etwas über die Nahrung eines einzelnen Menschen verraten. Pflanzenreste an einem Lagerplatz erzählen, was dort vorhanden war. Erst mehrere solcher Hinweise helfen zu verstehen, wie unterschiedlich Gruppen in kalten und warmen Gebieten lebten.',
  'Neandertaler':'Ein verheilter Knochenbruch zeigt, dass ein Mensch nach einer Verletzung weiterlebte. Vielleicht brachten ihm andere Nahrung. Ob es wirklich so war, lässt sich am Knochen allein nicht ablesen. Forschende unterscheiden deshalb zwischen der sichtbaren Spur und einer möglichen Erklärung.',
  'Das alltägliche Leben':'Zu einem Lager gehörten viele kleine Arbeiten. Kleidung musste ausgebessert und Material gesammelt, sortiert und aufbewahrt werden. Wer sich um Kinder kümmerte, konnte ihnen dabei zeigen, wie diese Arbeiten gelangen. Welche Person welche Aufgabe übernahm, ist aus einem einzelnen Fund schwer zu erkennen.',
  'Ötzi – der Mann aus dem Eis':'Im Eis haben sich auch Materialien erhalten, die im Boden häufig vergehen. Darum können wir heute viel über die Kleidung dieses Menschen erfahren. Trotzdem ist sein Fund nur ein einzelner Fall. Andere Menschen seiner Zeit konnten je nach Wohnort und Tätigkeit anders gekleidet sein.'
};

function streetCamera(distance){
  const u=-Math.sin(yaw),v=-Math.cos(yaw);
  function wall(x,z,w,h){
    const dx=x-px,dz=z-pz;w+=.28;h+=.28;
    if(Math.abs(dx)>distance+w||Math.abs(dz)>distance+h)return;
    const a=dx/(u||1e-8),b=dz/(v||1e-8);
    const r=w/Math.abs(u||1e-8),t=h/Math.abs(v||1e-8);
    const first=Math.max(a-r,b-t),last=Math.min(a+r,b+t);
    if(first>-.3&&last>0&&first<last)distance=Math.min(distance,first-.46);
  }
  for(const s of weimarSites)if(!s.kind) s===townHall?wall(s.x,s.z+.62,4.7,2.35):wall(s.x,s.z,3.1,2.6);
  for(const s of weimarBlocks)wall(s.x,s.z,s.hx,s.hz);
  for(const s of districtBlocks)wall(s.x,s.z,3.96,3);
  for(const s of goldenSites)wall(s.x,s.z,3.96,3);
  return Math.max(.65,distance);
}
