
'use strict';
// Local device voices only; recorded Spanish is the deterministic offline fallback.
const baseVoiceText={welcome:'Hola. Jesús me ama por siempre. Vamos a jugar.',choose:'Toca el dibujo del juego que quieras.',map:'Elige el siguiente nivel. Toca el dibujo amarillo para jugar.',next:'Toca el dibujo azul para seguir jugando.',end:'Muy bien. Elige otro juego.',pause:'Toca el dibujo para seguir jugando.',help:'Mira el dibujo que brilla. Tócalo.',catch:'Atrapa los corazones.',pop:'Toca los globos.',find:'Busca las ovejitas escondidas.',puzzle:'Toca una pieza y colócala en su lugar.',trace:'Sigue las estrellas con Copito.',grow:'Riega las plantas.',deliver:'Entrega el regalo a su amigo.',memory:'Encuentra las parejas de animales.',sort:'Pon cada figura en su lugar.',stack:'Coloca las piezas de la construcción.'};
function localVoices(){try{return speechSynthesis.getVoices().filter(v=>/^es(?:-|_)/i.test(v.lang)||v.lang==='es').filter(v=>v.localService===true)}catch(_){return []}}
function voiceRank(v){let s=0,lang=v.lang.toLowerCase().replace('_','-');if(lang==='es-cl')s+=100;else if(/^es-(419|mx|co|ar|pe|us|ve|bo|ec|uy|py|cr|pa|do|gt|sv|hn|ni|pr|cu)$/.test(lang))s+=60;else s+=20;if(/premium|enhanced|natural|neural|mejorada|alta calidad/i.test(v.name))s+=25;if(/catalina|paulina|monica|mónica|dalia|salom|sofia|sofía/i.test(v.name))s+=8;if(v.default)s+=2;return s}
function chosenLocal(){if(prefs.guideVoice==='recorded')return null;let v=localVoices();return v.find(x=>x.voiceURI===prefs.guideVoice)||v.sort((a,b)=>voiceRank(b)-voiceRank(a))[0]||null}
let guideSerial=0;
const guideStop=stopVoice;
stopVoice=function(){guideSerial++;try{speechSynthesis.cancel()}catch(_){}guideStop()};
function guideSay(text,fallback,after){
 const v=chosenLocal();if(!v||!text||typeof SpeechSynthesisUtterance==='undefined'){fallback();return}
 let serial=++guideSerial;
 try{
 let u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.84;u.pitch=1.03;u.volume=.92;
 u.onend=()=>{if(serial===guideSerial&&after)after()};
 u.onerror=e=>{if(serial===guideSerial&&!['canceled','interrupted'].includes(e.error)){guideSerial++;fallback()}};
 speechSynthesis.speak(u);
 }catch(_){fallback()}
}
const recordedBaseSpeak=speak;
speak=function(key,after){if(!prefs.voice)return;if(key==="welcome"){recordedBaseSpeak(key,after);return}let text=baseVoiceText[key]||(key.endsWith('_win')?'¡Muy bien!':null);stopVoice();guideSay(text,()=>recordedBaseSpeak(key,after),after?()=>speak(after):null)};
const recordedExInstruction=exInstruction;
exInstruction=function(force=false){if(!exState||(!prefs.voice&&!force))return;exStopAudio();let s=exState;guideSay(s.l.prompt,()=>{if(exState===s)recordedExInstruction(force)})};
const oldSettings070=settings;
settings=function(){
 oldSettings070();
 const panel=ui.querySelector('.settings');if(!panel)return;
 const label=exEl('ex-voice-label',panel,'Voz de guía');
 const sel=exNode('select','ex-voice-select',panel);sel.setAttribute('aria-label','Voz de guía');sel.style.pointerEvents='auto';
 function refresh(){
 if(!sel.isConnected)return;
 const selected=prefs.guideVoice||'auto';sel.replaceChildren();
 for(let [value,name] of [['auto','Voz local recomendada (Chile si existe)'],['recorded','Helena: voz grabada']]){
  const op=exNode('option','',sel,name);op.value=value;
 }
 localVoices().sort((a,b)=>voiceRank(b)-voiceRank(a)).forEach(v=>{let op=exNode('option','',sel,v.name+' · '+v.lang);op.value=v.voiceURI});
 sel.value=[...sel.options].some(o=>o.value===selected)?selected:'auto';
 }
 refresh();sel.onchange=()=>{prefs.guideVoice=sel.value;save();stopVoice()};
 try{speechSynthesis.addEventListener('voiceschanged',refresh,{once:true})}catch(_){}
 btn('🔊 Probar la voz','secondary',()=>{stopVoice();guideSay('Hola, soy tu guía. Elige un dibujo y vamos a jugar.',()=>{let a=new Audio('audio/guide/sample.wav');speech=a;a.play().catch(()=>{})})},panel);
 const status=exEl('ex-voice-label',panel,'Voces locales disponibles: '+localVoices().length+'. Sin voz local se usa el audio incluido.');
};
try{speechSynthesis.getVoices()}catch(_){}
