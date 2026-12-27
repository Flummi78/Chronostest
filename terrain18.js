// CHRONOS 5.5.18 - terrain module; independent from city architecture and lesson data.
// Used by both the GPU surface material and the Canvas2D fallback.
const smooth18=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const south18=t=>.45*smooth18(74,80,t)+.45*smooth18(80,87,t)+1.35*smooth18(87,96,t)+.60*smooth18(96,106,t);
const side18=(r,s)=>-5+(s<0?(-.45*smooth18(60,67,r)-1.35*smooth18(67,77,r)-1.4*smooth18(77,87,r)-.6*smooth18(87,98,r)):
 (.35*smooth18(60,67,r)+1.35*smooth18(67,76,r)+1.5*smooth18(76,88,r)-.1*smooth18(88,98,r)));
function roadCoverage18(x,z){
 const r=Math.abs(x),s=-z;
 const axis=Math.abs(x-(z>33?(-.18*smooth18(38.5,45.7,z)-.25*Math.sin(z*.18)*smooth18(45,63,z)):south18(s)));
 const w=2.4-.5*smooth18(47,116,Math.abs(z));
 const rough=.32*Math.sin(x*1.75+z*.66)+.22*Math.sin(z*1.31-x*1.17);
 const main=(1-smooth18(w-.7,w+1.65,axis+rough))*(1-smooth18(105,124,s))*(1-smooth18(76,92,z));
 const side=(1-smooth18(1.45,3.8,Math.abs(z-side18(r,x))+rough))*(1-smooth18(95,116,r));
 const cross=(1-smooth18(1.15,3.25,Math.abs(z-36-.35*Math.sin(x*.13))+rough))*(1-smooth18(36,96,r))*.75;
 return Math.max(main,side,cross);
}
function ruralColor18(x,z){
 const mix=(A,B,t)=>A.map((v,i)=>v+(B[i]-v)*t);
 const variation=.5+.24*Math.sin(x*.075+z*.083)+.16*Math.cos(z*.112-x*.061);
 let c=mix([110,128,77],[151,158,92],variation);
 const field=Math.max(smooth18(-85,-80,x)*(1-smooth18(-38,-33,x))*smooth18(44,49,z)*(1-smooth18(82,87,z)),
 smooth18(76,81,x)*(1-smooth18(111,116,x))*smooth18(-40,-35,z)*(1-smooth18(-19,-15,z)));
 c=mix(c,[153,140,94],field*.87);
 const wear=roadCoverage18(x,z);
 c=mix(c,[135,110,79],wear);
 c=mix(c,[140,120,77],(1-smooth18(4,6.4,Math.abs(z-stream556(x))))*(1-wear*.84)*.86);
 const light=1+.025*Math.sin(x*7.2-z*4.5);
 return '#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v*light))).toString(16).padStart(2,'0')).join('');
}
function terrainFade18(run,p){
 const start=run.id===1?1.6:run.id===0?4:5;
 const end=run.id===0?2.5:run.id===1?6.6:run.id===2?14:13;
 return smooth18(0,start,p.t)*(1-smooth18(run.total-end,run.total,p.t));
}
function ground18(){
 for(let i=Math.floor((px-154)/32);i<=Math.floor((px+154)/32);i++)for(const {u,v,town,road,river,corners,flat,color} of strips556.get(i)||[]){
  const dx=u-px,dz=v-pz,squared=dx*dx+dz*dz;
  if(squared>153**2||dx*projectedCamera.sy+dz*projectedCamera.cy < -projectedCamera.d-11)continue;
  const unpaved=town&&(!road||!paved14(u,v));
  const gate=town&&((Math.abs(u)<8&&(v>8||v<-60))||(Math.abs(u)>46&&Math.abs(v+5)<8));
  surfaceMaterial=river?8:!town?20:unpaved?(gate?22:15):gate?21:17;
  const c=town?(unpaved?(road?'#856546':'#765a42'):'#918477'):gpu?'#8a8b60':ruralColor18(u,v);
  // Canvas fallback: increase nearby terrain resolution only along the shoulders.
  if(!gpu&&!town&&!river&&squared<32**2&&(roadCoverage18(u,v)>.04||corners.some(p=>roadCoverage18(p[0],p[2])>.06))){
   const [a,b,d,e]=corners,n=4;
   const interp=(s,t)=>a.map((_,k)=>(a[k]*(1-s)+b[k]*s)*(1-t)+(e[k]*(1-s)+d[k]*s)*t);
   for(let j=0;j<n;j++)for(let k=0;k<n;k++){
    const P=interp(j/n,k/n),Q=interp((j+1)/n,k/n),R=interp((j+1)/n,(k+1)/n),S=interp(j/n,(k+1)/n);
    const mid=interp((j+.5)/n,(k+.5)/n);
    poly([P,Q,R,S],ruralColor18(mid[0],mid[2]),2);
   }
  }else if(flat)poly(corners,c,2);
  else {poly(corners.slice(0,3),c,2);poly([corners[0],corners[2],corners[3]],c,2);}
 }
 surfaceMaterial=0;
 river556();
 for(let z=23.5;z<=32.5;z+=.52)box(0,0,z,5.6,.12,.48,'#8e7357');
 for(const k of [-1,1]){
  box(k*2.83,.77,28,.15,.13,9.3,'#72553d');
  for(const z of [23.65,26.5,29.3,32.4])box(k*2.83,0,z,.21,.9,.20,'#745a43');
 }
}
function approaches18(){
 const alpha=(c,f)=>c+Math.round(255*Math.max(0,Math.min(1,f))).toString(16).padStart(2,'0');
 for(const run of trackRuns17){
  const {samples,id}=run;
  const point=(p,offset,height)=>[p.x+p.uz*offset,medievalElevation(p.x,p.z)+height,p.z-p.ux*offset];
  const fade=p=>terrainFade18(run,p);
  for(let i=1;i<samples.length;i++){
   const p=samples[i-1],q=samples[i],dist=Math.hypot(p.x-px,p.z-pz);
   if(dist>57||dist>13&&(p.x-px)*projectedCamera.sy+(p.z-pz)*projectedCamera.cy< -projectedCamera.d-5)continue;
   const f=(fade(p)+fade(q))*.5;
   if(f<.015)continue;
   surfaceMaterial=0;
   // GPU tracks are part of the ground shader. Canvas has translucent feathered bands.
   if(!gpu){
    const strip=(a,b,h,c)=>poly([point(p,a(p),h),point(p,b(p),h),point(q,b(q),h),point(q,a(q),h)],c,1);
    const edge=(t,k)=>k*(2.45+.22*Math.sin(t.t*1.3+id))*Math.sqrt(fade(t));
    strip(t=>edge(t,-1)*1.2,t=>edge(t,1)*1.2,.005,alpha('#846c50',f*.18));
    strip(t=>edge(t,-1)*.84,t=>edge(t,1)*.84,.008,alpha('#856448',f*.32));
    for(const d of [-1,1]){
     const center=t=>d*(.88+.055*Math.sin(t.t*.91+id))+.06*Math.sin(t.t*1.85+id);
     const width=t=>(.24+.055*Math.sin(t.t*1.9+d))*(.4+.6*fade(t));
     strip(t=>center(t)-width(t)*1.65,t=>center(t)+width(t)*1.65,.017,alpha('#795b40',f*.32));
     strip(t=>center(t)-width(t),t=>center(t)+width(t),.020,alpha('#644935',f*.49));
     strip(t=>center(t)-width(t)*.43,t=>center(t)+width(t)*.43,.023,alpha('#493827',f*.39));
    }
   }
   if(dist<24&&f>.10&&i%3===0)for(const dir of [-1,1]){
    const [a,y,b]=point(p,dir*(1.62+.3*Math.sin(i*6.4+id)),.035);
    poly([[a-.07,y,b-.05],[a+.08,y+.013,b-.04],[a+.11,y,b+.045],[a-.02,y,b+.09]],alpha(i%2?'#a49374':'#71634f',f*.8),1);
   }
   if(dist<18+quality*4&&i%2===0&&f>.08)for(const side of [-1,1]){
    const shift=side*.29+.08*Math.sin(i*2.7+side),zoff=side*.22,angle=.08*Math.sin(i*1.3+side);
    const H=(u,v,h)=>point({...p,x:p.x+p.ux*(zoff+v),z:p.z+p.uz*(zoff+v)},shift+u,h);
    const n=quality===1?5:8;
    for(let k=0;k<n;k++){
     const a=.23+k*(Math.PI*1.73/n)+angle,b=.23+(k+1)*(Math.PI*1.73/n)+angle;
     poly([H(.108*Math.cos(a),.145*Math.sin(a),.034),H(.108*Math.cos(b),.145*Math.sin(b),.034),H(.061*Math.cos(b),.087*Math.sin(b),.034),H(.061*Math.cos(a),.087*Math.sin(a),.034)],alpha('#4c3826',f*.76),1);
    }
    if(quality>1)poly([H(-.055,-.075,.035),H(.075,-.07,.035),H(.055,.058,.035),H(-.045,.065,.035)],alpha('#725235',f*.48),1);
   }
  }
 }
 surfaceMaterial=0;
}

function meadow18(city){
 const q=quality,range=[0,17,23,29,35][q],step=q===1?3:q===4?1.7:2;
 let budget=[0,55,115,190,275][q];
 const ax=Math.floor(px/step),az=Math.floor(pz/step),radius=Math.ceil(range/step)+1;
 const key=[city,q,ax,az].join('/');
 if(tileKey557!==key){
 tileKey557=key;tiles557=[];
 for(let a=ax-radius;a<=ax+radius;a++)for(let b=az-radius;b<=az+radius;b++){
 const seed=Math.sin(a*53.17+b*79.65)*16571,u=seed-Math.floor(seed),v=Math.abs(seed*7%1);
 const x=step*(a+u),z=step*(b+v),dx=x-px,dz=z-pz;
 if(dx*dx+dz*dz>(range+step*2)**2)continue;
 if(city){
 if(Math.abs(x-32)<5||weimarRoadZs.some(k=>Math.abs(k-z)<4.2)||weimarRoadXs.some(k=>Math.abs(k-x)<4.3)||[76,112,152].some(k=>Math.abs(x-k)<4.6)||!safeTree(x,z))continue;
 }else if(Math.abs(x)<medievalWallsAt.halfWidth+1&&z<21&&z>medievalWallsAt.south-2||roadCoverage18(x,z)>.68+.14*u||Math.abs(z-stream556(x))<4.2||Math.abs(x)<10&&z>47&&z<64||x>16&&x<38&&z>37&&z<56||medievalHouses.some(([a,b,w,d])=>Math.abs(x-a)<w/2&&Math.abs(z-b)<d/2))continue;
 tiles557.push({x,z,u,v});
 }
 }
 const visible=[];
 for(const plant of tiles557){
 const dx=plant.x-px,dz=plant.z-pz,d2=dx*dx+dz*dz;
 if(d2<=range*range && (d2<36||dx*projectedCamera.sy+dz*projectedCamera.cy>=-projectedCamera.d-1)){
 plant.d2=d2;visible.push(plant)
 }}
 visible.sort((a,b)=>a.d2-b.d2);
 for(const {x,z,u,v} of visible.slice(0,budget)){
 const y=city?weimarElevation(x,z):medievalElevation(x,z),h=(.13+.33*v)*(city?1:1-.77*roadCoverage18(x,z)),lean=wind556(x,z),m=q===1?2:q===2?4:q===4?9:7;
 for(let j=0;j<m;j++){
 const r=x+.15*(j-m/2),w=.132/q,k=z+.18*Math.sin(j*5);
 poly([[r-w,y-.025,k],[r+w,y-.025,k+.055],[r+lean+.067*(j-m/2),y+h*(1+.3*Math.cos(j)),k+.05]],['#638042','#8fa349','#50713d','#a0ac55'][(j+Math.floor(u*4))%4])
 }
 if(v>.94&&q>1)jewel(x+lean,y+.28,z,.45,.39,.45,'#557640')
 }
}

// Install only the medieval terrain functions, leaving all lessons and world systems intact.
buildMedievalGround=ground18;
drawApproaches17=approaches18;
// Keep the muddy-shoe effect aligned with visible, still-worn portions of the tracks.
trackWet17=function(x,z){
 const p=trackInfo17(x,z);
 if(!p||p.distance>2.25||terrainFade18(trackRuns17[p.id],p)<.22)return false;
 return Math.abs(Math.abs(p.side)-.86)<.35||p.distance<.62&&Math.sin(p.t*.72+p.id)>.25;
};
meadow556=meadow18;
// The older switchWorld labels were fixed text, independent from asset version.
const hudVersion18=document.querySelector('#hud b');
if(hudVersion18){
 const refresh18=()=>{const t=hudVersion18.textContent;if(typeof t==='string'&&/5\.5\.1[56789]/.test(t))hudVersion18.textContent=t.replace(/5\.5\.1[56789]/g,'5.5.21')};
 refresh18();
 if(typeof MutationObserver!=='undefined')new MutationObserver(refresh18).observe(hudVersion18,{childList:true,characterData:true,subtree:true});
}
