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
      ${names.map((name,i)=>`<button data-game="${i}"><strong>${name}</strong><br>${i?'Springe über Felsen und Baumstämme. Sammle Bernstein.':'Tippe auf die Tiere. Schaffe das Ziel vor Ablauf der Zeit.'}<br>Highscore · ${best[i]}</button>`).join('')}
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
      <footer>${mode?'<button class="jump">↑ Springen</button>':tools.map((label,i)=>`<button data-tool="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}
      <button class="sound"></button><button class="pause">Pause</button><button class="leave">Zur Gruppe</button></footer></section>`);
    const root=P.querySelector('.iceArcade'),find=s=>root.querySelector(s);
    const canvas=find('canvas'),c=canvas.getContext('2d'),card=find('.iceCard');
    c.scale(1.5,1.5);
    const tau=Math.PI*2;
    let level=1,score=0,hearts=3,state='ready',time=0,last=0,tool=0,spawn=0,hits=0;
    let targets=[],items=[],sparks=[],shots=[],cooldown=0,dist=0,heroY=0,velocity=0,grace=0,streak=0;
    let record=false,animation,celebrate=0;
    const goal=()=>4+level,finish=()=>2600+level*550;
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
      if(down)for(let i=0;i<3;i++)label('★',x+Math.sin(fall*5+i*2.1)*39*scale,y-85*scale+6*Math.cos(i+fall*4),22*scale,'#c78118');
    }
    function points(n,x,y){
      score+=n;
      if(score>best[mode]){best[mode]=score;record=true;}
      sparks.push({x,y,n,age:0});
    }
    function stats(){
      const progress=mode?Math.min(100,Math.floor(dist/finish()*100))+' %':hits+'/'+goal()+' · '+Math.ceil(Math.max(0,23-time))+' s';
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
    function startLevel(){
      time=dist=velocity=heroY=grace=hits=cooldown=streak=celebrate=0;
      targets=[];items=[];sparks=[];shots=[];spawn=.1;
      if(mode){
        for(let x=650;x<finish()-160;x+=395+Math.random()*160){
          items.push({x,high:Math.random()<.5,coin:true,hit:false});
        }
      }
      resume();
    }
    function endLevel(success){
      if(!success){
        state='lost';cue(280,70,.7,'triangle',.15);
        message(mode?'Der Löwe hat dich eingeholt!':'Die Zeit ist um!',score+' Punkte · '+(record?'Neuer Highscore!':'Highscore '+best[mode]),'Neuer Versuch',restart);
        return;
      }
      points(150*level,480,150);
      if(level<5){
        state='between';
        [392,494,587].forEach((f,i)=>cue(f,f,.32,'triangle',.14,i*.11));
        message('Level '+level+' geschafft!',score+' Punkte · Jetzt wird es schneller.','Level '+(level+1),()=>{level++;startLevel();});
      }else{
        state='won';time=0;
        [392,494,587,784,659,784,988,1175].forEach((f,i)=>cue(f,f,.53,'triangle',.15,i*.145));
        message('★ Sieg im Eiszeittal ★','Alle fünf Level geschafft! '+score+' Punkte · '+(record?'Neuer Highscore!':'Highscore '+best[mode]),'Noch einmal',restart);
      }
    }
    function restart(){hearts=3;level=1;score=0;record=false;startLevel();}
    function hunt(dt){
      spawn-=dt;cooldown=Math.max(0,cooldown-dt);
      if(spawn<=0){
        const id=Math.floor(Math.random()*5),dir=Math.random()<.5?-1:1;
        const lane=Math.floor(Math.random()*3),size=[1.11,.79,.95,.94,.84][id]*(.83+lane*.115);
        targets.push({id,x:dir>0?-95:1055,y:253+lane*84,dir,size,speed:(98+level*37+Math.random()*50)/size,fall:-1});
        targets.sort((a,b)=>a.y-b.y);spawn=1.48-level*.14+Math.random()*.32;
      }
      for(const a of targets){
        if(a.fall>=0)a.fall+=dt;
        else a.x+=a.speed*a.dir*dt;
      }
      targets=targets.filter(a=>a.x>-105&&a.x<1065&&a.fall<2.8);
      for(const s of shots)s.age+=dt;
      shots=shots.filter(s=>s.age<.2);
      if(hits>=goal()){celebrate+=dt;if(celebrate>=1.15)endLevel(true);return;}
      if(time>=23&&hits<goal()){
        hearts--;if(!hearts){endLevel(false);return;}
        state='retry';message('Fast geschafft!',hits+' von '+goal()+' Treffern. Probiere das Level noch einmal.','Level wiederholen',startLevel);
      }
    }
    function action(x,y){
      if(state!=='playing')return;
      if(mode){
        if(heroY===0){velocity=705;cue(190,620,.21,'triangle',.13);}
        return;
      }
      if(cooldown>0||hits>=goal())return;
      cooldown=[.58,.35,.19][tool];
      shots.push({x,y,age:0,tool});
      cue([370,620,890][tool],90,.13,'triangle',.09);
      const margin=[20,10,3][tool];
      const a=targets.slice().reverse().find(a=>a.fall<0&&
        (Math.hypot((x-a.x)/(62*a.size+margin),(y-a.y+46*a.size)/(46*a.size+margin))<1||
        Math.hypot(x-a.x-a.dir*48*a.size,y-a.y+(a.id===4?89:60)*a.size)<32*a.size+margin));
      if(a){
        a.fall=0;hits++;streak++;call(a.id);
        points(80+20*tool+Math.min(5,streak)*10,x,y);
      }else streak=0;
    }
    function chase(dt){
      const speed=235+level*38;
      dist+=speed*dt;
      velocity-=1750*dt;
      heroY=Math.max(0,heroY+velocity*dt);
      grace=Math.max(0,grace-dt);
      for(const item of items){
        const delta=item.x-dist;
        if(item.coin&&Math.abs(delta)<36&&heroY>66){
          item.coin=false;points(75,215,223);cue(780,1120,.22);
        }
        if(!item.hit&&Math.abs(delta)<35&&heroY<(item.high?53:34)&&grace<=0){
          item.hit=true;hearts--;grace=1.2;call(1);
          if(!hearts){endLevel(false);return;}
        }
      }
      if(dist>=finish()){points(hearts*50,480,140);endLevel(true);}
    }
    function runner(){
      beast(1,hearts?68+(3-hearts)*28:156,368,1.05,1,time*14);
      for(const item of items){
        const x=215+item.x-dist;
        if(x< -60||x>1020)continue;
        if(item.high){
          shape([[x-38,367],[x-24,328],[x+7,307],[x+32,336],[x+39,367]],'#525566');
          shape([[x-25,329],[x+7,307],[x+16,319],[x-6,347]],'#9aa5ae');
        }else{
          line([[x-33,349],[x+33,349]],'#714127',37);
          ellipse(x+29,349,12,17,'#e1ae6d');ellipse(x+29,349,6,9,'#a36836');
        }
        if(item.coin){
          ellipse(x,228,15,19,'#bd6a16');ellipse(x,225,12,15,'#ffc34a');ellipse(x-4,219,3,5,'#fffada');
        }
      }
      const person=travelers[travelerId],swing=heroY?1:Math.sin(time*14);
      ellipse(215,368,23,5,'#34454c55');
      c.save();c.translate(215,365-heroY);
      if(grace>0)c.globalAlpha=.52+.35*Math.cos(grace*24);
      for(const side of [-1,1]){
        const dx=side*swing*23;
        line([[0,-34],[dx*.45+7,-17],[dx,-5]],person.legs,11);
        line([[dx,-4],[dx+9,-4]],'#382934',8);
        line([[2,-55],[-dx,-43],[-dx+8,-50]],person.skin,8);
      }
      ellipse(1,-46,16,24,wearingStoneOutfit?'#925732':person.coat,.2);
      ellipse(9,-78,18,19,person.skin);ellipse(6,-89,20,11,person.hair);
      ellipse(-5,-80,7,13,person.hair);ellipse(18,-78,3,4,'#291923');
      line([[16,-68],[20,-69]],'#70372a',2);c.restore();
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
        for(const a of targets)beast(a.id,a.x,a.y,a.size,a.dir,time*11+a.x*.009,a.fall);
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
    if(mode)find('.jump').onclick=()=>action();
    document.addEventListener('keydown',e=>{
      if(e.repeat)return;
      if(state==='playing'&&mode&&['Space','ArrowUp'].includes(e.code))e.preventDefault();
      else if(e.target.tagName==='BUTTON'&&e.code!=='Escape')return;
      if(mode&&['Space','ArrowUp'].includes(e.code))action();
      if(e.code==='Escape')pause();
    },{signal:controller.signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause();},{signal:controller.signal});
    stats();
    message(names[mode],mode?'Tippe zum Springen ins Bild. Überspringe Steine und Stämme. Für jeden Bernstein gibt es 75 Punkte.':'Tippe auf laufende Tiere. Der Speer trifft großzügig, der Bogen ist schneller. Die Steinschleuder bringt die meisten Punkte. Der orange Balken zeigt die Wartezeit.','Los geht’s',startLevel);
    animation=requestAnimationFrame(frame);
  }
  return {menu,restore,scores:()=>best.slice()};
})();
