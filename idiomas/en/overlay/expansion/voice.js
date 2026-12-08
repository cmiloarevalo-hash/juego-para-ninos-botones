
'use strict';
// Local device voices only; recorded English is the deterministic offline fallback.
const baseVoiceText={welcome:"Hello! Jesus loves me forever. Let's play!",choose:"Tap the picture of the game you want.",map:"Choose the next level. tap the yellow drawing to play.",next:"Tap the blue picture to keep playing.",end:"Great job! Choose another game.",pause:"Tap the drawing to keep playing.",help:"Look at the glowing picture. Tap it.",catch:"Catch the hearts.",pop:"Tap the balloons.",find:"Look for the hidden sheep.",puzzle:"Tap a piece and put it in the right place.",trace:"Follow the stars with Copito.",grow:"Water the plants.",deliver:"Give the gift to your friend.",memory:"Find the pairs of animals.",sort:"Put every figure in place.",stack:"Put the construction parts in."};
function localVoices(){try{return speechSynthesis.getVoices().filter(v=>/^en(?:-|_)/i.test(v.lang)||v.lang==='en').filter(v=>v.localService===true)}catch(_){return []}}
function voiceRank(v){let s=0,lang=v.lang.toLowerCase().replace('_','-');if(lang==='en-us')s+=100;else if(lang==='en-gb')s+=60;else s+=20;if(/premium|enhanced|natural|neural/i.test(v.name))s+=25;if(v.default)s+=2;return s}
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
speak=function(key,after){if(!prefs.voice)return;let text=baseVoiceText[key]||(key.endsWith('_win')?"Great job!":null);stopVoice();guideSay(text,()=>recordedBaseSpeak(key,after),after?()=>speak(after):null)};
const recordedExInstruction=exInstruction;
exInstruction=function(force=false){if(!exState||(!prefs.voice&&!force))return;exStopAudio();let s=exState;guideSay(s.l.prompt,()=>{if(exState===s)recordedExInstruction(force)})};
const oldSettings070=settings;
settings=function(){
 oldSettings070();
 const panel=ui.querySelector('.settings');if(!panel)return;
 const label=exEl('ex-voice-label',panel,"Guide Voice");
 const sel=exNode('select','ex-voice-select',panel);sel.setAttribute('aria-label',"Guide Voice");sel.style.pointerEvents='auto';
 function refresh(){
 if(!sel.isConnected)return;
 const selected=prefs.guideVoice||'auto';sel.replaceChildren();
 for(let [value,name] of [['auto',"Recommended English voice"],['recorded',"Copito: included English voice"]]){
  const op=exNode('option','',sel,name);op.value=value;
 }
 localVoices().sort((a,b)=>voiceRank(b)-voiceRank(a)).forEach(v=>{let op=exNode('option','',sel,v.name+' · '+v.lang);op.value=v.voiceURI});
 sel.value=[...sel.options].some(o=>o.value===selected)?selected:'auto';
 }
 refresh();sel.onchange=()=>{prefs.guideVoice=sel.value;save();stopVoice()};
 try{speechSynthesis.addEventListener('voiceschanged',refresh,{once:true})}catch(_){}
 btn("🔊 Try the voice",'secondary',()=>{stopVoice();guideSay("Hi, I'm your guide. Pick a drawing and let's play.",()=>{let a=new Audio('audio/guide/sample.wav');speech=a;a.play().catch(()=>{})})},panel);
 const status=exEl('ex-voice-label',panel,"Local voices available: "+localVoices().length+". If no local voice is available, the included audio is used.");
};
try{speechSynthesis.getVoices()}catch(_){}
