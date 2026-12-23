'use strict';

const townHallSpire={height:10.05,forward:1.61,buildingOffsetZ:.62};
const townHallMarker=[0,townHallSpire.buildingOffsetZ-townHallSpire.forward,townHallSpire.height+1.22];
const houseMarker=[1.8,.5,7.44];

const weimarSites = [
  {
    n:'Rathaus', marker:townHallMarker, color:'#d5b48a', year:'November 1918 bis August 1919',
    text:'Am 9. November 1918 wurde das Ende der Kaiserherrschaft bekannt gegeben. Philipp Scheidemann rief die Republik aus. Am 19. Januar 1919 wurde die Nationalversammlung gewählt. Frauen durften bei dieser reichsweiten Wahl erstmals wählen und gewählt werden.',
    material:'<strong>Merkwörter</strong> Eine Verfassung enthält die Grundregeln eines Staates. Die Nationalversammlung arbeitete die neue Verfassung aus.',
    q:'Welche Aussage passt zur neuen Republik?',
    a:['Die Staatsgewalt geht vom Volk aus.','Das Amt des Staatsoberhaupts wird in der Kaiserfamilie vererbt.','Bei der Wahl im Januar 1919 durften ausschließlich Männer abstimmen.'], correct:0,
    extra:['Im Kaiserreich wurde das Amt des Kaisers vererbt. Auch damals gab es schon einen gewählten Reichstag, den Frauen aber nicht mitwählen durften. In der Republik wurden der Reichstag und der Reichspräsident gewählt. Die Verfassung galt ab August 1919.',
      '',[
        'Vergleiche Kaiserreich und Republik. Wie kam der Kaiser an sein Amt und wie der Reichspräsident?',
        'Erkläre in ein bis zwei Sätzen, warum das Frauenwahlrecht mehr Menschen Mitsprache gab.',
        'Schau in Artikel 1 im Quellenfenster. Erkläre in eigenen Worten, was „Die Staatsgewalt geht vom Volke aus“ bedeutet. Gib Wahlen als Beispiel an.'
      ]],
    sample:['Der Kaiser erbte sein Amt. Der Reichspräsident wurde gewählt.','Frauen konnten nun mit ihrer Stimme mitentscheiden und selbst gewählt werden.','Das Volk entscheidet beispielsweise bei Wahlen, wer es politisch vertritt.']
  },
  {
    n:'Bahnhof', marker:houseMarker, color:'#bfae93', year:'November 1918 bis Juni 1919',
    text:'Am 11. November 1918 trat der Waffenstillstand in Kraft. Soldaten kehrten zurück. Viele waren verletzt oder mussten eine neue Arbeitsstelle finden. Manche Familien hatten zu wenig zu essen oder trauerten um Angehörige.',
    material:'<strong>Merkwörter</strong> Ein Waffenstillstand beendet die Kämpfe. Ein Friedensvertrag legt die Bedingungen für den Frieden fest.',
    q:'Was beendete im November 1918 die Kämpfe?',
    a:['Die Unterzeichnung des Versailler Vertrags','Der Waffenstillstand','Die Wahl zur Nationalversammlung'], correct:1,
    extra:['Die deutsche Militärführung drängte 1918 auf einen Waffenstillstand. Sie sah, dass der Krieg militärisch nicht mehr zu gewinnen war. Später behaupteten Gegner der Republik fälschlich, die Bevölkerung in der Heimat habe das Heer verraten. Diese falsche Behauptung heißt Dolchstoßlegende.',
      '',[
        'Nenne zwei konkrete Schwierigkeiten, die Heimkehrer oder ihre Familien hatten.',
        'Erkläre den Unterschied zwischen dem Waffenstillstand von 1918 und dem Friedensvertrag von 1919.',
        'Was behauptete die Dolchstoßlegende? Erkläre mithilfe des Hintergrundtexts, warum die Behauptung falsch war.'
      ]],
    sample:['Zum Beispiel Verletzungen, Hunger, Verlust von Angehörigen oder die Suche nach Arbeit.','Der Waffenstillstand stoppte die Kämpfe. Der Vertrag regelte später die Friedensbedingungen.','Die Legende beschuldigte Menschen in der Heimat. Die deutsche Militärführung selbst hatte wegen der militärischen Lage auf den Waffenstillstand gedrängt.']
  },
  {
    n:'Zeitungskiosk', marker:houseMarker, color:'#8fa388', year:'28. Juni 1919',
    text:'Die Siegermächte legten die Friedensbedingungen weitgehend fest. Deutschland unterzeichnete den Versailler Vertrag am 28. Juni 1919. Viele Menschen waren über die Bedingungen empört. Gegner der Republik gaben der neuen Regierung die Schuld, um Stimmung gegen sie zu machen.',
    material:'<strong>Merkwort</strong> Reparationen sind Entschädigungen für Kriegsschäden, zum Beispiel Geldzahlungen oder Warenlieferungen.',
    q:'Welche Bedingung stand im Versailler Vertrag?',
    a:['Deutschland durfte sein Heer beliebig vergrößern.','Deutschland erhielt neue Kolonien.','Das deutsche Heer durfte höchstens 100.000 Mann umfassen.'], correct:2,
    extra:['Deutschland musste unter anderem Elsass-Lothringen abgeben, verlor seine Kolonien und musste Reparationen leisten. Frankreich hatte schwere Kriegsschäden erlitten und wollte sich vor einem neuen Angriff schützen.',
      '',[
        'Nenne drei Bedingungen aus dem Vertrag. Nutze den Hintergrundtext und Artikel 160 im Quellenfenster.',
        'Erkläre, warum ein kleineres deutsches Heer aus französischer Sicht mehr Sicherheit bringen sollte.',
        'Erkläre, wie Gegner der Republik die Wut über den Vertrag nutzten. Verwende den Satzanfang „Sie gaben … die Schuld, um …“.'
      ]],
    sample:['Deutschland gab Gebiete ab, verlor seine Kolonien, musste Reparationen leisten und das Heer begrenzen. Drei davon genügen.','Ein kleineres Heer erschwerte aus französischer Sicht einen neuen deutschen Angriff.','Sie gaben der neuen Regierung die Schuld, um das Vertrauen in die Republik zu schwächen.']
  },
  {
    n:'Versammlungshaus', marker:houseMarker, color:'#bc896f', year:'1920 bis 1923',
    text:'Im März 1920 versuchten Kapp und Lüttwitz, die gewählte Regierung zu stürzen. Viele Arbeiterinnen, Arbeiter und Angestellte legten die Arbeit nieder. Der Streik trug dazu bei, dass der Umsturzversuch nach wenigen Tagen scheiterte.',
    material:'<strong>Merkwörter</strong> Ein Putsch ist der Versuch, die Regierung gewaltsam zu stürzen. Ein Generalstreik ist ein gemeinsamer Streik vieler Berufsgruppen.',
    q:'Welche Handlung ist ein Beispiel für einen Putschversuch?',
    a:['Eine Partei wirbt vor einer Wahl um Stimmen.','Eine Gruppe versucht mit Gewalt, die Regierung zu stürzen.','Beschäftigte stimmen über einen Streik ab.'], correct:1,
    extra:['Bei einem Generalstreik können unter anderem Verkehr und Versorgung ausfallen. Dadurch wurde es für die Putschisten schwerer, das Land zu regieren. Weitere Krisen und Gewalttaten folgten, wie die Zeitleiste zeigt.',
      '',[
        'Wähle zwei verschiedene Ereignisse aus der Zeitleiste. Nenne jeweils Jahr, Ereignis und was geschah.',
        'Erkläre, wie der Generalstreik die Putschisten schwächte. Nutze Verkehr oder Versorgung als Beispiel.',
        'Vergleiche eine Wahl und einen Putsch. Wer bestimmt jeweils, wer regiert?'
      ]],
    sample:['Zum Beispiel 1920 der gescheiterte Kapp-Lüttwitz-Putsch und 1922 der Mord an Außenminister Walther Rathenau.','Wenn Züge stehen und die Versorgung stockt, können die Putschisten ihre Entscheidungen schwerer durchsetzen.','Bei einer Wahl entscheiden die Wahlberechtigten. Bei einem Putsch versucht eine Gruppe, die Macht mit Gewalt an sich zu reißen.']
  },
  {
    n:'Bäckerei', marker:houseMarker, color:'#d1a96f', year:'1923',
    text:'1923 stiegen die Preise in Deutschland sehr schnell. Für denselben Lohn konnte man immer weniger kaufen. Im November wurde die Rentenmark eingeführt und die Währung stabilisierte sich.',
    material:'<strong>Merkwort</strong> Kaufkraft bedeutet, wie viel man für einen bestimmten Geldbetrag kaufen kann.',
    q:'Woran erkennt man sinkende Kaufkraft?',
    a:['Für denselben Lohn kann man weniger kaufen.','Die Preise bleiben gleich und der Lohn steigt.','Für denselben Lohn kann man mehr kaufen.'], correct:0,
    extra:['Der Staat hatte hohe Schulden. Die Ruhrbesetzung und die Unterstützung der Menschen, die dort aus Protest die Arbeit niederlegten, verschärften 1923 die Finanzkrise. Preise stiegen rasant. Besonders hart traf das Menschen, die Geld gespart hatten.',
      '',[
        'Du hast morgens und abends je 4 Millionen Mark. Berechne mit der Tabelle, wie viele Brote du zu beiden Zeiten kaufen kannst. Schreibe beide Rechnungen auf.',
        'Erkläre am Brotbeispiel, was sinkende Kaufkraft für eine Familie mit gleichbleibendem Lohn bedeutet.',
        'Eine Familie braucht abends vier Brote. Wie viel Geld fehlt ihr bei einem Lohn von 4 Millionen Mark? Zeige deinen Rechenweg.'
      ]],
    sample:['Morgens 4 Mio. ÷ 1 Mio. = 4 Brote. Abends 4 Mio. ÷ 2 Mio. = 2 Brote.','Für den gleichen Lohn bekommt die Familie weniger Brot, weil der Brotpreis steigt.','Vier Brote kosten abends 4 × 2 Millionen = 8 Millionen Mark. Nach Abzug des Lohns fehlen 4 Millionen Mark.']
  }
];

const weimarRoadXs = [-48,-14,0,48];
const weimarRoadZs = [-35,12,42];
const weimarView = 131;
const weimarGround = [];
// Open meadow plots between the street grid and the railway.
const meadowPlots=[
  [-32,-12,10,12,.92],[-31,-53,13,9,-.67],[14,-52,10,10,.78],
  [58,-13,7,12,-.54],[-34,28,8,7,.60]
];
function meadowHeight(x,z){
  let h=0;
  for(const [cx,cz,rx,rz,rise] of meadowPlots){
    const t=Math.max(0,1-((x-cx)/rx)**2-((z-cz)/rz)**2);
    h+=rise*t*t;
  }
  return h;
}
// Match the two ground triangles so feet and shadows follow the surface.
function weimarElevation(x,z){
  const a=Math.floor(x/4)*4,b=Math.floor(z/4)*4,u=(x-a)/4,v=(z-b)/4;
  const h0=meadowHeight(a,b),h2=meadowHeight(a+4,b+4);
  return u>=v?(1-u)*h0+(u-v)*meadowHeight(a+4,b)+v*h2:
    (1-v)*h0+(v-u)*meadowHeight(a,b+4)+u*h2;
}
function groundTile(x,z,size,road,water) {
  const color=water?'#4c8695':road?'#ac967d':'#7c9857';
  weimarGround.push({
    x:x+size/2,z:z+size/2,material:water?8:road?1:5,
    vertices:[[x,0,z],[x+size,0,z],[x+size,0,z+size],[x,0,z+size]],
    color:worldTint(color,.97+.06*Math.abs(Math.sin(x*9+z*3)))
  });
}
for(let x=-72;x<72;x+=4) for(let z=-72;z<72;z+=4) {
  const bridge=weimarRoadZs.some(center=>Math.abs(z+2-center)<4);
  const road=bridge||weimarRoadXs.some(center=>Math.abs(x+2-center)<4);
  groundTile(x,z,4,road,(x===28||x===32)&&!bridge);
}
for(let x=-184;x<304;x+=8) for(let z=-184;z<184;z+=8) {
  if(x>=-72&&x<72&&z>=-72&&z<72) continue;
  groundTile(x,z,8,false,false);
}
function worldTint(color,light) {
  return '#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(color.slice(i,i+2),16)*light)).toString(16).padStart(2,'0')).join('');
}
for(const tile of weimarGround){
  const channel=tile.x>=28&&tile.x<36&&Math.abs(tile.z)<72;
  tile.channel=channel;
  const corners=tile.vertices.map(([x,y,z])=>[x,channel?-.42:meadowHeight(x,z),z]);
  if(channel||corners.some(point=>point[1]!==0))
    tile.relief=[[corners[0],corners[1],corners[2]],[corners[0],corners[2],corners[3]]];
}
// Beyond the city the coarse ground grid leaves a strip for the winding river.
function distantRiverCenter(z){
  const progress=(Math.abs(z)-72)/19;
  return 32+Math.sign(z)*2.8*(1-Math.cos(progress));
}
const distantRiverStrips=[];
function riverCrossSection(z){
  const center=distantRiverCenter(z);
  const shore=side=>center+side*4;
  const toe=side=>shore(side)-side*(.48+.17*Math.sin(z*.51+side));
  return [[16,0,z],[shore(-1),0,z],[toe(-1),-.43,z],[toe(-1),-.42,z],
    [toe(1),-.42,z],[toe(1),-.43,z],[shore(1),0,z],[48,0,z]];
}
for(const side of [-1,1]){
  for(let distance=72;distance<208;distance+=8){
    const a=riverCrossSection(side*distance),b=riverCrossSection(side*(distance+8));
    for(const [left,right,material,color,ground] of [
      [0,1,5,'#7c9857',2],[1,2,5,'#867c59',1],[3,4,8,'#498592',2],
      [5,6,5,'#867c59',1],[6,7,5,'#7c9857',2]
    ]){
      const vertices=[a[left],a[right],b[right],b[left]];
      if(side<0)vertices.reverse();
      distantRiverStrips.push({vertices,z:side*(distance+4),x:(a[left][0]+b[right][0])/2,material,color,ground});
    }
  }
}
function weimarGroundPlane() {
  const viewSquared=weimarView*weimarView;
  for(const tile of weimarGround) {
    if(roman&&tile.z>=72) continue;
    if(!roman&&Math.abs(tile.z)>72&&tile.x>16&&tile.x<48)continue;
    if((tile.x-px)**2+(tile.z-pz)**2>viewSquared) continue;
    surfaceMaterial=roman&&tile.material===8?5:tile.material;
    if(!roman&&tile.relief){
      if(tile.channel)surfaceMaterial=8;
      for(const tri of tile.relief)poly(tri,tile.channel?'#498592':tile.color,2);
      continue;
    }
    poly(tile.vertices,roman&&tile.material===8?"#879165":tile.color);
  }
  if(!roman){
    for(const strip of distantRiverStrips){
      if((strip.x-px)**2+(strip.z-pz)**2>(weimarView+8)**2)continue;
      surfaceMaterial=strip.material;
      poly(strip.vertices,strip.color,strip.ground);
    }
  }
  surfaceMaterial=0;
}

const blockColors=['#c2a27d','#d5ba95','#ba8972','#a3a384','#c3af98','#b5a476'];
const roofColors=['#795447','#8a584d','#565e65','#995a45'];
function makeWeimarBlocks(stations) {
  const blocks=[];
  let index=0;
  function place(x,z,faceX,faceZ) {
    if(Math.abs(x+24)<8&&z>0&&z<18)return;
    if(Math.abs(x)<11&&Math.abs(z)<18) return;
    const seed=index++,w=5.1+((seed*5)%7)*.12+(seed%3)*.35,d=4.2;
    const hx=(faceX?d:w)/2,hz=(faceX?w:d)/2;
    if(weimarRoadXs.some(road=>Math.abs(x-road)<hx+4.3)||
       weimarRoadZs.some(road=>Math.abs(z-road)<hz+4.3)||
       Math.abs(x-32)<hx+6||
       Math.abs(z-railZ)<hz+3.1||
       stations.some(site=>Math.abs(site.x-x)<hx+(site.n==='Rathaus'?7:4.7)&&Math.abs(site.z-z)<hz+4.7)||
       blocks.some(other=>Math.abs(other.x-x)<other.hx+hx+.28&&Math.abs(other.z-z)<other.hz+hz+.28)) return;
    blocks.push({x,z,faceX,faceZ,w,d,hx,hz,h:4.1+(seed%4)*.8,
      wall:blockColors[seed%blockColors.length],roof:roofColors[(seed*3)%roofColors.length],seed});
  }
  for(const z of weimarRoadZs) for(const side of [-1,1]) {
    for(let x=-62;x<=62;x+=12.5) place(x,z+side*7.1,0,-side);
  }
  for(const x of weimarRoadXs) for(const side of [-1,1]) {
    for(let z=-56;z<=61;z+=13) place(x+side*7.1,z,-side,0);
  }
  return blocks;
}

function localFrame(x,z,fx,fz) {
  return (u,y,v)=>[x+fz*u+fx*v,y,z-fx*u+fz*v];
}
function localBox(point,x,y,z,w,h,d,color) {
  const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h;
  const corners=[[a,y,l],[b,y,l],[b,y,r],[a,y,r],[a,t,l],[b,t,l],[b,t,r],[a,t,r]]
    .map(vertex=>point(...vertex));
  const faces=[
    [[0,1,5,4],.78],[[1,2,6,5],.84],[[2,3,7,6],1],[[3,0,4,7],.89],[[4,5,6,7],1.09]
  ];
  for (const [indices,light] of faces) poly(indices.map(i=>corners[i]),shade(color,light));
}
function weimarBuilding(block) {
  const {x,z,faceX,faceZ,w,d,h,wall,roof,seed}=block;
  const distance=Math.hypot(x-px,z-pz);
  if(distance>weimarView-6) return;
  const point=localFrame(x,z,faceX,faceZ);
  const B=(...args)=>localBox(point,...args);
  surfaceMaterial=distance<32&&seed%3===0?2:5;
  B(0,0,0,w,h,d,wall);
  surfaceMaterial=0;
  const pitch=1.35+(seed%3)*.56, u=w/2+.18, v=d/2+.18;
  for(const side of [-1,1]) {
    poly([point(-u,h,side*v),point(u,h,side*v),point(u,h+pitch,0),point(-u,h+pitch,0)],
      shade(roof,side===1?1:.8));
    poly([point(side*w/2,h,-v),point(side*w/2,h,v),point(side*w/2,h+pitch,0)],shade(wall,.89));
  }
  const front=d/2+.03;
  if(distance<64) {
    B(0,h-.19,0,w+.12,.18,d+.12,'#c4b197');
    B(w*.25,h+.6,-.6,.33,1.15,.42,'#81675a');
    B(0,.09,front,.99,1.96,.14,'#c7af91');
    B(0,.13,front+.075,.79,1.82,.11,seed%2?'#475752':'#694d3d');
    const floors=h>5.3?3:2;
    for(let row=0;row<floors;row++) for(const k of [-1,0,1]) {
      if(k===0&&row===0) continue;
      const wy=.92+row*1.68, wx=k*w*.29;
      B(wx,wy,front,.84,.83,.08,'#49555a');
      if(distance<32){
        const trim=seed%2?'#ead4ad':'#d7c3a5';
        B(wx,wy+.77,front+.055,1.02,.08,.08,trim);
        B(wx,wy+.42,front+.062,.84,.04,.05,trim);
        if((seed+row)%3===0)for(const edge of [-1,1])
          B(wx+edge*.60,wy+.04,front+.02,.25,.72,.07,seed%2?'#577365':'#627983');
        B(wx,wy-.1,front+.10,1.02,.1,.20,'#d7c4a6');
        B(wx,wy,front+.05,.06,.83,.04,'#bba98e');
      }
    }
  }
}

function weimarTownHall(site) {
  const point=localFrame(site.x,site.z+townHallSpire.buildingOffsetZ,0,-1);
  const B=(...args)=>localBox(point,...args);
  surfaceMaterial=5;
  B(0,0,0,9.3,4.7,4.5,'#c8af88');
  B(0,0,1.64,2.14,8.35,1.36,'#c5aa81');
  surfaceMaterial=0;
  B(0,4.27,0,9.5,.18,4.6,'#a59075');
  const front=2.31;
  function pointedWindow(x,y,w,h) {
    const arch=(u,v)=>point(u,v,front+.035);
    const silhouette=(u,v)=>[[u-w*.5,v],[u+w*.5,v],[u+w*.5,v+h*.62],[u,v+h],[u-w*.5,v+h*.62]];
    poly(silhouette(x,y).map(([u,v])=>arch(u,v)),'#8d7863');
    poly([[x-w*.37,y+.10],[x+w*.37,y+.10],[x+w*.37,y+h*.59],[x,y+h*.86],[x-w*.37,y+h*.59]]
      .map(([u,v])=>point(u,v,front+.047)),'#46545a');
    B(x,y+.10,front+.07,.055,h*.59,.025,'#c9b191');
  }
  for(const x of [-3.45,-2.05,0,2.05,3.45]) {
    pointedWindow(x,.25,x===0?1.20:.92,1.89);
    pointedWindow(x,2.60,.91,1.34);
  }
  for(const x of [-4.3,-1.15,1.15,4.3]) {
    B(x,.20,front,.26,4.6,.29,'#bfa37a');
    B(x,4.36,front,.37,.31,.34,'#d5bd98');
  }
  for(let x=-4.4;x<4.5;x+=.57) B(x,4.63,front,.31,.49,.38,'#c7ab81');
  for(const x of [-4.37,4.37]) B(x,4.7,front,.38,.84,.42,'#bba078');
  B(0,7.26,1.65,2.32,.16,1.63,'#ab9173');
  B(0,8.36,1.65,2.34,.14,1.62,'#ac9475');
  for(const x of [-.88,.88]) for(const v of [1.01,2.28]) B(x,8.41,v,.24,.45,.22,'#bea47c');
  B(0,8.40,1.61,1.03,1.05,.95,'#b6a183');
  const peak=point(0,townHallSpire.height,townHallSpire.forward);
  const roof=[[-.62,9.39,1.04],[.62,9.39,1.04],[.62,9.39,2.19],[-.62,9.39,2.19]];
  roof.forEach((v,i)=>poly([point(...v),point(...roof[(i+1)%4]),peak],i%2?'#4c5151':'#626666'));
  const clock=(radius,i,depth)=>point(Math.cos(i*Math.PI/12)*radius,6.45+Math.sin(i*Math.PI/12)*radius,depth);
  for(let i=0;i<24;i++) {
    poly([point(0,6.45,2.333),clock(.62,i,2.333),clock(.62,i+1,2.333)],'#856749');
    poly([point(0,6.45,2.345),clock(.55,i,2.345),clock(.55,i+1,2.345)],'#eee0bf');
  }
  for(let i=0;i<12;i++){
    const angle=i*Math.PI/6, x=Math.cos(angle)*.45,y=6.45+Math.sin(angle)*.45;
    B(x,y,2.37,.042,.042,.022,'#5e4d3a');
  }
  B(0,6.45,2.36,.055,.35,.025,'#363637');
  poly([point(-.025,6.47,2.369),point(.025,6.42,2.369),point(.31,6.29,2.369)],'#363637');
}

const turnRadius=5;
const arcLength=turnRadius*Math.PI/2;
const wagonRoute=[
  {x:-43,z:12,dx:1,dz:0,length:38},
  {x:-5,z:17,start:-Math.PI/2,length:arcLength},
  {x:0,z:17,dx:0,dz:1,length:20},
  {x:-5,z:37,start:0,length:arcLength},
  {x:-5,z:42,dx:-1,dz:0,length:38},
  {x:-43,z:37,start:Math.PI/2,length:arcLength},
  {x:-48,z:37,dx:0,dz:-1,length:20},
  {x:-43,z:17,start:Math.PI,length:arcLength}
];
const wagonLap=wagonRoute.reduce((sum,segment)=>sum+segment.length,0);
function wagonPosition(distance) {
  let remaining=((distance%wagonLap)+wagonLap)%wagonLap;
  for(const segment of wagonRoute){
    if(remaining>segment.length){remaining-=segment.length;continue;}
    if(segment.dx!==undefined) return {x:segment.x+remaining*segment.dx,z:segment.z+remaining*segment.dz,fx:segment.dx,fz:segment.dz};
    const a=segment.start+remaining/turnRadius;
    return {x:segment.x+turnRadius*Math.cos(a),z:segment.z+turnRadius*Math.sin(a),fx:-Math.sin(a),fz:Math.cos(a),turning:true};
  }
}
// Follow the same rounded street corners as the carriages, in two walking lanes.
const weimarWalkers=[
  {distance:10,lane:1.75,direction:1,pace:1.22,cloth:'#68594b',pauseAt:32},
  {distance:68,lane:2.70,direction:-1,pace:1.08,cloth:'#53645c',pauseAt:46}
].map(w=>({...w,speed:0,walked:0,wait:0}));

function walkingPose(w){
  const p=wagonPosition(w.distance);
  return {x:p.x+p.fz*w.lane,z:p.z-p.fx*w.lane,fx:p.fx*w.direction,fz:p.fz*w.direction};
}
function updateWeimarWalkers(dt){
  for(const w of weimarWalkers){
    const pose=walkingPose(w);
    const dx=px-pose.x,dz=pz-pose.z;
    const ahead=dx*pose.fx+dz*pose.fz;
    const blocked=(ahead>0&&ahead<1.6&&Math.abs(dx*pose.fz-dz*pose.fx)<.88)||
      (conversation?.speaker.walker===w&&conversation.until>sceneTime);
    const remaining=w.pauseAt-w.walked;
    const target=blocked||w.wait>0?0:Math.min(w.pace,Math.sqrt(2*1.6*Math.max(0,remaining)));
    w.speed+=Math.max(-1.6*dt,Math.min(1.05*dt,target-w.speed));
    const step=Math.min(remaining,w.speed*dt);
    const segment=wagonPosition(w.distance+w.direction*.0001);
    const next=w.distance+w.direction*step*(segment.turning?turnRadius/(turnRadius+w.lane):1);
    const future=walkingPose({...w,distance:next});
    if(Math.hypot(future.x-px,future.z-pz)<.83){w.speed=0;continue;}
    w.distance=next;
    w.walked+=step;
    if(w.wait>0){
      w.wait-=dt;
      if(w.wait<=0)w.pauseAt+=37+w.pace*5;
    }else if(w.pauseAt-w.walked<.002){
      w.speed=0;w.wait=w.direction>0?2.8:1.9;
    }
  }
}
function wagonWheel(point,x,z,travel,frontTurn) {
  const phase=travel/.48;
  const ring=(radius,angle,offset)=>point(x+offset*Math.cos(frontTurn)+radius*Math.sin(angle)*Math.sin(frontTurn),
    .48+radius*Math.cos(angle),z-offset*Math.sin(frontTurn)+radius*Math.sin(angle)*Math.cos(frontTurn));
  const parts=quality===4?24:12;
  for(let i=0;i<parts;i++){
    const a=phase+i*Math.PI*2/parts,b=a+Math.PI*2/parts;
    for(const k of [-.055,.055]) {
      poly([ring(.48,a,k),ring(.48,b,k),ring(.405,b,k),ring(.405,a,k)],'#433b36');
    }
    poly([ring(.48,a,-.055),ring(.48,b,-.055),ring(.48,b,.055),ring(.48,a,.055)],'#514a43');
    if(i%2===0) poly([ring(.035,a-.3,.06),ring(.42,a-.03,.06),ring(.42,a+.03,.06),ring(.035,a+.3,.06)],'#b99768');
  }
  localBox(point,x,.37,z,.17,.22,.21,'#81634a');
}
function horseVolume(point,x,y,z,rx,ry,rz,color) {
  const div=quality===4?7:4,rings=[[-1,0],[-.65,.76],[0,1],[.65,.76],[1,0]];
  const ring=([vertical,radial],i)=>point(x+Math.cos(i*Math.PI/div)*rx*radial,y+vertical*ry,
    z+Math.sin(i*Math.PI/div)*rz*radial);
  for(let row=0;row<rings.length-1;row++) for(let i=0;i<2*div;i++){
    const corners=[ring(rings[row],i),ring(rings[row],i+1),ring(rings[row+1],i+1),ring(rings[row+1],i)];
    if(row===0) corners.splice(0,1);
    if(row===rings.length-2) corners.pop();
    poly(corners,shade(color,.76+row*.085+.07*Math.cos(i*3.16/div)));
  }
}
function drawHorse(point,travel) {
  const phase=travel*2*Math.PI/1.26;
  const bob=.034*Math.sin(phase*2);
  const brown='#805c44', dark='#594331';
  const volume=(...args)=>horseVolume(point,...args);
  volume(0,1.15+bob,-.14,.36,.33,.79,brown);
  volume(0,1.22+bob,.46,.28,.36,.42,'#906749');
  volume(0,1.46+bob,.67,.22,.49,.33,brown);
  volume(0,1.79+bob,.89,.23,.26,.30,brown);
  volume(0,1.68+bob,1.10,.19,.15,.25,'#9b795a');
  for(const k of [-1,1]){
    volume(k*.14,2+bob,.80,.062,.15,.067,dark);
    localBox(point,k*.19,1.82+bob,.96,.045,.04,.05,'#30241d');
  }
  localBox(point,0,1.41+bob,.37,.09,.38,.20,dark);
  localBox(point,0,.70,-.93,.11,.44,.16,dark);
  for (const side of [-1,1]) for(const fore of [-1,1]) {
    const t=(phase/(2*Math.PI)+(side===1?.5:0)+(fore===1?.25:0))%1;
    const planted=t<.63;
    const p=planted?t/.63:(t-.63)/.37;
    const offset=planted?.37-.74*p:-.37+.74*(.5-.5*Math.cos(Math.PI*p));
    const lift=planted?0:.19*Math.sin(Math.PI*p);
    const x=side*.205,z=fore===1?.48:-.54;
    const kneeZ=z+offset*.48+(fore===1?.11:-.09);
    horseLink(point,[x,1.03+bob,z],[x,.56+lift*.5,kneeZ],.145,dark);
    horseLink(point,[x,.56+lift*.5,kneeZ],[x,.09+lift,z+offset],.104,brown);
    localBox(point,x,lift,z+offset+.045,.14,.12,.19,'#433934');
  }
  localBox(point,0,1.36+bob,.36,.73,.11,.15,'#41352d');
}
function horseLink(point,a,b,width,color) {
  a=point(...a); b=point(...b);
  const flat=Math.hypot(b[0]-a[0],b[2]-a[2]);
  const dx=flat?(b[2]-a[2])/flat:1, dz=flat?-(b[0]-a[0])/flat:0;
  const rings=[a,b].map(([x,y,z])=>[[-1,-1],[1,-1],[1,1],[-1,1]]
    .map(([u,v])=>[x+(u*dx-v*dz)*width/2,y,z+(u*dz+v*dx)*width/2]));
  for(let i=0;i<4;i++) poly([rings[0][i],rings[0][(i+1)%4],rings[1][(i+1)%4],rings[1][i]],shade(color,.84+i*.055));
}
const weimarWagons=[
  {distance:29,speed:1.65,paint:'#94724c',hood:false},
  {distance:29+wagonLap/2,speed:1.65,paint:'#626e6b',hood:true}
];
function updateWagon(dt){
  const before=weimarWagons.map(wagon=>wagon.distance);
  weimarWagons.forEach((wagon,i)=>{
    const horse=wagonPosition(wagon.distance+4.30);
    const ahead=wagonPosition(wagon.distance+5.25);
    const clearance=Math.min(Math.hypot(px-horse.x,pz-horse.z),Math.hypot(px-ahead.x,pz-ahead.z));
    const gap=((before[1-i]-before[i])%wagonLap+wagonLap)%wagonLap;
    const target=1.65*Math.max(0,Math.min(1,(clearance-1.10)/1.20,(gap-8)/4));
    wagon.speed+=Math.max(-dt*3.4,Math.min(dt*1.35,target-wagon.speed));
    const next=wagon.distance+wagon.speed*dt;
    if(cartTouches(next,px,pz))wagon.speed=0;
    else wagon.distance=next;
  });
}
function drawWagon(){
  weimarWagons.forEach(drawWeimarCart);
}
function drawWeimarCart(wagon){
  const {distance:travel,paint,hood}=wagon;
  const cart=wagonPosition(travel);
  if(Math.hypot(cart.x-px,cart.z-pz)>weimarView-6) return;
  const horse=wagonPosition(travel+3.06);
  const cartPoint=localFrame(cart.x,cart.z,cart.fx,cart.fz);
  const horsePoint=localFrame(horse.x,horse.z,horse.fx,horse.fz);
  shadow(cart.x,cart.z,1.8,2.4,.4);
  shadow(horse.x,horse.z,.7,1.5,.4);
  const box=(...args)=>localBox(cartPoint,...args);
  box(0,.66,0,1.31,.16,2.8,'#886748');
  box(0,.84,.83,1.37,.19,.43,paint);
  box(0,.84,-1.31,1.34,.40,.11,paint);
  box(-.23,.84,-.58,.44,.44,.53,'#9c7d57');
  box(.25,.84,-.44,.40,.33,.51,'#af9063');
  const front=wagonPosition(travel+.87);
  const frontTurn=Math.atan2(front.fx*cart.fz-front.fz*cart.fx,front.fx*cart.fx+front.fz*cart.fz);
  for(const side of [-1,1]) {
    box(side*.61,.84,-.47,.10,.41,1.65,paint);
    wagonWheel(cartPoint,side*.73,.89,travel,frontTurn);
    wagonWheel(cartPoint,side*.77,-.94,travel,0);
    const hitch=horsePoint(side*.30,.99,-.65);
    const rear=cartPoint(side*.52,.79,1.25);
    for(let i=0;i<2;i++){
      const d=i*.042;
      poly([[rear[0],rear[1]+d,rear[2]], [hitch[0],hitch[1]+d,hitch[2]],
        [hitch[0]+.046,hitch[1]+d,hitch[2]+.033],[rear[0]+.046,rear[1]+d,rear[2]+.033]],'#66503f');
    }
  }
  box(0,1.02,.82,.59,.56,.31,'#645a4d');
  box(0,1.55,.91,.27,.25,.25,'#c79e7b');
  box(0,1.75,.91,.36,.09,.32,'#493f35');
  for(const side of [-1,1]) horseLink(cartPoint,[side*.28,1.49,.89],[side*.33,1.32,1.23],.09,'#645a4d');
  if(hood){
    for(const k of [-1,1]) {
      box(k*.48,.86,-.60,.085,.84,.105,'#716555');
      poly([cartPoint(k*.59,1.21,-1.22),cartPoint(k*.59,1.21,.17),
        cartPoint(k*.39,1.89,.12),cartPoint(k*.39,1.89,-1.17)],'#b9aa89');
    }
    box(0,1.82,-.53,.81,.10,1.32,'#c7b998');
  }
  drawHorse(horsePoint,travel+3.06);
}


const distantWeimarBlocks=[];
for(const side of [-1,1]){
  for(const band of [80,102,124]) for(let i=0;i<18;i++){
    const u=-105+i*12.3+(band%3)*1.20;
    const z=side*band;
    if(!weimarRoadXs.some(road=>Math.abs(u-road)<6)&&Math.abs(u-distantRiverCenter(z))>9) distantWeimarBlocks.push({x:u,z,id:i+band});
    if(!(side===1)&&!weimarRoadZs.some(road=>Math.abs(u-road)<6)&&Math.abs(u)<84) distantWeimarBlocks.push({x:side*(band+3),z:u,id:i+band+2});
  }
}
function drawWeimarHorizon(){
  surfaceMaterial=1;
  for(const sign of [-1,1])for(let n=72;n<142;n+=10){
    const a=sign*n,b=sign*(n+10);
    for(const x of weimarRoadXs)if(Math.hypot(x-px,(a+b)/2-pz)<weimarView-6)
      poly([[x-2.7,.011,a],[x+2.7,.011,a],[x+2.7,.011,b],[x-2.7,.011,b]],'#938573',1);
    if(sign<0)for(const z of weimarRoadZs)if(Math.hypot((a+b)/2-px,z-pz)<weimarView-6)
      poly([[a,.011,z-2.5],[b,.011,z-2.5],[b,.011,z+2.5],[a,.011,z+2.5]],'#938573',1);
  }
  surfaceMaterial=0;
  for(const {x,z,id} of distantWeimarBlocks){
    const dx=x-px,dz=z-pz;
    if(dx*dx+dz*dz>(weimarView-6)**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-5) continue;
    const p=localFrame(x,z,0,1),h=4+(id%5)*1.26,w=7.6+(id%3)*.65,d=5.1;
    localBox(p,0,0,0,w,h,d,blockColors[id%blockColors.length]);
    for(const k of [-1,1])
      poly([p(-w/2,h,k*d/2),p(w/2,h,k*d/2),p(w/2,h+1.6,0),p(-w/2,h+1.6,0)],roofColors[id%roofColors.length]);
    const gable=k=>poly([p(k*w/2,h,-d/2),p(k*w/2,h,d/2),p(k*w/2,h+1.6,0)],blockColors[id%blockColors.length]);
    gable(-1);gable(1);
    if(id%7===0)localBox(p,.7,h+.45,0,1.7,3.8,1.7,'#a39081');
  }
}

function drawWeimarBanks(){
  for(const side of [-1,1]){
    const x=32+side*4;
    for(let z=-72;z<72;z+=4){
      if(Math.abs(z-pz)>90)continue;
      const toe=t=>x-side*(.48+.17*Math.sin(t*.51+side));
      surfaceMaterial=5;
      poly([[x,0,z],[x,0,z+4],[toe(z+4),-.43,z+4],[toe(z),-.43,z]],'#867c59',1);
      surfaceMaterial=0;
      if(Math.hypot(x-px,z-pz)>38||weimarRoadZs.some(center=>Math.abs(center-z)<5)||Math.abs(z-railZ)<4)continue;
      if((z/4+side)%3===0){
        jewel(toe(z),-.29,z,.37,.22,.52,'#909181',z);
      }else{
        for(let i=0;i<5;i++){
          const base=x+side*.08,offset=z+i*.19,h=.38+.25*Math.sin(i+z);
          poly([[base,-.04,offset],[base+.065,-.04,offset+.08],[base+side*.16,h,offset+.12]],i%2?'#748948':'#909754');
        }
      }
    }
  }
  for(const [cx,cz,rx,rz] of meadowPlots){
    if(Math.hypot(cx-px,cz-pz)>48)continue;
    for(let i=0;i<11;i++){
      const x=cx+Math.sin(i*2.4)*rx*.62,z=cz+Math.cos(i*1.7)*rz*.63;
      const h=weimarElevation(x,z);
      if(i%4===0)jewel(x,h+.22,z,.75,.41,.61,'#65834e',i);
      else for(let j=0;j<3;j++)
        poly([[x+j*.13,h,z],[x+.11+j*.13,h,z+.05],[x+.09+j*.14,h+.25+j*.055,z+.08]],j%2?'#9ca858':'#698749');
    }
  }
}
function drawRiverBridge(z){
  surfaceMaterial=2;
  for(const x of [28,36])box(x,-.45,z,.68,.59,6,'#938a77');
  surfaceMaterial=3;
  box(32,.01,z,8.5,.12,5.8,'#976e4b');
  for(const side of [-1,1]){
    const edge=z+side*2.85;
    box(32,-.24,edge,8.5,.30,.21,'#624c39');
    for(let i=0;i<=8;i++){
      const x=28+i;
      box(x,.13,edge,.12,.87,.12,'#765b42');
      if(i%2===0)box(x,1.0,edge,.20,.09,.20,'#b19b79');
    }
    for(const y of [.48,.91])box(32,y,edge,8.25,.085,.12,'#846747');
  }
  surfaceMaterial=0;
  for(let i=0;i<=16;i++)box(28+i*.5,.13,z,.018,.009,5.65,'#806242');
}
