'use strict';

const huntingParty={n:'Jägergruppe · Minispiele',x:2,z:5,height:2.7,kind:'stone-info'};
const partyMembers=[[.8,5.2,2.4],[2,5.6,3],[3.3,4.7,3.8]];
function drawHuntingParty(){
  if(!awards.stone||Math.hypot(px-2,pz-5)>65)return;
  partyMembers.forEach(([x,z,a],i)=>earlyWorker(x,z,a,'hunter',['#9c613a','#71472b','#c18c54'][i],.11*Math.sin(sceneTime+i)));
}
const iceGames=(()=>{
  const names=['Jagd im Eiszeittal','Flucht vor dem Höhlenlöwen'];
  const animals=['Mammut','Höhlenlöwe','Wisent','Wollnashorn','Riesenhirsch'];
  const tools=['Speer','Bogen','Steinschleuder'];
  let best=[0,0],sound=true;
  function restore(scores){
    best=names.map((_,i)=>Number.isSafeInteger(scores?.[i])&&scores[i]>=0?scores[i]:0);
  }
  function allowed(){return stone&&!hall&&!examMode&&!!awards.stone;}
  function menu(){
    if(!allowed())return;
    show(`<section class="iceMenu"><small>★ STEINZEITPOKAL</small><h2>Bei der Jägergruppe</h2>
      <p>Wähle dein Abenteuer. Jedes Spiel hat fünf Level und drei Herzen. Speichere danach deinen Spielstand, um deine Rekorde mitzunehmen.</p>
      ${names.map((name,i)=>`<button data-game="${i}"><strong>${name}</strong><br>${i?'Springe, rutsche und sammle Bernstein auf fünf Strecken.':'Tippe auf die Tiere. Schaffe das Ziel vor Ablauf der Zeit.'}<br>Highscore · ${best[i]}</button>`).join('')}
      <button onclick="closePanel()">Weiter erkunden</button></section>`);
    P.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>play(+b.dataset.game));
  }
  function cue(from,to,length,shape='sine',volume=.06,delay=0,flutter=0){
    if(!sound)return;
    try{
      const ctx=selectMusic.effectsContext();
      if(!ctx)return;
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
      const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay;
      osc.type=shape;
      for(let i=0;i<=24;i++){
        const f=i/24;
        osc.frequency.linearRampToValueAtTime(from+(to-from)*f+flutter*Math.sin(i*2.1),start+length*f);
      }
      gain.gain.setValueAtTime(0,start);
      gain.gain.linearRampToValueAtTime(volume,start+.016);
      gain.gain.exponentialRampToValueAtTime(.0001,start+length);
      osc.connect(gain).connect(ctx.destination);osc.start(start);osc.stop(start+length);
    }catch{}
  }
  function call(id){
    if(id===1){
      const ctx=sound&&selectMusic.effectsContext();
      if(!ctx)return;
      const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.53),ctx.sampleRate);
      const data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*.24*(1-i/data.length);
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      filter.type='bandpass';filter.frequency.value=3500;src.buffer=buffer;
      src.connect(filter).connect(ctx.destination);src.start();
      cue(132,48,.5,'sawtooth',.045,0,20);
    }else if(id===0){
      cue(340,815,.48,'sawtooth',.066,0,27);cue(730,315,.55,'triangle',.13,.19,32);
    }else if(id===2){
      cue(115,81,.98,'triangle',.18,0,3);cue(233,162,.95,'sine',.1,.06,6);
    }else if(id===3){
      for(const d of [0,.2])cue(112,43,.27,'sawtooth',.08,d,23);
    }else{
      cue(179,320,.47,'sawtooth',.058,0,12);cue(298,102,.83,'sawtooth',.065,.24,15);
    }
  }
  function play(mode){
    if(!allowed())return;
    show(`<section class="iceArcade">
      <header><strong>${names[mode]}</strong><span id="iceStats"></span></header>
      <div class="iceStage"><canvas width="1440" height="675" aria-label="${names[mode]}"></canvas>
      <div class="iceCard"><h2></h2><p></p><button class="next"></button></div></div>
      <footer>${mode?'<button class="jump">↑ Springen</button><button class="duck">↓ Rutschen</button>':tools.map((label,i)=>`<button data-tool="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}
      <button class="sound"></button><button class="pause">Pause</button><button class="leave">Zur Gruppe</button></footer></section>`);
    const root=P.querySelector('.iceArcade'),find=s=>root.querySelector(s);
    const canvas=find('canvas'),c=canvas.getContext('2d'),card=find('.iceCard');
    c.scale(1.5,1.5);
    const tau=Math.PI*2;
    let level=1,score=0,hearts=3,state='ready',time=0,last=0,tool=0,spawn=0,hits=0;
    let targets=[],items=[],sparks=[],shots=[],cooldown=0,dist=0,heroY=0,velocity=0,grace=0,streak=0;
    let record=false,animation,wave=0;
    const huntDuration=36;
    const goal=()=>8+2*level,finish=()=>trailLength||1;
    const controller=new AbortController();
    function ellipse(x,y,w,h,col,angle=0){
      c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fill();
    }
    function line(points,col,width){
      c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();
      points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
    }
    function shape(points,col){
      c.fillStyle=col;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();
    }
    function label(str,x,y,size,color='#fff9da'){
      c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillStyle=color;c.fillText(str,x,y);
    }
    function landscape(){
      const sky=c.createLinearGradient(0,0,0,300);
      sky.addColorStop(0,['#427aa1','#398e9c','#78669c','#243858','#b05c42'][level-1]);
      sky.addColorStop(1,'#ffdea4');c.fillStyle=sky;c.fillRect(0,0,960,450);
      ellipse(744,97,46,46,'#fff3c2');
      for(let i=-1;i<7;i++){
        const x=i*210-(dist*.06)%210,y=63+35*Math.cos(i*2);
        shape([[x-160,255],[x,y],[x+175,255]],'#657b91');
        shape([[x,y],[x+175,255],[x+35,205]],'#475974');
        shape([[x-62,y+75],[x,y],[x+70,y+77],[x+24,y+53],[x+4,y+72],[x-19,y+47]],'#f5efe2');
      }
      for(let row=0;row<2;row++){
        const gap=row?79:39;
        for(let i=-1;i<28;i++){
          const x=i*gap-(dist*(row?.42:.21))%gap,y=211+row*36+14*Math.sin(i);
          const h=46+row*37+34*Math.cos(i*1.7);
          for(let j=0;j<3;j++){
            const r=h*(.28-.045*j),v=y-j*h*.24;
            shape([[x-r,v],[x,v-h*.55],[x+r,v]],row?'#254c4b':'#426268');
            shape([[x-r*.68,v-h*.17],[x,v-h*.55],[x+r*.62,v-h*.2],[x,v-h*.26]],'#b8d5d5');
          }
        }
        ellipse(480,380,850,175-row*34,row?'#dceae5':'#92b6be');
      }
      for(let j=0;j<32;j++){
        const x=((j*197-dist*.83)%1020+1020)%1020-30;
        ellipse(x,262+j*63%186,18+j%21,2.8,'#b8d3d5');
      }
      if(mode){
        c.fillStyle='#594838';c.fillRect(0,369,960,81);
        c.fillStyle='#a77046';c.fillRect(0,374,960,17);
        for(let j=-1;j<26;j++)ellipse(j*44-dist%44,370,31,9,'#f8f2dc');
      }
    }
    function approach(a){
      const {id,x,y,size}=a, p=a.depth*36, s=Math.sin(p), stag=id===4;
      const fur=['#92512d','#cc7c34','#663e2a','#81746e','#ab6534'][id],dark=['#562f24','#74411e','#392824','#493e42','#573524'][id],bone='#fff1ca';
      c.save();c.translate(x,y);c.scale(size,size);
      ellipse(0,0,42,6,'#24454245');
      for(const d of [-1,1]){
        const lift=Math.max(0,d*s)*14;
        line([[d*24,-45],[d*26,-20],[d*24,-6-lift]],dark,stag?7:13);
        line([[d*13,-44],[d*14,-22-lift],[d*13,-19+lift]],fur,stag?8:16);
        ellipse(d*13,-19+lift,stag?5:9,5,dark);
      }
      c.translate(s*2,-54-Math.abs(s)*5);
      ellipse(0,-3,stag?25:36,38,dark);ellipse(0,-9,stag?22:34,34,fur);
      if(stag)c.translate(0,-24);
      for(const d of [-1,1]){
        c.save();c.scale(d,1);
        ellipse(24,-23,id===0?14:8,id===0?21:12,dark,.8);
        if(stag){
          line([[9,-30],[23,-48],[46,-55],[57,-73]],bone,5);
          for(let k=0;k<3;k++)line([[24+k*10,-49-k*3],[21+k*10,-63-k*4]],bone,4);
        }
        if(id===2)line([[16,-22],[34,-25],[43,-41]],bone,6);
        c.restore();
      }
      ellipse(0,-10,stag?18:24,27,fur);ellipse(0,4,stag?12:18,13,dark);
      for(const d of [-1,1]){
        ellipse(d*11,-14,6,7,'#fff9e8');ellipse(d*10,-13,3,4,'#291923');
        ellipse(d*6,2,2,3,'#211b1b');
        if(!id)line([[d*11,7],[d*24,16],[d*36,10],[d*40,-2]],bone,5);
      }
      if(!id)line([[0,1],[0,20],[s*10,36],[s*14+4,33]],fur,11);
      if(id===3)shape([[-7,1],[1,-28],[7,1]],bone);
      if(id===1)ellipse(0,0,8,5,'#301e21');
      c.restore();
    }
    function beast(id,x,y,scale,dir,phase,fall=-1){
      const wool=id===0,bull=id===2,stag=id===4,lion=id===1;
      const fur=['#92512d','#cc7c34','#663e2a','#81746e','#ab6534'][id],dark=['#562f24','#74411e','#392824','#493e42','#573524'][id];
      const down=fall>=0,t=down?Math.min(1,fall/.56):0;
      ellipse(x,y,scale*69,scale*8,'#24454236');
      c.save();c.translate(x,y-scale*(49-16*t+Math.sin(t*Math.PI)*42));c.scale(scale*dir,scale);
      c.rotate(t*(id%2?Math.PI*.87:-Math.PI*.91));
      const stride=down?0:Math.sin(phase),neck=stag?29:0;
      line([[-48,-6],[-67,1+stride*6],[-72,14+stride*8]],dark,5);
      ellipse(-72,14+stride*8,5,8,dark);
      for(let j=0;j<4;j++){
        const hip=j%2?33:-35,swing=Math.sin(phase+(j===0||j===3?0:Math.PI));
        const foot=hip+17*swing,base=48-(down?10:Math.max(0,Math.cos(phase+(j===0||j===3?0:Math.PI))*14));
        line([[hip,6],[hip+swing*5,26],[foot,base-4]],j<2?dark:fur,stag?7:wool?17:12);
        ellipse(foot+2,base-3,stag?6:10,5,dark);
      }
      c.translate(0,-Math.abs(stride)*3);
      ellipse(-3,-4,55,stag?23:34,fur);
      ellipse(-15,-16,34,13,'#fff3b324');
      if(wool||bull){
        ellipse(21,-22,35,27,fur);
        for(let i=0;i<10;i++)shape([[-49+i*9,8],[-44+i*9,22+8*Math.sin(i*2)],[-36+i*9,9]],i%2?dark:fur);
      }
      if(stag)line([[33,0],[49,-42]],fur,19);
      c.translate(48,-14-neck+stride*3);
      if(stag)for(const d of [-1,1]){
        line([[d*6,-12],[d*21,-34],[d*33,-49],[d*36,-60]],'#f8d499',5);
        for(let j=0;j<3;j++)line([[d*(17+j*7),-30-j*8],[d*(12+j*7),-46-j*8]],'#f8d499',4);
      }
      if(bull)for(const d of [-1,1])line([[d*13,-10],[d*26,-16],[d*29,-28]],'#ffdd9b',7);
      ellipse(-16,-16,10,12,dark);ellipse(13,-16,8,11,dark);
      ellipse(1,0,wool?28:24,25,bull?dark:fur);
      if(wool)ellipse(-18,1,13,20,'#673825');
      ellipse(14,11,16,11,lion?'#ffe1a0':dark);
      if(id===3)shape([[17,9],[39,-18],[31,14]],'#ffe6b7');
      if(wool){
        line([[14,9],[22,25],[31,32],[44,27+stride*9]],fur,12);
        line([[3,11],[10,25],[23,28],[35,19]],'#fff1bf',5);
      }else ellipse(23,7,6,4,'#352427');
      for(const d of [-1,1]){
        const u=7+d*9;
        ellipse(u,-5,down?9:6,down?11:7,'#fffaf0');
        ellipse(u+(down?-d*4:2),down?-6+d*4:-4,3.3,4,'#27212a');
        line([[u-5,-15+d*2],[u+4,-17-d*2]],dark,2.7);
      }
      if(down){ellipse(15,16,7,6,'#361e2b');ellipse(17,21,5,7,'#fa8a84');}
      c.restore();
      if(down&&fall<1.6)for(let i=0;i<3;i++)label('★',x+Math.sin(fall*5+i*2.1)*39*scale,y-85*scale+6*Math.cos(i+fall*4),22*scale,'#c78118');
    }
    function points(n,x,y){
      score+=n;
      if(score>best[mode]){best[mode]=score;record=true;}
      sparks.push({x,y,n,age:0});
    }
    function stats(){
      const progress=mode?Math.min(100,Math.floor(dist/finish()*100))+' %':hits+'/'+goal()+' · '+Math.ceil(Math.max(0,huntDuration-time))+' s';
      const text='Level '+level+'/5   ·   '+'♥'.repeat(hearts)+'   ·   '+progress+'   ·   '+score+' P.   ·   Rekord '+best[mode];
      if(find('#iceStats').textContent!==text)find('#iceStats').textContent=text;
    }
    function message(title,body,button,action){
      card.hidden=false;find('h2').textContent=title;find('p').textContent=body;
      find('.next').textContent=button;find('.next').onclick=action;
      find('.pause').disabled=state!=='paused';
      find('.pause').textContent=state==='paused'?'Weiter':'Pause';
    }
    function resume(){
      state='playing';last=0;card.hidden=true;find('.pause').disabled=false;find('.pause').textContent='Pause';
      cue(410,610,.17);
    }
    function pause(){
      if(state==='paused'){resume();return;}
      if(state!=='playing')return;
      state='paused';message('Verschnaufpause','Level '+level+' · '+score+' Punkte','Weiter',resume);
    }
    let checkpoint;
    function retryTrail(){
      ({score,amber,shield}=checkpoint);
      hearts=3;
      startLevel();
    }
    function startLevel(){
      if(mode)checkpoint={score,amber,shield};
      time=dist=velocity=heroY=grace=hits=cooldown=streak=0;
      targets=[];items=[];sparks=[];shots=[];spawn=.1;wave=0;
      if(mode)buildTrail();
      resume();
    }
    function endLevel(success){
      if(!success){
        state='lost';cue(280,70,.7,'triangle',.15);
        message(mode?'Der Löwe hat dich eingeholt!':'Die Zeit ist um!',score+' Punkte · '+(record?'Neuer Highscore!':'Highscore '+best[mode]),mode?'Level '+level+' wiederholen':'Neuer Versuch',mode?retryTrail:restart);
        return;
      }
      points(150*level,480,150);
      if(level<5){
        state='between';
        [392,494,587].forEach((f,i)=>cue(f,f,.32,'triangle',.14,i*.11));
        message('Level '+level+' geschafft!',mode?trails[level][0]+' · '+trails[level][1]:score+' Punkte · Jetzt wird es schneller.','Level '+(level+1),()=>{level++;startLevel();});
      }else{
        state='won';time=0;
        [392,494,587,784,659,784,988,1175].forEach((f,i)=>cue(f,f,.53,'triangle',.15,i*.145));
        message('★ Sieg im Eiszeittal ★','Alle fünf Level geschafft! '+score+' Punkte · '+(record?'Neuer Highscore!':'Highscore '+best[mode]),'Noch einmal',restart);
      }
    }
    function restart(){hearts=3;level=1;score=0;record=false;amber=0;shield=false;startLevel();}
    function hunt(dt){
      spawn-=dt;cooldown=Math.max(0,cooldown-dt);
      if(spawn<=0){
        const id=Math.floor(Math.random()*5),dir=Math.random()<.5?-1:1;
        const lane=Math.floor(Math.random()*3),size=[1.11,.79,.95,.94,.84][id]*(.83+lane*.115);
        if(++wave%4===2){
          const offset=(Math.random()-.5)*660;
          targets.push({id,x:480+offset*.36,y:195,dir:offset>0?1:-1,offset,depth:0,
            scale:size,size:size*.41,fall:-1});
        }else targets.push({id,x:dir>0?-95:1055,y:253+lane*84,dir,size,speed:(98+level*37+Math.random()*50)/size,fall:-1});
        spawn=1.48-level*.14+Math.random()*.32;
      }
      for(const a of targets){
        if(a.fall>=0)a.fall=Math.min(2,a.fall+dt);
        else if(a.depth!==undefined){
          a.depth+=dt/(5.2-level*.42);
          const z=a.depth/(2.4-1.4*a.depth);
          a.x=480+a.offset*(.36+.64*z)+Math.sin(a.depth*18)*9*z;
          a.y=195+232*z;
          a.size=a.scale*(.41+1.16*z);
        }else a.x+=a.speed*a.dir*dt;
      }
      targets=targets.filter(a=>a.fall>=0||((a.depth===undefined||a.depth<1)&&a.x>-105&&a.x<1065)).sort((a,b)=>a.y-b.y);
      for(const s of shots)s.age+=dt;
      shots=shots.filter(s=>s.age<.2);
      if(time>=huntDuration&&hits>=goal()){endLevel(true);return;}
      if(time>=huntDuration&&hits<goal()){
        hearts--;if(!hearts){endLevel(false);return;}
        state='retry';message('Fast geschafft!',hits+' von '+goal()+' Treffern. Probiere das Level noch einmal.','Level wiederholen',startLevel);
      }
    }
    function action(x,y){
      if(state!=='playing')return;
      if(mode){
        if(jumps<2){
          slide=0;
          velocity=jumps===0?705:575;
          jumps++;
          cue(190*jumps,620*jumps,.21,'triangle',.13);
        }
        return;
      }
      if(cooldown>0)return;
      cooldown=[.58,.35,.19][tool];
      shots.push({x,y,age:0,tool});
      cue([370,620,890][tool],90,.13,'triangle',.09);
      const margin=[20,10,3][tool];
      const a=targets.slice().reverse().find(a=>a.fall<0&&(a.depth!==undefined?
        Math.hypot((x-a.x)/(34*a.size+margin),(y-a.y+(a.id===4?58:49)*a.size)/((a.id===4?55:46)*a.size+margin))<1:
        (Math.hypot((x-a.x)/(62*a.size+margin),(y-a.y+46*a.size)/(46*a.size+margin))<1||
        Math.hypot(x-a.x-a.dir*48*a.size,y-a.y+(a.id===4?89:60)*a.size)<32*a.size+margin)));
      if(a){
        a.fall=0;
        a.x=Math.max(60,Math.min(900,a.x));
        hits++;streak++;call(a.id);
        points(80+20*tool+Math.min(5,streak)*10,x,y);
      }else streak=0;
    }
    const trails=[
      ['Mammutsteppe','Tippe ins Bild zum Springen. Sammle Bernstein über Stämmen und Felsen. Fünf Stück geben dir einen Schutzschild.','lrllrlr'],
      ['Wald der Riesen','Tippe kurz vor tiefen Ästen auf „Rutschen“. Folge dem Bernstein am Boden.','blbrlblbr'],
      ['Am Schmelzwasser','Springe über die Strömung. Tippe in der Luft ein zweites Mal für einen Doppelsprung über breite Flussarme.','wlwWrlWwlw'],
      ['Kristallhöhle','Rutsche unter Fledermäusen hindurch. Überspringe die violetten Kristalle und sammle die hohen Sterne per Doppelsprung.','ckclkbckllc'],
      ['Pass der Nordlichter','Der letzte Anstieg! Achte auf die Pfeile und wechsle zwischen Sprung, Doppelsprung und Rutschen.','bWlckwrbcWklw']
    ];
    let slide=0,jumps=0,shield=false,amber=0,trailLength=0;
    function buildTrail(){
      slide=jumps=0;
      const route=trails[level-1][2];
      let x=620;
      for(const type of route){
        const low=type==='b'||type==='c';
        const wide=type==='W';
        const width=wide?326:type==='w'?136:68;
        items.push({type,x,low,width,coin:true,hit:false,bonus:wide||type==='k'});
        x+=Math.max(420,(235+38*level)*(wide?1.62:1.16))+Math.random()*124;
      }
      trailLength=x+140;
      find('header strong').textContent=trails[level-1][0];
    }
    function duck(){
      if(state!=='playing'||heroY>0||slide>0)return;
      slide=.74;
      cue(225,82,.2,'triangle');
    }
    function chase(dt){
      dist+=(235+level*38)*dt;
      heroY=Math.max(0,heroY+velocity*dt-875*dt*dt);
      velocity-=1750*dt;
      if(heroY<=0){velocity=0;jumps=0;}
      slide=Math.max(0,slide-dt);
      grace=Math.max(0,grace-dt);
      for(const item of items){
        const delta=item.x-dist;
        if(Math.abs(delta)>200)continue;
        const height=item.low?28:item.bonus?240:139;
        const reaches=item.low?slide>0:heroY+98>=height-12&&heroY<=height+24;
        if(item.coin&&Math.abs(delta)<35&&reaches){
          item.coin=false;
          points(item.bonus?150:75,215,365-height);
          cue(780,1120,.22);
          if(!shield&&++amber===5){
            shield=true;amber=0;
            cue(930,1530,.44,'triangle',.13,.14);
          }
        }
        const danger=item.low?slide<=0:heroY<({l:36,r:57,k:84,w:8,W:8}[item.type]);
        if(!item.hit&&Math.abs(delta)<item.width/2+6&&danger&&grace<=0){
          item.hit=true;grace=1.2;
          if(shield){shield=false;cue(1100,210,.48);}
          else{hearts--;call(1);}
          if(!hearts){endLevel(false);return;}
        }
      }
      if(dist>=finish()){points(hearts*50,480,140);endLevel(true);}
    }
    function surroundings(){
      if(level===1){
        for(let i=0;i<3;i++)beast(0,910-i*122-dist*.13,222+i*6,.42-i*.06,-1,time*3+i);
      }
      if(level===2){
        c.fillStyle='#38784c66';c.fillRect(0,0,960,360);
        for(let i=0;i<9;i++){
          const x=i*149-(dist*.58)%149;
          line([[x,353],[x-11,126],[x+10,0]],'#503b32',37);
          line([[x,295],[x-10,134],[x+9,4]],'#846248',9);
          for(let j=0;j<3;j++)ellipse(x+j*35-35,40+29*Math.sin(i+j),80,72,'#23483b');
        }
        for(let i=0;i<50;i++)ellipse((i*91+dist*.2)%975,(time*34+i*29)%355,4,2,'#f3bb5c',i+time);
      }
      if(level===3){
        c.fillStyle='#348898';c.fillRect(0,254,960,106);
        for(let j=0;j<40;j++)ellipse((j*103+time*68)%970,258+j*41%99,23,2,'#cef7ed');
        for(let i=0;i<7;i++){
          const x=i*185-dist*.39%185;
          shape([[x-38,301],[x-14,260],[x+39,279],[x+49,301]],'#b2e2ed');
          shape([[x-14,260],[x+29,266],[x+39,279]],'#fff9ed');
        }
      }
      if(level===4){
        const bg=c.createRadialGradient(510,170,15,510,170,540);
        bg.addColorStop(0,'#506885');bg.addColorStop(1,'#18112d');
        c.fillStyle=bg;c.fillRect(0,0,960,361);
        for(let i=0;i<18;i++){
          const x=i*69-dist*.4%69,h=64+46*Math.cos(i*7);
          shape([[x-51,0],[x,h],[x+68,0]],'#292238');
          shape([[x-40,365],[x+12,335-h],[x+38,365]],'#675589');
          shape([[x+12,335-h],[x+38,365],[x+10,365]],'#4d3d74');
        }
        for(let i=0;i<44;i++)ellipse(i*149%960,50+i*33%266,2,2+Math.sin(time*4+i),'#a6f6fb');
      }
      if(level===5){
        c.fillStyle='#0c204c96';c.fillRect(0,0,960,362);
        for(let i=0;i<120;i++){
          const y=43+22*Math.sin(i*.08+time)+14*Math.cos(i*.17);
          const glow=c.createLinearGradient(0,y-42,0,y+54);
          glow.addColorStop(0,'#7cfbc000');glow.addColorStop(.76,'#61ffd688');glow.addColorStop(1,'#8effc400');
          c.fillStyle=glow;c.fillRect(i*8,y-42,8,96);
        }
        for(let i=0;i<68;i++)ellipse((i*67+time*29)%960,(i*97+time*48)%362,2,2,'#fff9ec');
      }
      c.fillStyle='#183139ed';c.fillRect(16,14,203,39);
      label(shield?'◆ Schutz aktiv':'Bernstein   '+amber+' / 5',117,40,19);
      const end=215+finish()-dist;
      if(end<1020){
        line([[end,360],[end,162]],'#5b3621',11);
        shape([[end,156],[end+94,186],[end,218]],'#c44933');label('★',end+30,196,26);
      }
    }
    function obstacle(item){
      const x=215+item.x-dist;
      if(x< -180||x>1140)return;
      const y=365;
      if(item.type==='b'){
        line([[x-50,274],[x+14,275],[x+57,242]],'#4a3025',23);
        line([[x-41,270],[x+14,271],[x+57,238]],'#a07143',6);
        for(let j=0;j<5;j++)ellipse(x+34+j*7,246+12*Math.sin(j),21,9,'#689345',j);
      }else if(item.type==='c'){
        const flap=21*Math.sin(time*15);
        for(const d of [-1,1]){
          shape([[x,273],[x+d*25,251+flap],[x+d*59,259+flap],[x+d*42,272+flap],[x+d*22,281],[x,289]],'#21172d');
          shape([[x+d*4,264],[x+d*14,243],[x+d*16,271]],'#302039');
        }
        ellipse(x,273,17,18,'#382547');
        for(const d of [-1,1])ellipse(x+d*7,268,4,4,'#ffec82');
      }else if(item.type==='w'||item.type==='W'){
        const left=x-item.width/2;
        c.fillStyle='#166b8e';c.fillRect(left,360,item.width,90);
        for(let i=0;i<item.width-14;i+=13)ellipse(left+i+7,364+4*Math.sin(i+time*7),10,5,'#9bede8');
        for(let j=0;j<16;j++)ellipse(left+10+(j*47+time*92)%(item.width-20),383+j*13%65,10,2,'#5ed3da');
      }else if(item.type==='k'){
        for(let j=-1;j<=1;j++){
          const tip=x+j*22,h=273+Math.abs(j)*29;
          shape([[tip-18,366],[tip,h],[tip+17,366]],'#ba8fff');
          shape([[tip-18,366],[tip,h],[tip,366]],'#693ba2');
          line([[tip,h+6],[tip+7,h+37]],'#f7e5ff',3);
        }
      }else if(item.type==='r'){
        shape([[x-38,367],[x-24,328],[x+7,307],[x+32,336],[x+39,367]],'#525566');
        shape([[x-25,329],[x+7,307],[x+16,319],[x-6,347]],'#9aa5ae');
      }else{
        line([[x-33,349],[x+33,349]],'#714127',37);
        ellipse(x+29,349,12,17,'#e1ae6d');ellipse(x+29,349,6,9,'#a36836');
      }
      if(item.coin){
        const cy=item.low?337:item.bonus?125:226;
        ellipse(x,cy,17,19,'#a35710');ellipse(x,cy-2,14,16,'#ffc549');
        label(item.bonus?'★':'◆',x,cy+5,18,'#723b14');
      }
      if(x>210){
        const yArrow=item.low?200:item.bonus?70:166;
        ellipse(x,yArrow,21,21,'#122d36eb');
        label(item.low?'↓':item.type==='W'?'↑↑':'↑',x,yArrow+8,23);
      }
    }
    function lionPose(){
      const x=68+(3-hearts)*28;
      let height=0,tilt=0,low=0;
      for(const o of items){
        const ahead=215+o.x-dist-x;
        if(o.low){low=Math.max(low,Math.max(0,Math.min(1,(155-Math.abs(ahead))/65)));continue;}
        const water=o.type==='W'||o.type==='w', u=ahead/(o.width/2+87);
        if(Math.abs(u)>=1)continue;
        const arc=(1-u*u)*(water?(o.type==='W'?147:107):o.type==='k'?121:90);
        if(arc>height){height=arc;tilt=-u*.44;}
      }
      return {x,height,tilt,low};
    }
    function pursuer(){
      const {x,height,tilt,low}=lionPose(),beat=time*15,air=Math.min(1,height/55);
      const gold='#dc8737',brown='#76371e',cream='#ffe2a2',ink='#291b2b';
      if(height===0)ellipse(x,367,43,5,'#44342444');
      c.save();c.translate(x,325-height);c.scale(1,1-low*.42);c.translate(0,low*30);
      c.rotate(tilt);
      const wag=Math.sin(beat*.53)*11;
      line([[-29,-3],[-48,-8],[-55,-30+wag],[-65,-36+wag]],brown,6);
      ellipse(-65,-36+wag,8,6,brown,.5);
      for(const d of [-1,1])for(const side of [-1,1]){
        const gait=side*Math.sin(beat+d*.9),toe=d*23+gait*17+d*air*17;
        const foot=39-13*Math.max(0,side*Math.cos(beat+d*.9))-air*17;
        line([[d*23,2],[d*19+gait*9,17],[toe,foot]],side===1?gold:brown,11);
        ellipse(toe+3,foot,10,5,side===1?cream:'#b85b25');
      }
      c.translate(0,-Math.abs(Math.sin(beat))*5);
      ellipse(0,0,39,20,gold);ellipse(2,9,26,10,cream);
      for(const j of [-1,0,1])ellipse(j*9,-11,3,4,'#a74d26');
      c.translate(27,-19+Math.sin(beat)*3);
      for(const d of [-1,1]){
        ellipse(d*18,-19,10,11,brown);ellipse(d*18,-19,6,6,'#ef987b');
      }
      ellipse(0,0,28,26,gold);
      ellipse(10,14,13,12,ink);
      ellipse(14,24+wag*.22,7,10,'#fb7476',-.26);
      for(const d of [-1,1]){
        const ex=6+d*10;
        ellipse(ex,-7,11,13,ink);ellipse(ex,-7,10,12,'white');
        ellipse(ex+5,-6+Math.sin(beat*.5)*3,4,6,ink);
        ellipse(ex+6,-9,1.8,2,'white');
        ellipse(11+d*8,8,11,8,cream);
        shape([[9+d*7,13],[15+d*7,13],[12+d*7,20]],'white');
        for(let i=0;i<2;i++)line([[12+d*9,7+i*3],[12+d*26,4+i*8]],brown,1.3);
      }
      ellipse(12,4,7,5,ink);
      line([[-21,-22],[-7,-18]],brown,4);line([[13,-21],[23,-25]],brown,4);
      c.restore();
    }
    function runner(){
      surroundings();
      items.forEach(obstacle);
      pursuer();
      if(shield)ellipse(215,318-heroY,56,62,'#57fff358');
      const person=travelers[travelerId],swing=heroY?1:Math.sin(time*14);
      if(!heroY)ellipse(215,368,23,5,'#34454c55');
      c.save();c.translate(215,365-heroY);
      if(slide>0){c.translate(12,0);c.scale(1.16,.52);c.rotate(.41);}
      if(grace>0)c.globalAlpha=.52+.35*Math.cos(grace*24);
      for(const side of [-1,1]){
        const dx=side*swing*23;
        line([[0,-34],[dx*.45+7,-17],[dx,-5]],person.legs,11);
        line([[dx,-4],[dx+9,-4]],'#382934',8);
        line([[2,-55],[-dx,-43],[-dx+8,-50]],person.skin,8);
      }
      ellipse(1,-46,16,24,wearingStoneOutfit?'#925732':person.coat,.2);
      const back=Math.sin(time*2.7)>.62||grace>0;
      c.translate(5,-80+Math.sin(time*14)*2);c.scale(back?-1:1,1);
      c.rotate(heroY?-.22:.07);
      ellipse(0,0,23,23,person.skin);
      ellipse(-4,-15,23,11,person.hair);
      for(let j=0;j<4;j++)ellipse(-20+j*9,-18-j%2*4,7,10,person.hair,.55);
      ellipse(-19,-3,7,14,person.hair);ellipse(-18,6,6,7,person.skin);
      for(const d of [-1,1]){
        const ex=7+d*8;
        ellipse(ex,-4,9,11,'#3b2220');ellipse(ex,-4,8,10,'white');
        ellipse(ex+4,-4,3.8,5,'#27192b');ellipse(ex+5,-6,1.6,2,'white');
        line([[ex-5,-16+d*2],[ex+4,-17-d*2]],'#3b2220',3);
      }
      ellipse(10,13,7,back?8:5,'#451d26');ellipse(10,16,4,2,'#ff8480');
      for(let j=0;j<2;j++){
        const f=(time*2+j*.5)%1;
        ellipse(-22-17*f,-9-j*8+f*10,3*(1-f),6*(1-f),'#8eeeff',-.82);
      }
      c.restore();
    }
    function frame(now){
      if(!root.isConnected||O.hidden){stop();return;}
      const dt=last?Math.min(.045,(now-last)/1000):0;last=now;
      if(state==='playing'){
        time+=dt;
        if(mode)chase(dt);else hunt(dt);
        stats();
      }else if(state==='won')time+=dt;
      landscape();
      if(mode)runner();
      else{
        for(const a of targets){
          if(a.fall<0)continue;
          c.globalAlpha=1-.27*Math.min(1,a.fall);
          beast(a.id,a.x,a.y,a.size,a.dir,0,a.fall);
        }
        c.globalAlpha=1;
        for(const a of targets){
          if(a.fall<0&&a.depth!==undefined)approach(a);else if(a.fall<0)beast(a.id,a.x,a.y,a.size,a.dir,time*11+a.x*.009);
        }
        for(const s of shots){
          const f=Math.min(1,s.age/.11),x=480+(s.x-480)*f,y=450+(s.y-450)*f;
          if(s.tool===2)ellipse(x,y,8,7,'#453a42');
          else{
            const length=s.tool===0?.14:.075;
            line([[x-(s.x-480)*length,y-(s.y-450)*length],[x,y]],'#5a3727',s.tool===0?7:4);
            ellipse(x,y,5,6,'#ffe690');
          }
        }
        if(cooldown>0){c.fillStyle='#ffae3c';c.fillRect(0,441,960*cooldown/[.58,.35,.19][tool],9);}
      }
      for(const p of sparks){
        if(state==='playing')p.age+=dt;
        label('+'+p.n,p.x,p.y-32*p.age,26,'#653319');
      }
      sparks=sparks.filter(p=>p.age<.66);
      if(state==='won'){
        for(let i=0;i<95;i++){
          c.fillStyle=['#ffd566','#e46e4c','#2ca89d','#fffbd8'][i%4];
          c.fillRect((i*71+Math.sin(time*3+i)*31+960)%960,(i*31+time*(88+i%66))%450,7,12);
        }
        for(let i=0;i<5;i++)beast(i,100+i*190,430-35*Math.abs(Math.sin(time*5+i)),.74,1,time*9);
      }
      animation=requestAnimationFrame(frame);
    }
    function stop(){cancelAnimationFrame(animation);controller.abort();}
    find('.leave').onclick=()=>{stop();menu();};
    find('.pause').onclick=pause;
    function soundLabel(){find('.sound').textContent=sound?'Ton an':'Ton aus';}
    find('.sound').onclick=()=>{sound=!sound;soundLabel();if(sound)cue(530,720,.15);};
    soundLabel();
    root.querySelectorAll('[data-tool]').forEach(button=>button.onclick=()=>{
      tool=+button.dataset.tool;
      root.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tool===tool)));
    });
    canvas.onpointerdown=e=>{
      const r=canvas.getBoundingClientRect();
      action((e.clientX-r.left)*960/r.width,(e.clientY-r.top)*450/r.height);
    };
    if(mode){
      for(const [selector,move] of [['.jump',()=>action()],['.duck',duck]]){
        const button=find(selector);
        button.onpointerdown=e=>{e.preventDefault();move();};
        button.onclick=e=>{if(e.detail===0)move();};
      }
    }
    document.addEventListener('keydown',e=>{
      const key=e.key===' '?'Space':e.key||e.code;
      if(mode&&state==='playing'&&['ArrowDown','ArrowUp','Space'].includes(key)){
        e.preventDefault();e.stopPropagation();
        if(!e.repeat){if(key==='ArrowDown')duck();else action();}
        return;
      }
      if(e.repeat)return;
      if(e.code==='Escape')pause();
    },{signal:controller.signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause();},{signal:controller.signal});
    stats();
    message(names[mode],mode?'Mammutsteppe · '+trails[0][1]+' ↑ springen · zweimal ↑ Doppelsprung · ↓ rutschen. Auf dem iPad nutze die Tasten im Bild.':'Tippe auf laufende Tiere. Erreiche das Trefferziel in 36 Sekunden. Danach kannst du bis zum Rundenende weiter punkten. Der orange Balken zeigt die Wartezeit.','Los geht’s',startLevel);
    animation=requestAnimationFrame(frame);
  }
  return {menu,restore,scores:()=>best.slice()};
})();
