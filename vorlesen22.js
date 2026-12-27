'use strict';
// CHRONOS 5.5.22: continuous German narration with semantic phrasing.
// The existing artwork, learning content, audio banks and music remain unchanged.
const readers22=new WeakMap();
const oldAddReader22=addReader551,oldAttach22=attach554,oldShow22=show;
const normalize22=text=>String(text??'')
 .replace(/https?:\/\/[^\s]+/gi,'')
 .replace(/\b(v|n)\.\s*Chr\./gi,(_,a)=>(a.toLowerCase()==='v'?'vor':'nach')+' Christus')
 .replace(/\bz\.\s*B\./gi,'zum Beispiel').replace(/\bd\.\s*h\./gi,'das heißt')
 .replace(/\bu\.\s*a\./gi,'unter anderem').replace(/\bbzw\./gi,'beziehungsweise')
 .replace(/\bca\./gi,'circa').replace(/\bJh\./g,'Jahrhundert')
 .replace(/\bMio\./g,'Millionen').replace(/\bMrd\./g,'Milliarden')
 .replace(/(\d)\s*[–—]\s*(?=\d)/g,'$1 bis ')
 .replace(/\b(\d+)\s*%/g,'$1 Prozent').replace(/§\s*(?=\d)/g,'Paragraf ')
 .replace(/[✓✗★🏆🔊▶■]/gu,'').replace(/\s+/g,' ').trim();
function sentences22(text){
 const t=normalize22(text);if(!t)return [];
 try{
  if(typeof Intl.Segmenter==='function'){
   return Array.from(new Intl.Segmenter('de',{granularity:'sentence'}).segment(t),x=>x.segment.trim()).filter(Boolean);
  }
 }catch{}
 // Do not mistake a German date (9. November) for a sentence boundary.
 return t.replace(/([.!?…][»“”"']?)\s+(?=[A-ZÄÖÜ„»])/gu,'$1\u0000').split('\u0000').reduce((a,p)=>{
  if(a.length&&/\b\d+\.$/.test(a[a.length-1]))a[a.length-1]+=' '+p;else a.push(p);return a;
 },[]);
}
function phraseChunks22(blocks,limit=340){
 const result=[];let pending=null;
 for(const block of blocks){
  let lines=sentences22(block.text);
  if(!lines.length)continue;
  if(block.kind==='heading'){
   let heading=lines.join(' ');if(!/[.!?…:]$/.test(heading))heading+='.';
   if(pending)result.push(pending);
   pending={text:heading,kind:'heading',pause:180};
   continue;
  }
  const joins=[];
  // Long individual sentences are divided at real clause punctuation, not in the middle of words.
  for(let sentence of lines){
   while(sentence.length>limit+95){
    let pivot=-1;for(const m of sentence.matchAll(/[,;:]\s+/g))if(m.index>100&&m.index<limit)pivot=m.index+1;
    if(pivot<0)pivot=sentence.lastIndexOf(' ',limit);
    if(pivot<80)pivot=limit;
    joins.push(sentence.slice(0,pivot).trim());sentence=sentence.slice(pivot).trim();
   }
   if(sentence)joins.push(sentence);
  }
  const newSection=!!pending;
  if(newSection&&result.length)result[result.length-1].pause=Math.max(340,result[result.length-1].pause);
  let phrase=pending&&pending.text.length+joins[0].length<limit?pending.text:'';
  if(pending&&!phrase)result.push(pending);
  pending=null;
  for(const sentence of joins){
   if(phrase&&phrase.length+1+sentence.length>limit){result.push({text:phrase,kind:block.kind,pause:65});phrase=''}
   phrase+=(phrase?' ':'')+sentence;
  }
  if(phrase)result.push({text:phrase,kind:block.kind,pause:block.kind==='list'?160:block.kind==='question'?220:235});
 }
 if(pending)result.push(pending);
 // Punctuation handles pauses inside multi-sentence phrases. At section boundaries, give time to listen.
 for(let i=0;i<result.length-1;i++)if(result[i].kind!==result[i+1].kind&&result[i+1].kind==='heading')result[i].pause=Math.max(300,result[i].pause);
 return result;
}
function collect22(panel,bar,section=0){
 const blocks=[];let buf='',tasks=!!panel.querySelector('#examAnswers'),kind='text';
 const flush=()=>{const t=normalize22(buf);buf='';if(!t||section===1&&tasks||section===2&&!tasks)return;
  blocks.push({text:t,kind});};
 function walk(e){
  if(e.nodeType===3){buf+=e.nodeValue;return}
  if(e.nodeType!==1||e===bar||e.hidden||e.getAttribute('aria-hidden')==='true'||e.style.display==='none')return;
  if(e.matches('nav,script,style,svg,canvas,textarea,input,select,summary,details:not([open]),.reader551,[data-tts5516],.learn-kicker,.schoolSave,#examFeedback,#solution,#discoverySolution,#learnStatus,#discoveryFeedback,#copyPage,figcaption,.audio22'))return;
  const quiz=e.matches('#learnQuiz,#discoveryQuiz,#examAnswers'),tag=e.tagName;
  if(tag==='BUTTON'&&!e.closest('#learnQuiz,#discoveryQuiz,#examAnswers'))return;
  const heading=/^H[1-6]$/.test(tag),taskHeading=heading&&/Schreibauftr|Forschungsauftr|Entdeckerauftr|Dein Vergleich|Wissensfrage|Aufgaben|Quiz|Arbeitsauftr/i.test(e.textContent.trim());
  const taskGroup=e.matches('#writingTasks,#discoveryWriting,#ruralSave');
  const block=/^(H[1-6]|P|DIV|SECTION|BR|TR|LI|BUTTON|LABEL|BLOCKQUOTE|DD|DT)$/.test(tag)||quiz;
  if(block)flush();
  const old=kind;
  if(taskHeading||quiz||taskGroup)tasks=true;
  if(heading)kind='heading';else if(tag==='LI'||tag==='BUTTON'||tag==='TR')kind='list';else if(tag==='LABEL')kind='question';else kind=old;
  if(tag==='TD'||tag==='TH')buf+=' ';
  e.childNodes.forEach(walk);
  if(block)flush();
  kind=old;
 }
 walk(panel);flush();return blocks;
}
function germanVoices22(syn){
 try{return syn.getVoices().filter(v=>/^de(?:[-_]|$)/i.test(v.lang))}catch{return []}
}
function voiceScore22(v){
 const n=v.name||'',q=v.voiceURI||'';
 if(/Siri/i.test(n+' '+q))return -100;
 let score=v.localService?18:2;
 if(/premium|enhanced|erweitert|hochwertig|natural|neural|natürlich/i.test(n))score+=80;
 if(/Google Deutsch|Microsoft.*(Katja|Conrad|Amala|Bernd|Kasper|Tanja)/i.test(n))score+=35;
 if(/^de[-_]DE/i.test(v.lang))score+=15;
 if(v.default)score+=5;
 return score;
}
function bestGerman22(voices,selected=''){
 if(selected){const v=voices.find(v=>(v.voiceURI||v.name)===selected);if(v)return v}
 return voices.slice().sort((a,b)=>voiceScore22(b)-voiceScore22(a)).find(v=>voiceScore22(v)>0)||null;
}
function voiceResume22(text,index){
 if(!index)return 0;
 let at=0,best=0;
 for(const s of sentences22(text)){
  const p=text.indexOf(s,at);
  if(p<0)continue;
  if(p>index)break;
  best=p;at=p+s.length;
 }
 return best;
}
reader5510=function(panel,initialMessage=''){
 if(readers22.has(panel)){const state=readers22.get(panel);if(state.bar.isConnected)return state;readers22.delete(panel)}
 const bar=document.createElement('section');bar.dataset.tts5516='true';
 bar.style.cssText='padding:10px 12px;border-radius:12px;background:#243b35;color:white;margin:10px 0;font:17px/1.45 system-ui';
 bar.innerHTML='<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center"><button type="button">▶ Vorlesen</button><button type="button">■ Stopp</button><select aria-label="Vorlesetempo"><option>Langsam</option><option selected>Normal</option><option>Zügig</option></select><select aria-label="Vorlesebereich"><option>Alles</option><option>Nur Texte</option><option>Nur Aufgaben</option></select><select aria-label="Deutsche Vorlesestimme"><option value="">Stimme automatisch</option></select></div><p style="margin:7px 0 0;font-size:16px" aria-live="polite"></p>';
 panel.prepend(bar);
 const [play,stop,rate,part,voiceSelect]=bar.firstElementChild.children,out=bar.lastElementChild,syn=window.speechSynthesis;
 for(const e of [play,stop,rate,part,voiceSelect])e.style.cssText='margin:0;padding:9px;min-height:44px;width:auto;max-width:100%;font:bold 16px system-ui;border-radius:9px;border:none;color:#162f29;background:#fff2cf';
 if(panel.querySelector('#examAnswers'))part.hidden=true;
 const state={bar,out,play,stop,recordButton:null};readers22.set(panel,state);
 out.textContent=initialMessage||'Zusammenhängende Vorlesestimme · Tempo und Stimme wählbar.';
 const supported=!!(syn&&window.SpeechSynthesisUtterance);
 if(!supported){out.textContent='Keine Gerätestimme verfügbar. Eine vorhandene Hörfassung kann separat abgespielt werden.';play.disabled=stop.disabled=rate.disabled=part.disabled=voiceSelect.disabled=true;return state}
 let token=0,mode=0,phrases=[],pos=0,offset=0,lastBoundary=0,timer=0,delay=0,active=null,voicePreference='';
 try{rate.selectedIndex=Math.max(0,Math.min(2,Number(localStorage.getItem('tempo5510')??1)||0));voicePreference=localStorage.getItem('voice5516')||''}catch{}
 function refresh(){
  const voices=germanVoices22(syn).sort((a,b)=>voiceScore22(b)-voiceScore22(a));
  voiceSelect.replaceChildren(new Option('Stimme automatisch',''));
  for(const v of voices){const suffix=/premium|enhanced|erweitert|natural|neural|hochwertig/i.test(v.name)?' · hohe Qualität':v.localService?' · lokal':'';voiceSelect.add(new Option(v.name+suffix,v.voiceURI||v.name))}
  voiceSelect.value=voices.some(v=>(v.voiceURI||v.name)===voicePreference)?voicePreference:'';
  return voices;
 }
 refresh();voiceSelect.onfocus=refresh;voiceSelect.onpointerdown=refresh;
 let sessionVoice=null;
 function halt(stateMode=0,msg='',keep=false){
  if(keep&&phrases[pos])offset=voiceResume22(phrases[pos].text,lastBoundary);
  token++;mode=stateMode;clearTimeout(timer);clearTimeout(delay);active=null;
  if(speaking5510===cancel){speaking5510=null;try{syn.cancel()}catch{}selectMusic.duck551?.(false)}
  if(!keep){pos=0;offset=0;lastBoundary=0}
  play.textContent=stateMode?'▶ Weiter':'▶ Vorlesen';out.textContent=msg||'';
 }
 function cancel(){halt(0,'Vorlesen gestoppt.')}
 function fail(id,msg){
  if(id!==token||mode!==1)return;
  const v=refresh();if(sessionVoice){const old=sessionVoice.voiceURI||sessionVoice.name;
   const fallback=bestGerman22(v.filter(x=>(x.voiceURI||x.name)!==old),'');
   voicePreference=fallback?(fallback.voiceURI||fallback.name):'';voiceSelect.value=voicePreference;
  }
  halt(2,msg,true);
 }
 function next(){
  if(mode!==1)return;
  if(pos>=phrases.length){halt(0,'Fertig vorgelesen.');return}
  const item=phrases[pos],id=++token,u=active=new SpeechSynthesisUtterance(item.text.slice(offset));
  let began=false;
  u.lang=sessionVoice?.lang||'de-DE';if(sessionVoice)u.voice=sessionVoice;
  u.volume=1;u.pitch=1;u.rate=[.86,.98,1.10][rate.selectedIndex]||.98;
  lastBoundary=offset;
  out.textContent='Vorlesen wird gestartet …';
  const startOffset=offset;
  const started=()=>{if(token!==id||mode!==1||began)return;began=true;clearTimeout(timer);selectMusic.duck551?.(true);play.textContent='Ⅱ Pause';
   out.textContent=(pos+1)+' / '+phrases.length+' · '+item.text;timer=setTimeout(()=>fail(id,'Die Stimme wurde unterbrochen. Tippe auf Weiter.'),Math.max(24000,item.text.length*160));};
  u.onstart=started;
  u.onboundary=e=>{if(token!==id)return;started();if(Number.isFinite(e.charIndex))lastBoundary=startOffset+e.charIndex};
  u.onend=()=>{
   if(token!==id||mode!==1)return;clearTimeout(timer);
   if(!began){fail(id,'Die Stimme ist nicht hörbar gestartet. Tippe auf Weiter oder wähle eine andere Stimme.');return}
   pos++;offset=lastBoundary=0;
   if(pos>=phrases.length){halt(0,'Fertig vorgelesen.');return}
   // Keep the music ducked between phrases. Pauses reflect syntax and learning section boundaries.
   if(item.pause<=70)next();else delay=setTimeout(next,item.pause/[.86,.98,1.1][rate.selectedIndex]);
  };
  u.onerror=()=>fail(id,'Die ausgewählte Stimme konnte nicht weiter vorlesen. Tippe auf Weiter oder wähle eine andere deutsche Stimme.');
  timer=setTimeout(()=>fail(id,'Die Stimme konnte nicht gestartet werden. Wähle eine andere deutsche Stimme oder prüfe die Medienlautstärke.'),6500);
  try{if(syn.paused)syn.resume();syn.speak(u)}catch{fail(id,'Sprachausgabe nicht verfügbar.')}
 }
 play.onclick=()=>{
  if(mode===1){halt(2,'Pause · Weiter beginnt am letzten Satzanfang.',true);return}
  if(!mode){phrases=phraseChunks22(collect22(panel,bar,part.selectedIndex));pos=offset=lastBoundary=0}
  if(!phrases.length){halt(0,'In diesem Abschnitt gibt es keinen Text zum Vorlesen.');return}
  if(stopReader551)removeReader551();if(speaking5510)stop5510();
  const voices=refresh();sessionVoice=bestGerman22(voices,voiceSelect.value);
  speaking5510=cancel;mode=1;play.textContent='■ Abbrechen';
  next(); // The first utterance is dispatched directly in the user tap.
 };
 stop.onclick=cancel;part.onchange=cancel;
 voiceSelect.onchange=()=>{voicePreference=voiceSelect.value;try{localStorage.setItem('voice5516',voicePreference)}catch{}if(mode===1)halt(2,'Stimme geändert. Tippe auf Weiter.',true)};
 rate.onchange=()=>{try{localStorage.setItem('tempo5510',rate.selectedIndex)}catch{}if(mode===1)halt(2,'Tempo geändert. Tippe auf Weiter.',true)};
 return state;
};

// Retiming of the existing offline recordings. Only quiet gaps are adjusted;
// audible words, source recordings and the teaching content are never replaced.
function refineRecording22(context,source,starts,sentences,sections){
 const sr=source.sampleRate,n=source.length,channels=source.numberOfChannels;
 if(!sr||!n||!channels||starts.length<1)return null;
 const inputs=Array.from({length:channels},(_,i)=>source.getChannelData(i)),input=inputs[0];
 const step=Math.max(32,Math.round(sr*.012)),sec=x=>Math.round(x*sr);
 const sectionStarts=new Set(sections.map(s=>s[0])),segments=[];
 let total=0;
 for(let i=0;i<starts.length;i++){
  const a=Math.max(0,Math.min(n,sec(starts[i]))),b=i+1<starts.length?Math.min(n,sec(starts[i+1])):n;
  if(b<=a)continue;
  const windows=[];let peakRms=0,peak=0;
  for(let f=a;f<b;f+=step){
   let sum=0,p=0,count=0;
   for(let j=f;j<Math.min(b,f+step);j+=2){const v=input[j];sum+=v*v;p=Math.max(p,Math.abs(v));count++}
   const rms=Math.sqrt(sum/Math.max(1,count));windows.push({f,rms,p});peakRms=Math.max(peakRms,rms);peak=Math.max(peak,p);
  }
  // Conservative threshold: preserve quiet consonants and breaths.
  const gate=Math.max(.0028,peakRms*.023),active=windows.filter(w=>w.rms>gate||w.p>gate*3.1);
  let lo=a,hi=b,head=0,tail=0,gain=1;
  if(active.length){
   const first=active[0].f,last=Math.min(b,active[active.length-1].f+step);
   lo=Math.max(a,Math.min(a+sec(.40),first-sec(.065)));
   hi=Math.min(b,Math.max(b-sec(.40),last+sec(.085)));
   head=Math.max(0,first-lo);tail=Math.max(0,hi-last);
   // Tiny loudness corrections only, protect the original speaking voice against clipping.
   const rms=Math.sqrt(active.reduce((sum,w)=>sum+w.rms*w.rms,0)/active.length);
   gain=Math.max(.86,Math.min(1.17,.102/Math.max(.001,rms),.95/Math.max(.001,peak)));
   if(hi-lo<sec(.10)){lo=a;hi=b;head=tail=0;gain=1}
  }
  segments.push({i,a,b,lo,hi,head,tail,gain,active:active.length>0});
 }
 if(!segments.length)return null;
 for(let j=0;j<segments.length;j++){
  const s=segments[j],next=segments[j+1];
  s.start=total;s.length=s.hi-s.lo;
  let gap=0;
  if(next&&s.active&&next.active){
   const line=sentences[s.i]||'';
   // Longer pauses when the reading changes from information to a task or quiz.
   const target=sectionStarts.has(next.i)?.48:/[?!][”»"]?$/.test(line)?.32:/[.:;…][”»"]?$/.test(line)?.25:.22;
   gap=Math.max(0,sec(target)-s.tail-next.head);
   gap=Math.min(gap,sec(.38));
  }
  s.end=total+s.length+gap;total=s.end;
 }
 const result=context.createBuffer(channels,Math.max(1,total),sr);
 for(let c=0;c<channels;c++){
  const dst=result.getChannelData(c),src=inputs[c];
  for(const s of segments){
   const fade=Math.min(sec(.009),Math.floor(s.length/4));
   for(let i=0;i<s.length;i++){
    let amp=s.gain;
    // Fade only at a cut quiet edge; never fade the beginning of a spoken word.
    if(s.lo>s.a&&i<fade)amp*=i/fade;
    if(s.hi<s.b&&s.length-i<=fade)amp*=(s.length-i)/fade;
    dst[s.start+i]=Math.max(-.99,Math.min(.99,src[s.lo+i]*amp));
   }
  }
 }
 const map=(t,reverse=false)=>{
  const frame=Math.max(0,t*sr);
  const a=reverse?'start':'a',b=reverse?'end':'b',c=reverse?'a':'start',d=reverse?'b':'end';
  if(frame<=segments[0][a])return segments[0][c]/sr;
  const s=segments.find(v=>frame<v[b])||segments[segments.length-1];
  return (s[c]+Math.max(0,Math.min(1,(frame-s[a])/Math.max(1,s[b]-s[a])))*(s[d]-s[c]))/sr;
 };
 return {buffer:result,forward:t=>map(t),back:t=>map(t,true),segments};
}

function recordedReader22(panel,duck,level,custom){
 const [starts,sentences,sections,mp3]=custom;
 const keys=sections.map(row=>row[0]);
 const bar=document.createElement('section');
 bar.className='reader551';
 bar.setAttribute('aria-label','Überarbeitete Hörfassung');
 bar.innerHTML=`<div class="readRow"><button data-read="play">▶ Vorlesen</button><button data-read="stop">■ Stopp</button><label style="display:inline-flex;align-items:center;gap:6px;color:white;font:600 16px system-ui;margin:0">Tempo <select data-read="rate" aria-label="Vorlesetempo" style="min-height:44px;font:600 16px system-ui;padding:6px;border-radius:10px;background:#ffde9f;color:#202e24;width:auto"><option value="0.84">Langsam</option><option value="1" selected>Normal</option><option value="1.16">Zügig</option></select></label></div>
 <div class="readRow">${sections.map(([key,title])=>'<button data-read="'+key+'">'+title+'</button>').join('')}</div>
 <p class="now551">Hörfassung · natürliche Satzpausen. Wähle einen Abschnitt oder tippe auf Vorlesen.</p>`;
 const nav=panel.querySelector('nav');
 if(nav)nav.after(bar);else panel.prepend(bar);
 bar.style.top=(nav?nav.offsetHeight:0)+'px';
 const adjust=()=>bar.style.top=(nav?nav.offsetHeight:0)+'px';
 const observer=nav&&typeof ResizeObserver==='function'?new ResizeObserver(adjust):null;
 if(observer)observer.observe(nav);
 const button=k=>bar.querySelector('[data-read="'+k+'"]');
 const status=bar.querySelector('.now551');
 // Recorded narration: use the same unlocked Web Audio context as the music.
 // A native media element is retained as a second, independent playback path.
 const bytes=Uint8Array.from(atob(mp3),c=>c.charCodeAt(0));
 const a=document.createElement('audio');
 a.preload='metadata';a.setAttribute('playsinline','');a.setAttribute('webkit-playsinline','');
 a.volume=1;a.muted=false;a.style.display='none';
 const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
 a.src=url;bar.append(a);
 const alt=document.createElement('button');
 alt.type='button';alt.textContent='Andere Tonwiedergabe';alt.style.display='none';
 bar.querySelector('.readRow').append(alt);
 const download=document.createElement('a');
 download.href=url;download.target='_blank';download.rel='noopener';download.textContent='Originalhördatei separat öffnen';
 download.style.cssText='display:none;color:white;text-decoration:underline;padding:8px';
 bar.append(download);
 const marks=custom?[]:[panel.querySelector('h2')];
 const q=sections.find(row=>row[1]==='Quiz')?.[0]??sentences.length,quiz=q<sentences.length&&panel.querySelector('#learnQuiz,#discoveryQuiz');
 if(quiz){marks[q]=quiz.previousElementSibling;Array.from(quiz.children).forEach((b,j)=>marks[q+1+j]=b)}
 const containers=Array.from(panel.querySelectorAll('.lvl543 p,.workshop p,:scope > p,.source p,.source,dd,li,.study-material p,#discoveryWriting label,#writingTasks label'));
 for(let j=custom?0:1;j<q;j++){
   const line=sentences[j].replace(/^(?:Hinweis )?[AB][.,] /,'');
   const group=containers.find(p=>p.textContent.includes(line))||containers.find(p=>p.textContent.replaceAll('v. Chr.','vor Christus').includes(line));
   if(group){
     const node=Array.from(group.childNodes).find(n=>n.nodeType===3&&n.data.includes(line));
     if(node){
       const part=node.splitText(node.data.indexOf(line));part.splitText(line.length);
       const m=document.createElement('span');part.replaceWith(m);m.append(part);marks[j]=m
     }else marks[j]=group;
   }else if(line.startsWith('Prüfe diese'))marks[j]=panel.querySelector('.lvl543 p:nth-of-type(3)');
 }
 let current=-1,end=Infinity,closed=false,seq=0,raf=0,ready=false;
 let backend='web',phase='idle',ctx=null,buffer=null,source=null,refined=null,processedURL=null,nativeProcessed=false,fx=[],base=0,clock=0,rate=tempo552,offset=0,timer=0,previousTime=0,lastProgress=0;
 function highlight(i){
   if(i===current)return;
   marks[current]?.classList.remove('hear551');
   current=i;marks[i]?.classList.add('hear551');
   if(i>=0){status.textContent=sentences[i];status.style.maxHeight="16vh";status.style.overflowY="auto";status.scrollTop=0}
   for(const k of keys)button(k).classList.toggle('part551',i>=k&&i<(keys[keys.indexOf(k)+1]??Infinity))
 }
 function position(){
   if(backend==='native')return Number.isFinite(a.currentTime)?(nativeProcessed&&refined?refined.back(a.currentTime):a.currentTime):offset;
   const t=source&&ctx?base+Math.max(0,ctx.currentTime-clock)*rate:offset;
   return source&&refined?refined.back(t):t;
 }
 function silence(){
   clearTimeout(timer);cancelAnimationFrame(raf);
   if(source){const old=source;source=null;old.onended=null;try{old.stop()}catch{}try{old.disconnect()}catch{}}
   for(const node of fx){try{node.disconnect()}catch{}}fx=[];
   a.onloadedmetadata=null;a.pause();duck(false);
 }
 function pause(){
   if(phase==='playing')offset=position();
   seq++;phase='idle';silence();
   button('play').textContent='▶ Weiter';
   status.textContent=current>=0?'Pause · '+sentences[current]:'Pause · Tippe auf Weiter.';
 }
 function stop(){
   pause();ready=false;offset=0;highlight(-1);button('play').textContent='▶ Vorlesen';
   status.textContent='Noch einmal hören? Tippe auf Vorlesen.';
 }
 function fail(id,msg){
   if(closed||seq!==id)return;
   const failed=backend;
   pause();ready=true;alt.style.display='';download.style.display='';
   alt.textContent=failed==='web'?'▶ Alternative Tonwiedergabe':'▶ Web-Audio erneut versuchen';
   status.textContent=msg+' Bitte die alternative Tonwiedergabe antippen.';
 }
 function sync(id){
   if(closed||id!==seq||phase!=='playing')return;
   const t=position();
   if(t>=end){stop();return}
   if(t>previousTime+.008){previousTime=t;lastProgress=performance.now()}
   else if(performance.now()-lastProgress>5500){fail(id,'Die Tonwiedergabe wurde unterbrochen.');return}
   let j=0;while(j+1<starts.length&&t>=starts[j+1])j++;
   highlight(j);raf=requestAnimationFrame(()=>sync(id));
 }
 function started(id){
   if(closed||id!==seq||phase!=='loading')return;
   clearTimeout(timer);phase='playing';previousTime=position();lastProgress=performance.now();
   button('play').textContent='Ⅱ Pause';duck(true);
   // Even if audio is interrupted, the clock watchdog releases the music.
   if(current>=0)status.textContent=sentences[current];
   sync(id)
 }
 function play(index,other){
   if(closed)return;
   stop5510();
   if(phase==='playing')offset=position();
   seq++;phase='idle';silence();
   if(other)backend=backend==='web'?'native':'web';
   if(index!==undefined||!ready){
     end=index===undefined?Infinity:(starts[keys[keys.indexOf(index)+1]]??Infinity);
     offset=starts[index??0]||0;ready=true;highlight(index??0);
   }
   const id=seq;
   phase='loading';button('play').textContent='■ Abbrechen';
   status.textContent='Hörfassung wird gestartet …';
   timer=setTimeout(()=>fail(id,'Die Stimme konnte nicht gestartet werden.'),8500);
   if(backend==='web'){
     try{
       // resume() is issued synchronously during the trusted tap, not after decoding.
       const session=selectMusic.voiceContext5516?.();
       if(!session)throw Error('Web Audio fehlt');
       ctx=session.context;
       const decoded=buffer?Promise.resolve(buffer):new Promise((resolve,reject)=>ctx.decodeAudioData(bytes.slice().buffer,resolve,reject));
       Promise.all([session.resumed,decoded]).then(([,data])=>{
         if(closed||id!==seq)return;
         if(ctx.state!=='running')throw Error('Audio unterbrochen');
         if(!buffer){
           buffer=data;
           try{refined=refineRecording22(ctx,data,starts,sentences,sections);if(refined){processedURL=waveURL22(refined.buffer);a.src=processedURL;nativeProcessed=true}}catch(e){console.warn('Hörfassung: Originalton als Reserve',e);if(!refined)nativeProcessed=false}
         }
         source=ctx.createBufferSource();source.buffer=refined?.buffer||buffer;
         rate=tempo552;source.playbackRate.value=rate;
         // Gentle speech-only EQ and compression; no artificial pitch or echo.
         try{
           const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=55;
           const eq=ctx.createBiquadFilter();eq.type='peaking';eq.frequency.value=2700;eq.Q.value=.85;eq.gain.value=1.1;
           const comp=ctx.createDynamicsCompressor();comp.threshold.value=-13;comp.knee.value=16;comp.ratio.value=2;comp.attack.value=.012;comp.release.value=.15;
           source.connect(hp);hp.connect(eq);eq.connect(comp);comp.connect(ctx.destination);fx=[hp,eq,comp];
         }catch{source.connect(ctx.destination)}
         base=Math.min(Math.max(0,refined?refined.forward(offset):offset),Math.max(0,source.buffer.duration-.01));clock=ctx.currentTime;
         source.onended=()=>{if(id===seq&&!closed)stop()};
         source.start(0,base);started(id)
       }).catch(()=>fail(id,'Web Audio konnte die Hördatei nicht abspielen.'));
     }catch(e){fail(id,'Web Audio konnte nicht gestartet werden.')}
   }else{
     // Keep the actual media element in the DOM and play from the user gesture.
     const seek=()=>{if(!closed&&id===seq){try{a.currentTime=nativeProcessed&&refined?refined.forward(offset):offset}catch{}}};
     a.onloadedmetadata=null;if(a.readyState>=1)seek();else a.onloadedmetadata=seek;
     a.muted=false;a.volume=1;applyTempo552();
     try{const p=a.play();if(p&&p.catch)p.catch(()=>fail(id,'Der Browser konnte die Hördatei nicht öffnen.'))}
     catch{fail(id,'Der Browser konnte die Hördatei nicht öffnen.')}
   }
 }
 button('play').onclick=()=>phase==='idle'?play():pause();
 button('stop').onclick=stop;
 const tempoSelect=button('rate');
 tempoSelect.value=String(tempo552);
 function applyTempo552(){
   a.preservesPitch=true;
   if('webkitPreservesPitch' in a)a.webkitPreservesPitch=true;
   a.defaultPlaybackRate=tempo552;a.playbackRate=tempo552;
 }
 tempoSelect.onchange=()=>{
   const value=Number(tempoSelect.value);
   if([.84,1,1.16].includes(value)){
     if(source&&ctx){const p=position();base=refined?refined.forward(p):p;clock=ctx.currentTime;rate=value;source.playbackRate.setValueAtTime(value,clock)}
     tempo552=value;applyTempo552();
     if(phase==='playing'&&backend==='web'&&nativeProcessed&&value!==1)play(undefined,true)
   }
 };
 applyTempo552();
 alt.onclick=()=>play(undefined,true);
 for(const k of keys)button(k).onclick=()=>play(k);
 const hide=()=>{if(document.hidden&&phase!=='idle')pause()};
 document.addEventListener('visibilitychange',hide);
 window.addEventListener('pagehide',pause);
 a.onplaying=()=>{if(backend==='native'&&phase==='loading')started(seq)};
 a.onended=()=>{if(backend==='native'&&phase!=='idle')stop()};
 a.onerror=()=>{if(backend==='native'&&phase!=='idle')fail(seq,'Die Hördatei konnte nicht gelesen werden.')};
 a.onpause=()=>{if(!closed&&backend==='native'&&phase==='playing'&&a.paused&&!a.ended)pause()};
 stopReader551=()=>{
   closed=true;pause();observer?.disconnect();document.removeEventListener('visibilitychange',hide);
   window.removeEventListener('pagehide',pause);a.onended=a.onpause=a.onplaying=a.onerror=null;
   highlight(-1);a.removeAttribute('src');a.load();URL.revokeObjectURL(url);if(processedURL)URL.revokeObjectURL(processedURL);stopReader551=null;bar.remove()
 };

}

function waveURL22(buffer){
 const n=buffer.length,ch=buffer.numberOfChannels,sr=buffer.sampleRate;
 const data=new ArrayBuffer(44+n*ch*2),view=new DataView(data);
 const ascii=(o,s)=>{for(let i=0;i<s.length;i++)view.setUint8(o+i,s.charCodeAt(i))};
 ascii(0,'RIFF');view.setUint32(4,data.byteLength-8,true);ascii(8,'WAVE');ascii(12,'fmt ');
 view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,ch,true);view.setUint32(24,sr,true);view.setUint32(28,sr*ch*2,true);
 view.setUint16(32,ch*2,true);view.setUint16(34,16,true);ascii(36,'data');view.setUint32(40,n*ch*2,true);
 const lists=Array.from({length:ch},(_,i)=>buffer.getChannelData(i));
 let offset=44;
 for(let i=0;i<n;i++)for(let j=0;j<ch;j++,offset+=2){const v=Math.max(-1,Math.min(1,lists[j][i]));view.setInt16(offset,v<0?v*32768:v*32767,true)}
 return URL.createObjectURL(new Blob([data],{type:'audio/wav'}));
}
let firstReading22=null;
function firstTrack22(level){
 if(!firstReading22){
  // The three original recordings are already embedded in spiel.js. Parse only the literal, never execute a string.
  const source=Function.prototype.toString.call(oldAddReader22),start=source.indexOf('custom||')+8,end=source.indexOf('[level];',start);
  if(start<8||end<0)throw Error('Erste Hörfassung nicht gefunden');
  firstReading22=JSON.parse(source.slice(start,end).trim());
 }
 return firstReading22[level];
}
function recordedButton22(state,panel,duck,level,track){
 if(state.recordButton)return;
 const b=document.createElement('button');b.type='button';b.textContent='Zur Hörfassung wechseln';
 b.style.cssText='margin:5px 0 0;padding:9px;min-height:44px;background:#fff2cf;color:#162f29;font:bold 16px system-ui;border-radius:9px;border:none';
 state.bar.firstElementChild.append(b);state.recordButton=b;
 b.onclick=()=>{stop5510();if(stopReader551)removeReader551();state.bar.remove();readers22.delete(panel);addReader551(panel,duck,level,track)};
}
addReader551=function(panel,duck,level,custom){
 if(stopReader551)removeReader551();
 stop5510();
 const dynamic=readers22.get(panel);if(dynamic){dynamic.bar.remove();readers22.delete(panel)}
 let track=custom;
 if(!track)try{track=firstTrack22(level)}catch(e){console.warn('Originalhörfassung als Reserve.',e)}
 if(track)recordedReader22(panel,duck,level,track);else oldAddReader22(panel,duck,level,custom);
 const bar=panel.querySelector('.reader551');
 if(!bar||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 const b=document.createElement('button');b.type='button';b.textContent='Gerätestimme wählen';b.dataset.read='voice22';
 bar.querySelector('.readRow').append(b);
 b.onclick=()=>{removeReader551();bar.remove();const state=reader5510(panel,'Gerätestimme · liest zusammenhängende Absätze vor.');recordedButton22(state,panel,duck,level,track)};
};
// The old bank loader retains its proven native playback fallback; the enhanced player above is called on successful load.
attach554=function(name,level){return oldAttach22(name,level)};
show=function(html){
 const result=oldShow22(html);
 // The earlier renderer added live reading for Rome, medieval and Egyptian tasks.
 // Include Weimar, discovery/exam material and ordinary text-only information stations.
 if(!hall&&!stone&&(P.querySelector('#writingTasks,#discoveryWriting,#learnQuiz,#discoveryQuiz,#examAnswers,#ruralSave')||
    /Dein Entdeckerauftrag|Historischer Hintergrund|Weiter erkunden/.test(html)))reader5510(P);
 return result;
};
