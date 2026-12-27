'use strict';

const bearCorner={x:-18.5,z:19.2,k:.75};
const hallCeilingHeight=11.9;
const hallBraziers=[[-8.3,-10.7],[8.3,-10.7],[-8.3,10.7],[8.3,10.7]];
const hallPlanters=[[-5.7,-9.6],[5.7,-9.6],[-5.7,9.6],[5.7,9.6],[-13.2,0],[13.2,0]];
const hallMotionReduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function hallTime(){
  return hallMotionReduced?0:sceneTime%3600;
}
function hallPass(x,z){
  return Math.hypot(x-bearCorner.x,z-bearCorner.z)>.72&&Math.hypot(x,z)>3.05&&
    !hallBraziers.some(([u,v])=>Math.hypot(x-u,z-v)<1.02)&&
    !hallPlanters.some(([u,v])=>Math.hypot(x-u,z-v)<1.02)&&
    !hallRewardDisplays().some(({x:u,z:v,progress,won,item})=>
      (won && (Math.hypot(x-u,z-v)<.85 || Math.hypot(x-item.x,z-item.z)<.95)) ||
      (progress && Math.abs(x-u)<1.24 && Math.abs(z-(v+(v<0?1.27:-1.27)))<.60));
}
function hallRing(x,z,y,inner,outer,color,steps=32){
  for(let i=0;i<steps;i++){
    const a=2*Math.PI*i/steps,b=2*Math.PI*(i+1)/steps;
    const p=(angle,r)=>[x+Math.cos(angle)*r,y,z+Math.sin(angle)*r];
    poly([p(a,inner),p(a,outer),p(b,outer),p(b,inner)],color,y<.07?.8:undefined);
  }
}
function portalMist(portal,P){
  const open=portal.kind==='world-return'||portalIsOpen(portal);
  const c=open?portal.color:'#727a82';
  const base=shade(c,open?.49:.30);
  const half=y=>y<=4.4?1.67:Math.sqrt(Math.max(0,1.67**2-(y-4.4)**2));
  function portalSilhouette(depth){
    const points=[P(-1.67,.42,depth),P(1.67,.42,depth)];
    for(let i=0;i<=18;i++){
      const a=i*Math.PI/18;points.push(P(1.67*Math.cos(a),4.4+1.67*Math.sin(a),depth));
    }
    return points;
  }
  const depth=gpu?undefined:project(...P(0,3.1,0))[2];
  surfaceMaterial=open?6:7;
  poly(portalSilhouette(-.012),base,0,depth);
  surfaceMaterial=0;
  const time=hallTime();
  if(!gpu){
    // Curved overlapping translucent ribbons are the Canvas renderer's mist.
    for(let part=0;part<13;part++){
      const t=(part*.473+time*(open?.44:.15))%5.4;
      const y=.44+t,h=.22+(part%4)*.06;
      const fade=Math.sin(Math.PI*t/5.4);
      const alpha=Math.round(Math.max(0,fade)*(open?116:54)).toString(16).padStart(2,'0');
      for(let j=0;j<6;j++){
        const a=j/3-1,b=(j+1)/3-1;
        const q=(u,top)=>{const v=Math.min(6.035,y+top+.10*Math.sin(u*3.1+part*.73-time*.9));return P(u*half(v)*.94,v,.02+part*.001);};
        poly([q(a,0),q(b,0),q(b,h),q(a,h)],c+alpha,0,depth-.024-part*.001);
      }
    }
  }
  if(open){
    const sparks=gpu ? [8,16,24,34][graphicsProfiles[quality].tier] : 16;
    for(let j=0;j<sparks;j++){
      const v=(j*5.36/sparks+time*(.34+(j%3)*.07))%5.36;
      const y=.49+v,u=Math.sin(j*2.39+time*.68)*half(y)*.75;
      const r=.017+(j%4)*.008;
      const alpha=Math.round(Math.sin(Math.PI*v/5.36)*175).toString(16).padStart(2,'0');
      poly([P(u-r,y,.10),P(u,y-r*1.6,.10),P(u+r,y,.10),P(u,y+r*1.7,.10)],'#fff0d2'+alpha,0,depth===undefined?undefined:depth-.06);
    }
    for(let j=0;j<5;j++){
      const distance=.64+j*.29,v=2.12+distance;
      const alpha=Math.round((1-j/5)*(41+7*Math.sin(time*1.7+j*.65))).toString(16).padStart(2,'0');
      poly([P(-1.64,.017,distance),P(1.64,.017,distance),P(1.50,.017,v),P(-1.50,.017,v)],c+alpha,.7);
    }
  }
}
function instituteTime(){return hall&&introActive&&currentIntro==='hall'&&!hallMotionReduced}
function instituteScene(){
 const z=pz;
 const open=travelEase((z+38)/10)*travelEase((-z-12)/7);
 surfaceMaterial=0;
 for(let a of [-1,1]){
  const X=a*(1.54+open*3.23);
  box(X,0,-23,3.07,6.6,.38,'#1a3945');
  for(let i=0;i<5;i++)box(X,.24+i*1.25,-23.25,2.95,1.14,.11,'#385566');
  box(X-a*1.42,.08,-23.35,.105,6.35,.15,'#72faff');
 }
 box(0,6.55,-23,6.1,5.45,1.04,'#3b454e');
 if(z>-21.8)return;
 for(let i=-5;i<5;i++)for(let j=0;j<7;j++){
  const x=i*10,b=-24-j*10;
  poly([[x,-.12,b],[x+10,-.12,b],[x+10,-.12,b-10],[x,-.12,b-10]],(i+j)%2?'#344d41':'#3e5b4c')
 }
 for(let a of [-1,1]){
  box(a*14,0,-22.9,21.8,12.4,1.4,'#293943');
  box(a*20.2,0,-23.5,6.5,15,4,'#344650');
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){
   let x=a*(4.4+i*2.35),f=i<6?-23.74:-25.55;
   box(x,1.25+j*3.53,f,2.12,2.16,.19,(i+j*3)%5===0?'#facd83':'#3d808a');
   box(x,1.24+j*3.53,f-.13,.11,2.2,.11,'#1c3038');
   box(x,1.16+j*3.53,f-.15,2.38,.14,.18,'#8e9da2')
  }
  for(const x of [3.3,9.95,16.3,23.5]){
   box(a*x,0,-25.9,.55,13,.62,'#435863');box(a*x,.5,-26.23,.09,11.8,.05,'#89f5fc')
  }
  box(a*3.75,0,-24.86,1.22,8.35,3.12,'#293644');
  box(a*3.2,.1,-26.48,.13,7.56,.12,'#edc980');
  for(let i=0;i<55;i++){
   const x=a*(7+((i*17.73)%32)),v=-29-((i*7.37)%55),h=4+3.1*Math.abs(Math.sin(i*17+a));
   if(v<z-4||Math.hypot(x,v-z)>59)continue;
   box(x,-.18,v,.48,h,.49,'#42362e');
   for(let j=0;j<3;j++)jewel(x+.65*Math.sin(i+j*3),h+j*1.15,v,2.5-j*.56,2.5,2.7-j*.6,['#204541','#286052','#447359'][j]);
   jewel(x*.9,.4,v+.6,1.4,.85,1.25,'#537549')
  }
  for(let j=0;j<10;j++){
   let v=-28-j*4.6;
   box(a*3.4,0,v,.26,.81,.26,'#1e2b30');box(a*3.4,.78,v,.28,.18,.28,'#ffe8af');
   box(a*3.12,.01,v,.065,.035,4.6,'#89e3de')
  }
 }
 for(let j=0;j<27;j++)box(0,-.17,-24-j*2,6.2,.17,1.98,j%2?'#525f64':'#58636b');
 box(0,7.7,-25.38,9,1.61,2.87,'#1a2e3c');box(0,7.65,-26.85,9,.09,.13,'#edc980');
 ink(0,8.48,-26.86,'CHRONOS',6.9,1.01,-1,36);
 box(0,11.92,-20,36,.57,9,'#51616c');
 jewel(0,12.17,-15,6.9,5.1,6.9,'#467186');
 for(let i=0;i<3;i++){box(13+i*1.2,12,-20,.12,6-i,.12,'#bccdd1');jewel(13+i*1.2,18-i,-20,.15,.15,.15,'#ff8157')}
}
function instituteFly(elapsed){
 const seconds=elapsed*.001,pass=Math.min(1,seconds/12.8);
 const f=1-(1-pass)**1.55,turn=Math.max(0,seconds-12.8)*.076;
 px=8.5*Math.sin(turn);pz=-68+59.5*f+8.5*(1-Math.cos(turn));
 yaw=-turn;cameraDistance=0;cameraPitch=.19-.155*travelEase(pass*1.9)+.084*travelEase((pass-.65)/.35);
 instituteEye=3.12+9.4*(1-travelEase(pass*1.9))+.46*Math.sin(turn*1.6);
 const title=document.getElementById('chronosEmblem');
 title.style.opacity=String(Math.max(0,Math.min(1,seconds*2.5,(5.6-seconds)/1.7)));
 introStory.style.opacity=String(Math.min(1,Math.max(0,(seconds-1.6)/1.3)));
}
let instituteEye=3.12;
function instituteIntro(on){
 let title=document.getElementById('chronosEmblem');
 if(!title){
  title=document.createElement('div');title.id='chronosEmblem';title.setAttribute('aria-hidden','true');
  title.style.cssText='position:absolute;top:8%;width:100%;text-align:center;pointer-events:none;color:#ffe4a3;filter:drop-shadow(0 3px 5px #06141c);font:bold min(12vw,16vh) Georgia,serif;letter-spacing:.085em;line-height:1.04';
  const band='<svg viewBox="0 0 760 52" style="width:min(80vw,100vh);display:block;margin:auto" fill="none" stroke="#f6ce80" stroke-width="2"><path d="M12 38H306Q336 38 344 19Q330 11 324 25Q329 32 334 24M72 31H300L317 20M748 38H454Q424 38 416 19Q430 11 436 25Q431 32 426 24M688 31H460L443 20M380 2L403 26L380 50L357 26Z"/><circle cx="380" cy="26" r="13"/><path fill="#fff2b0" d="M380 9L384 22L397 26L384 30L380 43L376 30L363 26L376 22Z"/></svg>';
  title.innerHTML=band+'CHRONOS'+band.replace('display:block','transform:scaleY(-1);display:block');intro.append(title)
 }
 title.hidden=!on;introStory.style.opacity='1';introStory.style.transition='opacity .22s';
 if(on){introContinue.textContent='Weiter zur Halle';if(!weimarClassMode)introTitle.textContent='Die Halle der Zeit';if(!weimarClassMode)introStory.textContent='Tief im Wald verbirgt sich ein Forschungszentrum. Elf Forschende haben hier eine Zeitmaschine entdeckt. Hinter jedem Portal wartet eine andere Epoche. Welche Spuren wirst du finden?'}
}

function hallVault19(){
  const R=22.5,base=9.43,rise=4.72,n=quality===1?16:quality===4?30:24;
  const ribs=[-22.50,-18,-11,0,11,18,22.50];
  // Longitude along the hall, angular coordinate across the elliptical vault.
  const P=(a,z,offset=0)=>[(R-offset)*Math.cos(a),base+(rise-offset)*Math.sin(a),z];
  const face=(a,b,z0,z1,offset,color,mat=26)=>{
    surfaceMaterial=mat;poly([P(a,z0,offset),P(b,z0,offset),P(b,z1,offset),P(a,z1,offset)],color,0);
  };
  const bevel=(a,b,z0,z1,a0,b0,z2,z3,off0,off1,color,mat=26)=>{
    surfaceMaterial=mat;const A=P(a,z0,off0),B=P(b,z0,off0),C=P(b,z1,off0),D=P(a,z1,off0),
     E=P(a0,z2,off1),F=P(b0,z2,off1),G=P(b0,z3,off1),H=P(a0,z3,off1);
    poly([A,B,F,E],color);poly([B,C,G,F],shade(color,.94));poly([C,D,H,G],shade(color,.90));poly([D,A,E,H],shade(color,1.04));
  };
  // An unbroken masonry backing prevents minute cracks at the curved coffer joins.
  for(let i=0;i<n;i++)face(i*Math.PI/n,(i+1)*Math.PI/n,-22.62,22.62,-.34,'#79756f');
  // Each bay is subdivided into panels with bevelled frames and a recessed stone centre.
  for(let bay=0;bay<ribs.length-1;bay++){
    const left=ribs[bay]+.25,right=ribs[bay+1]-.25,rows=Math.max(1,Math.round((right-left)/2.6));
    for(let i=0;i<n;i++){
      const a=i*Math.PI/n,b=(i+1)*Math.PI/n;
      for(let j=0;j<rows;j++){
        const z0=left+(right-left)*j/rows,z1=left+(right-left)*(j+1)/rows;
        const tint=shade('#8d877f',.96+.065*Math.sin(i*9.3+j*5.2+bay*2.7));
        const da=(b-a)*.105,dz=Math.min(.21,(z1-z0)*.11);
        // No holes even in low detail: solid edges and continuous inner panels.
        face(a,b,z0,z0+dz,.04,'#a29786');face(a,b,z1-dz,z1,.04,'#a29786');
        face(a,a+da,z0+dz,z1-dz,.04,'#a09a8e');face(b-da,b,z0+dz,z1-dz,.04,'#a09a8e');
        const aa=a+da,bb=b-da,ll=z0+dz,rr=z1-dz;
        const innerA=aa+(b-a)*.075,innerB=bb-(b-a)*.075;
        bevel(aa,bb,ll,rr,innerA,innerB,ll+.115,rr-.115,.04,-.20,'#b1a594');
        face(innerA,innerB,ll+.115,rr-.115,-.20,tint);
        if(quality>1&&i>1&&i<n-2&&(i+j+bay)%3===0){
          // Small carved rosette/stone boss set into selected coffers.
          const c=(a+b)*.5,v=(z0+z1)*.5;
          const radius=Math.min(.22,(R*Math.sin(c)+rise*Math.abs(Math.cos(c)))*(b-a)*.135);
          const t=radius/Math.max(3,Math.hypot(R*Math.sin(c),rise*Math.cos(c)));
          surfaceMaterial=26;
          for(let petal=0;petal<8;petal++){
            const l=petal*Math.PI/4,m=l+Math.PI/8,h=l+Math.PI/4;
            poly([P(c,v,-.13),P(c+t*Math.cos(l),v+radius*Math.sin(l),-.155),P(c+t*1.23*Math.cos(m),v+radius*1.23*Math.sin(m),-.08),P(c+t*Math.cos(h),v+radius*Math.sin(h),-.155)],petal%2?'#b8a78d':'#aa9b85');
          }
        }
      }
    }
  }
  // Transverse load-bearing ribs spring precisely from the existing pier capitals.
  for(const z of ribs){
    const steps=quality===1?20:quality===4?48:32;
    for(let j=0;j<steps;j++){
      const a=j*Math.PI/steps,b=(j+1)*Math.PI/steps;
      const t=shade('#ac9e89',.94+.08*Math.abs(Math.sin(j*5.7+z)));
      surfaceMaterial=26;
      poly([P(a,z-.25,0),P(b,z-.25,0),P(b,z+.25,0),P(a,z+.25,0)],'#898073');
      for(const sign of [-1,1]){
        poly([P(a,z+sign*.25,0),P(b,z+sign*.25,0),P(b,z+sign*.30,.23),P(a,z+sign*.30,.23)],t);
        poly([P(a,z+sign*.30,.23),P(b,z+sign*.30,.23),P(b,z+sign*.18,.42),P(a,z+sign*.18,.42)],'#b9aa93');
        poly([P(a,z+sign*.18,.42),P(b,z+sign*.18,.42),P(b,z+sign*.13,.54),P(a,z+sign*.13,.54)],'#938373');
      }
      poly([P(a,z-.13,.54),P(b,z-.13,.54),P(b,z+.13,.54),P(a,z+.13,.54)],t);
      if(quality>1){
        // Narrow warm-metal inlay between the stone profiles, not an emissive stripe.
        surfaceMaterial=10;poly([P(a,z-.018,.547),P(b,z-.018,.547),P(b,z+.018,.547),P(a,z+.018,.547)],'#b69b6b');
      }
    }
    surfaceMaterial=26;
    // A real keystone caps the top of every transverse arch.
    const a=Math.PI/2-.022,b=Math.PI/2+.022;
    poly([P(a,z-.22,.56),P(b,z-.22,.56),P(b,z+.22,.56),P(a,z+.22,.56)],'#b6a48b');
  }
  // Continuous spring-line cornice and stone infill behind the end arches.
  surfaceMaterial=26;
  for(const side of [-1,1]){
    box(side*22.08,9.12,0,.62,.22,44.9,'#b0a090');
    box(side*21.85,9.34,0,.37,.16,44.9,'#8e8276');
    box(side*22.0,9.52,0,.61,.20,44.9,'#b8aa96');
    for(let j=0;j<n;j++){
      const a=j*Math.PI/n,b=(j+1)*Math.PI/n,A=P(a,side*22.62,0),B=P(b,side*22.62,0);
      if(Math.max(A[1],B[1])>11.8)poly([[A[0],Math.min(A[1],11.8),A[2]],[B[0],Math.min(B[1],11.8),B[2]],B,A],'#8c867e');
    }
  }
  // Solid carved crown boss, integrated into the central transverse rib.
  surfaceMaterial=26;box(0,13.43,0,.37,.45,.37,'#b09f85');
  surfaceMaterial=10;hallRing(0,0,13.42,.12,.27,'#b19b77',quality===1?12:20);
  surfaceMaterial=0;
}

function hallArchitecture(){
  surfaceMaterial=9;
  for(let x=-24;x<24;x+=2)for(let z=-24;z<24;z+=2){
    const axis=Math.abs(x+1)<2.1||Math.abs(z+1)<2.1;
    const near=Math.hypot(x+1,z+1);
    const color=axis?'#727984':near<9?'#9b8e79':'#766d65';
    poly([[x,0,z],[x+2,0,z],[x+2,0,z+2],[x,0,z+2]],shade(color,.89+.12*Math.abs(Math.sin(x*5.61+z*2))),2);
  }
  surfaceMaterial=1;
  for(const side of [-1,1]){
    for(let i=-21;i<=21;i+=3){
      const tint=i%2?'#625f61':'#57555b';
      box(side*23,0,i,.85,11.9,3,tint);
      if(side===-1&&i===0&&instituteTime())continue;
      box(i,0,side*23,3,11.9,.85,tint);
      box(side*22.48,.10,i,.27,.54,3.01,'#8e8175');
      box(i,.10,side*22.48,3.01,.54,.27,'#8e8175');
      box(side*22.49,8.35,i,.23,.26,3.02,'#8b7b6f');
      box(i,8.35,side*22.49,3.02,.26,.23,'#8b7b6f');
    }
    for(const z of [-18,-11,0,11,18]){
      const x=side*20.8;
      box(x,0,z,1.90,.32,1.90,'#584c44');
      box(x,.32,z,1.56,.31,1.56,'#b1a08a');
      box(x,.63,z,1.05,8.3,1.05,'#a09787');
      box(x,8.89,z,1.44,.39,1.44,'#afa08b');
      box(x,9.22,z,1.72,.28,1.72,'#716052');
    }
  }
  // Continuous vaulted ceiling with recessed coffers, moulded masonry ribs and
  // a shallow central crown. Constructed geometry, rather than a flat dark lid.
  hallVault19();
  surfaceMaterial=10;
  for(const r of [3.4,4.0,6.45,7.0]) hallRing(0,0,.019,r,r+.10,r===6.45?'#ab9274':'#c6a557');
  for(const side of [-1,1]) for(const o of [-2.08,2.08]){
    poly([[o-.035,.021,side*7],[o+.035,.021,side*7],[o+.035,.021,side*21],[o-.035,.021,side*21]],'#b59b68',.72);
    poly([[side*7,.021,o-.035],[side*7,.021,o+.035],[side*21,.021,o+.035],[side*21,.021,o-.035]],'#b59b68',.72);
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,p=(r,t)=>[r*Math.cos(t),.024,r*Math.sin(t)];
    poly([p(2.16,a),p(4.23,a-.14),p(i%2?5.40:6.25,a),p(4.23,a+.14)],i%2?'#b08963':'#d0ac68',.71);
  }
  surfaceMaterial=0;
  portals.forEach(portal);
}
function hallBrazier(x,z,seed){
  const t=hallTime(),wax=.86+.14*Math.sin(t*7+seed);
  box(x,0,z,1.16,.22,1.16,'#544d4b');
  box(x,.22,z,.79,.43,.79,'#857365');
  box(x,.64,z,.32,.61,.32,'#67584f');
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,b=(i+1)*Math.PI/5;
    const p=(v,y,r)=>[x+Math.cos(v)*r,y,z+Math.sin(v)*r];
    poly([p(a,1.14,.28),p(b,1.14,.28),p(b,1.54,.59),p(a,1.54,.59)],shade('#9b754f',.73+(i%4)*.13));
    poly([[x,1.51,z],p(a,1.55,.55),p(b,1.55,.55)],'#422d2b');
  }
  surfaceMaterial=10;
  hallRing(x,z,1.56,.48,.60,'#bea17a',14);
  surfaceMaterial=0;
  hearthFlames(x,1.56,z,1.08,seed,t);
  for(let j=0;j<3;j++){
    const a=Math.round((21-j*5)*wax).toString(16).padStart(2,'0');
    hallRing(x,z,.031,.10+j*.53,.73+j*.54,'#ffc075'+a,16);
  }
}
function hallGreenery(x,z,phase){
  box(x,0,z,1.44,.18,1.44,'#565659');
  box(x,.18,z,1.22,.53,1.22,'#476364');
  box(x,.70,z,1.36,.13,1.36,'#a98e62');
  box(x,.83,z,1.10,.046,1.10,'#4e4b38');
  for(let i=0;i<11;i++){
    const a=i*2.399+phase,dx=Math.cos(a),dz=Math.sin(a);
    const slope=.11*Math.sin(hallTime()*1.05+i*.88),height=.51+(i%4)*.21;
    const start=[x,.86,z],mid=[x+dx*.42,1.10+height*.56,z+dz*.42];
    const tip=[x+dx*(.82+slope),1.01+height,z+dz*(.82+slope)];
    const left=[mid[0]-dz*.14,mid[1]-.06,mid[2]+dx*.14];
    const right=[mid[0]+dz*.14,mid[1]-.045,mid[2]-dx*.14];
    poly([start,left,tip,mid],i%2?'#64855e':'#58794f');
    poly([start,mid,tip,right],i%2?'#3f674e':'#77956b');
    if(i===2||i===6||i===9)jewel(tip[0],tip[1]+.045,tip[2],.067,.079,.063,'#bf9c73');
  }
}
function hallCenterpiece(){
  hallRing(0,0,.10,2.20,2.65,'#827971');
  hallRing(0,0,.35,1.97,2.19,'#b29b7a');
  hallRing(0,0,.45,1.96,2.29,'#c4ab80');
  for(let i=0;i<28;i++){
    const a=2*Math.PI*i/28,b=2*Math.PI*(i+1)/28,p=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r];
    poly([p(a,2.20,0),p(b,2.20,0),p(b,2.29,.44),p(a,2.29,.44)],shade('#827367',.79+(i%4)*.095));
    surfaceMaterial=8;
    poly([[0,.35,0],p(a,1.96,.35),p(b,1.96,.35)],'#4a777b');
    surfaceMaterial=0;
  }
  box(0,.35,0,1,.28,1,'#968471');
  box(0,.63,0,.65,.76,.65,'#8e7962');
  box(0,1.38,0,1.04,.17,1.04,'#c3a679');
  const t=hallTime();
  jewel(0,2.23+.085*Math.sin(t*.92),0,.57,.67,.57,'#7fa7a7',t*.34);
  hallRing(0,0,1.99,.86,.92,'#c5a367',24);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4+t*.38;
    const r=.99+.17*Math.sin(i+ t*.96);
    jewel(Math.cos(a)*r,2.15+.32*Math.sin(a+t*.81),Math.sin(a)*r,.055,.072,.054,'#ffe2aa');
  }
  for(let j=0;j<4;j++){
    const r=.28+(t*.31+j*.42)%1.57;
    hallRing(0,0,.367,r,r+.027,'#b1d5cd68',24);
  }
}
function drawPortalHall(){
  hallArchitecture();if(instituteTime())instituteScene();
  hallCenterpiece();
  sewingBear();
  hallBraziers.forEach(([x,z],i)=>hallBrazier(x,z,i*1.6));
  hallPlanters.forEach(([x,z],i)=>hallGreenery(x,z,i*.67));
  drawHallRewards();
}

const hallCollection = {
  stone: {name:'Mammut-Figur', x:-3.1, z:-4.8, color:'#8a5e46'},
  egypt:{name:'Goldene Pyramide',x:6.7,z:-3.3,color:'#e6ab41'},rome: {name:'Römische Öllampe', x:3.1, z:-4.8, color:'#b96e4d'},
  medieval: {name:'Burgmodell', x:5.2, z:-5.5, color:'#9c9790'},
  weimar: {name:'Weimarer Druckerpresse', x:-5.2, z:-5.5, color:'#79543e'}
};

function hallRewardProgress(){
  return {egypt:egyptDone.size,stone:stoneDone.size, rome:romanDone.size, medieval:medievalDone.size, weimar:weimarDone.size};
}

function hallRewardPortalPosition(portal){
  const side=Math.abs(portal.x)>Math.abs(portal.z);
  const inward=side?-Math.sign(portal.x):-Math.sign(portal.z);
  return side ? [portal.x+1.55*inward,portal.z+4.4*inward]
              : [portal.x-4.4*inward,portal.z+1.55*inward];
}

function hallRewardDisplays(){
  const progress=hallRewardProgress();
  return Object.entries(hallCollection).map(([key,item])=>{
    const portal=portals.find(p=>p.n===eraTitles[key]);
    const [x,z]=hallRewardPortalPosition(portal);
    const claimed=hallRewardsClaimed.has(key);
    return {key,item,x,z,progress:claimed?progress[key]:0,won:claimed};
  });
}

function rewardPlinth(x,z,width,depth,top,accent){
  const slate='#253a40',gold='#e2b665';
  box(x,0,z,width,.12,depth,slate);
  box(x,.12,z,width-.06,.055,depth-.06,gold);
  box(x,.175,z,width-.19,top-.33,depth-.19,'#384b50');
  box(x,top-.155,z,width-.07,.055,depth-.07,gold);
  box(x,top-.10,z,width,.10,depth,'#273b3e');
  for(const side of [-1,1]){
    for(const dx of [-1,1])box(x+dx*(width/2-.117),.175,z+side*(depth/2-.088),.045,top-.33,.03,gold);
    box(x,top*.42,z+side*(depth/2-.085),.49,.18,.04,gold);
    jewel(x,top*.42+.09,z+side*(depth/2-.05),.09,.088,.05,accent);
  }
}

// Rings share a radial profile so the inside and lip of a vessel are visible.
function rewardVessel(x,z,profile,metal){
  const steps=quality===1?12:quality===4?32:20;
  for(let i=0;i<steps;i++){
    const a=2*Math.PI*i/steps,b=2*Math.PI*(i+1)/steps;
    const point=([y,r],angle)=>[x+r*Math.cos(angle),y,z+r*Math.sin(angle)];
    for(let j=1;j<profile.length;j++){
      const lo=profile[j-1],hi=profile[j];
      const shine=.91+.16*Math.cos(a*2+.6)+.12*Math.cos(a*5);
      poly([point(lo,a),point(lo,b),point(hi,b),point(hi,a)],shade(hi[2]||metal,shine));
    }
  }
}

function hallTrophy(x,z,accent){
  const gold='#dda444',light='#ffe499';
  rewardPlinth(x,z,1.35,1.35,.78,accent);
  surfaceMaterial=10;
  rewardVessel(x,z,[[.78,.40],[.84,.40],[.90,.26,light],[.97,.14],[1.13,.09],
    [1.18,.16,light],[1.23,.12],[1.30,.26],[1.43,.41],[1.67,.48],
    [1.81,.49],[1.86,.53,light],[1.91,.53],[1.91,.45,light],[1.77,.41,'#99642c'],
    [1.47,.31,'#af732b'],[1.39,0,'#805324']],gold);
  for(const side of [-1,1]){
    for(let i=0;i<13;i++){
      const a=i/12*Math.PI;
      jewel(x+side*(.4+.29*Math.sin(a)),1.6+.26*Math.cos(a)+.11*Math.sin(a),z,.065,.071,.061,i%4?gold:light);
    }
    jewel(x,1.61,z+side*.47,.157,.18,.054,light);
    jewel(x,1.61,z+side*.505,.103,.123,.052,accent);
    for(let i=1;i<=5;i++){
      const angle=i*.22;
      for(const sign of [-1,1]){
        jewel(x+sign*.47*Math.sin(angle),1.46+i*.043,z+side*.47*Math.cos(angle),.045,.068,.04,light);
      }
    }
  }
  surfaceMaterial=0;
}

function mammothKeepsake(x,z){
  const fur='#875238',cream='#ffebbf';
  for(const side of [-1,1]){
    for(const dz of [-.32,.31]){
      jewel(x+side*.246,1.25,z+dz,.163,.31,.16,fur);
      jewel(x+side*.246,1.062,z+dz,.163,.082,.16,'#50362a');
    }
    jewel(x+side*.35,1.72,z-.43,.143,.23,.17,'#5e3a2c');
  }
  jewel(x,1.61,z+.08,.496,.477,.68,fur);
  jewel(x,1.83,z-.16,.44,.338,.42,'#965c39');
  jewel(x,1.74,z-.48,.369,.40,.34,'#ab7049');
  for(const side of [-1,1]){
    for(let i=0;i<9;i++){
      const dz=(i-4)*.123;
      const edge=side*.45*Math.sqrt(1-dz*dz*1.9);
      jewel(x+edge,1.54+.05*Math.sin(i*3),z+dz+.08,.065,.20,.094,i%2?fur:'#a66840');
    }
    jewel(x+side*.222,1.803,z-.737,.054,.052,.044,'#201917');
    jewel(x+side*.21,1.82,z-.772,.015,.016,.012,cream);
    for(let i=0;i<=12;i++){
      const t=i/12,r=.056-.032*t;
      jewel(x+side*(.156+.157*Math.sin(t*2.35)),1.595-.21*Math.sin(t*Math.PI)+.116*t,z-.71-.33*t,r,r+.012,r+.01,cream);
    }
  }
  for(let i=0;i<12;i++){
    const t=i/11,r=.114-.053*t;
    jewel(x-.15*t*t,1.74-.55*Math.sin(t*1.96),z-.775-.21*t*t,r,r+.035,r,i%3?fur:'#996040');
  }
}

function hallKeepsake({key,item:{x,z,color}}){
  rewardPlinth(x,z,1.63,1.50,.99,color);
  if(key==='stone'){
    mammothKeepsake(x,z);
  }else if(key==='egypt'){nilPyramid(x,z,1.35,1.28,.99,'#f6be54')}else if(key==='rome'){
    rewardVessel(x,z,[[.99,.28],[1.08,.44],[1.22,.52],[1.34,.40],[1.37,.19,'#e6aa61'],[1.31,0,'#4e291e']],color);
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      jewel(x+.42*Math.cos(a),1.326,z+.42*Math.sin(a),.040,.033,.040,'#e9b55e');
    }
    for(let i=0;i<11;i++){
      const a=i*Math.PI/10;
      jewel(x,1.25+.22*Math.sin(a),z+.49+.16*Math.cos(a),.061,.06,.073,color);
    }
    jewel(x,1.12,z-.48,.18,.14,.31,color);
    hallRing(x,z,1.39,.15,.23,'#de9370',14);
    const flicker=hallTime()*4;
    jewel(x,1.44,z-.64,.106,.23+.035*Math.sin(flicker),.105,'#ff9942');
    jewel(x,1.41,z-.70,.067,.145,.076,'#fff5b3');
  }else if(key==='medieval'){
    box(x,.99,z,1.17,.40,.92,color);
    box(x,1.36,z+.13,.53,.49,.5,'#c7af91');
    for(let i=0;i<6;i++)box(x,1.85+i*.045,z+.13,.64-i*.096,.047,.61-i*.088,'#963d2f');
    box(x,2.1,z+.13,.024,.267,.024,'#e0b15f');
    poly([[x,2.36,z+.13],[x+.28,2.29,z+.13],[x,2.21,z+.13]],'#c3392e');
    for(const side of [-1,1]){
      box(x+side*.47,1.68,z-.39,.068,.161,.027,'#302d31');
      box(x+side*.47,1.835,z,.332,.055,.82,'#e8ceac');
      box(x+side*.177,1.0,z-.486,.063,.355,.043,'#cfb596');
    }
    box(x,1.05,z-.47,.25,.29,.03,'#4e4039');
    for(const dx of [-.47,.47]){
      box(x+dx,1.26,z,.29,.64,.77,color);
      for(const dz of [-.31,0,.31])box(x+dx,1.90,z+dz,.29,.14,.13,'#c5b7a3');
    }
  }else{
    for(const dx of [-.44,.44])box(x+dx,.99,z,.16,1.06,.48,color);
    box(x,1.03,z,.94,.13,.59,color);
    box(x,1.56,z,.69,.14,.52,color);
    box(x,1.71,z,.18,.34,.18,'#555151');
    box(x,2.01,z,1.05,.14,.51,color);
    box(x,2.21,z,.68,.10,.13,'#796650');
    box(x,1.19,z-.07,.60,.025,.42,'#eadcbd');
    for(let i=0;i<6;i++)box(x,1.217,z-.21+i*.046,.42-(i%3)*.06,.006,.014,'#382b26');
    for(let i=0;i<5;i++)box(x,1.74+i*.05,z,.211,.018,.209,'#c29962');
    for(const side of [-1,1]){
      for(const h of [1.14,1.85])box(x+side*.44,h,z,.19,.064,.514,'#b68b49');
      jewel(x+side*.36,2.256,z,.068,.072,.077,'#e7bd77');
      box(x+side*.32,1.44,z-.44,.043,.052,.45,'#4d3530');
    }
    box(x,1.43,z-.666,.74,.071,.07,'#bd8e56');
  }
}

function drawHallRewards(){
  for(const display of hallRewardDisplays()){
    const {x,z,item,progress,won}=display;
    if(progress){
      const pots=Math.min(9,progress);
      const shelfZ=z+(z<0?1.27:-1.27);
      box(x,0,shelfZ,2.13,.53,.80,'#655244');
      box(x,.53,shelfZ,2.23,.12,.87,'#a88a64');
      for(let i=0;i<pots;i++){
        const lx=x+(i%5-2)*.40, lz=shelfZ+(i<5?-.21:.21);
        box(lx,.65,lz,.25,.14,.25,'#906d59');
        for(let leaf=0;leaf<5;leaf++){
          const a=leaf*2.399+i, dx=Math.cos(a), dz=Math.sin(a);
          poly([[lx,.79,lz],[lx+dx*.06-dz*.045,.94,lz+dz*.06+dx*.045],
                [lx+dx*.14,1.03+(leaf%2)*.07,lz+dz*.14],
                [lx+dx*.06+dz*.045,.94,lz+dz*.06-dx*.045]],
               leaf%2?'#a1ae6d':'#789a67');
        }
        jewel(lx,1.09,lz,.062,.07,.062,item.color);
      }
    }
    if(won){
      hallTrophy(x,z,({egypt:'#ebaa38',stone:'#4fadaa',rome:'#ae3836',medieval:'#8465bb',weimar:'#4d8c62'})[display.key]);
      hallKeepsake(display);
    }
  }
}

function drawHallRewardLabels(){
  for(const {key,item,x,z,won} of hallRewardDisplays()){
    if(!won)continue;
    for(const [u,y,v,label] of [[x,2.34,z,'Pokal · '+eraTitles[key]],
                                [item.x,2.43,item.z,item.name]]){
      if(Math.hypot(u-px,v-pz)>16)continue;
      const [sx,sy,depth]=project(u,y,v);
      if(depth<1||sx<0||sx>W||sy<0||sy>H)continue;
      g.font='bold 14px system-ui';
      const width=g.measureText(label).width+14;
      g.fillStyle='#19261ff5';
      g.fillRect(sx-width/2,sy-16,width,23);
      g.textAlign='center';
      g.fillStyle='#f5d69c';
      g.fillText(label,sx,sy);
    }
  }
}
