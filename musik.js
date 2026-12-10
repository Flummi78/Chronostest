'use strict';

const chronosTracks={
  "hall": {
    "": "ton-hall-00.mp3"
  },
  "stone": {
    "": "ton-stone-00.mp3",
    "Die ersten Menschen": "ton-stone-01.mp3",
    "Die ersten Werkzeuge": "ton-stone-02.mp3",
    "Nomadentum": "ton-stone-03.mp3",
    "Tiere der Steinzeit": "ton-stone-04.mp3",
    "Die Jagd": "ton-stone-05.mp3",
    "Jäger und Sammler": "ton-stone-06.mp3",
    "Neandertaler": "ton-stone-07.mp3",
    "Das alltägliche Leben": "ton-stone-08.mp3",
    "Ötzi – der Mann aus dem Eis": "ton-stone-09.mp3",
    "Wollhaarmammut": "ton-stone-10.mp3",
    "Rentier": "ton-stone-11.mp3",
    "Wollnashorn": "ton-stone-12.mp3",
    "Wisent": "ton-stone-13.mp3",
    "Höhlenbär": "ton-stone-14.mp3",
    "Höhlenlöwe": "ton-stone-15.mp3",
    "Riesenhirsch": "ton-stone-16.mp3",
    "Tierbilder an der Felswand": "ton-stone-17.mp3",
    "Feuer und Licht": "ton-stone-18.mp3",
    "Forscherecke": "ton-stone-19.mp3"
  },
  "rome": {
    "": "ton-rome-00.mp3",
    "Palatin": "ton-rome-01.mp3",
    "Forum Romanum": "ton-rome-02.mp3",
    "Legionslager": "ton-rome-03.mp3",
    "Übungsplatz": "ton-rome-04.mp3",
    "Stadtviertel": "ton-rome-05.mp3",
    "Villa rustica": "ton-rome-06.mp3",
    "Limes": "ton-rome-07.mp3",
    "Gallisches Dorf": "ton-rome-08.mp3",
    "Circus Maximus": "ton-rome-09.mp3",
    "Gaius Julius Cäsar": "ton-rome-10.mp3",
    "Forscherecke": "ton-rome-11.mp3"
  },
  "medieval": {
    "": "ton-medieval-00.mp3",
    "Stadttor und Gründungsrechte": "ton-medieval-01.mp3",
    "Marktplatz": "ton-medieval-02.mp3",
    "Werkstatt und Zunft": "ton-medieval-03.mp3",
    "Rathaus und Bürgerschaft": "ton-medieval-04.mp3",
    "Bauernhof und Grundherrschaft": "ton-medieval-05.mp3",
    "Kloster und Klerus": "ton-medieval-06.mp3",
    "Burgsaal und Lehnswesen": "ton-medieval-07.mp3",
    "Burgvorfeld und Belagerung": "ton-medieval-08.mp3",
    "Forscherecke": "ton-medieval-09.mp3"
  },
  "weimar": {
    "": "ton-weimar-00.mp3",
    "Rathaus": "ton-weimar-01.mp3",
    "Bahnhof": "ton-weimar-02.mp3",
    "Zeitungskiosk": "ton-weimar-03.mp3",
    "Versammlungshaus": "ton-weimar-04.mp3",
    "Bäckerei": "ton-weimar-05.mp3",
    "Gustav Stresemann": "ton-weimar-06.mp3",
    "Litfaßsäule": "ton-weimar-07.mp3",
    "Geldkiste": "ton-weimar-08.mp3",
    "Reisekoffer": "ton-weimar-09.mp3",
    "Zeitungsständer": "ton-weimar-10.mp3"
  }
};

const musicLoopStart=.32;
const musicPeriods={
  "hall": 13.291333333333334,
  "stone": 60.0,
  "rome": 45.71429166666667,
  "medieval": 46.82925,
  "weimar": 40.0
};

function sealMusicLoop(buffer,start,duration){
  const first=Math.round(start*buffer.sampleRate);
  const last=first+Math.round(duration*buffer.sampleRate);
  const blend=Math.min(Math.round(.018*buffer.sampleRate),buffer.length-last);
  if(blend<2)throw new Error('Incomplete music loop');
  for(let c=0;c<buffer.numberOfChannels;c++){
    const pcm=buffer.getChannelData(c);
    // The following samples contain the same phrase. Use them at the seam
    // to absorb small differences introduced by the compressed encoding.
    for(let i=0;i<blend;i++){
      const weight=i/(blend-1);
      pcm[first+i]=pcm[last+i]*(1-weight)+pcm[first+i]*weight;
    }
  }
  return {buffer,start:first/buffer.sampleRate,end:last/buffer.sampleRate};
}

function createChronosMusic(button){
  const player=document.querySelector('#musicPlayer');
  const Audio=window.AudioContext||window.webkitAudioContext;
  const cache=new Map();
  let context, active, controller, enabled=false, nativeOnly=!Audio, attempt=0;
  let world='hall', file=chronosTracks.hall[''];

  function label(text){
    button.textContent=text;
    button.setAttribute('aria-pressed',String(enabled));
  }

  function fadeOut(){
    if(!active)return;
    const at=context.currentTime;
    active.gain.gain.cancelScheduledValues(at);
    active.gain.gain.setTargetAtTime(0,at,.043);
    active.source.stop(at+.25);
    active=null;
  }

  function useNative(url){
    if(player.getAttribute('src')!==url)player.src=url;
    player.muted=false;
    return player.play();
  }

  async function getLoop(url,key,signal){
    if(cache.has(url)){
      const hit=cache.get(url);
      cache.delete(url);
      cache.set(url,hit);
      return hit;
    }
    const response=await fetch(url,{signal});
    if(!response.ok)throw new Error('Music file unavailable');
    const bytes=await response.arrayBuffer();
    const decoded=await new Promise((resolve,reject)=>context.decodeAudioData(bytes,resolve,reject));
    const loop=sealMusicLoop(decoded,musicLoopStart,musicPeriods[key]);
    cache.set(url,loop);
    if(cache.size>4)cache.delete(cache.keys().next().value);
    return loop;
  }

  async function play(){
    const id=++attempt;
    controller?.abort();
    const url='assets/'+file+'?v=4.8';
    const key=world;
    try{
      if(nativeOnly){
        await useNative(url);
      }else{
        context??=new Audio();
        // Resume before the first await so the tap grants audio permission.
        const resumed=context.resume();
        controller=new AbortController();
        const [,{buffer,start,end}]=await Promise.all([resumed,getLoop(url,key,controller.signal)]);
        if(id!==attempt)return;
        if(context.state!=='running')throw new Error('Audio context paused');
        const source=context.createBufferSource(), gain=context.createGain();
        const at=context.currentTime;
        source.buffer=buffer;
        source.loop=true;
        source.loopStart=start;
        source.loopEnd=end;
        gain.gain.setValueAtTime(0,at);
        gain.gain.linearRampToValueAtTime(1,at+.19);
        source.connect(gain);
        gain.connect(context.destination);
        source.onended=()=>{source.disconnect();gain.disconnect();};
        source.start(at,start);
        fadeOut();
        active={source,gain};
      }
      if(id===attempt)label('Musik an');
    }catch(error){
      if(id!==attempt)return;
      fadeOut();
      if(!nativeOnly){
        nativeOnly=true;
        try{
          await useNative(url);
          if(id===attempt)label('Musik an');
          return;
        }catch(error){
          if(id!==attempt)return;
        }
      }
      enabled=false;
      label('Musik erneut starten');
    }
  }

  button.addEventListener('click',()=>{
    enabled=!enabled;
    if(enabled){
      label('Musik startet …');
      play();
    }else{
      attempt++;
      controller?.abort();
      fadeOut();
      player.pause();
      label('Musik aus');
    }
  });

  return function selectMusic(nextWorld,station=''){
    const tracks=chronosTracks[nextWorld];
    const next=tracks[station]||(station&&tracks.Forscherecke)||tracks[''];
    if(file===next)return;
    world=nextWorld;
    file=next;
    if(enabled)play();
  };
}
