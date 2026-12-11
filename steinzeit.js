const stoneWorkshop={"Die ersten Menschen": ["Menschen entwickelten sich nicht in einer geraden Reihe. Verschiedene Menschenarten lebten zeitweise gleichzeitig. Homo sapiens entstand in Afrika vor etwa 300.000 Jahren. Funde von Knochen und Werkzeugen helfen Forschenden, die Vergangenheit zu rekonstruieren.", "Erkläre, warum Knochen und Werkzeuge für Forschende wichtig sind.", "Knochen geben Hinweise auf Körperbau; Werkzeuge auf Tätigkeiten."], "Die ersten Werkzeuge": ["Ein scharfkantiger Stein konnte zum Schneiden von Pflanzen oder Tierhäuten dienen. Durch gezielte Schläge entstanden Abschläge. Nicht jeder gefundene Stein ist ein Werkzeug: Bearbeitungsspuren sind wichtige Hinweise.", "Erkläre den Unterschied zwischen einem zufällig gebrochenen Stein und einem bearbeiteten Werkzeug.", "Gezielte Abschläge und Gebrauchsspuren können auf menschliche Bearbeitung hinweisen."], "Das Nomadentum der Steinzeitmenschen": ["Mobile Gruppen wechselten ihre Lagerplätze, wenn Nahrung knapp wurde oder sich die Jahreszeit änderte. Sie konnten nicht beliebig viel Besitz mitnehmen. Nicht alle Gruppen lebten gleich.", "Warum eignet sich ein leichter, abbaubarer Unterschlupf für Reisen?", "Ein leichtes Zelt ließ sich beim Wechsel des Lagerplatzes mitnehmen."], "Tiere der Steinzeit": ["Wollhaarmammuts hatten dichtes Fell, kleine Ohren und eine Fettschicht. Sie fraßen Pflanzen. In kalten Regionen lebten auch Rentiere; in anderen Zeiten und Regionen gab es andere Tiergemeinschaften.", "Warum passt nicht jedes Eiszeittier zu jedem Ort auf der Karte?", "In der Eiszeit gab es unterschiedliche Lebensräume und wärmere sowie kältere Phasen."], "Die Jagd": ["Jagd erforderte Kenntnisse über Tiere, Gelände und Jahreszeiten. Archäologische Funde wie Tierknochen und Steinspitzen geben Hinweise auf die Nutzung von Tieren. Auch das Sammeln war wichtig.", "Was könnte die Gruppe tun, wenn sie Spuren findet und das Tier trotzdem nicht entdeckt?", "Sie konnte an einer anderen Stelle suchen oder sich auch auf das Sammeln konzentrieren."], "Jäger und Sammler": ["Pflanzliche Nahrung wechselte mit der Jahreszeit. Beeren, Nüsse und Wurzeln waren je nach Region verfügbar. Auch Fisch und Fleisch konnten zur Ernährung beitragen. Nicht alle Pflanzen sind essbar.", "Vergleiche die Nahrungssuche im Sommer und Winter.", "Im Sommer sind häufig mehr frische Pflanzen verfügbar; im Winter waren andere Nahrungsquellen und Vorräte wichtig."], "Neandertaler": ["Neandertaler lebten in Europa und Teilen Asiens. Sie stellten Werkzeuge her und nutzten Feuer. Sie waren keine primitiven Vorstufen heutiger Menschen, sondern eine verwandte Menschenform.", "Was verrät die Versorgung von Verletzten über das Leben der Neandertaler?", "Gruppenmitglieder konnten Verletzte versorgen und Nahrung teilen."], "Das alltägliche Leben": ["Feuer, Kleidung und geschützte Lagerplätze halfen Menschen beim Überleben. Höhlenbilder sind erhaltene Spuren, aber keine vollständigen Berichte über den Alltag.", "Unterscheide eine sichere Beobachtung von einer Vermutung über Höhlenbilder.", "Sicher sichtbar sind Formen und Farben; die Absicht der Malenden ist oft unbekannt."], "Ötzi – der Mann aus dem Eis": ["Ötzi lebte ungefähr 3300 v. Chr. in der Kupferzeit. 1991 wurde sein Körper in den Alpen entdeckt. Seine Ausrüstung zeigt, dass Stein und Kupfer gleichzeitig verwendet wurden.", "Erkläre, warum Ötzi nicht zur Altsteinzeit gehört.", "Er lebte viel später und besaß bereits ein Kupferbeil."], "Tierbilder an der Felswand": ["Die Höhlenkunst von Lascaux zeigt unter anderem Pferde, Hirsche und Auerochsen. Forschende können die dargestellten Tiere untersuchen; die Bedeutung der Bilder bleibt teilweise unklar.", "Beschreibe zwei sichtbare Merkmale und formuliere eine Frage an die Malenden.", "Beobachtung und Vermutung müssen getrennt werden."], "Feuer und Licht": ["Feuer spendete Wärme und Licht. In geschlossenen Räumen konnte Rauch gefährlich werden. Eine Feuerstelle musste gepflegt werden.", "Erkläre einen Nutzen und eine Gefahr des Feuers.", "Feuer wärmt und beleuchtet; Rauch und Verbrennungen sind Gefahren."], "Nomadentum": ["Mobile Gruppen wechselten ihre Lagerplätze, wenn Nahrung knapp wurde oder sich die Jahreszeit änderte. Sie konnten nicht beliebig viel Besitz mitnehmen. Nicht alle Gruppen lebten gleich.", "Warum eignet sich ein leichter, abbaubarer Unterschlupf für Reisen?", "Ein leichtes Zelt ließ sich beim Wechsel des Lagerplatzes mitnehmen."]};

function workshopMaterial(site) {
  if (!stone || site.kind === 'animal') return '';
  const dossier = stoneWorkshop[site.n];
  if(!dossier)return '';
  return `<section class="workshop">
    <div class="workshop-label">FORSCHERDOSSIER · STEINZEIT</div>
    <h3>Spuren der Vergangenheit</h3>
    <p>${esc(dossier[0])}</p>
    <aside><strong>Forscherfrage · mündlich</strong><p>Denke kurz allein nach. Tausche dich dann mit deiner Partnerin oder deinem Partner aus. Wer allein arbeitet, beantwortet die Frage leise für sich. Das ist eine Denkaufgabe ohne Schreibfeld.</p><p>${esc(dossier[1])}</p></aside>
  </section>`;
}

const toolFolderTask = `<section class="study-material">
  <h3>Auftrag für deine Geschichtsmappe</h3>
  <ol><li>Schreibe die Überschrift <strong>Steinwerkzeuge der Altsteinzeit</strong>.</li>
  <li>Zeichne den Faustkeil oder den Abschlag aus der Abbildung ungefähr handgroß.</li>
  <li>Zeige mit einem Pfeil auf die scharfe Kante und beschrifte sie mit „Schneide“.</li>
  <li>Schreibe darunter einen Satz dazu, wofür man diese Kante verwenden konnte.</li></ol>
</section>`;

function stoneDiagram(title,caption,marks){
  return `<figure class="learn-art stone-diagram">
  <svg viewBox="0 0 640 340" role="img" aria-label="${esc(title)}">
  <rect width="640" height="340" rx="14" fill="#eee0bf"/>
  <path d="M25 295 H615" stroke="#ad9870" stroke-width="2"/>
  ${marks}</svg><figcaption>${esc(caption)} · Didaktische Zeichnung</figcaption></figure>`;
}
const toolArt = () => stoneDiagram('Faustkeil und Abschlag mit markierten Schneiden','Faustkeil und Abschlag',`
  <g stroke="#504231" stroke-width="3" stroke-linejoin="round">
    <path d="M179 46 154 66 127 101 105 145 99 192 115 236 145 255 196 252 226 229 242 184 235 135 214 94Z" fill="#a89673"/>
    <path d="M179 46 180 104 127 101 154 66Z M180 104 235 135 214 94 179 46Z M105 145 166 157 180 104 127 101Z M180 104 166 157 205 180 235 135Z M99 192 143 207 166 157 105 145Z M143 207 187 228 205 180 166 157Z M205 180 242 184 226 229 187 228Z M115 236 145 255 187 228 143 207Z M145 255 196 252 226 229 187 228Z" fill="#c6b692"/>
    <path d="M445 95 417 121 384 184 411 225 472 235 502 193 491 143Z" fill="#afa186"/>
    <path d="M445 95 453 150 417 121Z M453 150 502 193 491 143 445 95Z M417 121 453 150 436 196 384 184Z M436 196 472 235 411 225 384 184Z M453 150 502 193 472 235 436 196Z" fill="#d4c8ad"/>
  </g><g stroke="#8c3d25" fill="none" stroke-width="3">
    <path d="M45 95 120 117 126 107 M553 112 490 149 500 150"/>
    <path d="M252 62 194 122" stroke="#66513d"/>
  </g><g font-family="system-ui" font-size="21" font-weight="700" fill="#442e21">
  <text x="22" y="84">Schneide</text><text x="250" y="58">Abschlagfläche</text>
  <text x="518" y="102">Schneide</text><text x="116" y="283">Faustkeil</text>
  <text x="400" y="283">Abschlag</text></g>`);

const otziArt = () => stoneDiagram('Ötzis Beil, Bogen und Köcher in Großansicht','Ötzis Ausrüstung in Großansicht',`
  <g fill="none" stroke-linecap="round">
    <path d="M115 245 Q143 159 175 96" stroke="#573d26" stroke-width="21"/>
    <path d="M115 245 Q143 159 175 96" stroke="#956643" stroke-width="12"/>
    <path d="M164 109 171 122 M167 103 176 115 M173 98 180 110" stroke="#e4c291" stroke-width="5"/>
    <path d="M174 101 227 91 234 110 175 119Z" fill="#a95634" stroke="#65331d" stroke-width="3"/>
    <path d="M222 93 228 110" stroke="#e7a075" stroke-width="4"/>
    <path d="M303 65 Q368 163 305 252" stroke="#8c6138" stroke-width="8"/>
    <path d="M303 65 305 252" stroke="#504334" stroke-width="2"/>
    <path d="M445 125 460 244 Q484 259 505 241 L529 116Z" fill="#a77b54" stroke="#6b4c37" stroke-width="4"/>
    <path d="M457 130 469 237 Q487 248 500 234" stroke="#ecd29b" stroke-width="3" stroke-dasharray="4 7"/>
    <path d="M470 131 463 61 M485 132 493 51 M504 128 520 66" stroke="#654726" stroke-width="5"/>
    <path d="M453 59 463 78 M491 52 488 73 M525 64 513 84" stroke="#a17755" stroke-width="8"/>
  </g>
  <g font-family="system-ui" font-size="20" font-weight="700" fill="#442e21">
    <text x="151" y="68">Kupferkopf</text><text x="30" y="190">Holzstiel</text>
    <text x="102" y="282">Beil</text><text x="280" y="282">Bogen</text><text x="447" y="282">Köcher</text>
  </g><path d="M205 73 207 93 M106 182 139 177" fill="none" stroke="#654331" stroke-width="2"/>`);

function stonePanelVisual(site){
  if(site.n==='Die ersten Werkzeuge') return toolArt();
  if(site.n==='Ötzi – der Mann aus dem Eis') return otziArt();
  const species=site.kind==='animal'?[site.n]:site.n==='Tiere der Steinzeit'?['Wollhaarmammut','Wollnashorn','Rentier']:[];
  if(site.n==='Wollnashorn')species.push('Wollhaarmammut');
  if(site.n==='Riesenhirsch')species.push('Rentier');
  if(!species.length){
    const showModel=site===caveDailyLife||site.kind==='fire'||stoneSites.includes(site)||site.n==='Neandertaler';
    if(!showModel)return '';
    return `<figure class="learn-art animal-turntable" data-static-model>
      <canvas width="640" height="340" role="img" aria-label="${esc(site.n)} · Spielmodell"></canvas>
      <figcaption>Großansicht der Gegenstände am Lernort · Didaktisches Spielmodell</figcaption></figure>`;
  }
  return `<figure class="learn-art animal-turntable">
    <canvas width="640" height="340" role="img" aria-label="Drehbares 3D-Tiermodell"></canvas>
    <figcaption>Didaktisches 3D-Modell · Ziehe mit einem Finger, um das Tier von allen Seiten zu sehen. Ziehe zwei Finger auseinander oder zusammen, um zu zoomen. Neben dem Bild kannst du scrollen.</figcaption>
    <div><button type="button" class="turn-left" aria-label="Nach links drehen">←</button>
    <button type="button" class="turn-right" aria-label="Nach rechts drehen">→</button>
    <button type="button" class="turn-reset">Ansicht zurücksetzen</button>
    <button type="button" class="turn-pause">Drehung anhalten</button>
    ${species.length>1?`<label>Tier wählen <select>${species.map(n=>`<option>${esc(n)}</option>`).join('')}</select></label>`:''}</div>
    <span class="animal-name">${esc(species[0])}</span>
  </figure>`;
}
function startStonePreview(panel,site){
  const figure=panel.querySelector('.animal-turntable');
  if(!figure)return;
  const canvas=figure.querySelector('canvas'), ctx=canvas.getContext('2d');
  if(!ctx)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const staticModel=figure.hasAttribute('data-static-model');
  const pause=figure.querySelector('.turn-pause'), title=figure.querySelector('.animal-name');
  let angle=.98, previous=0, paused=motion.matches, frame=0, model=[], scale=1, centerY=0;
  let pitch=.14, zoom=1, centerX=0, centerZ=0;
  function paint(){
    const c=Math.cos(angle),s=Math.sin(angle);
    const cp=Math.cos(pitch),sp=Math.sin(pitch);
    const rotated=model.map(({vertices,color})=>{
      const points=vertices.map(([x,y,z])=>{
        if(staticModel)return [x*c+z*s,y,z*c-x*s];
        x-=centerX;y-=centerY;z-=centerZ;
        const depth=z*c-x*s;
        return [x*c+z*s,y*cp-depth*sp,depth*cp+y*sp];
      });
      return {points,color,depth:points.reduce((sum,p)=>sum+p[2]-(staticModel ? .36*p[1] : 0),0)/points.length};
    });
    ctx.fillStyle='#e6dcc0';ctx.fillRect(0,0,640,340);
    if(staticModel){ctx.fillStyle='#b8aa85';ctx.beginPath();ctx.ellipse(320,278,167,20,0,0,Math.PI*2);ctx.fill();}
    rotated.sort((a,b)=>a.depth-b.depth);
    for(const {points,color} of rotated){
      ctx.beginPath();
      points.forEach(([x,y,z],i)=>{
        const u=320+x*scale*zoom,v=staticModel?158+(-y+centerY-z*.24)*scale:170-y*scale*zoom;
        if(i)ctx.lineTo(u,v);else ctx.moveTo(u,v);
      });
      ctx.closePath();ctx.fillStyle=color;ctx.fill();
      ctx.strokeStyle=color;ctx.lineWidth=.6;ctx.stroke();
    }
  }
  function prepare(name){
    model=[];
    previewFaces=model;
    try{
      if(!staticModel)iceAnimal({name,x:0,z:0,fx:0,fz:1,step:0},0);
      else if(site===caveDailyLife)stoneCaveWorkbench(0,0);
      else if(site.kind==='fire')fire(0,0);
      else stoneStationModel({x:0,z:0},stoneSites.findIndex(s=>s.n===site.n));
    }finally{previewFaces=null;}
    const points=model.flatMap(face=>face.vertices);
    if(!points.length){paint();return;}
    const low=Math.min(...points.map(p=>p[1])),high=Math.max(...points.map(p=>p[1]));
    const radius=Math.max(...points.map(([x,y,z])=>Math.hypot(x,z)));
    const height=high-low;
    scale=Math.min(184/(height+radius*.48),202/Math.max(.5,radius));
    centerY=(high+low)*.5;
    if(!staticModel){
      const midpoint=axis=>(Math.min(...points.map(p=>p[axis]))+Math.max(...points.map(p=>p[axis])))/2;
      centerX=midpoint(0);centerZ=midpoint(2);
      const extent=Math.max(...points.map(([x,y,z])=>Math.hypot(x-centerX,y-centerY,z-centerZ)));
      scale=151/Math.max(.1,extent);
      angle=1.30;pitch=.14;zoom=1;
    }
    if(title){
      title.textContent=name;
      canvas.setAttribute('aria-label','Drehbares 3D-Modell: '+name);
    }
    paint();
  }
  function animate(now){
    frame=0;
    if(paused||O.hidden||!figure.isConnected)return;
    if(previous&&now-previous<31){frame=requestAnimationFrame(animate);return;}
    if(previous)angle+=Math.min(now-previous,80)*.00031;
    previous=now;
    paint();frame=requestAnimationFrame(animate);
  }
  function toggle(value){
    paused=value;previous=0;
    pause.textContent=paused?'Drehung starten':'Drehung anhalten';
    if(paused&&frame){cancelAnimationFrame(frame);frame=0;}
    if(!paused&&!frame)frame=requestAnimationFrame(animate);
  }
  if(staticModel){prepare(site.n);return;}
  for(const [selector,delta] of [['.turn-left',-.38],['.turn-right',.38]]){
    figure.querySelector(selector).onclick=()=>{angle+=delta;paint();};
  }
  const touches=new Map();
  const spacing=()=>{
    const [a,b]=touches.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  };
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0||touches.size>=2)return;
    canvas.setPointerCapture(event.pointerId);
    touches.set(event.pointerId,{x:event.clientX,y:event.clientY});
    toggle(true);
  });
  canvas.addEventListener('pointermove',event=>{
    const point=touches.get(event.pointerId);
    if(!point)return;
    const dx=event.clientX-point.x,dy=event.clientY-point.y;
    const pinch=touches.size===2, before=pinch?spacing():0;
    point.x=event.clientX;point.y=event.clientY;
    if(pinch){
      if(before>2)zoom=Math.max(.5,Math.min(3,zoom*spacing()/before));
    }else{
      angle+=dx*.014;
      pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+dy*.014));
    }
    paint();
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    canvas.addEventListener(type,event=>touches.delete(event.pointerId));
  }
  figure.querySelector('.turn-reset').onclick=()=>{angle=1.30;pitch=.14;zoom=1;paint();};
  pause.onclick=()=>toggle(!paused);
  const select=figure.querySelector('select');
  if(select)select.onchange=()=>prepare(select.value);
  prepare(title.textContent);toggle(paused);
}

const stoneDiscoveries=[
  {n:'Ockerspur am Fels',x:3,z:-42,height:1.55,kind:'stone-info',type:'ochre',text:'Ocker ist eine mineralische Erde. Sie kann gelb, orange oder rot aussehen. Fein zerrieben konnte sie als Farbe verwendet werden.'},
  {n:'Trittsiegel im Schlamm',x:19,z:8,height:1.45,kind:'stone-info',type:'track',text:'Ein Abdruck einer Tierpfote oder eines Hufs heißt Trittsiegel. Form und Anordnung der Abdrücke können Hinweise auf das Tier und seine Laufrichtung geben.'},
  {n:'Abgeschliffene Flusskiesel',x:-17,z:42,height:1.45,kind:'stone-info',type:'pebbles',text:'Bewegtes Wasser kann Steine gegeneinander rollen lassen. Dabei werden ihre Kanten mit der Zeit abgerundet. Ein runder Kiesel kann deshalb auch ohne Bearbeitung durch Menschen entstehen.'},
  {n:'Geweih im Gras',x:51,z:9,height:1.55,kind:'stone-info',type:'antler',text:'Hirsche werfen ihr Geweih ab. Neues Geweih wächst nach. Menschen konnten gefundenes Geweih als Werkstoff nutzen, etwa für Werkzeuge.'}
];

function flintModel(x,y,z,k=1){
  const f=(a,b,c)=>[x+a*k,y+b*k,z+c*k];
  const rim=[[-.58,0,-.18],[-.34,0,-.36],[.24,0,-.26],[.67,0,.08],[.26,0,.38],[-.40,0,.28]];
  const ridge=[[-.28,.18,-.07],[.04,.28,.05],[.30,.13,.12]];
  for(let i=0;i<rim.length;i++){
    const j=(i+1)%rim.length;
    poly([f(...rim[i]),f(...rim[j]),f(...ridge[Math.min(2,i%3)])],['#a3a99b','#d4c9a7','#7f8984','#ded4b6','#a8aba0','#555e5b'][i]);
  }
  poly(ridge.map(v=>f(...v)),'#bdc1ac');
}
function stoneBasket(x,y,z,k=1){
  const frame=localFrame(x,z,0,1);
  horseVolume(frame,0,y+.34*k,0,.43*k,.31*k,.38*k,'#8e5a33');
  jewel(x,y+.58*k,z,.41*k,.05*k,.37*k,'#503a28');
  for(let i=0;i<5;i++)hallRing(x,z,y+(.14+i*.11)*k,(.32+i*.027)*k,(.355+i*.027)*k,i%2?'#c79358':'#e2af6d',12);
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5;
    horseLink(frame,[.33*k*Math.cos(a),y+.09*k,.33*k*Math.sin(a)],[.44*k*Math.cos(a+.15),y+.59*k,.44*k*Math.sin(a+.15)],.045*k,'#a56f3c');
  }
  const handle=Array.from({length:9},(_,i)=>[-.41*k*Math.cos(i*Math.PI/8),y+(.59+.43*Math.sin(i*Math.PI/8))*k,0]);
  for(let i=1;i<handle.length;i++)horseLink(frame,handle[i-1],handle[i],.065*k,'#d7aa69');
}
function stoneCaveWorkbench(x,z){
  const outline=[[-2,-.92],[-1.71,-.66],[-1.34,-.88],[-.91,-.48],[-.55,-.67],[-.46,-.02],[-.71,.32],[-.49,.62],[-1.01,.92],[-1.53,.56],[-2.08,.72],[-1.86,.13],[-2.12,-.16]];
  poly(outline.map(([a,b])=>[x+a,.075,z+b]),'#d5ac80');
  for(let i=0;i<outline.length;i++){
    const [a,b]=outline[i],[c,d]=outline[(i+1)%outline.length];
    poly([[x+a,.079,z+b],[x+c,.079,z+d],[x+(a+c)*.44-.15,.081,z+(b+d)*.43]],i%2?'#bc895e':'#c4986e');
  }
  box(x-.02,0,z,.97,.45,.82,'#554c45');
  box(x-.02,.43,z,1.03,.095,.85,'#d4c8a9');
  flintModel(x-.04,.53,z,.78);
  stoneBasket(x+1.23,0,z+.20,1.12);
}
function stoneStationModel(site,index){
  const {x,z}=site,y=terrain(x,z), f=localFrame(x,z,0,1);
  const log=(a,b,c,d,w=.12,color='#755037')=>horseLink(f,[a,y+.16,b],[c,y+.16,d],w,color);
  if(index===7)return;
  if(index===0){
    fire(x,z);for(const [a,b] of [[-1.6,0],[1.6,0],[0,1.6]])log(a-.38,b,a+.38,b,.23);
    stoneBasket(x+1.3,y,z+.9,.68);
  }else if(index===1){
    box(x,y,z,2.4,.74,1.42,'#62554c');
    [[-.70,-.16,.83],[.4,.12,.58],[.87,-.38,.33]].forEach(([a,b,k])=>flintModel(x+a,y+.75,z+b,k));
  }else if(index===2){
    for(const side of [-1,1]){
      poly([[x,y+3,z-1.85],[x,y+3,z+1.65],[x+side*2.15,y+.06,z+1.65],[x+side*2.15,y+.06,z-1.85]],side<0?'#b48358':'#d7af7c');
      poly([[x,y+3,z-1.86],[x+side*2.15,y+.06,z-1.86],[x+side*.77,y+.06,z-1.87]],'#9f744d');
      horseLink(f,[0,y+3.16,1.72],[side*2.21,y,1.72],.13,'#6d4d33');
      for(let j=0;j<4;j++)horseLink(f,[side*(.66+j*.29),y+.09,1.67],[0,y+2.86,1.65],.028,'#dfba83');
    }
    jewel(x+.9,y+.28,z-2.25,.46,.25,.38,'#805d42');
    stoneBasket(x-1.33,y,z-2.20,.77);fire(x,z-3.1);
  }else if(index===3){
    box(x,y,z,2.75,.39,1.82,'#685b4b');
    iceAnimal({name:'Wollhaarmammut',x,z,fx:.91,fz:.41,step:0},y+.4,.48);
    jewel(x-1.05,y+.57,z+.72,.27,.12,.36,'#aa8c60');
    jewel(x+1.12,y+.57,z-.62,.32,.10,.26,'#dac39b');
  }else if(index===4){
    for(let i=0;i<3;i++){
      const a=i*.34-.34; log(a-1,-.60,a+1,.63,.079);
      flintModel(x+a+1.14,y+.20,z+.73,.24);
    }
    stoneBasket(x-.75,y,z-.32,.58);
  }else if(index===5){
    stoneBasket(x-.58,y,z,.95);stoneBasket(x+.67,y,z+.24,.63);
    for(let i=0;i<9;i++)jewel(x+.58+.08*Math.sin(i*2),y+.57+(i%3)*.035,z+.25+.12*Math.cos(i),.068,.064,.066,'#9b4e43');
  }else if(index===6){
    const yz=terrain(x,z+3.25);
    for(let i=0;i<3;i++)flintModel(x+.88+i*.35,yz+.18,z+3.27+i*.09,.29);
    fire(x-2.45,z+3.22);
  }else if(index===8){
    jewel(x,y+.48,z,1.64,.63,1.34,'#a4ced2');
    jewel(x-.58,y+.88,z+.18,.79,.27,.53,'#7c5540');
    jewel(x-1.27,y+.99,z+.20,.28,.26,.27,'#b68b65');
    log(-.12,.46,1.35,.72,.10,'#61462d');
    horseLink(f,[.06,y+.99,-.67],[1.18,y+1.10,-.58],.11,'#8d633d');
    box(x+1.16,y+1.09,z-.53,.32,.13,.42,'#b87752');
    jewel(x+.8,y+1,z+.3,.27,.35,.27,'#a5845f');
    for(let i=0;i<3;i++)horseLink(f,[.69+i*.09,y+.99,.33],[.67+i*.11,y+1.61,.39],.035,'#67462b');
  }
}
function stoneDiscoveryModel(site){
  const {x,z,type}=site,y=terrain(x,z);
  if(type==='ochre'){
    jewel(x,y+.39,z,.82,.48,.59,'#86715e');
    jewel(x+.14,y+.69,z+.23,.49,.15,.32,'#b26038');
  }else if(type==='track'){
    for(let i=0;i<4;i++){
      const a=x+(i%2)*.37-.19,b=z+i*.36-.52;
      jewel(a-.058,y+.034,b,.10,.038,.16,'#3f3429');
      jewel(a+.058,y+.034,b,.10,.038,.16,'#3f3429');
    }
  }else if(type==='pebbles'){
    for(let i=0;i<6;i++)jewel(x+.55*Math.sin(i*2),y+.23,z+.45*Math.cos(i*2),.23,.15,.28,'#a6b0a7');
  }else{
    const f=localFrame(x,z,0,1);
    horseLink(f,[-.62,y+.17,-.16],[.58,y+.25,.13],.10,'#c7ab7f');
    for(let i=0;i<4;i++)horseLink(f,[-.35+i*.24,y+.19,0],[-.43+i*.32,y+.33,i%2?.54:-.54],.07,'#e0c197');
  }
}
