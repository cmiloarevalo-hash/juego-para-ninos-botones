'use strict';
// Web test edition only. No commercial, game or stored-progress changes.
(()=>{
const worlds=[["🐑","Aventuras de Copito","Colores, formas, memoria, coordinación y valores cristianos.","ex-base"],["🎨","Arte y música","Expresión artística, ritmo, sonidos y creatividad.","ex-stage-0"],["🌿","Naturaleza y animales","Animales, plantas, estaciones y cuidado de la naturaleza.","ex-stage-1"],["🏡","Mi mundo y cuidados","Higiene, autonomía, alimentación, orden y rutinas.","ex-stage-2"],["🚂","Viajes y movimiento","Orientación, direcciones, coordinación y seguridad vial.","ex-stage-3"],["🔎","Pequeños descubridores","Tamaño, equilibrio, colores, observación y causa-efecto.","ex-stage-4"],["🧸","Mirar, escuchar y pensar","Vocabulario, rimas, conteo, memoria y asociación.","ex-stage-5"],["🤝","Cariño y convivencia","Emociones, amistad, empatía, respeto y turnos.","ex-stage-6"],["🌙","Mundos de aventura","Imaginación, exploración, atención y resolución de problemas.","ex-stage-7"],["🧠","Pequeños inventores","Lógica, secuencias, simetría y construcción.","ex-stage-8"]];
const greeting='Hola Emma, ¿cómo estás? ¿Qué vamos a jugar hoy?';
const originalCatalog=catalog;
let welcomeShown=false, spoken=false, pending=false, attempt=0, utterance=null, fallbackTimer=null;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const button=(txt,cls,fn)=>{const b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b};
function closeDialog(d){if(d.open)d.close();else d.remove()}
function dialog(title){
 const d=el('dialog','emma-dialog');d.setAttribute('aria-label',title);
 d.addEventListener('close',()=>d.remove(),{once:true});
 document.getElementById('game').append(d);return d
}
function menu(){
 if(document.querySelector('.emma-dialog[open]'))return;
 const d=dialog('Mundos de aprendizaje');
 const top=el('div','emma-top');top.append(el('h2','','Elige un mundo'),button('✕','emma-close',()=>closeDialog(d)));top.lastChild.setAttribute('aria-label','Cerrar menú');d.append(top);
 d.append(el('p','emma-intro','100 juegos · 3.000 niveles y actividades'));
 const list=el('div','emma-worlds');
 worlds.forEach(([icon,name,desc,id])=>{
  const b=button('','emma-world',()=>{
    closeDialog(d);const sc=ui.querySelector('.p-catalog-scroll'),dest=document.getElementById(id);
    if(sc&&dest){sc.scrollTop+=dest.getBoundingClientRect().top-sc.getBoundingClientRect().top-4;exScroll=sc.scrollTop}
  });
  const pic=el('span','emma-world-icon',icon);pic.setAttribute('aria-hidden','true');const copy=el('span','emma-world-copy');
  copy.append(el('strong','',name),el('small','',desc),el('small','emma-world-count','10 juegos · 300 niveles'));b.append(pic,copy);list.append(b)
 });d.append(list);
 d.append(button('🔊 Escuchar el saludo de Emma','emma-secondary',()=>{closeDialog(d);welcome(true)}));
 d.append(button('⚙ Ajustes del juego','emma-secondary',()=>{closeDialog(d);settings()}));
 d.append(el('p','emma-foot','Actividades de estimulación preescolar. No constituyen una evaluación del desarrollo.'));d.showModal()
}
function say(d,finish,manual=false){
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined')return false;
 if(pending&&!manual)return true;
 const serial=++attempt;pending=true;
 try{
  stopVoice();speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(greeting);utterance=u;u.lang='es-CL';u.rate=.87;u.pitch=1.04;u.volume=1;
  const v=typeof localVoices==='function'?localVoices().sort((a,b)=>voiceRank(b)-voiceRank(a))[0]:null;
  if(v){u.voice=v;u.lang=v.lang}
  u.onstart=()=>{if(serial!==attempt)return;spoken=true;clearTimeout(fallbackTimer);fallbackTimer=setTimeout(()=>{if(serial===attempt&&manual){++attempt;pending=false;speechSynthesis.cancel();finish()}},12000)};
  u.onend=()=>{if(serial!==attempt)return;clearTimeout(fallbackTimer);pending=false;spoken=true;if(manual)finish()};
  u.onerror=()=>{if(serial!==attempt)return;clearTimeout(fallbackTimer);pending=false;utterance=null;if(manual)finish()};
  clearTimeout(fallbackTimer);
  fallbackTimer=setTimeout(()=>{if(serial!==attempt)return;pending=false;++attempt;speechSynthesis.cancel();if(manual)finish()},2500);
  speechSynthesis.speak(u);return true
 }catch(_){pending=false;clearTimeout(fallbackTimer);return false}
}
function welcome(replay=false){
 if(document.querySelector('.emma-dialog[open]'))return;
 const d=dialog('Bienvenida de Emma');d.classList.add('emma-welcome');
 const img=el('img','emma-copito');img.src='art/visual-v2/copito.png';img.alt='Copito';d.append(img,el('h2','','¡Hola, Emma!'),el('p','emma-greeting','¿Cómo estás? ¿Qué vamos a jugar hoy?'));
 const finish=()=>{if(!d.isConnected)return;++attempt;pending=false;clearTimeout(fallbackTimer);try{speechSynthesis.cancel()}catch(_){};closeDialog(d)};
 let play=button('▶ ¡Vamos a jugar!','emma-play',()=>{
  if(!spoken||pending){play.textContent='🔊 Escuchando…';if(!say(d,finish,true))finish()}else finish()
 });
 d.append(play,button('Continuar sin sonido','emma-skip',finish));
 d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 d.showModal();
 if(replay){spoken=false}
 // Browsers may reject speech before activation; the play button retries from a real gesture.
 say(d,finish,false);
}
function decorate(){
 const header=ui.querySelector('.p-head'),banner=ui.querySelector('.ex-catalog-banner');
 if(header&&!header.querySelector('.emma-menu')){
  header.classList.add('emma-header');
  const b=button('☰','emma-menu',menu);b.setAttribute('aria-label','Abrir menú de mundos y aprendizajes');b.setAttribute('title','Mundos de aprendizaje');header.insertBefore(b,header.firstChild)
 }
 if(banner&&!banner.querySelector('.emma-name'))banner.prepend(el('div','emma-name','¡Hola, Emma!'));
}
catalog=function(page=0){const r=originalCatalog(page);decorate();return r};
decorate();
if(!welcomeShown){welcomeShown=true;welcome()}
})();
