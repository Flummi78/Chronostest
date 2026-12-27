'use strict';
// CHRONOS 5.5.21. Opt-in Ultra LOD and supersampling, without changing collision or gameplay.
graphicsProfiles[4]={tier:3,pixels:8400000,detail:1.25};
const resizeBefore21=resize,normalizeBefore21=normalizeGraphicsQuality;
normalizeGraphicsQuality=function(value){
 const n=Number(value);
 return [1,2,3,4].includes(n)?n:normalizeBefore21(value);
};
function ultraScale21(width,height,dpr,limit=4096,accelerated=true){
 const target=accelerated?Math.min(3.8,Math.max(1.7,dpr*1.38)):Math.min(3,dpr);
 return Math.max(.25,Math.min(target,Math.sqrt((accelerated?8400000:5200000)/(width*height)),limit/width,limit/height));
}
let ultraLimit21=4096;
try{
 if(gl){
  const dims=gl.getParameter(gl.MAX_VIEWPORT_DIMS);
  ultraLimit21=Math.min(4096,gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)||4096,dims?.[0]||4096,dims?.[1]||4096);
 }
}catch{}
resize=function(){
 if(quality!==4)return resizeBefore21();
 W=Math.max(1,C.clientWidth);H=Math.max(1,C.clientHeight);
 const d=ultraScale21(W,H,devicePixelRatio||1,ultraLimit21,!!gpu);
 C.width=Math.max(1,Math.floor(W*d));C.height=Math.max(1,Math.floor(H*d));
 g.setTransform(C.width/W,0,0,C.height/H,0,0);
 F=Math.min(W,H)*.95;
};
onresize=resize;
const setBefore21=setGraphicsQuality;
setGraphicsQuality=function(value){
 setBefore21(value);
 graphicsChoice.title=quality===4?(gpu?'Ultra: mehr Geometrie, Oberflächendetails und Supersampling. Benötigt mehr Leistung.':'Ultra: WebGL nicht verfügbar, reduzierte 2D-Grafik.'):'Grafikqualität';
 lastDraw=false;
};
try{
 // The old initializer intentionally mapped saved 4 to 3; restore the actual new mode now.
 if(Number(localStorage.getItem('chronos-graphics-quality'))===4)setGraphicsQuality(4);
}catch{}
gpuCanvas.addEventListener('webglcontextlost',()=>{if(quality===4)resize()});
gpuCanvas.addEventListener('webglcontextrestored',()=>{if(quality===4)resize()});

// Bounded screen-space LOD. More polygons only on visible, nearby objects; limits are reset per frame.
let ultraBoxBudget21=0,ultraRoundBudget21=0,ultraLinkBudget21=0,ultraShadowBudget21=0;
function resetUltraBudget21(){
 ultraBoxBudget21=10500;ultraRoundBudget21=10000;ultraLinkBudget21=6500;ultraShadowBudget21=120;
}
resetUltraBudget21();
const drawBefore21=draw;
draw=function(){if(quality===4)resetUltraBudget21();return drawBefore21()};
function ultraNear21(x,z,r,range){
 if(quality!==4||!gpu||previewFaces||!projectedCamera)return false;
 const a=x-px,b=z-pz,d2=a*a+b*b;
 if(d2>(range+r)**2)return false;
 const cam=projectedCamera,front=a*cam.sy+b*cam.cy+cam.d;
 if(front< -r-2)return false;
 return Math.abs(a*cam.cy-b*cam.sy)<Math.max(0,front)*W/(2*F)+r+3;
}
function ultraBox21(frame,x,y,z,w,h,d,c){
 const m=Math.min(w,h,d),r=Math.max(w,d)*.71;
 if(m<.075||Math.max(w,h,d)>7.8||m<=0||!/^#[0-9a-f]{6}$/i.test(c)||ultraBoxBudget21<26)return false;
 const p=frame(x,y+h/2,z),distance=Math.hypot(p[0]-px,p[2]-pz);
 if(!ultraNear21(p[0],p[2],r,m<.16?10:21)||m<.13&&distance>8)return false;
 const e=Math.min(.09,.075*m),a=w/2,b=d/2;
 // Eight-sided cross-section plus a small top bevel; dimensions stay inside the old bounding box.
 const ring=(Y,inset)=>[
 [-a+e,-b+inset],[a-e,-b+inset],[a-inset,-b+e],[a-inset,b-e],
 [a-e,b-inset],[-a+e,b-inset],[-a+inset,b-e],[-a+inset,-b+e]
 ].map(([u,v])=>frame(x+u,Y,z+v));
 const A=ring(y,0),B=ring(y+h-e,0),D=ring(y+h,e*.65);
 const side=[.77,.84,.91,.98,1,.86,.71,.71];
 for(let i=0;i<8;i++){
  const j=(i+1)%8;
  poly([A[i],A[j],B[j],B[i]],shade(c,side[i]));
  poly([B[i],B[j],D[j],D[i]],shade(c,side[i]*1.075));
 }
 poly(D,shade(c,1.12));ultraBoxBudget21-=26;return true;
}
const oldBox21=box,oldLocalBox21=localBox,identity21=(x,y,z)=>[x,y,z];
box=function(x,y,z,w,h,d,c){
 if(quality===4&&gpu&&ultraBox21(identity21,x,y,z,w,h,d,c))return;
 return oldBox21(x,y,z,w,h,d,c);
};
localBox=function(point,x,y,z,w,h,d,c){
 if(quality===4&&gpu&&ultraBox21(point,x,y,z,w,h,d,c))return;
 return oldLocalBox21(point,x,y,z,w,h,d,c);
};

// Smooth per-vertex normals for round objects, rather than a flat normal per polygon.
function ultraSmooth21(points,color,normals){
 if(!gpu||previewFaces||riftClip||romanRelief){poly(points,color);return}
 const target=rgba(color)[3]<.99?translucent:mesh,start=target.length;
 poly(points,color);
 if(target.length-start!==(points.length-2)*33)return;
 let offset=start;
 for(let i=1;i<points.length-1;i++)for(const n of [normals[0],normals[i],normals[i+1]]){
  const l=Math.hypot(...n)||1;
  for(let k=0;k<3;k++)target.data[offset+7+k]=n[k]/l;
  offset+=11;
 }
}
const jewelBefore21=jewel;
jewel=function(x,y,z,rx,ry,rz,c,turn=0){
 const r=Math.max(rx,ry,rz),distance=Math.hypot(x-px,z-pz);
 if(Math.min(rx,ry,rz)<.045||!ultraNear21(x,z,r,r<.16?10:24)||!/^#[0-9a-f]{6}$/i.test(c)||ultraRoundBudget21<80)return jewelBefore21(x,y,z,rx,ry,rz,c,turn);
 const n=distance<9&&r>.22?14:10;
 // Preserve the irregular silhouette of the existing jewel primitive.
 const rings=[[-.95,.25],[-.71,.61],[-.48,.88],[-.10,.99],[.25,1],[.55,.86],[.78,.65],[.94,.35],[1,0]];
 const vertex=(row,i)=>{const a=i*2*Math.PI/n+turn,[v,k]=rings[row];return [x+Math.cos(a)*rx*k,y+v*ry,z+Math.sin(a)*rz*k]};
 const normal=p=>[(p[0]-x)/(rx*rx),(p[1]-y)/(ry*ry),(p[2]-z)/(rz*rz)];
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){
  const p=[vertex(j,i),vertex(j,i+1),vertex(j+1,i+1),vertex(j+1,i)];
  if(j===rings.length-2)p.pop();
  const col=shade(c,.84+.15*(.5+.5*Math.cos((i+.5)*2*Math.PI/n-1))+.09*j/(rings.length-1));
  ultraSmooth21(p,col,p.map(normal));
 }
 ultraRoundBudget21-=n*14;
};
const volumeBefore21=horseVolume;
horseVolume=function(point,x,y,z,rx,ry,rz,color){
 const p=point(x,y,z),r=Math.max(rx,ry,rz);
 if(!ultraNear21(p[0],p[2],r,r<.16?12:25)||ultraLinkBudget21<100||Math.min(rx,ry,rz)<.022)return volumeBefore21(point,x,y,z,rx,ry,rz,color);
 const n=14,rows=7;
 const basis=[[x+1,y,z],[x,y+1,z],[x,y,z+1]].map(a=>point(...a).map((v,i)=>v-p[i]));
 function v(j,i){
  const a=j*Math.PI/rows-Math.PI/2,b=i*2*Math.PI/n;
  const l=[Math.cos(a)*Math.cos(b),Math.sin(a),Math.cos(a)*Math.sin(b)];
  const pt=point(x+l[0]*rx,y+l[1]*ry,z+l[2]*rz);
  const local=[l[0]/rx,l[1]/ry,l[2]/rz],normal=[0,1,2].map(k=>basis.reduce((t,a,i)=>t+a[k]*local[i],0));
  return {pt,normal};
 }
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  const V=[v(j,i),v(j,i+1),v(j+1,i+1),v(j+1,i)];
  if(j===0)V.shift();if(j===rows-1)V.pop();
  ultraSmooth21(V.map(a=>a.pt),shade(color,.86+.13*(j/rows)+.075*Math.cos(i*2*Math.PI/n)),V.map(a=>a.normal));
 }
 ultraLinkBudget21-=n*rows*2;
};
function ultraTube21(a,b,w,c,n){
 const axis=b.map((v,i)=>v-a[i]),len=Math.hypot(...axis),r=Math.hypot(axis[0],axis[2]);
 if(len<.0001)return;
 const side=r?[axis[2]/r,0,-axis[0]/r]:[1,0,0];
 const up=[axis[1]*side[2]-axis[2]*side[1],axis[2]*side[0]-axis[0]*side[2],axis[0]*side[1]-axis[1]*side[0]].map(v=>v/len);
 const N=i=>side.map((v,j)=>v*Math.cos(i*2*Math.PI/n)+up[j]*Math.sin(i*2*Math.PI/n));
 for(let i=0;i<n;i++){
  const u=N(i),v=N(i+1),p=[a,b].map(A=>[u,v].map(d=>A.map((t,j)=>t+d[j]*w*.5)));
  ultraSmooth21([p[0][0],p[0][1],p[1][1],p[1][0]],shade(c,.88+.14*Math.cos(i*2*Math.PI/n)),[u,v,v,u]);
 }
 ultraLinkBudget21-=n*2;
}
const linkBefore21=horseLink,nilLineBefore21=nilLine;
horseLink=function(point,a,b,w,c){
 if(quality!==4||!gpu||w<.024||ultraLinkBudget21<40||surfaceMaterial===12||surfaceMaterial===13)return linkBefore21(point,a,b,w,c);
 const A=point(...a),B=point(...b),X=(A[0]+B[0])/2,Z=(A[2]+B[2])/2;
 if(!ultraNear21(X,Z,Math.hypot(B[0]-A[0],B[2]-A[2])*.5,19))return linkBefore21(point,a,b,w,c);
 return ultraTube21(A,B,w,c,w>.09?10:8);
};
nilLine=function(a,b,w,c){
 if(quality!==4||!gpu||w<.025||ultraLinkBudget21<40||!ultraNear21((a[0]+b[0])/2,(a[2]+b[2])/2,Math.hypot(b[0]-a[0],b[2]-a[2])*.5,22))return nilLineBefore21(a,b,w,c);
 return ultraTube21(a,b,w,c,w>.12?14:10);
};
const ringBefore21=hallRing;
hallRing=function(x,z,y,inner,outer,c,steps=32){
 return ringBefore21(x,z,y,inner,outer,c,quality===4?Math.min(80,Math.ceil(steps*1.55)):steps);
};
const shadowBefore21=shadow;
shadow=function(x,z,w,d,dx=.7){
 if(quality!==4||!gpu||w>3.1||d>3.1||ultraShadowBudget21<=0||!ultraNear21(x,z,Math.max(w,d),23))return shadowBefore21(x,z,w,d,dx);
 const centerX=x+dx*.32,centerZ=z+.18;
 // Nested footprints soften contact shadows. Heights use the same terrain as the old shadow.
 for(const [scale,alpha] of [[1.14,'10'],[.82,'18'],[.49,'20']]){
  const pts=Array.from({length:14},(_,i)=>{
   const a=i*2*Math.PI/14,u=centerX+Math.cos(a)*(w*.52+dx*.35)*scale,v=centerZ+Math.sin(a)*(d*.52+.26)*scale;
   return [u,(romanRelief?terrain(u,v)-hillY(u,v):terrain(u,v))+.026,v];
  });
  poly(pts,'#30291e'+alpha,.5);
 }
 ultraShadowBudget21--;
};

// Hand-finished close views of frequently encountered props.
const barrelBefore21=barrel,benchBefore21=bench,lampBefore21=lamp,treeBefore21=tree;
barrel=function(x,z){
 if(!ultraNear21(x,z,.55,23)||ultraBoxBudget21<120)return barrelBefore21(x,z);
 shadow(x,z,.8,.8);
 const n=20,profile=[[.025,.30],[.10,.334],[.24,.375],[.46,.394],[.68,.375],[.83,.334],[.92,.30]];
 const p=(j,i,offset=0)=>{const a=i*2*Math.PI/n;return [x+Math.cos(a)*(profile[j][1]+offset),profile[j][0],z+Math.sin(a)*(profile[j][1]+offset)]};
 const old=surfaceMaterial;
 surfaceMaterial=12;
 for(let i=0;i<n;i++)for(let j=0;j<profile.length-1;j++){
  const c=shade('#8d6741',.88+.20*(.5+.5*Math.sin(i*3.13)));
  poly([p(j,i+.025),p(j,i+.975),p(j+1,i+.975),p(j+1,i+.025)],c);
  if(j===profile.length-2)poly([[x,.916,z],p(j+1,i),p(j+1,i+1)],shade('#a27a4d',.94+.08*Math.sin(i)));
 }
 surfaceMaterial=0;
 for(const [h,r] of [[.13,.345],[.74,.349]]){
  for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
   const P=(u,y,v)=>[x+Math.cos(u)*v,y,z+Math.sin(u)*v];
   poly([P(a,h,r),P(b,h,r),P(b,h+.07,r),P(a,h+.07,r)],'#504a40');
   poly([P(a,h+.066,r),P(b,h+.066,r),P(b,h+.073,r-.007),P(a,h+.073,r-.007)],'#89806d');
   if(i%5===0)jewel(...P(a,h+.028,r+.004),.015,.018,.015,'#9b9180');
  }
 }
 surfaceMaterial=12;for(const z0 of [-.13,0,.13])box(x,.92,z+z0,Math.sqrt(.30**2-z0**2)*1.90,.013,.012,'#684d33');
 surfaceMaterial=old;ultraBoxBudget21-=120;
};
bench=function(x,z){
 if(!ultraNear21(x,z,1.1,23)||ultraBoxBudget21<120)return benchBefore21(x,z);
 shadow(x,z,2,.8);
 const old=surfaceMaterial;
 surfaceMaterial=0;
 for(const side of [-1,1]){
  const X=x+side*.70;
  box(X,0,z-.21,.12,.65,.14,'#48433b');box(X,0,z+.21,.12,.65,.14,'#48433b');
  box(X,.35,z,.12,.10,.55,'#48433b');box(X,.57,z-.29,.095,.64,.105,'#48433b');
  box(X,.86,z-.03,.105,.07,.45,'#4d4942');
 }
 surfaceMaterial=12;
 for(let i=0;i<5;i++){
  const zz=z-.26+i*.13;box(x,.62,zz,1.90,.072,.118,shade('#98774d',.96+.06*Math.sin(i*2.7)));
  for(const a of [-.70,.70])box(x+a,.693,zz,.027,.008,.027,'#574d40');
 }
 for(let i=0;i<3;i++)box(x,.85+i*.16,z-.30,1.90,.134,.072,shade('#876a46',.98+.05*Math.sin(i)));
 surfaceMaterial=old;ultraBoxBudget21-=120;
};
lamp=function(x,z){
 if(!ultraNear21(x,z,.5,20)||ultraBoxBudget21<65)return lampBefore21(x,z);
 const old=surfaceMaterial;surfaceMaterial=0;
 const axis=localFrame(x,z,0,1);
 box(x,0,z,.32,.16,.32,'#4f534c');
 ultraTube21([x,.15,z],[x,2.88,z],.085,'#434940',12);
 ultraTube21([x,.15,z],[x,.64,z],.16,'#3f453e',12);
 box(x,2.86,z,.31,.16,.31,'#454940');
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2+Math.PI/4,b=a+Math.PI/2;
  const P=(ang,y,r)=>[x+Math.cos(ang)*r,y,z+Math.sin(ang)*r];
  poly([P(a,3.015,.18),P(b,3.015,.18),P(b,3.44,.24),P(a,3.44,.24)],shade('#e8d8ae',.86+.09*i));
  ultraTube21(P(a,3.015,.186),P(a,3.44,.245),.033,'#40463d',8);
  poly([P(a,3.44,.26),P(b,3.44,.26),[x,3.63,z]],'#4d5148');
 }
 box(x,3.41,z,.38,.048,.38,'#42473d');jewel(x,3.63,z,.06,.065,.06,'#5d6256');
 surfaceMaterial=old;ultraBoxBudget21-=65;
};
tree=function(x,z){
 if(!ultraNear21(x,z,2.0,25)||ultraRoundBudget21<300)return treeBefore21(x,z);
 if(inWeimar()&&!safeTree(x,z))return;
 const k=.85+.25*Math.sin(x*2+z),y=terrain(x,z),wind=wind556(x,z),seed=x*2+z;
 const old=surfaceMaterial;surfaceMaterial=12;
 const stem=(a,t,r)=>[x+wind*t+Math.cos(a)*r*k,y+2.86*k*t,z+Math.sin(a)*r*k];
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,b=a+Math.PI/5;
  poly([stem(a,0,.22),stem(b,0,.22),stem(b,1,.095),stem(a,1,.095)],shade('#796243',.85+.22*(i%3)/2));
 }
 for(let i=0;i<5;i++){
  const a=i*2.399+seed,dx=Math.cos(a)*.95*k,dz=Math.sin(a)*.95*k;
  ultraTube21([x,y+(1.54+.15*(i%3))*k,z],[x+wind+dx,y+(2.91+.22*Math.sin(i))*k,z+dz],.115*k,'#736044',8);
 }
 surfaceMaterial=36;
 // The old crown dimensions are retained, but broken up into smaller, irregular leaf masses.
 for(let i=0;i<7;i++){
  const a=i*2.399+seed,rad=i===0?0:(i<4?.73:.97)*k;
  const u=x+wind+Math.cos(a)*rad,v=z+Math.sin(a)*rad,h=y+(i===0?3.63:2.99+.39*Math.sin(i+seed))*k;
  const colors=['#5c8945','#739e51','#4e7e41','#759650','#618b42','#81a157','#557d45'];
  jewel(u,h,v,(i===0?.97:.76)*k,(i===0?1.12:.84)*k,.79*k,colors[i],a);
 }
 surfaceMaterial=old;
};
const basketBefore21=stoneBasket;
stoneBasket=function(x,y,z,k=1){
 if(!ultraNear21(x,z,k,15)||ultraLinkBudget21<200)return basketBefore21(x,y,z,k);
 const old=surfaceMaterial;surfaceMaterial=12;
 const n=24,rows=9;
 const P=(i,j,offset=0)=>{const a=i*2*Math.PI/n,r=(.27+.16*j/rows+offset)*k;return [x+r*Math.cos(a),y+(.075+.53*j/rows)*k,z+r*Math.sin(a)*.89]};
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  const a=P(i,j,.004*(i%2)),b=P(i+1,j),c=P(i+1,j+.90),d=P(i,j+.90);
  poly([a,b,c,d],(i+j)%3===0?'#b58142':(i+j)%2?'#d1a069':'#986237');
 }
 surfaceMaterial=0;
 poly(Array.from({length:n},(_,i)=>P(i,.12)),'#6b4529');
 for(let i=0;i<n;i++){
  poly([P(i,rows),P(i+1,rows),P(i+1,rows,-.037),P(i,rows,-.037)],'#e4b575');
  if(i%2===0)ultraTube21(P(i,0),P(i+.6,rows),.027*k,'#b98a4e',6);
 }
 const H=i=>[x-.41*k*Math.cos(i*Math.PI/14),y+(.59+.43*Math.sin(i*Math.PI/14))*k,z];
 for(let i=0;i<14;i++)ultraTube21(H(i),H(i+1),.061*k,i%2?'#d7aa69':'#b38750',8);
 surfaceMaterial=old;ultraLinkBudget21-=200;
};
const wheelBefore21=wagonWheel;
wagonWheel=function(point,x,z,travel,frontTurn){
 const P0=point(x,.48,z);
 if(!ultraNear21(P0[0],P0[2],.6,22)||ultraLinkBudget21<90)return wheelBefore21(point,x,z,travel,frontTurn);
 const old=surfaceMaterial,phase=travel/.48,n=32;
 const ring=(r,a,o)=>point(x+o*Math.cos(frontTurn)+r*Math.sin(a)*Math.sin(frontTurn),.48+r*Math.cos(a),z-o*Math.sin(frontTurn)+r*Math.sin(a)*Math.cos(frontTurn));
 surfaceMaterial=12;
 for(let i=0;i<n;i++){
  const a=phase+i*2*Math.PI/n,b=phase+(i+1)*2*Math.PI/n;
  for(const k of [-.052,.052])poly([ring(.467,a,k),ring(.467,b,k),ring(.405,b,k),ring(.405,a,k)],'#987446');
  surfaceMaterial=0;
  poly([ring(.48,a,-.057),ring(.48,b,-.057),ring(.48,b,.057),ring(.48,a,.057)],'#504c47');
  for(const k of [-.057,.057])poly([ring(.48,a,k),ring(.48,b,k),ring(.458,b,k),ring(.458,a,k)],'#64615a');
  surfaceMaterial=12;
 }
 for(let i=0;i<8;i++){
  const a=phase+i*Math.PI/4;ultraTube21(ring(.062,a,0),ring(.413,a,0),.036,'#a7804e',8);
 }
 surfaceMaterial=0;ultraTube21(ring(0,0,-.10),ring(0,0,.10),.17,'#806446',12);
 surfaceMaterial=old;ultraLinkBudget21-=90;
};

const fieldsBefore21=nilFields;
nilFields=function(t){
 if(quality!==4||!gpu)return fieldsBefore21(t);
 for(let [a,z0,depth,type] of [[1,-125,10,0],[1,-97,10,1],[1,-69,10,2],[-1,-116,13,1],[-1,-84,14,2],[1,-32,7,1],[1,-14,7,1],[1,12,8,2],[-1,-48,8,2],[1,-52,5,1],[-1,-15,5,1],[-1,30,3,2]]){
  if(Math.abs(z0-pz)>92)continue;const off=z0<-58?5.5:0;const pt=(i,k,y)=>[a*(off+18.4+i*.86+.48*Math.sin(k*3.6+z0)),y,z0+depth*k+.69*Math.sin(.41*i+z0)+.34*Math.cos(i*.9)];
  for(let i=0;i<19;i++){
   const patch=(u,v,y,col)=>poly([pt(i,u,y),pt(i+1,u,y),pt(i+1,v,y),pt(i,v,y)],col);
   patch(-1,1,.028,[['#439d9f','#429a98'],['#664126','#855335'],['#c59031','#e5ad46']][type][i%2]);
   for(let k of [-1,1])patch(k,k*1.045,.055,'#b38248');
   if(Math.abs(z0-pz)>42)continue;
   for(let j=0;j<depth*2;j++){
    const [x,,z]=pt(i+.5,(j+.46)/depth-1,0);
    if(!type){if(j%3===0)poly([[x-.43,.038,z],[x+.43,.038,z],[x+.2,.038,z+.09+.069*Math.sin(t+i+j)]],'#99d6bf');continue}
    const h=(type===1?.37:1.04)+.09*Math.sin(j*39+i),u=x+.18*Math.sin(t*1.44+z+x*.28);
    if(Math.hypot(px-x,pz-z)<20){
      if(type===1){
        for(let l=0;l<5;l++){
          const a=l*2.4+i*.29,dx=Math.cos(a),dz=Math.sin(a),len=h*(.74+.28*Math.sin(l+i));
          const root=[x,.034,z],mid=[x+dx*.17+.03*Math.sin(t+i),len*.74,z+dz*.17],end=[x+dx*.31,len*.90,z+dz*.31];
          const w=.055,col=['#628c32','#89ab39','#9cbe47','#719e39','#acd052'][l];
          poly([root,[mid[0]-dz*w,mid[1],mid[2]+dx*w],[mid[0]+dz*w,mid[1],mid[2]-dx*w]],col);
          poly([[mid[0]-dz*w,mid[1],mid[2]+dx*w],end,[mid[0]+dz*w,mid[1],mid[2]-dx*w]],shade(col,1.07));
        }
      }else{
        for(let l=-1;l<=1;l++){
          const a=x+l*.10,b=z+l*.07,top=u+l*.13,hh=h+.08*Math.sin(l+i);
          poly([[a-.017,.034,b],[a+.017,.034,b],[top+.018,hh,b+.03],[top-.018,hh,b+.03]],'#c49b42');
          for(let k=0;k<3;k++){
            const Y=hh-.06-k*.065;
            poly([[top,Y,b+.03],[top-.07,Y+.057,b+.04],[top,Y+.09,b+.03]],'#e4b64d');
            poly([[top,Y,b+.03],[top+.07,Y+.057,b+.04],[top,Y+.09,b+.03]],'#f1d17a');
          }
        }
      }
      continue;
    }
    poly([[x-.42,.034,z],[x+.42,.034,z],[u+.33,h,z],[u,h-.21,z],[u-.3,h+.05,z]],type===1?'#8fba42':i%3?'#ffd966':'#edb738');
    if(Math.hypot(px-x,pz-z)<14)for(let k of [-1,1])poly([[x,.032,z],[x+.1,.032,z+.09],[u+k*.53,h+.09,z+.31*k]],type===1?'#b4d45a':'#ffe99a')
   }
  }
  if(type)for(let i=0;i<3;i++)nilPerson(a*(off+20+i*4),z0+Math.sin(i)*2,2,i,t)
 }
 nilLift(t)
};
