
'use strict';
// Whole-app fullscreen. The browser needs a trusted gesture on a normal web tab.
let fsClick=false,fsPending=false,fsSuppressed=false,fsWasActive=false;
const fsCurrent=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const fsStandalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const fsSupported=()=>!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)&&document.fullscreenEnabled!==false;
function fsLayout(){
 const active=!!fsCurrent();
 if(fsWasActive&&!active)fsSuppressed=true;
 fsWasActive=active;
 document.body.classList.toggle('copito-fullscreen',active||fsStandalone());
 const b=document.querySelector('.ex-fullscreen-toggle');
 if(b){b.hidden=fsStandalone()||!fsSupported();b.textContent=active?'⤡ Salir de pantalla completa':'⛶ Pantalla completa';b.setAttribute('aria-label',active?'Salir de pantalla completa':'Pantalla completa')}
}
function fsLeave(){
 fsSuppressed=true;
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 if(fsCurrent()&&exit){try{Promise.resolve(exit.call(document)).catch(()=>{})}catch(_){}}
}
function fsEnter(explicit=false){
 if(explicit)fsSuppressed=false;
 if(!fsClick||fsSuppressed||fsCurrent()||fsStandalone()||fsPending||!fsSupported())return;
 if(navigator.userActivation&&!navigator.userActivation.isActive)return;
 const el=document.documentElement,request=el.requestFullscreen||el.webkitRequestFullscreen;
 fsPending=true;
 try{
 const result=el.requestFullscreen?request.call(el,{navigationUI:'hide'}):request.call(el);
 Promise.resolve(result).then(()=>{fsLayout();if(fsSuppressed)fsLeave()},()=>{}).finally(()=>{fsPending=false});
 }catch(_){fsPending=false}
}
// Request before the first catalogue tap changes the view, but preserve its normal action.
// A manual exit is respected until the user explicitly presses the fullscreen button.
document.addEventListener('click',e=>{
 if(!e.isTrusted)return;
 fsClick=true;setTimeout(()=>{fsClick=false},0);
 if(e.target.closest('.ex-fullscreen-toggle'))return;
 if(view==='catalog'||view==='map'||view==='intro'||view==='ex-map'||view==='play'||view==='ex-play')fsEnter();
},true);
document.addEventListener('fullscreenchange',fsLayout);
document.addEventListener('webkitfullscreenchange',fsLayout);
const fsStartBase=start;
start=function(l){fsStartBase(l);if(active())fsEnter()};
const fsStartExtra=exStart;
exStart=function(g,n){fsStartExtra(g,n);if(exActive())fsEnter()};
const fsCatalog=catalog;
catalog=function(page=0){
 const result=fsCatalog(page),banner=ui.querySelector('.ex-catalog-banner');
 if(banner&&fsSupported()&&!fsStandalone()){
 const b=document.createElement('button');b.type='button';b.className='ex-fullscreen-toggle';b.onclick=()=>{if(fsCurrent())fsLeave();else fsEnter(true)};banner.append(b);
 }
 fsLayout();
 return result;
};
fsLayout();
