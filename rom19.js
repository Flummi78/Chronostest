'use strict';
// CHRONOS 5.5.19 – Rome's landscape and residential fabric.
const smooth19=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
// Smooth the rising Palatine and northern terraces without changing their height or access.
hillLevel=function(x,z){
 if(z>=116)return 3.9*smooth19(0,1,Math.min((z-116)/12,(180-z)/20,(92-Math.abs(x))/20));
 if(x>=-28||z<=16||z>=64)return 0;
 return 4.5*smooth19(0,1,Math.min((-28-x)/12,(z-16)/12,(64-z)/12,(92+x)/20));
};
hillY=function(x,z){
 const u=4*Math.floor(x/4),v=4*Math.floor(z/4),a=(x-u)/4,b=(z-v)/4;
 return (1-Math.max(a,b))*hillLevel(u,v)+Math.min(a,b)*hillLevel(u+4,v+4)+Math.abs(a-b)*(a>b?hillLevel(u+4,v):hillLevel(u,v+4));
};
// Keep CPU shading and GPU geometry aligned.
for(const tile of romanGroundTiles){
 for(const p of [tile.a,tile.b,tile.c,tile.d])p[1]=romanElevation(p[0],p[2]);
 tile.flat=[tile.a,tile.b,tile.c,tile.d].every(p=>p[1]===0);
}
function romRoad19(x,z){
 const r=Math.abs(x),rough=.30*Math.sin(x*1.27+z*.87)+.19*Math.sin(z*1.42-x*1.39);
 const strip=(d,i,o)=>1-smooth19(i,o,Math.abs(d)+rough);
 const cityClip=(1-smooth19(61,70,r))*smooth19(-66,-58,z)*(1-smooth19(58,66,z));
 const city=Math.max(strip(Math.min(...[-48,-14,0,48].map(a=>Math.abs(x-a))),2.1,4),strip(Math.min(...[-35,12,42].map(a=>Math.abs(z-a))),2.15,4.15))*cityClip;
 const palatin=strip(x+46,.9,2.8)*smooth19(13,20,z)*(1-smooth19(57,64,z));
 const south=strip(z+62,1.55,3.8)*(1-smooth19(60,70,r));
 const exitSouth=strip(x-48,1.35,3.5)*smooth19(-78,-72,z)*(1-smooth19(-56,-50,z));
 const harbour=strip(z-62,1.45,3.7)*(1-smooth19(62,72,r));
 const bridge=strip(r-40,2.05,3.95)*smooth19(59,65,z)*(1-smooth19(157,169,z));
 const connector=strip(r-(48-8*smooth19(42,62,z)),1.5,3.8)*smooth19(39,47,z)*(1-smooth19(65,72,z));
 const far=z<96?0:(1-smooth19(155,169,z))*(1-smooth19(61,72,r))*Math.max(strip(Math.min(...[102,122,142].map(a=>Math.abs(z-a))),1.45,3.75),strip(Math.min(r,Math.abs(r-40)),1.6,3.65));
 const forum=(1-smooth19(6.7,10,Math.abs(x+14)+rough))*(1-smooth19(3,7.6,Math.abs(z-12)+rough))*.93;
 return [Math.max(city,palatin,south,exitSouth,harbour,bridge,connector,far,forum),Math.max(forum,city*(.33+.67*(1-smooth19(22,59,r)))*(1-smooth19(41,63,Math.abs(z))),harbour*.61,bridge*.62,connector*.56,far*.62)];
}
function romGroundColor19(x,z){
 const n=.5+.23*Math.sin(x*.066+z*.083)+.16*Math.cos(z*.125-x*.11),road=romRoad19(x,z);
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 let c=mix([100,117,64],[158,161,92],n);
 const field=Math.max(smooth19(8,14,x)*(1-smooth19(32,37,x))*smooth19(44,49,z)*(1-smooth19(65,70,z)),smooth19(-62,-57,x)*(1-smooth19(-34,-29,x))*smooth19(-62,-57,z)*(1-smooth19(-39,-35,z)));
 c=mix(c,[163,143,84],field*.73);c=mix(c,[158,130,94],road[0]);c=mix(c,[117,109,93],road[1]*.70);
 const t=1+.035*Math.sin(x*5.7+z*2.6);
 return '#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v*t))).toString(16).padStart(2,'0')).join('');
}
romanGroundOverlook=function(){
 for(const {u,v,road,a,b,c,d,flat,color} of romanGroundTiles){
  const dx=u-px,dz=v-pz,squared=dx*dx+dz*dz;
  if(squared>romView**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-11)continue;
  // Kalkriese is a distinct learning landscape with its own marshes and track layout.
  const k=v<-72&&u>-48&&u<84;
  surfaceMaterial=k?(kWet(u,v)?8:road?1:5):23;
  const col=k?color:gpu?'#98956e':romGroundColor19(u,v);
  if(!gpu&&!k&&squared<34**2&&(romRoad19(u,v)[0]>.04||[a,b,c,d].some(p=>romRoad19(p[0],p[2])[0]>.03))){
   const n=4;
   const point=(s,t)=>a.map((_,j)=>a[j]*(1-Math.max(s,t))+c[j]*Math.min(s,t)+Math.abs(s-t)*(s>t?b[j]:d[j]));
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const P=point(i/n,j/n),Q=point((i+1)/n,j/n),R=point((i+1)/n,(j+1)/n),S=point(i/n,(j+1)/n),m=point((i+.5)/n,(j+.5)/n);
    poly([P,Q,R,S],romGroundColor19(m[0],m[2]),2);
   }
  }else if(flat)poly([a,b,c,d],col,2);
  else{poly([a,b,c],col,2);poly([a,c,d],col,2);}
 }
 surfaceMaterial=0;
};
const romanPlasters19=['#e3ceaa','#cba786','#e9d8bd','#c28e6c','#dbc092','#d1b498','#bc8b72'];
const romanBases19=['#9d5a41','#a86b45','#b68558','#925c49','#a77552'];
const romanRoofs19=['#ab563a','#9d4937','#b56a48','#a75b42','#b87952'];
function romanHome19(x,z,w,d,h,i,kind='home'){
 const dist=Math.hypot(x-px,z-pz);if(dist>102)return;
 const old=romanRelief;romanRelief=false;
 try{
  const y=hillY(x,z),front=i%2===0?1:-1;
  const ground=Math.min(...[-1,1].flatMap(a=>[-1,1].map(b=>hillY(x+a*w*.5,z+b*d*.5))));
  const c=romanPlasters19[i%romanPlasters19.length],base=romanBases19[i%romanBases19.length],roof=romanRoofs19[i%romanRoofs19.length];
  const b=(X,Y,Z,W,H,D,C)=>box(x+X,y+Y,z+Z,W,H,D,C);
  const F=(X,Y,Z)=>[x+X,y+Y,z+Z];
  // Level masonry footing keeps façades upright even on hill slopes.
  surfaceMaterial=19;
  b(0,ground-y-.12,0,w+.12,Math.max(.35,y-ground+.35),d+.12,'#b19b7c');
  surfaceMaterial=24;b(0,0,0,w,h,d,c);
  surfaceMaterial=24;b(0,.01,0,w+.045,.68+(i%3)*.10,d+.045,base);
  surfaceMaterial=19;b(0,.70,0,w+.10,.12,d+.10,'#c7af86');
  const rise=Math.min(1.7,.77+d*.135+(i%3)*.10);
  const wide=w/2+.18,deep=d/2+.19;
  surfaceMaterial=24;
  for(const s of [-1,1])poly([F(s*w/2,h,-d/2),F(s*w/2,h,d/2),F(s*w/2,h+rise,0)],c);
  if(kind==='villa'||i%5!==3){
   surfaceMaterial=25;
   for(const s of [-1,1]){
    poly([F(-wide,h,s*deep),F(wide,h,s*deep),F(wide,h+rise,0),F(-wide,h+rise,0)],shade(roof,s===1?1.03:.94));
    surfaceMaterial=0;
    b(0,h-.09,s*deep,w+.37,.12,.12,'#85533c');
    surfaceMaterial=25;
   }
   b(0,h+rise-.03,0,w+.33,.15,.23,shade(roof,1.10));
  }else{
   surfaceMaterial=19;b(0,h,0,w+.20,.15,d+.20,'#b19473');
   surfaceMaterial=24;for(const s of [-1,1]){b(s*w*.48,h+.15,0,.19,.52,d+.14,shade(c,.90));b(0,h+.15,s*d*.48,w,.52,.19,shade(c,.90))}
  }
  if(dist>67)return;
  // Recessed doors, individual shop shutters, lintels and varied window spacing.
  for(const s of [-1,1]){
   const zz=s*(d/2+.023);
   const main=s===front,shops=main&&kind!=='villa'&&(i%4===0||kind==='insula');
   const doors=shops?[-w*.27,w*.27]:[0];
   for(const u of doors){
    const dw=shops?Math.min(1.55,w*.32):Math.min(1.30,w*.31);
    surfaceMaterial=0;b(u,.09,zz,dw,2.04,.074,'#473930');
    surfaceMaterial=12;b(u,.16,zz+s*.045,dw*.88,1.78,.07,shops?'#78583d':'#594331');
    if(shops&&dist<37){
     b(u,1.23,zz+s*.10,dw*.83,.13,.15,'#ae8556');
     for(let j=0;j<4;j++)b(u-dw*.34+j*dw*.225,.16,zz+s*.10,.033,1.75,.045,'#4e392c');
    }
    surfaceMaterial=24;b(u,2.13,zz+s*.06,dw+.23,.19,.21,'#dfcba2');
    for(const a of [-1,1])b(u+a*(dw/2+.05),.07,zz+s*.06,.135,2.07,.15,'#d7c09a');
    b(u,.015,zz+s*.14,dw+.31,.09,.25,'#bda889');
   }
   if(!shops)for(const u of [-w*.30,w*.30]){
    surfaceMaterial=0;b(u,.99,zz,.63,.69,.07,'#4d4438');
    surfaceMaterial=24;b(u,.89,zz+s*.05,.87,.10,.18,'#d3bb94');
    b(u,1.68,zz+s*.045,.80,.095,.13,'#cdb68e');for(const t of [-1,1])b(u+t*.36,.99,zz+s*.045,.095,.69,.13,'#d6c29d');
    if(i%3===0&&dist<44){surfaceMaterial=12;for(const t of [-1,1])b(u+t*.30,1.00,zz+s*.055,.23,.70,.08,'#736d4b')}
   }
   const stories=h>=7?3:h>=4.5?2:1,step=(h-2.27)/Math.max(1,stories-1);
   for(let row=1;row<stories;row++){
    const level=2.45+(row-1)*step,ww=.57+(i%3)*.10,hh=Math.min(1.05,Math.max(.68,h-level-.44));
    if(level+hh>h-.17)continue;
    surfaceMaterial=24;b(0,level-.24,0,w+.11,.12,d+.11,shade(c,.88));
    const cols=w>6.7?[-.33,0,.33]:[-.27,.27];
    for(const a of cols){
     const u=a*w;
     surfaceMaterial=0;b(u,level,zz,ww,hh,.066,'#493f35');
     surfaceMaterial=24;b(u,level-.095,zz+s*.065,ww+.20,.115,.21,'#d9c19a');
     if(dist<45){b(u,level+hh,zz+s*.05,ww+.15,.09,.13,'#d6c19a');for(const t of [-1,1])b(u+t*(ww*.5+.03),level,zz+s*.05,.075,hh,.12,'#ccb58d');}
     if(dist<45){
      surfaceMaterial=12;
      if((i+row)%3!==0)for(const t of [-1,1])b(u+t*(ww*.50+.13),level,zz+s*.08,.22,hh,.074,(i%3===0?'#697256':'#856045'));
      else for(const t of [-1,1])b(u+t*.14,level,zz+s*.045,.035,hh,.045,'#978265');
     }
    }
   }
   if(main&&kind==='insula'&&h>6.8&&i%2===0&&dist<55){
    surfaceMaterial=12;const third=w*.66,balZ=zz+s*.34;
    b(0,2.30,balZ,third,.16,.68,'#78563a');
    b(0,3.16,zz+s*.67,third,.095,.075,'#8d6b46');
    for(let k=0;k<8;k++)b((k/7-.5)*third,2.47,zz+s*.67,.065,.69,.065,'#76583c');
    for(const t of [-1,1])b(t*third*.38,2.05,zz+s*.22,.12,.25,.40,'#8d6545');
   }
   if(main&&dist<46&&(i%3===0||kind==='villa')){
    // A compact canvas-covered shop front / loggia, no large collision extension.
    surfaceMaterial=0;
    const aw=shops?w*.91:Math.min(w*.55,3.1),z0=zz+s*.02,z1=zz+s*.74;
    for(let k=0;k<8;k++)poly([F(-aw/2+k*aw/8,2.37,z0),F(-aw/2+(k+1)*aw/8,2.37,z0),F(-aw/2+(k+1)*aw/8,2.20,z1),F(-aw/2+k*aw/8,2.20,z1)],k%2?'#b47746':'#e0c290');
   }
  }
  for(const s of [-1,1]){
   const xx=s*(w/2+.022);
   for(let lev=1.15;lev<h-.62;lev+=2.05)for(const a of [-.25,.25]){
    surfaceMaterial=0;b(xx,lev,a*d,.07,.69,.62,'#584b3d');
    surfaceMaterial=19;b(xx+s*.065,lev-.09,a*d,.17,.10,.80,'#cdb68e');
   }
  }
  if(dist<35&&kind==='villa'){
   surfaceMaterial=19;for(const u of [-w*.38,w*.38])b(u,.08,front*(d/2+.14),.16,2.02,.16,'#d7c59f');
  }
 }finally{surfaceMaterial=0;romanRelief=old}
}
// Distinct residential blocks and port warehouses, with unchanged collision footprints.
romanArchitecture=function(){
 for(const [i,x] of [-23,-5,4].entries())romanHome19(x,23,5,5,8,7+i,'insula');
 for(const x of [-20,-8])for(const z of [8,11]){
  surfaceMaterial=19;box(x,0,z,.90,.30,.90,'#bba98b');surfaceMaterial=24;box(x,.30,z,.48,3.40,.48,'#e4d6b7');
  surfaceMaterial=19;box(x,3.70,z,.85,.25,.85,'#d0bfa1');
 }
 surfaceMaterial=0;
};
riverHouse=(x,z,w,d,h,i)=>romanHome19(x,z,w,d,h,i+21,i===20?'store':'home');
romanExpansion=function(){
 drawAqueduct49();drawColosseumExterior();drawThermae();drawLimes49();
 for(const [i,[x,z,w,d,h]] of romanTown.entries())romanHome19(x,z,w,d,h,i+3);
 surfaceMaterial=0;
 for(let i=0;i<3;i++)horseVolume(localFrame(-9+i*.49,33+(i%2)*.38,0,1),0,.53,0,.24,.50,.23,'#a97955');
 box(5,0,36,.37,1.93,.36,'#c6b297');
};
const originalRomanStation19=romanStation;
romanStation=function(site){
 if(site.n==='Stadtviertel'){romanHome19(site.x,site.z,6.2,4.5,5.7,4,'insula');return}
 if(site.n==='Villa rustica'){romanHome19(site.x,site.z,6.2,4.5,2.75,2,'villa');return}
 // Original monuments, frontier station and Gaulish settlement preserved.
 const old=surfaceMaterial;
 surfaceMaterial=site.n==='Übungsplatz'?12:19;
 try{originalRomanStation19(site)}finally{surfaceMaterial=old}
};
// Remove the duplicated façade decals on the old plain boxes; keep planters.
romanStreetDetails=function(){
 for(const [x,z] of [[-5,8],[6,9],[7,16],[-10,22],[10,32]]){
  if(Math.hypot(x-px,z-pz)>48)continue;
  surfaceMaterial=19;box(x,.02,z,1.43,.20,.85,'#a19883');box(x,.20,z,1.19,.25,.67,'#b5a68d');surfaceMaterial=0;
  for(let i=0;i<4;i++){const u=x-.42+i*.27;jewel(u,.51,z+.05,.19,.26,.23,i%2?'#77844f':'#899663');if(i%2===0)jewel(u,.74,z+.12,.057,.085,.057,'#bd9461')}
 }
};
// Scattered Mediterranean grasses, stones and low shrubs in graded shoulders.
// Plants are cosmetic only and never block the routes or cover stations.
const oldRomanTree19=romanTree;
romanTree=function(plant,far){
 const {x,z,style,scale:k}=plant,dist=Math.hypot(x-px,z-pz);
 if(far||dist>(quality===4?37:27)||quality===1||style===1)return oldRomanTree19(plant,far);
 const y=romanElevation(x,z)-hillY(x,z),pine=style===0;
 const col=pine?'#4c6542':style===2?'#7b8858':'#65794b';
 const height=(pine?3.5:2.40)*k,seed=x*.37+z*.55;
 // Irregular taper and forked branch silhouettes below the foliage.
 surfaceMaterial=12;
 const topX=x+.15*k*Math.sin(seed),topZ=z+.12*k*Math.cos(seed);
 const ring=(X,Y,Z,r,j)=>[X+Math.cos(j*Math.PI/3)*r,Y,Z+Math.sin(j*Math.PI/3)*r];
 for(let j=0;j<6;j++)poly([ring(x,y,z,.17*k,j),ring(x,y,z,.17*k,j+1),ring(topX,y+height,topZ,.077*k,j+1),ring(topX,y+height,topZ,.077*k,j)],'#6a5942');
 for(const a of [0,2.1,4.2]){
  const X=topX+Math.cos(a+seed)*.72*k,Z=topZ+Math.sin(a+seed)*.72*k;
  poly([[topX-.085*k,y+height*.62,topZ],[topX+.085*k,y+height*.62,topZ],[X+.05*k,y+height+.34*k,Z],[X-.05*k,y+height+.34*k,Z]],'#705f48');
 }
 surfaceMaterial=0;
 const r=(pine?1.32:.98)*k,cy=y+height+.46*k;
 jewel(topX,cy+.18*k,topZ,r*(pine?1.20:1),pine?.64*k:.91*k,r,col,seed);
 for(let j=0;j<3;j++){
  const a=seed+j*2.094;
  jewel(topX+Math.cos(a)*r*.69,cy+.17*k*Math.sin(j+seed),topZ+Math.sin(a)*r*.66,r*.77,(pine?.60:.75)*k,r*.71,shade(col,.94+.15*(j/2)),a);
 }
 surfaceMaterial=0;
};
const oldRomanNature19=romanNature;
const romHash19=(x,z,k=0)=>{const t=Math.sin(x*127.1+z*311.7+k*79.7)*43758.5453;return t-Math.floor(t)};
function romClear19(x,z,margin){
 if(z>69&&z<97||z<-69||Math.abs(x)>100||z>163)return false;
 if(romanSites.some(s=>Math.hypot(s.x-x,s.z-z)<(s.n==='Kolosseum'||s.n==='Circus Maximus'||s.n==='Gallisches Dorf'?18:5.7)))return false;
 if([...romanTown,...riverBlocks,...[-23,-5,4].map(a=>[a,23,5,5]),[29,111,10,6]].some(([a,b,w,d])=>Math.abs(x-a)<w/2+margin&&Math.abs(z-b)<d/2+margin))return false;
 if(Math.abs(x+55.5)<3&&z<-28||Math.abs(z-23)<3.8&&x>-27&&x<8)return false;
 return true;
}
let lastRomPlants19='',romPlants19=[];
romanNature=function(){
 oldRomanNature19();
 const step=quality===4?1.5:1.75,q=quality,r=q===1?16:q===2?23:q===4?35:28;
 const ax=Math.floor(px/step),az=Math.floor(pz/step),key=ax+'/'+az+'/'+q;
 if(key!==lastRomPlants19){
  romPlants19=[];lastRomPlants19=key;
  const range=Math.ceil(r/step)+1;
  for(let i=ax-range;i<=ax+range;i++)for(let j=az-range;j<=az+range;j++){
   const u=romHash19(i,j),v=romHash19(i,j,1),x=(i+u)*step,z=(j+v)*step;
   const road=romRoad19(x,z)[0];
   if(road>.58+.20*u||!romClear19(x,z,.58)||romHash19(i,j,2)<.18)continue;
   romPlants19.push({x,z,u,v,road});
  }
 }
 for(const {x,z,u,v,road} of romPlants19){
  const dx=x-px,dz=z-pz;if(dx*dx+dz*dz>r*r||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-2)continue;
  const y=romanElevation(x,z)-hillY(x,z),h=(.12+.32*v)*(1-road*.8),m=q===1?2:3+(u>.45?2:0)+(q===4?2:0);
  surfaceMaterial=0;
  for(let j=0;j<m;j++){
   const a=x+(j-m/2)*.087,b=z+.11*Math.sin(j*3.2+u),lean=.04*Math.sin(sceneTime*1.7+j+x*.5);
   poly([[a-.027,y+.012,b],[a+.044,y+.012,b+.015],[a+lean+.055*Math.cos(j),y+h*(.8+.28*Math.sin(j*4)),b+.12]],['#747f40','#a1a05a','#647742','#92964c'][(j+Math.floor(u*4))%4],1);
  }
  if(v>.965&&road<.25&&q>1)jewel(x,y+.13,z,.28,.16,.25,u>.5?'#99927a':'#77775c');
  if(u>.985&&road<.16&&q>1)jewel(x,y+.25,z,.49,.33,.41,'#767f4c');
 }
 surfaceMaterial=0;
};
