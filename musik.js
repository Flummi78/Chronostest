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

function createChronosMusic(button){
  const player=document.querySelector('#musicPlayer');
  let file=chronosTracks.hall[''], enabled=false, attempt=0;
  function label(text){
    button.textContent=text;
    button.setAttribute('aria-pressed',String(enabled));
  }
  function play(){
    const id=++attempt;
    if(player.getAttribute('src')!==('assets/'+file)) player.src='assets/'+file;
    player.muted=false;
    player.play().then(()=>{
      if(id===attempt)label('Musik an');
    }).catch(()=>{
      if(id!==attempt)return;
      enabled=false;
      label('Musik erneut starten');
    });
  }
  button.addEventListener('click',()=>{
    enabled=!enabled;
    if(enabled){
      label('Musik startet …');
      play();
    }else{
      attempt++;
      player.pause();
      label('Musik aus');
    }
  });
  return function selectMusic(world,station=''){
    const tracks=chronosTracks[world];
    const next=tracks[station]||(station&&tracks.Forscherecke)||tracks[''];
    if(file===next)return;
    file=next;
    if(enabled)play();
  };
}
