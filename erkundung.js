'use strict';

let selectedMarker=null;
let menuOrbit=false;

function isResearchMarker(site){
  return site.kind==='discovery-door'||site.kind==='discovery-study';
}
const researchColors=['#fff1ff','#d29bff','#9848e9','#e9c5ff','#9e5aef','#532389','#c675ff','#7136bc'];
function isExitMarker(site){
  return site.kind==='exit'||site.kind?.endsWith('-exit');
}

function isInformation(site){
  return site.kind==='world-return'||site.kind==='stone-info'||site.kind==='world-info'||hall||isExitMarker(site);
}

function markerPosition(site){
  if(stone&&!cave&&!discoveryInside&&(site===stoneSites[6]||site===stoneSites[7]||site.kind==='discovery-door')){
    const z=site.z+(site.kind==='discovery-door'?0:3.45);
    return [site.x,stoneElevation(site.x,z)+4.36,z];
  }
  if(egypt&&site.kind==='discovery-door')return [site.x,6.25,site.z];if(site.kind==='discovery-door')return [site.x,terrain(site.x,site.z)+4.65,site.z+.23];
  const [offsetX,offsetZ,anchorHeight]=site.marker??[0,0,undefined];
  const height=anchorHeight??site.height??(hall?7.2:site.kind==='animal'?2.8:
    site.n==='Gallisches Dorf'?3.45:site.kind?2.45:medieval?3.5:stone?3.8:6.1);
  const x=site.x+offsetX,z=site.z+offsetZ;
  return [x,height+(kOutside()?terrain(x,z):0)+(stone&&!cave&&!discoveryInside?terrain(x,z):0),z];
}

function markerVisible(site){
  if(colosseumInside&&site===colosseumLesson&&Math.cos(yaw)<-.5&&Math.hypot(px-colosseumExit.x,pz-colosseumExit.z)<interactDistance(colosseumExit))return false;
  if(site.kind==="talk")return false;
  const range=hall?44:isInformation(site)?48:84;
  return Math.hypot(site.x-px,site.z-pz)<range &&
    (hall||isInformation(site)||!stationFinished(site));
}

function drawWorldMarkers(){
  if(hall||examMode||introActive||worldFinale)return;
  const phase=hallMotionReduced?0:sceneTime;
  for(const s of interactiveSites()){
    if(!markerVisible(s))continue;
    const [x,h,z]=markerPosition(s);
    const distance=Math.hypot(x-px,z-pz);
    const scale=1+Math.min(.65,distance/85);
    if(isExitMarker(s))continue;
    if(isInformation(s)){
      jewel(x,h,z,.31*scale,.34*scale,.31*scale,'#ffd47242',phase*.45);
      jewel(x,h,z,.21*scale,.23*scale,.21*scale,'#ffec9ce8',phase*.45);
      jewel(x,h,z,.12*scale,.134*scale,.12*scale,'#fff8d5');
      if(!hallMotionReduced&&distance<25){
        for(let i=0;i<3;i++){
          const a=phase*.8+i*2.39,t=(phase*.55+i*.23)%1;
          jewel(x+Math.cos(a)*(.22+.29*t),h+.43*t,z+Math.sin(a)*(.22+.29*t),.034,.049,.034,'#fff0b2b0');
        }
      }
    }else{
      const special=isResearchMarker(s);
      const y=h+.13*Math.sin(phase*1.35);
      const ring=Array.from({length:4},(_,i)=>{
        const a=phase*.50+i*Math.PI/2;
        return [x+.36*scale*Math.cos(a),y,z+.36*scale*Math.sin(a)];
      });
      for(let i=0;i<4;i++){
        const a=ring[i],b=ring[(i+1)%4];
        poly([a,b,[x,y+.56*scale,z]],routeBlock(s)?(i%2?"#7a8591":"#ccd1d9"):special?researchColors[i]:['#ebffb1','#b9ef62','#75b83d','#d5fa8d'][i]);
        poly([b,a,[x,y-.56*scale,z]],routeBlock(s)?(i%2?"#7a8591":"#ccd1d9"):special?researchColors[i+4]:['#5cae44','#285a32','#7bc447','#418543'][i]);
      }
    }
  }
}

function registerWorldMarkers(){
  if(introActive||examMode||hall||worldFinale)return;
  for(const s of interactiveSites()){
    if(!markerVisible(s))continue;
    const [x,y,d]=project(...markerPosition(s));
    if(routeNumber(s)&&d>1&&x>0&&x<W&&y<H&&project(s.x,1,s.z)[1]>0){
      const offset=Math.min(65,Math.max(20,F*.63/d+13)),u=x+offset>W-16?x-offset:x+offset;
      const markY=Math.max(22,y);numberSeal(u,markY,routeNumber(s),14);
      markers.push({s,x:u,y:markY,w:30});
    }
    if(isExitMarker(s)){
      if(colosseumInside&&(s.x-px)*Math.sin(yaw)+(s.z-pz)*Math.cos(yaw)<-.05)continue;
      if(d<=.4||x<0||x>W||y<0||y>H)continue;
      const k=Math.max(.82,Math.min(1.13,15/d));
      const cy=Math.max(24,Math.min(H-24,y));
      g.save();g.translate(x,cy);g.scale(k,k);
      g.shadowColor='#44ff93';g.shadowBlur=hallMotionReduced?8:9+3*Math.sin(sceneTime*2);
      g.fillStyle='#073e2e';g.strokeStyle='#77ffad';g.lineWidth=2;
      g.beginPath();g.roundRect(-59,-18,118,36,11);g.fill();g.stroke();
      g.shadowBlur=0;g.textAlign='center';g.textBaseline='middle';
      g.font='bold 17px system-ui';g.fillStyle='#f0fff4';g.fillText('Ausgang',13,0);
      g.fillStyle='#75ff99';g.beginPath();g.moveTo(-44,-11);
      for(const [u,v] of [[-36,-11],[-36,0],[-28,0],[-40,12],[-52,0],[-44,0]])g.lineTo(u,v);
      g.closePath();g.fill();g.restore();
      markers.push({s,x,y:cy,w:118*k});
      continue;
    }
    if(d>1&&x>0&&x<W&&y>0&&y<H)markers.push({s,x,y,w:Math.max(28,F*.8/d)});
  }
  if(!selectedMarker||selectedMarker.until<sceneTime)return;
  const s=interactiveSites().find(site=>site.n===selectedMarker.name);
  if(!s)return;
  const [anchorX,h,anchorZ]=markerPosition(s);
  const [x,y,d]=project(anchorX,h+1.03,anchorZ);
  if(d<1||x<0||x>W||y<0||y>H)return;
  g.font='bold 22px system-ui';g.textAlign='center';
  const caption=egypt&&egyptSites.includes(s)?riverTitle(s):s.n;const w=Math.min(W-15,g.measureText(caption).width+24);
  const center=Math.max(w/2+6,Math.min(W-w/2-6,x));
  g.fillStyle='#213129ef';g.fillRect(center-w/2,y-25,w,36);
  g.fillStyle='#fff0c8';g.fillText(caption,center,y,w-12);
}

function drawPortalPlaques(){
  const visible=[];
  for(const portal of portals){
    const [x,y,depth]=project(portal.x,7.02,portal.z);
    if(depth<2||y<-H*.30||y>H-38||x<0||x>W)continue;
    const size=Math.max(12,Math.min(24,F*.78/depth));
    visible.push({portal,x,y,depth,size});
  }
  visible.sort((a,b)=>a.depth-b.depth);
  const placed=[];
  g.save();
  g.textAlign='center';
  g.textBaseline='middle';
  for(const {portal,x,y:anchorY,size} of visible){
    const label=weimarClassMode&&!portalIsOpen(portal)?portal.n+' · Gesperrt':portal.n;
    g.font=`bold ${size}px Georgia, serif`;
    const w=Math.min(W*.67,g.measureText(label).width+size*2.7),h=size+15;
    const cx=Math.max(w/2+7,Math.min(W-w/2-7,x));
    const base=Math.max(h/2+8,anchorY);
    const y=[base,base+h+5,base+2*(h+5)].find(candidate=>candidate<H-h/2-5&&
      !placed.some(p=>Math.abs(p.x-cx)<(p.w+w)/2+4&&Math.abs(p.y-candidate)<(p.h+h)/2+3));
    if(y===undefined)continue;
    placed.push({x:cx,y,w,h});
    const left=cx-w/2, right=cx+w/2, top=y-h/2, bottom=y+h/2;
    const fill=g.createLinearGradient(0,top,0,bottom);
    fill.addColorStop(0,'#53463a');
    fill.addColorStop(.49,'#292d29');
    fill.addColorStop(1,'#1d2523');
    g.beginPath();
    g.moveTo(left+7,top);g.lineTo(right-7,top);g.lineTo(right,y);
    g.lineTo(right-7,bottom);g.lineTo(left+7,bottom);g.lineTo(left,y);g.closePath();
    g.fillStyle=fill;g.fill();
    g.lineWidth=1.6;g.strokeStyle='#c9a769';g.stroke();
    g.strokeStyle='#ab8a557e';g.lineWidth=.8;
    g.beginPath();g.moveTo(left+12,top+3);g.lineTo(right-12,top+3);
    g.moveTo(left+12,bottom-3);g.lineTo(right-12,bottom-3);g.stroke();
    for(const cx of [left+13,right-13]){
      g.beginPath();g.moveTo(cx,y-4);g.lineTo(cx+4,y);g.lineTo(cx,y+4);g.lineTo(cx-4,y);g.closePath();
      g.fillStyle=portal.color;g.fill();
      g.strokeStyle='#e7ca88';g.stroke();
    }
    g.fillStyle='#ffedbe';g.fillText(label,cx,y+1,w-size*1.8);
    if(!introActive&&!menuOrbit)markers.push({s:portal,x:cx,y,w});
  }
  g.restore();
}

const biographies={
  neele:'Neele (16) läuft nach der Schule am liebsten durch Georgsmarienhütte. Nur für alte Straßenschilder bleibt sie stehen und holt ihre Kamera heraus. Auf einem Foto sieht sie plötzlich eine Straße voller Menschen in Hüten. Als das Bild am nächsten Tag verschwunden ist, sucht sie im Stadtarchiv nach der Straße. Dort trifft sie Helene und wird zur Fotografin des Teams.',
  hussein:'Victor besucht die 10. Klasse der Sophie-Scholl-Schule. Für ein Geschichtsprojekt nimmt er mit seinem Freund Mahmut Geräusche aus Georgsmarienhütte auf. Beim Abspielen hört Victor zwischen den Autos plötzlich Pferdehufe. Die Aufnahme stammt von einer Straße, auf der seit Jahrzehnten keine Kutschen mehr fahren. Victor will wissen, in welchem Jahr sein Mikrofon gelandet ist.',
  antonia:"Als Tochter eines deutschen Vaters und einer kolumbianischen Mutter war Isabella schon immer an Kultur und Geschichte interessiert. Sie hat sich freiwillig für das CHRONOS-Projekt gemeldet, weil sie mehr über die Ursprünge beider Kulturen erfahren möchte.",
  murat:'Mahmut zeichnet für das gemeinsame Schulprojekt eine Karte von Georgsmarienhütte. Er markiert jede Stelle, an der Victor die seltsamen Hufschläge aufgenommen hat. Die Punkte ergeben einen Weg. Er führt zu einer Tür, die auf keiner Karte verzeichnet ist. Als Mahmut sie öffnet, stehen die beiden Freunde in der Halle der Zeit.',
  farid:'Farid (16) aus Osnabrück tüftelt gern an kniffligen Codes. In der alten Aktentasche seines Opas findet er ein Notenheft. Über einem Lied steht die Jahreszahl 1927. Farid setzt sich ans Klavier. Als er die letzten Takte spielt, antwortet eine Melodie aus der Halle. Er reist mit, um herauszufinden, wer das Lied geschrieben hat.',
  mira:'Mira wohnt in Georgsmarienhütte. Im Geschichtsunterricht fragt sie sich, warum manche Funde in einer Vitrine liegen und andere im Boden bleiben. Bei einem Ausflug nach Kalkriese fotografiert sie die Spuren genauer. Als das Team jemanden sucht, der gute Fragen stellt, meldet sie sich.',
  sam:'Sam fährt oft mit dem Bus nach Osnabrück und dreht kurze Videos mit dem Handy. Auf dem Schulweg entdeckt er am Bucksturm einen Eingang, den er vorher nie bemerkt hat. Er will herausfinden, wie die Stadt früher aussah, und übernimmt die Aufgabe, Beobachtungen für das Team festzuhalten.',
  clara:'Clara restauriert alte Stoffe. Unter dem Futter eines Kleides aus den 1920er-Jahren findet sie einen handschriftlichen Zettel. Seitdem interessiert sie, was Alltagsgegenstände erzählen. Auf der Mission schaut sie besonders auf Dinge, die andere übersehen.',
  emil:'Emil ist Vermessungstechniker. Er zeichnet alte Wege nach und vergleicht sie mit heutigen Karten. Beim Ordnen seiner Pläne entdeckt er ein Zeichen, das auch auf den Portalen zu sehen ist. Das Team nimmt ihn mit, weil er sich in unbekanntem Gelände gut zurechtfindet.',
  helene:'Helene hat viele Jahre in einem Archiv gearbeitet und sammelt Erinnerungen aus Familien. Sie kennt das Gefühl, wenn zwei Menschen dasselbe Ereignis unterschiedlich erzählen. Auf der Mission prüft sie, welche Spuren eine Geschichte stützen.',
  otto:'Otto hat in einer Werkstatt gearbeitet und repariert noch immer gern Dinge. Als das Team vor der stillstehenden Zeitmaschine steht, entdeckt er einen verkeilten Hebel. Jetzt will er unterwegs vergleichen, wie Menschen früher Werkzeuge und Maschinen bauten.'
};
