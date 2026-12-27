let speaking5510=null;
function stop5510(){if(speaking5510)speaking5510()}
function reader5510(panel,initialMessage=''){
 const bar=document.createElement('section');
 bar.dataset.tts5516='true';
 bar.style.cssText='padding:10px 12px;border-radius:12px;background:#243b35;color:white;margin:10px 0;font:17px/1.45 system-ui';
 bar.innerHTML='<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center"><button type="button">▶ Vorlesen</button><button type="button">■ Stopp</button><select aria-label="Vorlesetempo"><option>Langsam</option><option selected>Normal</option><option>Zügig</option></select><select aria-label="Abschnitt"><option>Alles</option><option>Nur Material</option><option>Nur Aufgaben</option></select><select aria-label="Deutsche Vorlesestimme"><option value="">Gerätestimme</option></select></div><div style="padding-top:5px" role="status"></div>';
 panel.prepend(bar);
 const [play,end,rate,part,voiceSelect]=bar.firstElementChild.children,out=bar.lastElementChild,syn=window.speechSynthesis;
 for(const el of [play,end,rate,part,voiceSelect])el.style.cssText='margin:0;padding:9px;min-height:44px;width:auto;max-width:100%;font:bold 16px system-ui;border-radius:9px;border:none;color:#162f29;background:#fff2cf';
 out.textContent=initialMessage||'Die Gerätestimme liest den gewählten Abschnitt vor.';
 if(panel.querySelector?.("#examAnswers"))part.hidden=true;
 if(!syn||!window.SpeechSynthesisUtterance){out.textContent='Auf diesem Gerät ist die Sprachausgabe nicht verfügbar. Öffne CHRONOS in Safari oder einem aktuellen Browser.';play.disabled=end.disabled=true;return}
 try{rate.selectedIndex=Number(localStorage.getItem('tempo5510')??1);voiceSelect.value=localStorage.getItem('voice5516')||''}catch{}
 let token=0,mode=0,lines=[],pos=0,active,timer=0,voicePreference='';
 try{voicePreference=localStorage.getItem('voice5516')||''}catch{}
 function germanVoices(){
   try{return syn.getVoices().filter(v=>/^de(?:[-_]|$)/i.test(v.lang))}catch{return []}
 }
 function refreshVoices(){
   const voices=germanVoices();
   if(!voices.length)return voices;
   const prior=voicePreference||voiceSelect.value;
   voiceSelect.replaceChildren(new Option('Gerätestimme (automatisch)',''));
   voices.forEach(v=>voiceSelect.add(new Option(v.name+(v.localService?' · lokal':''),v.voiceURI||v.name)));
   voiceSelect.value=voices.some(v=>(v.voiceURI||v.name)===prior)?prior:'';
   return voices
 }
 refreshVoices();
 voiceSelect.onfocus=refreshVoices;voiceSelect.onpointerdown=refreshVoices;
 function reset(state=0,msg=''){
   token++;mode=state;clearTimeout(timer);active=null;
   if(speaking5510===cancel){speaking5510=null;try{syn.cancel()}catch{}selectMusic.duck551?.(false)}
   play.textContent=state?'▶ Weiter':'▶ Vorlesen';out.textContent=msg;
 }
 function cancel(){reset()}
 function collect(){
   let tasks=!!panel.querySelector?.("#examAnswers"),buf='',result=[];
   function flush(){const t=buf.replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim();buf='';
    if(!t||part.selectedIndex===1&&tasks||part.selectedIndex===2&&!tasks)return;
    let rest=t.replace(/\bv\.\s*Chr\./g,'vor Christus').replace(/\bn\.\s*Chr\./g,'nach Christus').replace(/\bz\.\s*B\./g,'zum Beispiel').replace(/^\d+\. /,'Aufgabe $&');
    while(rest.length>190){let n=Math.max(rest.lastIndexOf('. ',189),rest.lastIndexOf('? ',189),rest.lastIndexOf('! ',189));if(n<50)n=rest.lastIndexOf(' ',189);if(n<1)n=189;result.push(rest.slice(0,n+1));rest=rest.slice(n+1).trim()}
    if(rest)result.push(rest)
   }
   function walk(e){
    if(e.nodeType===3){buf+=e.nodeValue;return}
    if(e.nodeType!==1||e===bar||e.hidden||e.matches('nav,script,style,svg,canvas,textarea,input,select,summary,details:not([open]),[aria-hidden=true],.learn-kicker,.schoolSave,#examFeedback,#solution,#discoverySolution,#learnStatus,#discoveryFeedback,#copyPage,figcaption')||e.style.display==='none')return;
    if(e.tagName==='BUTTON'&&!e.closest('#learnQuiz,#discoveryQuiz,#examAnswers'))return;
    const block=e.matches('h1,h2,h3,h4,p,div,section,br,tr,li,button,label,blockquote');
    if(block)flush();
    if(e.matches('h3')&&/^(Schreibaufträge|Forschungsaufträge|Dein Vergleich|Dein Entdeckerauftrag|Wissensfrage)/.test(e.textContent.trim()))tasks=true;
    if(e.matches('td,th'))buf+=' ';
    e.childNodes.forEach(walk);if(block)flush()
   }
   walk(panel);flush();return result
 }

 function next(){
   if(pos>=lines.length){reset(0,'Fertig vorgelesen.');return}
   const id=++token,u=active=new SpeechSynthesisUtterance(lines[pos]);
   u.lang='de-DE';u.volume=1;u.pitch=1;u.rate=[.84,1,1.16][rate.selectedIndex]||1;
   const choices=germanVoices();
   // An explicit choice is honored; otherwise leave selection to the OS.
   // In particular, do not force a potentially unavailable Siri/cloud voice.
   const voice=choices.find(v=>(v.voiceURI||v.name)===voiceSelect.value);
   if(voice){u.voice=voice;u.lang=voice.lang}
   let began=false;
   const failed=()=>{
     if(id!==token)return;
     // Choose another available voice on the next trusted tap. Never leave the music ducked.
     const list=refreshVoices();
     if(voiceSelect.value){voicePreference='';voiceSelect.value=''}
     else{const local=list.find(v=>v.localService&&!/Siri/i.test(v.name))||list.find(v=>!/Siri/i.test(v.name));if(local){voicePreference=local.voiceURI||local.name;voiceSelect.value=voicePreference}}
     reset(2,'Keine Stimme hörbar gestartet. Tippe auf Weiter oder wähle eine andere deutsche Stimme. Falls nötig: Medienlautstärke und deutsche Vorlesestimme in den iPad-Einstellungen prüfen.')
   };
   out.textContent='Stimme wird gestartet …';
   timer=setTimeout(failed,4500);
   const started=()=>{
     if(id!==token||began)return;
     began=true;clearTimeout(timer);selectMusic.duck551?.(true);
     play.textContent='Ⅱ Pause';
     out.textContent=(pos+1)+' / '+lines.length+' · '+lines[pos];
     timer=setTimeout(failed,45000)
   };
   u.onstart=started;u.onboundary=started;
   u.onend=()=>{if(token===id){
     clearTimeout(timer);
     if(!began){failed();return}
     pos++;next()
   }};
   u.onerror=failed;
   // Speech synthesis is invoked directly in the tap handler for the first line.
   try{if(syn.paused)syn.resume();syn.speak(u)}catch{failed()}
 }
 function start(){
   if(speaking5510)stop5510();
   speaking5510=cancel;mode=1;play.textContent='■ Abbrechen';
   next()
 }
 play.onclick=()=>{
   if(mode===1)return reset(2,'Pause · Weiter wiederholt den letzten Abschnitt.');
   if(!mode){lines=collect();pos=0}
   if(!lines.length){reset(0,'In diesem Abschnitt gibt es keinen Text zum Vorlesen.');return}
   refreshVoices();start()
 };
 end.onclick=cancel;part.onchange=cancel;
 voiceSelect.onchange=()=>{voicePreference=voiceSelect.value;try{localStorage.setItem('voice5516',voicePreference)}catch{}if(mode===1){reset(2,'Stimme geändert. Tippe auf Weiter.')}};
 rate.onchange=()=>{try{localStorage.setItem('tempo5510',rate.selectedIndex)}catch{}if(mode===1){reset(2,'Tempo geändert. Tippe auf Weiter.')}};
}
addEventListener('pagehide',stop5510);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop5510()});
function course5510(s,i){
 const [short,q,caseText,model]=more5510[s.n];
 if(i===0)return {short,html:'<section class="lvl543"><h3>Kurz erklärt</h3><p>'+esc(short)+'</p><b>Satzanfang</b> Ich habe herausgefunden, dass …</section>',tasks:[q],sample:[short]};
 if(i===1)return {html:'<p class="lvl543">'+esc(short)+'</p>',tasks:[],sample:[]};
 return {html:'<section class="lvl543"><h3>Ein Fall zum Prüfen</h3><p>'+esc(caseText)+'</p><p>'+esc(short)+'</p></section>',tasks:[caseText+' Begründe dein Urteil mit zwei Hinweisen aus dem Material.','Welche weitere Quelle würdest du suchen? Erkläre, was sie klären könnte und welche Frage offenbleibt.'],sample:[model,'Eine mögliche Forschungsfrage ergibt sich aus dem letzten Punkt. Prüfe bei deiner Quelle, wann und wozu sie entstanden ist. Ein einzelner Fund kann selten für alle Menschen sprechen.']}
}
function lab5510(room,i){
 if(i===1)return room;
 const x={...room};
 if(i===0){
 x.text=roman?'Auf dem Forum sind alte Mauern erhalten. Das Tor der Saalburg wurde neu aufgebaut.':'Ein Stadtherr ließ einen Markt einrichten. Eine Urkunde hält das fest. Ein anderes Bild zeigt Menschen auf dem Feld.';
 x.tasks=roman?['Was ist auf dem Forum erhalten? Ich sehe …','Welches Bauwerk wurde neu aufgebaut?']:['Was ließ der Stadtherr einrichten? Er ließ …','Welche Arbeit siehst du auf dem Bild?'];
 x.answer=x.text
 }else{
 x.material+=roman?' Eine Reisebroschüre wirbt mit „Das römische Reich, genau wie damals“.':' Ein Verlag möchte mit dem Bild aus dem Stundenbuch den Alltag aller Familien im Freiburg des Jahres 1120 belegen.';
 x.tasks=[...x.tasks,'Prüfe diesen Vorschlag anhand von Zeit, Ort und Absicht der Quellen. Formuliere eine genauere Bildunterschrift.'];
 x.answer+=roman?' Alte Reste und moderner Nachbau zeigen verschiedene Orte und erhalten nur Ausschnitte. Eine passende Beschriftung wäre „Forum heute und Rekonstruktion eines Kastelltors“.':' Eine höfische Darstellung der Feldarbeit aus einer anderen Zeit belegt keinen typischen Freiburger Alltag. Passender wäre „Feldarbeit aus der Sicht eines höfischen Bildwerks“.'
 }
 return x
}
