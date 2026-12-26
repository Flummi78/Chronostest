'use strict';

const discoveryRooms={
  stone:{
    x:-28,z:-50, name:'Spurenhöhle – für Entdecker',accent:'#bb8255',title:'Spurenlabor der Steinzeit',
    text:'Archäologinnen und Archäologen trennen Beobachtung und Deutung. Funde wie bearbeitetes Holz und Malereien erzählen Unterschiedliches über die Vergangenheit. Dass eine Spur erhalten blieb, hängt auch von ihrem Material und ihrer Umgebung ab.',
    material:'Material A: Die Höhlenbilder von Lascaux zeigen unter anderem Tiere. Material B: In Schöningen fanden Forschende hölzerne Geräte, darunter Speere. Einige fehlende Enden wurden in der wissenschaftlichen Abbildung zeichnerisch ergänzt.',
    tasks:['Vergleiche, was A und B über Fähigkeiten der Menschen zeigen. Nutze je ein sichtbares Merkmal als Beleg.',
      'Beurteile die Aussage „Höhlenbilder zeigen genau, wie eine Jagd ablief“. Nenne eine Grenze der Quelle und formuliere eine Frage für weitere Forschung.'],
    q:'Welche Aussage unterscheidet Beobachtung und Deutung?',
    a:['Jede Darstellung zeigt ein einzelnes Ereignis genau.','Holzgeräte und Bilder können ohne Quellenvergleich alles erklären.','Ein zugespitztes Holzgerät ist ein Befund. Sein genauer Einsatz muss erschlossen werden.'],correct:2,
    answer:'In A zeigen Umrisse und Farben gestaltete Tierbilder. B belegt gezielte Holzbearbeitung. Aus Tierbildern lässt sich ein bestimmter Jagdablauf nicht sicher erschließen. Werkzeugspuren und Tierknochen könnten ergänzende Hinweise geben.',
    references:[['Lascaux auf Deutsch','https://www.lascaux-dordogne.com/de/a-voir-a-faire/decouvrir/les-grottes/lascaux/la-grotte-de-lascaux/'],['Schöninger Speere','https://kulturerbe.niedersachsen.de/sammlung/slg0244/']],
    images:['lascaux.jpg','schoeningen.jpg']
  },
  rome:{
    x:26,z:-53,name:'Roms Spurenschatz – für Entdecker',accent:'#a35c49',title:'Quellenlabor des Römischen Reichs',
    text:'Das Forum Romanum war ein öffentlicher Ort. Eine Ruine und eine Rekonstruktion können beide beim Lernen helfen, aber ihre Aussagekraft ist unterschiedlich.',
    material:'Material A: Das moderne Foto zeigt Ruinen am Forum Romanum. Material B: Auf der Saalburg wurde ein Teil eines römischen Kastells wieder aufgebaut. Das Foto zeigt den modernen Wiederaufbau.',
    tasks:['Beschreibe für beide Fotos ein sichtbares Merkmal. Erkläre, was jeweils erhalten und was rekonstruiert ist.',
      'Vergleiche Platz und Kastelltor. Begründe zwei unterschiedliche Funktionen. Formuliere eine Frage, die du mit keinem der Fotos sicher beantworten kannst.'],
    q:'Was lässt sich aus einem Foto der rekonstruierten Saalburg erschließen?',
    a:['Es zeigt, wie ein Zugang im Modell gestaltet wurde. Für die Römerzeit braucht man zusätzlich Befunde.','Es ist eine Fotografie aus der Römerzeit.','Es beweist, dass alle Kastelle genauso aussahen.'],correct:0,
    answer:'Säulen und Mauerreste des Forums geben Hinweise auf Bauten am öffentlichen Platz. Das rekonstruierte Tor veranschaulicht einen kontrollierten Zugang. Wer an einem bestimmten Tag durchging, kann man auf beiden Fotos nicht erkennen.',
    references:[['Forum Romanum','https://commons.wikimedia.org/wiki/File:Forum-romanum-panorama.jpg?uselang=de'],['Kastell Saalburg','https://commons.wikimedia.org/wiki/File:Saalburg.jpg?uselang=de']],
    images:['forum.jpg','saalburg.jpg']
  },
  medieval:{
    x:45,z:50,name:'Zeitwerkstatt – für Entdecker',accent:'#74568b',title:'Macht und Alltag im Mittelalter',
    text:'Stadtherren konnten Kaufleuten Rechte geben. Adlige und kirchliche Grundherren konnten Abgaben erhalten. Urkunden und Bilder zeigen diese Gesellschaft aus verschiedenen Blickwinkeln.',
    material:'Material A: Das Freiburger Gründungsprivileg ist auf 1120 datiert. Konrad von Zähringen richtet auf seinem Besitz einen Markt ein. Material B: Das Oktoberblatt des Stundenbuchs des Herzogs von Berry zeigt Feldarbeit vor einer Burg.',
    tasks:['Erkläre, welche Interessen des Stadtherrn aus A deutlich werden. Vergleiche seine Perspektive mit der einer Bauernfamilie.',
      'Beurteile den Satz „In der Stadt waren alle frei“. Beziehe Stadtbürgerrecht und Abhängigkeiten auf dem Land ein. Nenne eine Frage, die B offenlässt.'],
    q:'Was zeigt die Gründungsurkunde am unmittelbarsten?',
    a:['Die Meinung aller bäuerlichen Familien','Die Rechte und Absichten desjenigen, der die Urkunde ausstellte','Die Gefühlslage aller Zugezogenen'],correct:1,
    answer:'Konrad will einen Markt einrichten. Eine Bauernfamilie könnte zuerst nach Abgaben und Absatzmöglichkeiten fragen. Bedingungen für Freiheit und Bürgerrecht unterschieden sich örtlich. B zeigt Arbeit, aber weder persönlich empfundene Freiheit noch die Höhe einer Abgabe.',
    references:[['Universität Freiburg zur Stadtgründung','https://www.osa.uni-freiburg.de/geographie/aufgaben/stadtgeographie/hochmittelalter/'],
    ['Oktoberblatt','https://commons.wikimedia.org/wiki/File:Les_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_octobre.jpg?uselang=de']],
    images:['oktober.jpg']
  }
};
let discoveryInside=false;
const discoveryExit={n:'Zurück in die Welt',x:0,z:-8,kind:'discovery-exit',height:2.6};
const discoveryBounds={x:9,minZ:-10,maxZ:11,ceiling:7.2};
function currentDiscovery(){
  return !hall&&!examMode?discoveryRooms[era()]:undefined;
}
function discoveryDoor(room){
  return {n:room.name,x:room.x,z:room.z+3.45,kind:'discovery-door',height:3.3};
}
function discoverySite(room){
  return {n:room.title,x:0,z:4.7,kind:'discovery-study',height:2.65};
}
function discoveryInteractive(sites){
  const room=currentDiscovery();
  if(!room||cave||castleInside) return sites;
  return discoveryInside?[discoveryExit,discoverySite(room)]:[...sites,discoveryDoor(room)];
}
function discoveryPass(x,z){
  const room=currentDiscovery();
  if(!room||cave||castleInside) return true;
  if(discoveryInside) return Math.abs(x)<8.05&&z>-9.04&&z<10.05&&!(Math.abs(x)<1.9&&Math.abs(z-6.1)<.64);
  return Math.abs(x-room.x)>3.96||Math.abs(z-room.z)>3.06;
}
function enterDiscovery(){
  discoveryInside=true;
  px=0;pz=-5.4;yaw=heading=walk=gait=0;
  resetCamera();cameraDistance=4.4;closePanel();
}
function leaveDiscovery(){
  const room=currentDiscovery();
  discoveryInside=false;
  px=room.x;pz=room.z+8.8;yaw=heading=0;
  resetCamera();cameraDistance=4.6;closePanel();
}
function discoveryExterior(){
  const room=currentDiscovery();
  if(!room||cave||castleInside||Math.hypot(room.x-px,room.z-pz)>108) return;
  const {x,z,accent}=room;
  const y=terrain(x,z);
  if(stone){
    mountainEntrance(room);
    for(const k of [-1,1]) {
      jewel(x+k*2.7,y+1.5,z+2,.85,1.9,.68,'#9b795a');
      box(x+k*2.85,y,z+3.2,.30,1.05,.30,accent);
    }
  } else {
    surfaceMaterial=1;
    box(x,y,z,7.6,4.8,5.8,egypt?'#dfb375':roman?'#cfa986':'#8c7c75');
    surfaceMaterial=0;
    const c=z+3;
    for(const k of [-1,1]) {
      box(x+k*2.68,y,c,.48,4.35,.49,accent);
      box(x+k*3.13,y+1.6,c+.031,.45,1.19,.08,'#4c4543');
    }
    box(x,y+3.47,c,7.33,.40,.30,accent);
    box(x,y,c,2.1,2.65,.21,'#433730');
    if(!egypt)for(let k of [-1,1]){
     const a=x+k*3.8;
     poly([[a,y+4.79,z-3.15],[a,y+4.79,z+3.15],[a,y+6.65,z]],'#aa9179');
     box(a,y+4.65,z,.17,.22,6.17,'#604533');box(a,y+4.8,z,.18,1.8,.15,'#694631');
     for(let v of [-1.6,1.6]){box(a,y+1.54,z+v,.15,1.72,.92,'#415164');box(a,y+1.43,z+v,.38,.16,1.23,'#c7af86');box(a,y+1.5,z+v,.19,1.82,.085,'#bfaa81')}
    }
    if(egypt){box(x,4.8,z,8,.35,6.1,"#135866");box(x,5.15,z,8.2,.12,6.3,"#fbca62")}else for(const k of [-1,1])
      poly([[x-4.1,y+4.8,z+k*3.15],[x+4.1,y+4.8,z+k*3.15],[x+4.1,y+6.65,z],[x-4.1,y+6.65,z]],shade(accent,k===1?.93:1.04));
    for(const k of [-1,1]){
      box(x+k*2.57,y+.55,c+.29,.20,.63,.24,accent);
      jewel(x+k*2.57,y+1.26,c+.29,.18,.33,.16,'#e1ac68');
    }
  }
}
function discoveryInterior(){
  const {x,minZ,maxZ,ceiling}=discoveryBounds;
  const accent=currentDiscovery().accent;
  if(stone)caveRelief(discoveryBounds);
  surfaceMaterial=stone?4:1;
  for(let u=-x;u<x;u+=3)for(let z=minZ;z<maxZ;z+=3){
    const v=Math.min(z+3,maxZ);
    poly([[u,0,z],[u+3,0,z],[u+3,0,v],[u,0,v]],stone?'#6c5342':'#9d876f',2);
    poly([[u,ceiling,z],[u+3,ceiling,z],[u+3,ceiling,v],[u,ceiling,v]],'#68594f');
  }
  for(const k of [-1,1]){
    const end=k<0?minZ:maxZ;
    poly([[-x,0,end],[x,0,end],[x,ceiling,end],[-x,ceiling,end]],stone?'#795f4d':'#9b8a78');
    poly([[k*x,0,minZ],[k*x,0,maxZ],[k*x,ceiling,maxZ],[k*x,ceiling,minZ]],stone?'#715845':'#a08f7e');
    for(const z of [-5,1,7]) {
      if(stone)jewel(k*8.6,3.12,z,.49,3.35,.89,'#806653');
      else box(k*8.55,0,z,.43,6.45,.46,'#796b5e');
      fire(k*7.35,z);
    }
    box(k*4.2,0,6.25,2.1,.78,1.25,'#7c5e46');
    box(k*4.2,.81,6.15,.85,.11,.61,'#d7c09a');
  }
  surfaceMaterial=0;
  box(0,.01,6.1,3.4,.86,1.0,accent);
  box(0,.87,6.12,2.37,.13,.61,'#dcc49d');
  box(0,.015,minZ+.07,2.5,2.75,.13,'#504034');
}
function openDiscovery(level){
  let room=currentDiscovery();
  if((stone||egypt||roman||medieval)&&level==null)return choose543(room.title,openDiscovery);
  if(stone){
   room={...room,tasks:[...room.tasks]};
   if(level===0){
    room.text='In Lascaux malten Menschen Tiere an die Wand. In Schöningen fanden Forschende Speere aus Holz. Beides verrät etwas über das Können der Menschen.';
    room.material='A · Ein Tierbild hat Umrisse. B · Ein Speer hat eine Spitze. Schau dir beide Bilder an.';
    room.tasks=['Was siehst du auf Bild A? Beginne mit „Ich sehe …“.','Wie wurde das Holz in B verändert?'];
    room.q='Was kann man direkt sehen?';room.a=['Die Spitze am Speer','Den Namen des Jägers','Den Grund für das Malen'];room.correct=0;
    room.answer='A zeigt Tierumrisse. B zeigt zugespitztes Holz. Wer es wozu benutzte, kann man nicht direkt sehen.';
   }
   if(level===2){
    room.material+=' C · Ein fiktives Museum zeigt beides zusammen mit der Überschrift „So jagte diese Gruppe“. Die Fundorte liegen weit auseinander. Holz bleibt nur unter günstigen Bedingungen erhalten.';
    room.tasks=['Analysiere, wie die Auswahl der erhaltenen Materialien unsere Vorstellung von Jagd beeinflusst. Nutze A und B.','Beurteile die Überschrift in C. Entwirf eine sachlich haltbare Alternative und begründe, welche zeitlichen und räumlichen Belege fehlen.'];
    room.answer+=' Erhaltenes Holz ist eine Auswahl. Die gemeinsame Präsentation belegt weder Gleichzeitigkeit noch eine gemeinsame Gruppe. „Tiere im Bild und Werkzeuge aus Holz“ wäre genauer. Eine Verbindung bräuchte passende Datierungen und einen gemeinsamen Fundzusammenhang.';
   }
  }
  if(roman||medieval)room=lab5510(room,level);const key=era()+':'+room.title;
  if(egypt)room=riverLab(room,level);const result=stone||egypt||roman||medieval?work543(room.title,level):writing[key]??={answers:[],quiz:false,finished:false};
  const sourceLinks=room.references.map(([label,url])=>`<li><a href="${url}" rel="noopener" target="_blank">${esc(label)}</a></li>`).join('');
  const sourceImages=room.images.map(file=>{
    const image=Object.values(quellenDossiers).find(d=>d.image?.file===file)?.image;
    if(!image) return '';
    const license=image.licenseUrl?`<a href="${image.licenseUrl}deed.de" target="_blank" rel="noopener">${esc(image.license)}</a>`:esc(image.license);
    return `<figure><img src="assets/${image.file}" alt="${esc(image.alt)}"><figcaption>${esc(image.title)}. ${esc(image.credit)}. ${license}</figcaption></figure>`;
  }).join('');
  show(`<h2>${esc(room.title)}</h2><p>${esc(room.text)}</p>
    <div class="source"><h3>Vergleichsmaterial</h3><p>${esc(room.material)}</p><div class="discovery-images">${egypt?nilPic(2)+nilPic(4):sourceImages}</div><ul>${sourceLinks}</ul></div>
    <div class="study-material"><h3>Forschungsaufträge</h3><div id="discoveryWriting"></div>
    <p><strong>${esc(room.q)}</strong></p><div id="discoveryQuiz"></div><p id="discoveryFeedback" aria-live="polite"></p></div>
    <button id="discoveryCheck">Antworten vergleichen und Station abschließen</button><div id="discoverySolution"></div>
    <button onclick="closePanel()">Zurück in die Werkstatt</button>`);
  if(stone||egypt||roman||medieval)frame543(level,openDiscovery);const status=document.querySelector('#discoveryFeedback');
  room.tasks.forEach((task,i)=>{
    const label=document.createElement('label');
    label.className='research-writing';
    label.textContent=task;
    const area=document.createElement('textarea');
    area.rows=3;area.maxLength=3000;area.value=result.answers[i]||'';
    area.oninput=()=>{result.answers[i]=area.value;};
    label.append(area);document.querySelector('#discoveryWriting').append(label);
  });
  room.a.forEach((answer,i)=>{
    const button=document.createElement('button');
    button.textContent=answer;
    button.onclick=()=>{
      if(i===room.correct) result.quiz=true;
      status.textContent=i===room.correct?'Richtig. Bearbeite nun beide Forschungsaufträge.':'Lies die Materialien erneut und prüfe deine Wahl.';
    };
    document.querySelector('#discoveryQuiz').append(button);
  });
  if(stone)attach554(room.title,level);
  function reveal(){
    document.querySelector('#discoverySolution').textContent=room.answer;
    document.querySelector('#discoverySolution').scrollIntoView({block:'center'});
  }
  document.querySelector('#discoveryCheck').onclick=()=>{
    if(!result.quiz||room.tasks.some((_,i)=>(result.answers[i]||'').trim().length===0)){
      status.textContent='Beantworte die Wissensfrage richtig und schreibe zu beiden Aufträgen eine Antwort.';
      return;
    }
    result.finished=true;if(stone||egypt||roman||medieval)credit543(room.title,result);
    reveal();
    status.textContent='Vertiefungsort abgeschlossen.';
  };
  if(result.finished) reveal();
}
