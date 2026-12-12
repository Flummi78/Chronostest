'use strict';

const hallCeilingHeight=11.9;
const hallBraziers=[[-8.3,-10.7],[8.3,-10.7],[-8.3,10.7],[8.3,10.7]];
const hallPlanters=[[-5.7,-9.6],[5.7,-9.6],[-5.7,9.6],[5.7,9.6],[-13.2,0],[13.2,0]];
const hallMotionReduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function hallTime(){
  return hallMotionReduced?0:sceneTime%3600;
}
function hallPass(x,z){
  return Math.hypot(x-1.45,z+2.83)>.88&&Math.hypot(x,z)>3.05&&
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
  const open=portal.kind==='world-return'||['Die Steinzeit','Römisches Reich','Mittelalter','Weimarer Republik'].includes(portal.n);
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
    for(let j=0;j<16;j++){
      const v=(j*.333+time*(.34+(j%3)*.07))%5.36;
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
function hallArchitecture(){
  surfaceMaterial=1;
  for(let x=-24;x<24;x+=2)for(let z=-24;z<24;z+=2){
    const axis=Math.abs(x+1)<2.1||Math.abs(z+1)<2.1;
    const near=Math.hypot(x+1,z+1);
    const color=axis?'#727984':near<9?'#9b8e79':'#766d65';
    poly([[x,0,z],[x+2,0,z],[x+2,0,z+2],[x,0,z+2]],shade(color,.89+.12*Math.abs(Math.sin(x*5.61+z*2))),2);
  }
  for(const side of [-1,1]){
    for(let i=-21;i<=21;i+=3){
      const tint=i%2?'#625f61':'#57555b';
      box(side*23,0,i,.85,11.9,3,tint);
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
  // Segmented stone ribs curve from the side gallery towards the lantern ceiling.
  for(const z of [-15.5,-7.7,0,7.7,15.5]) for(let i=0;i<16;i++){
    const a=i*Math.PI/16,b=(i+1)*Math.PI/16;
    const p=(angle,r,v)=>[Math.cos(angle)*r,9.2+Math.sin(angle)*3.95,z+v];
    for(const k of [-.23,.23])
      poly([p(a,20.8,k),p(b,20.8,k),p(b,21.55,k),p(a,21.55,k)],shade('#aa9280',.80+i%4*.055));
  }
  surfaceMaterial=0;
  for(let x=-24;x<24;x+=8)for(let z=-24;z<24;z+=8){
    poly([[x,hallCeilingHeight,z],[x+8,hallCeilingHeight,z],[x+8,hallCeilingHeight,z+8],[x,hallCeilingHeight,z+8]],'#514b52');
  }
  for(const r of [3.4,4.0,6.45,7.0]) hallRing(0,0,.019,r,r+.10,r===6.45?'#ab9274':'#c6a557');
  for(const side of [-1,1]) for(const o of [-2.08,2.08]){
    poly([[o-.035,.021,side*7],[o+.035,.021,side*7],[o+.035,.021,side*21],[o-.035,.021,side*21]],'#b59b68',.72);
    poly([[side*7,.021,o-.035],[side*7,.021,o+.035],[side*21,.021,o+.035],[side*21,.021,o-.035]],'#b59b68',.72);
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,p=(r,t)=>[r*Math.cos(t),.024,r*Math.sin(t)];
    poly([p(2.16,a),p(4.23,a-.14),p(i%2?5.40:6.25,a),p(4.23,a+.14)],i%2?'#b08963':'#d0ac68',.71);
  }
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
  hallRing(x,z,1.56,.48,.60,'#bea17a',14);
  for(let i=0;i<5;i++){
    const a=i*2.399+seed;
    const u=x+Math.sin(a)*.24,v=z+Math.cos(a)*.24;
    const height=.65+.23*Math.sin(t*7.9+i*1.7+seed);
    const sway=.13*Math.sin(t*6.8+i*2.6);
    jewel(u,1.59+height*.31,v,.17,height*.63,.17,i%2?'#ffb466':'#e87540');
    poly([[u-.13,1.57,v],[u+.11,1.58,v],[u+sway,1.57+height,v+.045]],'#ffda89');
  }
  for(let i=0;i<9;i++){
    const phase=(i*.222+t*.7)%2,r=.22+phase*.10;
    const u=x+Math.sin(i*2.42+t)*r,v=z+Math.cos(i*2.42+t*.81)*r;
    poly([[u-.023,1.68+phase,v],[u+.024,1.68+phase,v],[u,1.74+phase,v]],'#ffc479b0');
  }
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
    poly([[0,.35,0],p(a,1.96,.35),p(b,1.96,.35)],'#4a777b');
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
  hallArchitecture();
  hallCenterpiece();
  sewingBear();
  hallBraziers.forEach(([x,z],i)=>hallBrazier(x,z,i*1.6));
  hallPlanters.forEach(([x,z],i)=>hallGreenery(x,z,i*.67));
  drawHallRewards();
}

const hallCollection = {
  stone: {name:'Mammut-Figur', x:-3.1, z:-4.8, color:'#8a5e46'},
  rome: {name:'Römische Öllampe', x:3.1, z:-4.8, color:'#b96e4d'},
  medieval: {name:'Burgmodell', x:5.2, z:-5.5, color:'#9c9790'},
  weimar: {name:'Weimarer Druckerpresse', x:-5.2, z:-5.5, color:'#79543e'}
};

function hallRewardProgress(){
  return {stone:stoneDone.size, rome:romanDone.size, medieval:medievalDone.size, weimar:weimarDone.size};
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

function hallTrophy(x,z){
  const gold='#d8a54b';
  box(x,0,z,1.35,.72,1.35,'#655244');
  box(x,.72,z,1.26,.12,1.26,'#d9b67a');
  box(x,.84,z,.77,.13,.67,'#856344');
  box(x,.97,z,.23,.47,.23,gold);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8;
    const point=(angle,r,y)=>[x+Math.cos(angle)*r,y,z+Math.sin(angle)*r];
    poly([point(a,.18,1.44),point(b,.18,1.44),
          point(b,.46,1.92),point(a,.46,1.92)],shade(gold,.84+.18*Math.cos(a)));
  }
  hallRing(x,z,1.92,.38,.48,'#ffe0a2',16);
  for(const side of [-1,1]){
    box(x+side*.49,1.54,z,.32,.10,.14,gold);
    box(x+side*.62,1.61,z,.10,.31,.14,gold);
    box(x+side*.52,1.92,z,.27,.11,.14,gold);
  }
}

function hallKeepsake({key,item:{x,z,color}}){
  box(x,0,z,1.56,.86,1.36,'#495657');
  box(x,.86,z,1.69,.13,1.49,'#c7ab7b');
  if(key==='stone'){
    for(const dx of [-.24,.24])for(const dz of [-.36,.32])
      box(x+dx,.99,z+dz,.23,.37,.22,color);
    jewel(x,1.61,z,.48,.48,.68,color);
    jewel(x,1.65,z-.48,.41,.39,.39,'#9b6b50');
    jewel(x,1.30,z-.78,.13,.33,.13,color);
    for(const side of [-1,1]){
      jewel(x+side*.27,1.65,z-.53,.18,.24,.13,'#674d41');
      box(x+side*.23,1.32,z-.72,.08,.08,.36,'#f1dfb8');
      jewel(x+side*.23,1.41,z-.91,.05,.13,.06,'#f1dfb8');
    }
  }else if(key==='rome'){
    jewel(x,1.19,z,.51,.23,.52,color);
    jewel(x,1.12,z-.48,.18,.14,.31,color);
    hallRing(x,z,1.39,.15,.23,'#de9370',14);
    jewel(x,1.41,z-.59,.065,.24,.08,'#ffc471');
  }else if(key==='medieval'){
    box(x,.99,z,1.17,.40,.92,color);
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
      hallTrophy(x,z);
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
