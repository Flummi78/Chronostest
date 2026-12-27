'use strict';

const travelers={
  mira:{name:'Mira',age:'Teenagerin',style:'Faltenrock und Sneaker',female:true,body:'teen',look:'skirt',skin:'#bc896e',hair:'#43332d',coat:'#547385',accent:'#90546d',legs:'#56616e'},
  sam:{name:'Sam',age:'Teenager',style:'Baggy Pants und Turnschuhe',body:'teen',look:'baggy',skin:'#916548',hair:'#302a28',coat:'#96734a',accent:'#51624e',legs:'#52666a'},
  clara:{name:'Clara',age:'Erwachsene',style:'Kleid und Glockenhut der 1920er',female:true,body:'adult',look:'dress',skin:'#c99076',hair:'#594036',coat:'#713649',accent:'#d9af72',legs:'#81635c'},
  emil:{name:'Emil',age:'Erwachsener',style:'Anzug, Weste und Hut der 1920er',body:'adult',look:'suit',skin:'#cea282',hair:'#553e30',coat:'#3e4a57',accent:'#a46654',legs:'#3d4a56'},
  helene:{name:'Helene',age:'Ältere Zeitreisende',style:'Knopfbluse, langer brauner Rock und Gehstock',female:true,body:'older',look:'long-skirt',skin:'#b98975',hair:'#a19b96',coat:'#a68076',accent:'#b99a86',legs:'#6b5142'},
  otto:{name:'Otto',age:'Älterer Zeitreisender',style:'Tweedjacke, Mütze und Gehstock',body:'older',look:'tweed',skin:'#bd997d',hair:'#aaa196',coat:'#68735a',accent:'#b69165',legs:'#554f49'}
};
travelers.neele={...travelers.mira,name:'Neele',look:'sport',style:'Trainingsanzug und Kamera',legs:'#293144',skin:'#db976f',coat:'#14515a',accent:'#eab459',hair:'#ab6236',camera:true};
travelers.farid={...travelers.sam,name:'Farid',look:'student',style:'Runde Brille, Strickpullover und Aktentasche',legs:'#202a3a',coat:'#701e30',accent:'#efc15a',skin:'#976349',hair:'#211d1c',glasses:true,briefcase:true};
travelers.hussein={portrait:'victor',...travelers.sam,name:'Victor',style:'Schwarzer Pullover, Baggyhose und Kette',skin:'#915337',hair:'#241c1c',legs:'#23252b',coat:'#25272b',accent:'#cfaa6a',twists:true};
travelers.murat={portrait:'mahmut',...travelers.sam,name:'Mahmut',style:'Trainingsjacke und graue Jeans',skin:'#cd9269',hair:'#2c211e',legs:'#585759',coat:'#202328',accent:'#aeb4bb',look:'track'};
travelers.antonia={portrait:'isabella',name:'Isabella',age:'Teenagerin',style:'Strickmütze, New York und schwarze Chucks',female:true,body:'teen',look:'beanie',skin:'#daa482',hair:'#483127',coat:'#74747c',accent:'#080808',legs:'#212129'};
// Local face dimensions in thousandths. Width, jaw, chin length, eye spacing,
// eye height, tilt, brow thickness, nose width, projection, mouth width, smile.
const likeness={
 Mira:   [207,147,219,82,20,5,10,26,34,71,18,'#533328','#37251e','#cb9173'],
 Sam:    [199,155,241,78,16,2,14,39,35,78,19,'#43281c','#241b19','#935d40'],
 Clara:  [195,138,237,80,17,7,9,24,44,74,16,'#534537','#41271f','#d39879'],
 Emil:   [193,161,256,75,14,1,16,32,55,72,15,'#503828','#40332b','#bf8666'],
 Helene: [210,162,222,77,13,3,9,31,43,79,22,'#615a46','#d5d0c8','#d69f82'],
 Otto:   [207,170,237,78,12,2,15,37,48,81,18,'#576261','#ded8ca','#c69070'],
 Neele:  [194,131,222,81,16,6,9,25,36,81,24,'#647052','#b25a2e','#e0a37b'],
 Farid:  [192,137,242,76,19,3,14,30,46,72,16,'#482a1d','#2d201d','#b57c58'],
 Victor:[206,151,243,82,18,7,12,41,37,76,16,'#40251d','#251c1b','#925837'],
 Mahmut:  [191,142,243,70,17,0,15,30,44,68,8,'#41281b','#241d1c','#d19a77'],
 Isabella:[196,134,239,79,18,4,11,26,45,68,11,'#746036','#4b3124','#dda282']
};
for(const p of Object.values(travelers)){
 const vals=likeness[p.name];
 p.features=vals.slice(0,11).map(v=>v/1000);
 [p.iris,p.hair,p.skin]=vals.slice(11);
}
let runBlend=0,neckTurn=0;
let travelerId='mira';
function savedTraveler(player){
  return typeof player.traveler==='string'&&Object.hasOwn(travelers,player.traveler)
    ?player.traveler:player.female?'clara':'emil';
}

// Proportions and movement are keyed to the outfit shared by all eras.
const motionProfiles={
 // height, width, depth, shoulder, cadence, stride, lift, swing, lean
 beanie:     [.925,.895,.93,.87,1.045,.965,.98,.95,.018],
 skirt:      [.893,.815,.87,.82,1.08,.94,1.06,.92,.01],
 baggy:      [.952,1.04,1.03,1.06,.96,1.04,1,.95,.033],
 dress:      [.995,.93,.97,.92,1.02,.92,.86,.75,-.018],
 suit:       [1.035,1.06,1.03,1.09,.92,1.10,.88,.84,.005],
 'long-skirt':[.89,.98,1.05,.94,1.12,.84,.69,.52,.155],
 tweed:      [.953,1.04,1.1,1.07,1.04,.78,.62,.62,.196],
 sport:      [.947,.89,.92,.89,1.11,.98,1.16,1.13,.052],
 student:    [.966,.945,.95,.98,1.06,.92,.95,.78,.063],
 track:      [1.014,.96,.94,1.02,.91,1.1,.89,.88,.026],
 hussein:    [.97,1.10,1.07,1.04,1,1,1,1,0]
};
function movementFor(person){return motionProfiles[person.twists?'hussein':person.look]}
let restTime=0;
function travelerModel(person,phase,amount,emit,mud=false,running=0,look=0,seconds=0,gear=null,portrait=false) {
  const period=portrait?'':costume550(),legion=period==='rome',gown=period==='egypt'&&person.female;
  const teen=person.body==='teen',older=person.body==='older';
  const hus=!!person.twists,mur=person.look==='track';
  const [h,widthScale,depthScale,baseSlim,,stepScale,liftScale,armScale,posture]=movementFor(person);
  const run=mud?0:running*(older?.48:1),casual=hus?(1-run*.8)*amount:0;
  // Ease gestures out as the first step takes over. Portraits use seconds=0.
  const [armFit,legFit,torso,palm,waistFit]=({
 Mira:[.82,.9,.95,.89,.95],Sam:[1.03,1,1,1,.99],Clara:[.74,.81,.94,.82,.86],Emil:[1.01,.96,1.04,1,.95],Helene:[.9,.95,.99,.94,1.04],Otto:[.96,.97,1,.98,1.08],Neele:[.91,1,.97,.94,.94],Farid:[1.12,1.04,1.07,1.03,.96],Victor:[1.13,1.06,1.01,1.09,1.05],Mahmut:[1.15,1.08,1.07,1.04,.95],Isabella:[.87,.98,.98,.9,.94]})[person.name]||[1,1,1,1,1];
  const slim=baseSlim*torso;
  const seed=person.name.charCodeAt(0)*.37+person.name.length;
  const idle=(1-amount)**2*Math.min(1,seconds*1.6);
  const clock=seconds*(.98+.055*Math.sin(seed));
  const pulse=(start,duration,period)=>{
    const u=(clock%period-start)/duration;
    return u>0&&u<1?idle*Math.sin(Math.PI*u)**2:0;
  };
  const dir=Math.sin(seed)>0?1:-1;
  const scan=dir*(pulse(1,3.8,14)-.85*pulse(6,3,14));
  // Each performance has a smooth entry, a held action and a release.
  const cycle=clock%17, ease=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)};
  const windowAt=(a,b,c,d)=>idle*ease((cycle-a)/(b-a))*ease((d-cycle)/(d-c));
  const anti=person.look==='beanie';
  const ears=anti?windowAt(3.2,3.8,13.7,14.4):0;
  const adjust=anti?windowAt(2.1,3.25,4,5)+windowAt(12.9,13.7,14.3,15.2):0;
  const tail=anti?windowAt(5.5,6.2,11.9,12.5):0;
  const clip=anti?windowAt(4.6,5.55,6.25,7)+windowAt(11.25,11.9,12.45,13):0;
  const curl=anti?windowAt(7.1,8.2,10.45,11.25):0;
  const act=windowAt(4,5.25,8.35,9.5),beat=Math.sin(8*clock);
  const mira=person.look==='skirt',sam=!hus&&person.look==='baggy',otto=person.look==='tweed';
  const neele=person.camera,farid=person.briefcase,helene=person.look==='long-skirt';
  const watch=person.look==='suit',clara=person.look==='dress';
  const reach=otto?windowAt(4,5,7.8,8.9):act;
  const hatMove=otto?windowAt(5.65,6.6,7.4,8.35):0;
  const lean=(sam||neele)?act*Math.sin((cycle-5.22)*1.99):0;
  const hopTime=clock%12-4.25;
  const u=(hopTime%1.03-.23)/.53;
  const jumping=mira&&!mud&&hopTime>=0&&hopTime<2.06;
  const hop=jumping&&u>0&&u<1?idle*4*u*(1-u):0;
  const crouch=jumping?idle*Math.max(0,(hopTime%1.03)<.32?Math.sin(Math.PI*(hopTime%1.03)/.32):0,Math.sin(Math.PI*((hopTime%1.03)-.72)/.31)):0;
  
  const tap=mud||mur?0:(1-act)*pulse(8.9,1.6,18)*(.5-.5*Math.cos(8*clock));
  const breath=idle*Math.sin(clock*1.8+seed);
  const balance=idle*Math.sin(clock*1.07+seed)*(older?.014:hus?.05:.031);
  const rhythm=phase+.13*casual*Math.sin(phase);
  const sway=Math.sin(rhythm)*amount;
  const bob=.008*breath-.069*crouch+.03*hop+(hus?.027*beat*act:0)+(mud?.032:.019+.035*run)*amount*(-Math.cos(2*rhythm))-.029*casual*(1+Math.sin(rhythm));
  const tilt=posture+.11*crouch+(farid?.126*act:0)+amount*(.034+.145*run);
  const shift=-.109*curl+balance-.027*dir*tap+Math.cos(rhythm)*(.025*amount+.037*casual);
  const twist=.105*scan-sway*(.09+.075*run);
  const roll=.082*curl+.23*lean+(hus?.057*act*Math.cos(4*clock):0)-.44*balance+.061*casual*Math.cos(rhythm+.45);
  const nibble=mur?windowAt(5.1,5.82,6.14,6.85)+windowAt(7.11,7.77,8.08,8.78):0;
  const nod=(mur?.15*(act-nibble):0)+.022*breath+(watch||farid||clara?.29*act:hus?.09*act*beat:0)+.033*amount*Math.sin(2*rhythm-.58)-tilt*.46;
  const turn=(.59*scan+look)*(1-.83*(curl+adjust))*(1-.9*act)+(watch||farid?.32*act:0)-twist*.65+.028*sway;
  let upper=false,headPart=false;
  function bodyPoint([x,y,z]){
    if(headPart){
      let v=y-1.56-bob;
      [v,z]=[v*Math.cos(nod)-z*Math.sin(nod),z*Math.cos(nod)+v*Math.sin(nod)];
      y=v+1.56+bob;
      [x,z]=[x*Math.cos(turn)+z*Math.sin(turn),z*Math.cos(turn)-x*Math.sin(turn)];
    }
    if(upper){
      const v=y-.96-bob;
      [x,z]=[x*Math.cos(twist)+z*Math.sin(twist)+roll*v,z*Math.cos(twist)-x*Math.sin(twist)+tilt*v];
      y-=x*roll;
    }
    return [(x+shift*Math.min(1,Math.max(0,y)))*widthScale,(y+.195*hop)*h,z*depthScale];
  }
  function face(points,color){emit(points.map(bodyPoint),color)}
  function link(a,b,r,q,color){
    const d=b.map((v,i)=>v-a[i]),len=Math.hypot(...d);if(len<.00001)return;
    const [dx,dy,dz]=d.map(v=>v/len);
    const l=Math.hypot(dy,dz),u=l>.0001?[0,-dz/l,dy/l]:[0,1,0];
    const v=[dy*u[2]-dz*u[1],-dx*u[2],dx*u[1]];
    const count=!portrait&&quality===4?(Math.max(r,q)<.04?9:17):(Math.max(r,q)<.04?6:11);
    const ring=(p,w,i)=>{const t=i*2*Math.PI/count;return p.map((c,k)=>c+w*(u[k]*Math.sin(t)+v[k]*Math.cos(t)))};
    for(let i=0;i<count;i++)face([ring(a,r,i),ring(a,r,i+1),ring(b,q,i+1),ring(b,q,i)],worldTint(color,.91+.092*Math.cos(i*2*Math.PI/count)));
  }
  function muscle(a,b,start,peak,finish,c,f=.42){
    const mid=a.map((x,j)=>x+(b[j]-x)*f);
    link(a,mid,start,peak,c);link(mid,b,peak,finish,c)
  }
  function shells(rings,color,segments=9){
    if(!portrait&&quality===4)segments=Math.ceil(segments*1.6);
    const corner=([x,y,z,rx,rz],i)=>[x+rx*Math.cos(i*2*Math.PI/segments),y,z+rz*Math.sin(i*2*Math.PI/segments)];
    for(let j=1;j<rings.length;j++) for(let i=0;i<segments;i++){
      const n=(i+1)%segments,a=rings[j-1],b=rings[j];
      let points=[corner(a,i),corner(a,n),corner(b,n),corner(b,i)];
      if(a[3]===0) points=points.slice(1);
      if(b[3]===0) points=points.slice(0,3);
      if(points.length>=3) face(points,worldTint(color,.81+.19*(1+Math.sin((i+.5)*2*Math.PI/segments))*.5));
    }
  }
  function oval(x,y,z,rx,ry,rz,color){
    const rings=[[x,y-ry,z,0,0],[x,y-ry*.59,z,rx*.83,rz*.83],[x,y+ry*.28,z,rx,rz],[x,y+ry*.78,z,rx*.72,rz*.72],[x,y+ry,z,0,0]];
    if(!portrait&&quality===4)rings.splice(3,0,[x,y+ry*.55,z,rx*.88,rz*.88]);
    shells(rings,color);
  }
  function band(x,y,z,w,t,d,color) {
    shells([[x,y,z,0,0],[x,y,z,w,d],[x,y+t,z,w,d],[x,y+t,z,0,0]],color);
  }
  const dress=person.look==='dress',skirt=person.look==='skirt',suit=person.look==='suit',baggy=anti||person.look==='baggy';
  const longSkirt=person.look==='long-skirt', wearsSkirt=!!period||skirt||dress||longSkirt;
  const waist=1.05+bob,hem=period?(gown?.265:.565)+bob:(longSkirt?.285:skirt?.58:.45)+bob;
  const flare=skirt?.375:longSkirt?.318:.295;
  const skirtDepth=(longSkirt?.247:.259)+.065*run*amount;
  for(const side of [-1,1]){
    upper=false;
    const t=rhythm+(side===1?Math.PI:0),swing=Math.max(0,Math.cos(t));
    const stride=(longSkirt?.138:wearsSkirt?.218:.295)+(wearsSkirt?.055:.13)*run;
    const z=(side===dir?.066*tap:0)+stepScale*stride*Math.sin(t)*amount*(mud?.73:1)*(1+side*.095*casual);
    const lift=(side===dir?.044*tap:0)+((longSkirt?.065:wearsSkirt?.095:.126)+(wearsSkirt?.052:.177)*run)*liftScale*swing*amount*(mud?1.5:1)*(1+side*.21*casual);
    const x=side*((wearsSkirt?.126:.15)),ankle=.13+lift;
    const width=legFit*(period?.094:baggy?.145:person.female?.088:.108);
    const leg=.85+bob-lift,d=Math.hypot(leg,z);
    const bend=Math.sqrt(Math.max(.002,.438**2-d*d/4));
    const knee=[x,ankle+leg/2+bend*z/d,z/2+bend*leg/d],foot=[x,ankle,z],hip=[mur?side*.15:x,.98+bob,0];
    if(wearsSkirt){
      const top=hem+.025,offset=z*(longSkirt?.36:.26);
      const rings=[[x,ankle,z,width*.72,.082]];
      if(knee[1]<top-.055)rings.push([x,knee[1],Math.min(.106,knee[2]),width*.86,.081]);
      rings.push([x,ankle+.47*(top-ankle),z*.53+offset*.47,width*.91,.087*legFit],[x,top,offset,width*.80,.078]);rings.sort((a,b)=>a[1]-b[1]);
      shells(rings,period?person.skin:skirt?person.skin:dress?'#a57d72':person.legs);
    }else{
      muscle(hip,knee,width*1.06,width*1.12,width,person.legs);
      muscle(knee,foot,width,width*1.04,width*(baggy?.94:.77),person.legs,.32);
      oval(...knee,width,width,width,person.legs);
      if(hus){
        for(const [a,b] of [[hip,knee],[knee,foot]])for(let j=0;j<6;j++){
          const stripe=(f,g)=>[x+side*(width+.004-.017*(a===knee?f:0)),a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f+g];
          face([stripe(j/6,-.035),stripe(j/6,.035),stripe((j+1)/6,.035),stripe((j+1)/6,-.035)],j%2?'#307873':'#d7ad66');
        }
      }
    }
    if(period){
      band(x,lift+.018,z+.08,.111,.038,.203,'#63402c');
      oval(x,lift+.085,z+.083,.098,.056,.177,person.skin);
      for(let j=0;j<(legion?4:2);j++)band(x,lift+.09,z+.044+j*.046,.104,.05,.021,'#7c4427');
      band(x,ankle+.025,z,.088,.034,.093,'#69341f');
    }else{
    const dirt=(!portrait&&medieval&&!hall&&!castleInside&&!examMode&&!discoveryInside)?silt14.value:0;
    const sole=villageColor(mur?'#191a1d':teen?'#e1ddc9':'#403632','#5a412b',dirt*.9),upperShoe=anti?'#17171b':mur?'#25272c':hus?'#faf8ed':teen?(skirt?'#ece2d4':'#485e64'):'#563f34';
    band(x,lift+.018,z+.08,.113,.047,.205,sole);
    oval(x,lift+.092,z+.088,.106,.07,.191,villageColor(upperShoe,'#755738',dirt*.36));
    if(anti){
      band(x,lift+.07,z,.113,.132,.122,'#19191e');
      oval(x,lift+.081,z+.228,.099,.048,.069,'#f3f1e8');
      oval(x+side*.112,lift+.136,z,.01,.036,.034,'#f5f2e7');
    }
    if(teen) for(let i=0;i<3;i++) {
      const zz=z+.085+i*.033;
      face([[x-.062,lift+.145-i*.004,zz],[x+.062,lift+.145-i*.004,zz],[x+.058,lift+.144-i*.004,zz+.012],[x-.058,lift+.144-i*.004,zz+.012]],mur?'#414247':'#e4e0ce');
    }
    }
    if(!period&&gear?.boots){
      oval(x,lift+.116,z+.074,.139,.111,.24,'#79523b');
      const top=Math.max(.083,Math.min(.24,hem-ankle-.043));
      band(x,ankle,z,.155,top,.157,'#865739');
      band(x,ankle+top-.054,z,.174,.075,.174,'#ecd3a5');
    }
    if(!portrait&&medieval&&!hall&&!castleInside&&!examMode&&!discoveryInside&&silt14.value>.02){
      const q=silt14.value;
      band(x,lift+.018,z+.08,.117,.038*q,.209,'#59422b');
      for(let j=0;j<5*q;j++)oval(x+side*.098*Math.sin(j*1.41),lift+.051+q*.029*Math.sin(j*4),z+.083+.197*Math.cos(j*1.41),.031,.033*q,.024,j%2?'#755433':'#5a402a')
    }
    const shoulder=side*.34*slim,isCane=older&&side===1;
    upper=true;
    const occupied=isCane||person.briefcase&&side===1;
    const free=occupied?0:1;
    const arm=free*(.036*breath)+armScale*side*sway*(occupied?.17:.38+.34*run)+roll-.13-run*.37;
    const flex=isCane?.88:occupied?.24:.26+run*amount*1.02+.075*side*sway;
    const joint=[shoulder,1.47+bob,0];
    const elbow=[side*.394*slim,joint[1]-.304*Math.cos(arm),.304*Math.sin(arm)];
    const wrist=arm+flex;let hx=isCane?.43:side*.408*slim;
    let hy=elbow[1]-.302*Math.cos(wrist),hz=elbow[2]+.302*Math.sin(wrist);
    const hand=[hx,hy,hz];
    // Blend in body space. The outer arc keeps wrists clear of the torso.
    const pose=(e,w,f=act)=>{
      const arc=4*f*(1-f);
      for(let j=0;j<3;j++){
        elbow[j]+=(e[j]+(j===1?bob:0)-elbow[j])*f;
        hand[j]+=(w[j]+(j===1?bob:0)-hand[j])*f;
      }
      elbow[0]+=side*.095*arc;
      if(sam||neele||anti)hand[0]+=side*.36*arc;
      else hand[2]+=.16*arc;
    };
    const s=side;
    if(anti){
      if(adjust)pose([s*.476,1.71,.078],[s*.24,1.998,.054],adjust);
      if(s===1&&clip)pose([.38,1.214,-.18],[.102,1.006,-.212],clip);
      if(s===1&&curl)pose([.49,1.237,.121],[.29+.032*Math.sin(6*clock),1.455+.042*Math.cos(6*clock),.173],curl);
    }
    if(sam)pose([s*.47,1.755,-.07],[s*.075,1.76,-.22]);
    if(neele)pose([s*.27,1.79,.02],[s*.065,2.095,.035]);
    if(mira)pose([s*.51,1.27,-.06],[s*.63,1.06,.12],.62*hop+.25*crouch);
    if(clara){
      const tug=.5+.5*Math.sin(4*clock+s*.4);
      pose([s*.40,1.18,.105],[s*(.12+.064*tug),1.31-.23*tug,.224]);
    }
    if(watch&&s===1)pose([.43,1.205,.18],[.19,1.41,.365]);
    if(otto&&s===-1)pose([-.458,1.54+.14*hatMove,.248],[-.16,1.80+.174*hatMove,.29],reach);
    if(helene&&isCane)pose([.568,1.275,.032],[.68,1.436,.29]);
    if(farid){
      if(s===1)pose([.415,1.24,.19],[.156,1.29,.43]);
      else pose([-.22,1.202,.214],[.077,1.178+.077*Math.sin(clock*6),.398+.09*Math.sin(clock*3)]);
    }
    if(hus){
      if(s===-1)pose([-.34,1.23,.20],[-.077,1.65+.018*beat,.286]);
      else pose([.49,1.265,.164],[.39+.114*Math.cos(4*clock),1.368+.159*beat,.4]);
    }
    if(mur){
      const bag=windowAt(3.55,4.52,9.12,10.05);
      if(s===-1){
        pose([-.354,1.172,.092],[-.12,1.189,.359],bag);
        if(bag>.02){
          const X=hand[0]+.03,Y=hand[1]+.016,Z=hand[2]+.07;
          band(X,Y-.108*bag,Z,.098*bag,.21*bag,.067*bag,'#ad6325');
          band(X,Y+.082*bag,Z,.102*bag,.028*bag,.071*bag,'#f3d9a1');
          band(X,Y+.111*bag,Z,.085*bag,.003*bag,.056*bag,'#3f2b1c');
          for(let j=0;j<5;j++)oval(X+.045*Math.cos(j*2.5)*bag,Y+.118*bag,Z+.028*Math.sin(j*2.5)*bag,.012*bag,.016*bag,.01*bag,j%2?'#332b22':'#dfbc81');
          oval(X,Y,Z+.066*bag,.041*bag,.043*bag,.009*bag,'#ffd458');
        }
      }else{
        pose([.34,1.188,.162],[.041,1.334,.387],windowAt(4.25,4.99,8.87,9.54));
        pose([.28,1.397,.294],[.052,1.653,.278],nibble);
        if(nibble>.06&&nibble<.92)oval(hand[0]-.058,hand[1]+.044,hand[2]-.033,.012,.021,.012,'#f2cd88')
      }
    }
    if(!portrait&&worldFinale&&!worldFinale.entering&&!hall&&side===-1){
      const t=worldFinale.clock,reach=ease(t/.45),aim=ease((t-.45)/.62),release=1-ease((t-1.65)/.54);
      const press=Math.exp(-((t-1.22)**2)/.005);
      pose([-.42,1.18+.15*aim,.02+.24*aim],[-.31,.91+.34*aim-.045*press,.10+.45*aim],reach*release);
      const k=ease((t-.39)/.18)*(1-ease((t-1.79)/.29));
      if(k>.001){
        const T=(x,y,z)=>[hand[0]+x*k,hand[1]+(.06+y-.25*z)*k,hand[2]+(.083+z)*k];
        worldFinale.tip=bodyPoint(T(0,0,.17));
        const part=(a,b,r,c)=>link(T(0,0,a),T(0,0,b),r*k,r*k,c);
        part(-.13,.14,.077,'#223542');part(-.11,-.08,.081,'#dcac56');
        part(.08,.14,.083,'#efc477');part(.14,.17,.061,t>1.17?'#afffff':'#3e727e');
        oval(...T(0,.084-.018*press,0),.044*k,.029*k,.044*k,t>1.17?'#72ffff':'#e79544');
      }
    }
    [hx,hy,hz]=hand;
    if(watch&&s===1&&act>.005){
      const r=.086*act;
      oval(hx,hy+.112,hz,r,r,.025*act,'#ddaa44');
      oval(hx,hy+.112,hz+.024*act,.82*r,.82*r,.01*act,'#fff3cd');
      for(const [a,b] of [[.55,.23],[-.27,.68]])link([hx,hy+.112,hz+.036*act],[hx+r*a,hy+.112+b*r,hz+.036*act],r*.07,r*.06,'#342719');
      for(let i=0;i<10;i++){const f=i/10;oval(.12+(hx-.12)*f,1.15+bob+(hy-1.15-bob)*f-.145*Math.sin(Math.PI*f),.196+(hz-.196)*f,.012*act,.013*act,.012*act,'#dab45c')}
    }
    if(period){
      const onArm=f=>joint.map((v,i)=>v+(elbow[i]-v)*f);
      const fore=f=>elbow.map((v,i)=>v+(hand[i]-v)*f);
      muscle(joint,elbow,.092*armFit,.095*armFit,.069*armFit,person.skin);
      oval(...elbow,.072*armFit,.074*armFit,.073*armFit,person.skin);
      muscle(elbow,hand,.071*armFit,.078*armFit,.052*armFit,person.skin);
      oval(...joint,.115*armFit,.095*armFit,.116*armFit,legion?'#aa3032':'#f6ead1');
      link(joint,onArm(.57),.114*armFit,.106*armFit,legion?'#aa3032':'#f6ead1');
      link(fore(.73),fore(.89),.071*armFit,.069*armFit,legion?'#75462e':'#dfaa43')
    }else if(anti){
      const cuff=joint.map((v,i)=>v+.59*(elbow[i]-v));
      link(joint,cuff,.11,.099,person.coat);
      link(cuff,elbow,.086,.079,person.skin);
      oval(...elbow,.08,.08,.08,person.skin);
      link(elbow,hand,.079,.059,person.skin);
    }else{
    muscle(joint,elbow,.108*armFit,(mur||farid?.117:.109)*armFit,.089*armFit,person.coat);oval(...elbow,.09*armFit,.09*armFit,.09*armFit,person.coat);
    muscle(elbow,hand,.089*armFit,.093*armFit,.065*armFit,person.coat,.31);
    }
    const flick=.016*amount*Math.cos(t-.42)+(hus?.025*beat*act:0);
    oval(hx+(hand[0]-elbow[0])*.13,hy+(hy-elbow[1])*.145,hz+(hz-elbow[2])*.145+flick,.067*palm,.078*palm,.058*palm,person.skin);
    const finger=(j,t)=>hand.map((v,k)=>v+(v-elbow[k])*t+(k===0?j:0)*palm);
    for(let j=-1;j<=1;j++)link(finger(j*.028,.21),finger(j*.027,j?.39:.42),.023*palm,.016*palm,person.skin);
    oval(...finger(-side*.058,.14),.026*palm,.043*palm,.032*palm,person.skin);
    if(!period&&(person.look==='sport'||mur))for(const [a,b,r,q] of [[joint,elbow,.111,.092],[elbow,hand,.092,.075]]){
      const pt=(p,w,d)=>[p[0]+side*w*armFit,p[1],p[2]+d];
      face([pt(a,r,-.015),pt(a,r,.015),pt(b,q,.015),pt(b,q,-.015)],mur?'#51535a':'#f6e8cb');
    }
    if(!period&&person.briefcase&&side===1){
      function leather(x,y,z,w,h,d,color){
        const pts=Array.from({length:8},(_,i)=>[hx+x+(i&1?w:-w),hy+y+(i&2?h:-h),hz+z+(i&4?d:-d)]);
        for(const f of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])face(f.map(i=>pts[i]),color);
      }
      leather(.04,-.39,0,.086,.20,.305,'#753c21');
      leather(.13+.12*act,-.29+.065*act,0,.012,.102,.3,'#9b542b');
      leather(.016,-.078,0,.023,.02,.12,'#60341c');
      for(const sign of [-1,1]){
        leather(.016,-.14,sign*.105,.018,.065,.016,'#60341c');
        leather(.15,-.43,sign*.17,.01,.115,.023,'#542c17');
        leather(.162,-.42,sign*.17,.006,.029,.03,'#e2af55');
      }
    }
    if(isCane){
      const spin=helene?ease((cycle-5.3)/2.95)*4*Math.PI:0;
      const arc=helene?act:0;
      const toss=arc*.135*Math.sin(spin/2)**2;
      const gy=hy-.049+toss,gz=hz+.034;
      const angle=arc<.001?0:Math.atan2(Math.sin(spin),Math.cos(spin))*ease(arc*1.6);
      const length=Math.min(gy-.025,(gy-.025)*(1-arc)+arc*.85);
      const tip=[hx+.045,gy-length*Math.cos(angle),gz+.055*(1-arc)+length*Math.sin(angle)];
      const grip=[hx,gy,gz];
      link(grip,tip,.031,.026,'#71513a');
      oval(...grip,.046,.039,.096,'#594332');
      oval(...tip,.034,.036,.034,'#3b3736');
    }
  }
  upper=false;
  if(!period&&tail>.003){
    const fur=[];
    for(let k=0;k<=12;k++){
      const f=k/12,r=tail*(.052+.094*Math.sin(f*Math.PI)-.048*f);
      fur.push([tail*f*(.32+.15*Math.sin(clock*2.7-2*f)),.997+bob-tail*.68*f,-.165-tail*(.45*Math.sin(f*1.81)+.098*f),r,r]);
    }
    shells(fur.slice(0,5),'#4c4542');shells(fur.slice(4,10),'#8e837a');shells(fur.slice(9),'#ede1ce');
  }
  if(period){
    const linen='#f6ead1',blue='#116d80',gold='#e4ad43',iron='#88959e';
    const bottom=hem,top=waist+.025,r=slim*.258;
    // Wide pleats follow the moving ankles; narrower at the sash.
    const pleat=(i,t)=>{
      const a=i*Math.PI/12,k=1-t,w=i%2?.985:1.025;
      return [Math.cos(a)*w*(.335*k+r*t),bottom+(top-bottom)*t+.017*k*Math.cos(a*2+phase)*amount,
       Math.sin(a)*w*((.252+.15*amount)*k+.19*t)+.06*k*amount*Math.cos(a)*Math.sin(phase)]
    };
    for(let i=0;i<24;i++){
      const panel=(a,b,c)=>face([pleat(i,a),pleat(i+1,a),pleat(i+1,b),pleat(i,b)],worldTint(c,i%2?.88:1));
      panel(0,.045,legion?'#d6964d':gold);panel(.045,.09,legion?'#792131':blue);
      panel(.09,1,legion?'#ad3331':linen);
    }
    upper=true;
    shells([[0,1.015+bob,0,r,.19],[0,1.18+bob,0,r,.184],[0,1.47+bob,0,.329*slim,.198],[0,1.577+bob,0,.137,.129]],legion?'#922629':linen,16);
    if(legion){
      for(let j=0;j<6;j++){
        const w=(.274+j*.011)*slim,y=1.066+bob+.067*j;
        band(0,y,0,w,.066,.213,iron);
        band(0,y+.004,0,w+.003,.013,.217,'#475865');
        for(const s of [-1,1])oval(s*.06,y+.034,.215,.014,.015,.008,gold)
      }
      for(const s of [-1,1]){
        for(let i=0;i<3;i++)oval(s*(.18+.078*i)*slim,1.524+bob-i*.028,0,.121,.085,.202-i*.012,i===1?'#616d76':'#acb8bb');
        for(const f of [-1,1])link([s*.13,1.105+bob,f*.204],[s*.165,1.52+bob,f*.181],.021,.028,'#75452b');
      }
      band(0,1.014+bob,0,.295*slim,.079,.226,'#693522');
      for(let i=-2;i<=2;i++){
        const x=i*.062,y=.784+bob+.018*Math.sin(i+phase)*amount;
        link([x,1.045+bob,.238],[x,y,.285],.029,.025,'#64351f');
        oval(x,y,.304,.024,.026,.008,gold);
      }
      oval(0,1.056+bob,.237,.065,.044,.014,gold)
    }else{
      band(0,1.026+bob,0,r+.01,.079,.202,blue);
      band(0,1.052+bob,0,r+.014,.021,.206,gold);
      for(const j of [-1,1])face([[.06,1.046+bob,j*.217],[.163,1.046+bob,j*.21],[.085,bottom+.066,j*.32],[-.045,bottom+.066,j*.32]],'#ca8834');
    }
  }else{
  if(wearsSkirt){
    const color=longSkirt?'#795644':skirt?person.accent:person.coat;
    const mid=hem+(waist-hem)*.59;
    const rings=[[0,hem,0,flare,skirtDepth],[0,mid,0,longSkirt?.276:.285,.207],[0,waist,0,.226,.173]];
    shells(rings,color,12);
    if(skirt||longSkirt){
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6,b=a+.046;
        face([[flare*Math.cos(a),hem,(skirtDepth+.004)*Math.sin(a)],
          [flare*Math.cos(b),hem,(skirtDepth+.004)*Math.sin(b)],
          [.229*Math.cos(b),waist,.177*Math.sin(b)],[.229*Math.cos(a),waist,.177*Math.sin(a)]],worldTint(color,.81));
      }
    }
    band(0,waist-.027,0,.23,.041,.178,longSkirt?'#644632':person.accent);
  }
  upper=true;
  shells([[0,wearsSkirt?1.00+bob:.90+bob,0,.275*slim,.181],[0,1.10+bob,0,.25*slim*waistFit,.173],[0,1.24+bob,0,.260*slim*waistFit,.18],[0,1.406+bob,0,.302*slim,.178],
    [0,1.48+bob,0,.31*slim,.162],[0,1.57+bob,0,.15,.13],[0,1.58+bob,0,0,0]],person.coat);
  if(longSkirt){
    face([[-.028,1.49+bob,.185],[.032,1.49+bob,.185],[.029,1.06+bob,.19],[-.025,1.06+bob,.19]],'#bd9b90');
    for(let i=0;i<4;i++)oval(.003,1.10+bob+i*.095,.198,.016,.017,.011,'#e1cbb0');
    for(const side of [-1,1])face([[side*.035,1.49+bob,.188],[side*.111,1.565+bob,.157],[side*.159,1.49+bob,.176],[side*.091,1.40+bob,.187]],'#c5a798');
  }
  if(suit){
    face([[-.17,1.51+bob,.177],[.17,1.51+bob,.177],[.105,1.09+bob,.179],[-.105,1.09+bob,.179]],'#d6c6b3');
    for(const side of [-1,1]) face([[side*.167,1.50+bob,.191],[side*.105,1.34+bob,.19],[0,1.12+bob,.191],[side*.064,1.48+bob,.191]],'#57616c');
    face([[0,1.48+bob,.198],[-.038,1.35+bob,.198],[0,1.19+bob,.192],[.043,1.34+bob,.198]],person.accent);
    for(let i=0;i<3;i++) oval(.086,1.01+bob+i*.095,.186,.018,.018,.012,'#aa8d64');
  } else if(older||dress){
    if(!longSkirt) band(0,1.51+bob,.028,.141,.064,.155,person.accent);
    if(older&&!longSkirt) {
      face([[-.06,1.54+bob,.18],[.083,1.53+bob,.18],[.149,1.23+bob,.18],[.035,1.19+bob,.18]],person.accent);
      for(let i=0;i<3;i++) oval(-.032,1.02+bob+i*.108,.182,.018,.017,.013,'#c8af84');
    }
  } else if(person.camera){
    band(0,1.51+bob,0,.165,.105,.15,person.coat);
    face([[-.011,1.56+bob,.19],[.011,1.56+bob,.19],[.011,.92+bob,.19],[-.011,.92+bob,.19]],person.accent);
    for(const z of [-.202,.202])face([[-.2,1.52+bob,z],[-.155,1.52+bob,z],[.19,1.01+bob,z],[.145,1.01+bob,z]],'#292523');
    band(.14,.96+bob,.22,.123,.14,.075,'#252828');
    oval(.14,1.03+bob,.296,.057,.057,.04,'#89b7bc');
  } else if(person.briefcase){
    band(0,1.51+bob,0,.149,.082,.14,'#efe5d3');
    face([[-.157,1.53+bob,.18],[.157,1.53+bob,.18],[0,1.31+bob,.193]],'#efe5d3');
    for(const side of [-1,1])face([[side*.18,1.51+bob,.18],[side*.2,1.51+bob,.18],[0,1.236+bob,.193],[0,1.264+bob,.193]],'#debd83');
  } else if(hus){
    for(let j=0;j<13;j++){const f=j/12;oval(.10+.202*f,.94+bob-.145*Math.sin(Math.PI*f),.189-.052*f,.015,.022,.013,'#d7dbdb')}
  } else if(mur){
    band(0,.94+bob,.183,.009,.59,.009,'#878988');
    for(const k of [-1,1])face([[.129,1.4+bob,.18],[.129+.048*k,1.43+bob,.18],[.129+.048*k,1.38+bob,.18]],'#eeeeeb');
  } else if(anti){
    // Two rows of solid lettering that turn with the shirt.
    const letters={N:[17,25,21,19,17],E:[31,16,30,16,31],W:[17,17,21,21,10],Y:[17,10,4,4,4],O:[14,17,17,17,14],R:[30,17,30,20,18],K:[18,20,24,20,18]};
    for(const [row,word] of ['NEW','YORK'].entries())for(let j=0;j<word.length;j++){
      letters[word[j]].forEach((bits,k)=>{
        const y=1.439+bob-row*.127-k*.022;
        for(let l=0;l<5;l++)if(bits&(16>>l)){
          const x=(6*j+l-word.length*3+.4)*.016+.004*(2-k);
          // The camera sees local +X on the left when facing the traveler.
          const cell=[[x,y,.192],[x+.017,y,.192],[x+.013,y-.023,.192],[x-.004,y-.023,.192]];
          face(portrait?cell:cell.reverse().map(([u,v,w])=>[-u,v,w]),'#080808');
        }
      });
    }
    face([[-.17,1.14+bob,.19],[.18,1.185+bob,.19],[.12,1.148+bob,.19]],'#080808');
    for(let j=0;j<=12;j++){const f=j/12;oval(.085+.21*f,.94+bob-.145*Math.sin(Math.PI*f),.197-.091*f,.014,.021,.014,j%2?'#eeeef4':'#9aa7ad')}
  } else if(teen){
    oval(0,1.435+bob,-.14,.20,.15,.14,worldTint(person.coat,.83));
    for(const side of [-1,1]) face([[side*.14,1.53+bob,.165],[side*.21,1.49+bob,.171],
      [side*.18,1.02+bob,.187],[side*.13,1.02+bob,.19]],person.accent);
  }
  const accessory556=piece556();
  if(!portrait&&accessory556&&!gear?.cloak){
    const {color,trim}=garments547[accessory556],cy=1.49+bob;
    const bead=(a,r,y,size,c)=>oval(Math.cos(a)*r,cy+y,Math.sin(a)*.222,size,size,size,c);
    if(accessory556==='stone'){
      for(let j=0;j<20;j++){const a=j*Math.PI/10;bead(a,.239,-.143*Math.sin(a)**2,.027,j%2?trim:color)}
      oval(0,cy-.194,.229,.043,.063,.029,color);
    }else if(accessory556==='egypt'){
      for(let j=0;j<5;j++)band(0,cy+.064-j*.033,0,.19+j*.046,.036,.197+.013*j,j%2?color:trim)
      for(let j=0;j<12;j++)bead(j*Math.PI/6,.354,-.084,.022,'#183b65');
    }else if(accessory556==='weimar'){
      band(0,cy+.012,0,.204,.102,.213,color);band(0,cy+.04,0,.208,.016,.218,trim);
      for(const side of [-1,1]){
        const end=(a,i)=>[side*.105+a+.024*Math.sin(i*.48+seconds*2)*amount,cy+.05-i*.055,side*(.218+i*.008)];
        for(let i=0;i<10;i++)face([end(-.054,i),end(.054,i),end(.054,i+1),end(-.054,i+1)],i===7||i===9?trim:color);
        for(let k=-2;k<=2;k++)link(end(k*.022,10),end(k*.022,11),.008,.005,trim)
      }
    }else{
      const green=accessory556==='medieval';
      shells([[0,cy-(green?.15:.04),0,.41,.254],[0,cy+.03,0,.37,.242],[0,cy+.103,0,.17,.148]],color,16);
      if(green)oval(0,cy-.102,-.214,.196,.225,.112,color);
      const cloth=(j,k)=>{let a=j/5;return [a*(.305+.017*k),cy-.128*k+.068*a*a,-.27-.022*Math.cos(j*2)-k*(.01+.028*amount)+.007*k*Math.sin(phase+seconds*2+a)]};
      for(let j=-5;j<5;j++)for(let k=0;k<(green?3:7);k++)face([cloth(j,k),cloth(j+1,k),cloth(j+1,k+1),cloth(j,k+1)],k===(green?2:6)?trim:worldTint(color,.94+.08*Math.sin(j*2)));
      oval(.112,cy+.005,.241,.052,.054,.024,trim);
    }
  }
  if(gear?.cloak){
    oval(0,1.495+bob,-.225,.25,.115,.113,'#a4744b');
    shells([[0,1.406+bob,0,.443,.243],[0,1.506+bob,0,.43,.239],[0,1.591+bob,0,.19,.175]],'#a4744b',12);
    for(let i=-5;i<=5;i++){
      const x=i*.068,y=.81+bob+.012*i*i+.034*Math.sin(i*7+phase)*amount;
      const back=-.292-.09*amount-.018*Math.sin(i+seconds*3);
      face([[x-.036,1.5+bob,-.315],[x+.036,1.5+bob,-.315],[x+.036,y,back],[x,y-.082,back],[x-.036,y,back]],i%2?'#845638':'#9d6d49');
      oval(x,1.435+bob,-.322,.06,.076,.056,'#dbbd8c');
    }
    for(const side of [-1,1]){
      for(let i=0;i<5;i++){
        const x=side*(.06+i*.077);
        oval(x,1.52+bob-i*.018,.245-i*.014,.067,.068,.046,i%2?'#d2aa78':'#eed6a7');
      }
    }
    oval(0,1.476+bob,.27,.055,.055,.026,'#b17f41');
    oval(0,1.476+bob,.293,.031,.031,.018,'#5d9998');
  }
  }
  const head=1.80+bob, hz=older?.075:0;
  band(0,1.55+bob,hz,.10,.14,.106,person.skin);
  headPart=true;
  const [fw,jaw,chin,spacing,eyeH,slant,brow,nw,projection,mw,smile]=person.features;
  const skin=person.skin,hair=person.hair,shade=worldTint(skin,.77);
  // Raised cheekbones, narrower temples, curved jaw and projecting chin.
  shells([[0,head-chin,hz+.066,0,0],[0,head-chin+.028,hz+.05,jaw*.61,.104],
    [0,head-.138,hz+.017,jaw,.161],[0,head-.098,hz+.008,(jaw+fw)*.49,.18],[0,head-.055,hz,fw*.98,.194],
    [0,head+.038,hz,fw,.19],[0,head+.134,hz-.009,fw*.93,.168],
    [0,head+.225,hz-.021,fw*.61,.107],[0,head+.264,hz,0,0]],skin,20);
  const mark=(pts,color)=>face(pts.map(([x,y,d=0])=>[x,head+y,hz+.197-2.6*x*x+d]),color);
  function patch(x,y,w,h,d,c){
    mark(Array.from({length:8},(_,i)=>[x+w*Math.cos(i*Math.PI/4),y+h*Math.sin(i*Math.PI/4),d]),c);
  }
  const blink=1-.94*Math.max(0,1-Math.abs((clock+seed)%4.7-2)/.124)*idle;
  for(const s of [-1,1]){
    oval(s*fw,head-.018,hz-.002,.032,.057,.032,skin);
    oval(s*(fw+.012),head-.018,hz+.018,.016,.034,.013,shade);
    if(dress||longSkirt)oval(s*fw,head-.073,hz+.016,.018,.023,.019,dress?'#fff5df':'#deb454');
    const eye=(pts,c)=>mark(pts.map(([u,v,z])=>[s*(spacing+u),.023+v*blink+slant*u/.045,z]),c);
    eye([[-.046,0,0],[-.016,eyeH,0],[.015,eyeH,0],[.046,0,0],[.01,-eyeH*.84,0],[-.019,-eyeH*.65,0]],'#f7e6d6');
    const x=s*spacing;
    patch(x,.023,.016,eyeH*blink,.005,person.iris);
    patch(x,.023,.009,.73*eyeH*blink,.009,'#251c1a');
    patch(x-.005,.023+.005*blink,.004,.004*blink,.012,'#fffae9');
    const ink=older?'#726055':worldTint(hair,.66);
    eye([[-.045,0,.013],[-.014,eyeH+.006,.013],[.017,eyeH+.006,.013],[.05,0,.013],[.013,eyeH-.002,.013],[-.014,eyeH-.002,.013]],ink);
    eye([[-.038,-.003,.009],[.011,-eyeH*.84,.009],[.043,-.004,.009],[.013,-eyeH-.003,.009]],shade);
    patch(x+.007,.021-.39*eyeH*blink,.003,.002*blink,.012,'#d7c197');
    const arch=.071+slant+(dress?.008:0);
    mark([[s*.027,.06],[s*.036,.06+brow],[s*.092,arch+brow],[s*.142,arch-.012],[s*.095,arch-.002]],ink);
    if(older||suit){
      mark([[s*.127,.016],[s*.161,.023],[s*.135,.011]],shade);
      mark([[s*.051,-.063],[s*.085,-.097],[s*.091,-.117],[s*.081,-.1]],shade);
    }
    if(neele||anti)for(let k=0;k<4;k++)patch(s*(.055+k*.021),-.031+.007*Math.sin(k*4),.003,.003,0,shade);
    mark([[0,.046,0],[s*nw,-.046,.003],[0,-.038,projection]],worldTint(skin,s===1?.92:1.04));
    mark([[s*nw,-.046,.003],[0,-.038,projection],[0,-.062,.003]],shade);
  }
  const lip=dress?'#92363a':hus?'#673327':worldTint(skin,.61);
  const my=-chin*.49-(mur?.004*windowAt(6,6.2,9,9.6)*(1+Math.sin(14*clock)):0);
  for(const s of [-1,1]){
    mark([[0,my+.007],[s*.023,my+.012],[s*mw,my+smile],[s*mw*.63,my-.005],[0,my-(hus?.018:.012)]],lip);
    if(smile>.017)mark([[0,my+.005,.006],[s*mw*.77,my+smile*.65,.006],[s*.027,my-.004,.006],[0,my-.005,.006]],'#fff0d9');
  }
  if(legion){
    shells([[0,head+.104,hz,.252,.252],[0,head+.22,hz-.017,.235,.22],[0,head+.31,hz-.027,.158,.15],[0,head+.357,hz,0,0]],'#97a6af',18);
    band(0,head+.101,hz,.265,.035,.267,'#dac07a');
    band(0,head+.14,hz,.255,.026,.248,'#566370');
    oval(0,head+.024,hz-.213,.245,.039,.127,'#748594');
    for(const s of [-1,1]){
      const cheek=(x,y,z)=>[x*s,head+y,hz+z];
      face([cheek(.224,.12,.102),cheek(.168,.05,.156),cheek(.127,-.154,.159),cheek(.206,-.112,.048)],'#a2acb0');
      oval(...cheek(.189,.033,.15),.017,.02,.018,'#e7b553');
    }
    if(otto)oval(0,head-.184,hz+.097,.129,.11,.092,hair);
    if(mur)for(const s of [-1,1])mark([[0,-.074,.003],[s*.052,-.077,.003],[s*.081,-.091,.003],[s*.018,-.085,.003]],'#664430');
  }else{
  // Hairline, temples and nape stay on the rotating head.
  oval(0,head+.173,hz-.024,fw+.023,.14,.218,hair);
  oval(0,head+.046,hz-.109,fw+.008,.197,.12,hair);
  for(const s of [-1,1]){
    oval(s*(fw-.018),head+.079,hz-.002,.039,.096,.109,hair);
    if(dress||mira)oval(s*.188,head-.015,hz-.041,.063,.193,.133,hair);
    if(helene||neele)for(let k=0;k<4;k++)
      oval(s*(.145+.056*Math.sin(k*.91)),head+.191-.056*k,hz+.092-.036*k,.06,.073,.085,k%2?hair:worldTint(hair,.88));
    if(otto){
      oval(s*.105,head-.157,hz+.084,.079,.12,.079,hair);
      oval(s*.047,head-.087,hz+.181,.061,.024,.021,'#eae2d3');
    }
  }
  if(!anti&&!suit&&!dress&&!otto)band(0,head+.139,hz-.009,fw+.012,.088,.202,hair);
  if(otto)oval(0,head-.207,hz+.092,.135,.102,.095,hair);
  if(helene)oval(0,head+.022,hz-.213,.133,.137,.109,hair);
  if(mira||sam||neele||helene)for(let j=-3;j<=3;j++){
    const x=j*.052;
    oval(x,head+(mira?.16:sam?.21:.218)+.017*Math.sin(j*2.7),hz+.132-x*x*2,
      .056,mira?.071:.057,.061,worldTint(hair,1+.11*Math.cos(3*j)));
  }
  if(sam)for(let j=0;j<10;j++)oval(.16*Math.sin(.628*j),head+.235,.133*Math.cos(.628*j)-.02,.067,.064,.076,j%2?hair:'#38241c');
  if(anti){
    // Spirals fall from the edge of the beanie. One strand follows the right hand.
    for(const s of [-1,1])for(let j=0;j<4;j++){
      const locks=[];
      for(let k=0;k<=13;k++){
        const f=k/13,a=k*1.27+j*2+.16*sway;
        const tug=j===0&&s===1?curl*Math.sin(f*Math.PI):0;
        locks.push([s*(.193+.098*f-.024*j+.026*Math.cos(a)+tug*(.04+.024*Math.sin(6*clock))),
          head+.117-f*(.61+.032*j)+.032*tug*Math.sin(6*clock),
          .075-.098*j+.033*Math.sin(a)+f*(j===0?.12:-.085)+.04*tug,
          .068-.027*f,.075-.026*f]);
      }
      shells(locks,j%2?'#593829':'#422b21',5);
    }
    if(!period){
    oval(0,head+.205,-.038,.251,.201,.244,'#1b1b20');
    band(0,head+.1,-.025,.263,.116,.249,'#26262b');
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12;
      const rib=(u,y)=>[.265*Math.sin(u),head+y,.251*Math.cos(u)-.025];
      face([rib(a,.104),rib(a+.055,.104),rib(a+.055,.21),rib(a,.21)],'#35353a');
    }
    if(ears>.002)for(const s of [-1,1]){
      const root=head+.287;
      const A=[s*.056,root,.087],B=[s*.264,root-.06,.064],C=[s*.254,root+.246*ears,.007],D=[s*.14,root,-.145];
      if(ears>.18){
        face([A,B,C],'#817971');face([A,D,C],'#bdb5ab');face([B,D,C],'#494849');
        face([[s*.111,root+.014,.102],[s*.23,root-.005,.092],[s*.235,root+.172*ears,.049]],'#edd6bd');
      }
    }
  }
  }
  if(hus)for(let i=0;i<16;i++){
    const a=i*Math.PI/8+.17,r=.238;if(Math.sin(a)>.85)continue;
    const tip=[r*Math.cos(a)+.022*sway,head-.117+.102*Math.sin(a)-.022*Math.cos(i*4),r*Math.sin(a)-.008];
    const mid=[.226*Math.cos(a),head+.115,.224*Math.sin(a)];
    link([.07*Math.cos(a),head+.28,.069*Math.sin(a)],mid,.029,.03,person.hair);
    link(mid,tip,.031,.023,i%2?person.hair:'#332723');
  }
  if(mur){
    for(let i=-2;i<=2;i++)oval(.067*i,head+.174+.013*Math.sin(i*3),.122,.087,.079,.094,person.hair);
    for(const s of [-1,1])mark([[0,-.074,.003],[s*.052,-.077,.003],[s*.081,-.091,.003],[s*.018,-.085,.003]],'#664430');
  }
  if(person.look==='skirt') oval(0,head-.011,hz-.146,.222,.217,.132,person.hair);
  if(!period&&(suit||dress||person.look==='tweed')){
    const hat=dress?person.coat:suit?'#574d40':'#766655';
    if(dress)for(let i=0;i<5;i++)oval(-.199+.036*Math.cos(i*1.257),head+.185+.035*Math.sin(i*1.257),.143,.031,.029,.024,'#c38b54');
    const hatLift=.035*hatMove;
    band(0,head+.119+hatLift,hz+.008,dress?.238:.266,.044,dress?.22:.233,hat);
    oval(0,head+.216+hatLift,hz-.019,dress?.224:.237,dress?.158:suit?.17:.119,.213,hat);
    band(0,head+.163+hatLift,hz-.019,.231,.046,.219,person.accent);
  }
  if(person.camera){
    oval(0,head+.21,-.19,.10,.10,.105,person.hair);
    oval(-.045+sway*.06,head+.037,-.29,.108,.223,.103,person.hair);
  }
  if(person.glasses)for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    oval(.165*Math.cos(a),head+.179+.033*Math.sin(i*2),.135*Math.sin(a),.089,.099,.085,person.hair);
  }
  if(period){
    band(0,head+.126,hz,.257,.038,.24,'#dfb04d');
    oval(0,head+.143,hz+.243,.035,.041,.018,'#0e8389');
  }
  }
  if(otto||person.glasses){
    for(const s of [-1,1])face([[s*.137,head+.034,hz+.215],[s*.204,head+.024,hz],[s*.204,head+.011,hz],[s*.137,head+.023,hz+.215]],'#514338');
    for(const side of [-1,1]){
      const x=side*spacing,z=hz+.215,y=head+.034+.015*(reach-hatMove)*(otto?1:0);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,b=(i+1)*Math.PI/4;
        const p=(angle,r)=>[x+Math.cos(angle)*r,y+Math.sin(angle)*r*.75,z];
        face([p(a,.064),p(b,.064),p(b,.052),p(a,.052)],'#5d5147');
      }
    }
    face([[-.02,head+.049,hz+.214],[.02,head+.049,hz+.214],[.02,head+.038,hz+.214],[-.02,head+.038,hz+.214]],'#5d5147');
  }
}
function drawTraveler() {
  const mud=inMarsh();
  const y=hall&&worldFinale?.gate?.n ? .38*(1-travelEase((Math.hypot(px-worldFinale.gate.x,pz-worldFinale.gate.z)-.8)/.55)) : examMode?0:terrain(px,pz)-(mud?.14:0);
  const position=localFrame(px,pz,Math.sin(heading),Math.cos(heading));
  travelerModel(travelers[travelerId],walk,gait,(vertices,color)=>{
    poly(vertices.map(([x,height,z])=>position(x+(mud?Math.sin(walk)*gait*.08*height:0),height+y,z+(mud?gait*.14*height:0))),color);
  },mud,runBlend*gait,neckTurn,restTime,fur556()?stoneOutfit:stone&&!hall?campGear:null);
}
function travelerPortrait(canvas,profile,gear=null) {
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  const width=canvas.width,height=canvas.height, faces=[];
  const point=([x,y,z])=>[width*.5+height*.385*(x*.91-z*.41),height*.91-height*.38*y+height*.045*z,x*.41+z*.91];
  travelerModel(profile,0,0,(vertices,color)=>{
    const points=vertices.map(point);
    faces.push({points,color,depth:points.reduce((sum,p)=>sum+p[2],0)/points.length});
  },false,0,0,0,gear,true);
  faces.sort((a,b)=>a.depth-b.depth);
  ctx.clearRect(0,0,width,height);
  for(const {points,color} of faces){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
}
