'use strict';

// Original instrumental loops, styled for the game rather than reconstructions.
const chronosScores = {
  hall:     {tempo:72, root:48, scale:[0,2,3,7,9], bass:[0,3,2,1], lead:'sine',     pluck:'triangle'},
  stone:    {tempo:64, root:50, scale:[0,2,5,7,10],bass:[0,0,3,0], lead:'sine',     pluck:'sine'},
  rome:     {tempo:84, root:53, scale:[0,2,3,5,7], bass:[0,2,4,0], lead:'triangle', pluck:'triangle'},
  medieval: {tempo:82, root:55, scale:[0,2,3,5,7,9,10],bass:[0,3,4,0],lead:'triangle',pluck:'triangle'},
  weimar:   {tempo:96, root:53, scale:[0,2,4,5,7,9,10],bass:[0,5,1,4],lead:'triangle',pluck:'triangle'}
};

function stationMotif(name, count){
  let hash=2166136261;
  for(const char of name) hash=Math.imul(hash^char.codePointAt(0),16777619)>>>0;
  return Array.from({length:8},()=>{
    hash=(Math.imul(hash,1664525)+1013904223)>>>0;
    return (hash>>>16)%count;
  });
}

function createChronosMusic(button){
  let context, master, voice, timer, enabled=false, gesture=0;
  let world='hall', station='', beat=0, next=0;
  function label(state){
    button.textContent=state;
    button.setAttribute('aria-pressed',String(enabled));
  }
  function stop(){
    if(timer!==undefined){clearInterval(timer);timer=undefined;}
    if(!voice)return;
    const closing=voice;
    const at=context.currentTime;
    closing.gain.setTargetAtTime(0,at,.035);
    setTimeout(()=>closing.disconnect(),250);
    voice=null;
  }
  function tone(at,midi,length,volume,type,attack=.035){
    const oscillator=context.createOscillator(), envelope=context.createGain();
    oscillator.type=type;
    oscillator.frequency.value=440*2**((midi-69)/12);
    envelope.gain.setValueAtTime(.0001,at);
    envelope.gain.exponentialRampToValueAtTime(volume,at+attack);
    envelope.gain.exponentialRampToValueAtTime(.0001,at+length);
    oscillator.connect(envelope);
    envelope.connect(voice);
    oscillator.start(at);
    oscillator.stop(at+length+.02);
  }
  function start(){
    stop();
    if(!enabled || document.hidden || !context || context.state!=='running')return;
    voice=context.createGain();
    voice.gain.value=1;
    voice.connect(master);
    const score=chronosScores[world];
    const motif=station?stationMotif(station,score.scale.length):[0,2,3,1,2,4,3,1];
    const duration=60/score.tempo;
    beat=0;
    next=context.currentTime+.05;
    function schedule(){
      if(next<context.currentTime) next=context.currentTime+.025;
      while(next<context.currentTime+.19){
        const position=beat%8, bar=Math.floor(beat/8)%4;
        const root=score.root, harmony=root+score.scale[score.bass[bar]];
        if(position===0 || position===4){
          tone(next,harmony-12,duration*1.76,.13,world==='weimar'?'triangle':'sine',.10);
          if(world==='hall')tone(next,harmony+7,duration*2.15,.048,'sine',.25);
        }
        if(position===0 || position===2 || position===4 || position===5 || position===7){
          let index=(position+bar*2)%motif.length;
          const note=root+12+score.scale[motif[index]%score.scale.length];
          const offset=world==='weimar'&&position%2 ? duration*.18 : 0;
          tone(next+offset,note,duration*(position===0?1.65:.86),.073,score.lead,world==='stone'?.16:.043);
        }
        if(world==='stone' && (position===0 || position===5)){
          tone(next,29,.28,.12,'sine',.018);
        }else if(world!=='stone' && (position===1 || position===3 || position===6)){
          tone(next,harmony+(position===3?12:7),duration*.65,.042,score.pluck,.014);
        }
        beat++;
        next+=duration*.5;
      }
    }
    schedule();
    timer=setInterval(schedule,90);
  }
  button.addEventListener('click',async ()=>{
    const id=++gesture;
    if(enabled){
      enabled=false;
      stop();
      label('Musik aus');
      return;
    }
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)throw Error('Audio unavailable');
      if(!context){
        context=new Audio();
        master=context.createGain();
        master.gain.value=.33;
        master.connect(context.destination);
      }
      await context.resume();
      if(id!==gesture)return;
      if(context.state!=='running')throw Error('Audio suspended');
      enabled=true;
      label('Musik an');
      start();
    }catch(error){
      if(id!==gesture)return;
      enabled=false;
      stop();
      label('Musik nicht verfügbar');
    }
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();
    else start();
  });
  return function selectMusic(nextWorld,nextStation=''){
    if(world===nextWorld && station===nextStation)return;
    world=nextWorld;
    station=nextStation;
    if(enabled)start();
  };
}
