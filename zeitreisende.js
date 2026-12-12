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
let travelerId='mira';
function savedTraveler(player){
  return typeof player.traveler==='string'&&Object.hasOwn(travelers,player.traveler)
    ?player.traveler:player.female?'clara':'emil';
}

function travelerModel(person,phase,amount,emit,mud=false) {
  const teen=person.body==='teen',older=person.body==='older';
  const h=teen?.91:older?.95:1;
  const slim=person.female?.89:1.04;
  const widthScale=person.female?.90:1,depthScale=person.female?.94:1;
  const sway=Math.sin(phase)*amount;
  const bob=(mud?.048:.025)*amount*(1-Math.cos(phase*2));
  function face(points,color) {emit(points.map(([x,y,z])=>[x*widthScale,y*h,z*depthScale]),color);}
  function shells(rings,color,segments=8){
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
    shells([[x,y-ry,z,0,0],[x,y-ry*.59,z,rx*.83,rz*.83],[x,y+ry*.28,z,rx,rz],[x,y+ry*.78,z,rx*.72,rz*.72],[x,y+ry,z,0,0]],color);
  }
  function band(x,y,z,w,t,d,color) {
    shells([[x,y,z,0,0],[x,y,z,w,d],[x,y+t,z,w,d],[x,y+t,z,0,0]],color);
  }
  const dress=person.look==='dress',skirt=person.look==='skirt',suit=person.look==='suit',baggy=person.look==='baggy';
  const longSkirt=person.look==='long-skirt', wearsSkirt=skirt||dress||longSkirt;
  const waist=1.05+bob,hem=(longSkirt?.285:skirt?.58:.45)+bob;
  const flare=skirt?.375:longSkirt?.318:.295;
  const skirtDepth=longSkirt?.247:.259;
  for(const side of [-1,1]){
    const t=phase+(side===1?Math.PI:0);
    const z=(longSkirt?.145:wearsSkirt?.235:.31)*Math.sin(t)*amount*(mud?.73:1);
    const lift=(longSkirt?.076:wearsSkirt?.105:.13)*Math.max(0,Math.cos(t))*amount*(mud?2.45:1);
    const x=side*(wearsSkirt?.126:.15),ankle=.13+lift;
    const width=baggy?.145:person.female?.088:.108;
    if(wearsSkirt){
      // End the shins just inside the hem. Hidden upper-leg geometry cannot
      // project through the garment or show through the Canvas painter.
      const offset=z*(longSkirt?.50:.34);
      const top=hem+.018;
      shells([[x,ankle,z,width*.72,.082],[x,(ankle+top)/2,(z+offset)/2,width*.84,.085],
        [x,top,offset,width*.80,.078]],skirt?person.skin:dress?'#a57d72':person.legs);
    } else {
      shells([[x,ankle,z,width*.79,.105],[x,.53+lift*.48,z*.56,width,.12],
        [x,.98+bob,0,width*1.12,.15]],person.legs);
    }
    const sole=teen?'#e1ddc9':'#403632',upper=teen?(skirt?'#ece2d4':'#485e64'):'#563f34';
    band(x,lift+.018,z+.08,.113,.047,.205,sole);
    oval(x,lift+.092,z+.088,.106,.07,.191,upper);
    if(teen) for(let i=0;i<3;i++) {
      const zz=z+.085+i*.033;
      face([[x-.062,lift+.145-i*.004,zz],[x+.062,lift+.145-i*.004,zz],[x+.058,lift+.144-i*.004,zz+.012],[x-.058,lift+.144-i*.004,zz+.012]],'#e4e0ce');
    }
    const shoulder=side*.34*slim,isCane=older&&side===1;
    const hz=isCane?.33+sway*.09:-side*sway*(person.briefcase&&side===1?.085:.23);
    const hy=isCane?.91+.025*Math.sin(phase):.88+bob;
    const hx=isCane?.43:side*.39*slim;
    shells([[hx,hy,hz,.077,.076],[side*.40*slim,1.14+bob,hz*.56,.091,.092],
      [shoulder,1.48+bob,0,.112,.112]],person.coat);
    oval(hx,hy-.047,hz,.075,.09,.07,person.skin);
    if(person.look==='sport'){
      for(const dz of [-.032,.012])face([[shoulder+side*.11,1.48+bob,dz],[shoulder+side*.11,1.48+bob,dz+.018],[hx+side*.082,hy,hz+dz+.018],[hx+side*.082,hy,hz+dz]],'#f6e8cb');
    }
    if(person.briefcase&&side===1){
      function leather(x,y,z,w,h,d,color){
        const pts=Array.from({length:8},(_,i)=>[hx+x+(i&1?w:-w),hy+y+(i&2?h:-h),hz+z+(i&4?d:-d)]);
        for(const f of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]])face(f.map(i=>pts[i]),color);
      }
      leather(.04,-.39,0,.086,.20,.305,'#753c21');
      leather(.13,-.29,0,.012,.102,.3,'#9b542b');
      leather(.016,-.078,0,.023,.02,.12,'#60341c');
      for(const sign of [-1,1]){
        leather(.016,-.14,sign*.105,.018,.065,.016,'#60341c');
        leather(.15,-.43,sign*.17,.01,.115,.023,'#542c17');
        leather(.162,-.42,sign*.17,.006,.029,.03,'#e2af55');
      }
    }
    if(isCane){
      const planted=hz+.10+sway*.13;
      shells([[hx+.054,.025,planted,.029,.03],[hx+.013,hy-.08,hz+.03,.031,.03]],'#71513a',6);
      oval(hx+.01,hy-.069,hz+.065,.04,.031,.102,'#594332');
      band(hx+.054,.011,planted,.035,.045,.033,'#3b3736');
    }
  }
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
  shells([[0,wearsSkirt?1.00+bob:.90+bob,0,.275*slim,.181],[0,1.24+bob,0,.260*slim,.18],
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
  } else if(teen){
    oval(0,1.435+bob,-.14,.20,.15,.14,worldTint(person.coat,.83));
    for(const side of [-1,1]) face([[side*.14,1.53+bob,.165],[side*.21,1.49+bob,.171],
      [side*.18,1.02+bob,.187],[side*.13,1.02+bob,.19]],person.accent);
  }
  const head=1.80+bob, hz=older?.075:0;
  band(0,1.55+bob,hz,.10,.14,.106,person.skin);
  oval(0,head,hz,.207,.255,.188,person.skin);
  for(const side of [-1,1]){
    oval(side*.194,head-.013,hz,.045,.070,.055,person.skin);
    oval(side*.079,head+.031,hz+.173,.038,.023,.026,'#e1d3c4');
    oval(side*.082,head+.031,hz+.194,.016,.018,.014,'#34302c');
    oval(side*.080,head+.071,hz+.170,.046,.012,.021,person.hair);
  }
  oval(0,head-.012,hz+.187,.032,.054,.047,person.skin);
  oval(0,head-.097,hz+.174,.061,.012,.017,'#774e45');
  oval(0,head+.156,hz-.029,.212,.142,.192,person.hair);
  if(person.look==='skirt') oval(-.116,head-.060,hz-.174,.116,.27,.11,person.hair);
  if(suit||dress||person.look==='tweed'){
    const hat=dress?person.coat:suit?'#574d40':'#766655';
    band(0,head+.119,hz+.008,dress?.238:.266,.044,dress?.22:.233,hat);
    oval(0,head+.193,hz-.025,dress?.209:.226,dress?.153:.108,.193,hat);
    band(0,head+.163,hz-.023,.215,.039,.192,person.accent);
  }
  if(person.camera){
    oval(0,head+.21,-.19,.10,.10,.105,person.hair);
    oval(-.045+sway*.06,head+.037,-.29,.108,.223,.103,person.hair);
  }
  if(person.glasses)for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    oval(.165*Math.cos(a),head+.179+.033*Math.sin(i*2),.135*Math.sin(a),.089,.099,.085,person.hair);
  }
  if(older||person.glasses){
    for(const side of [-1,1]){
      const x=side*.078,z=hz+.208,y=head+.034;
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
  const y=examMode?0:terrain(px,pz)-(mud?.14:0);
  const position=localFrame(px,pz,Math.sin(heading),Math.cos(heading));
  travelerModel(travelers[travelerId],walk,gait,(vertices,color)=>{
    poly(vertices.map(([x,height,z])=>position(x+(mud?Math.sin(walk)*gait*.08*height:0),height+y,z+(mud?gait*.14*height:0))),color);
  },mud);
}
function travelerPortrait(canvas,profile) {
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  const width=canvas.width,height=canvas.height, faces=[];
  const point=([x,y,z])=>[width*.5+height*.385*(x*.91-z*.41),height*.91-height*.38*y+height*.045*z,x*.41+z*.91];
  travelerModel(profile,0,0,(vertices,color)=>{
    const points=vertices.map(point);
    faces.push({points,color,depth:points.reduce((sum,p)=>sum+p[2],0)/points.length});
  });
  faces.sort((a,b)=>a.depth-b.depth);
  ctx.clearRect(0,0,width,height);
  for(const {points,color} of faces){
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
}
