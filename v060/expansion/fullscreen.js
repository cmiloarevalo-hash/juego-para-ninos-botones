
'use strict';
// Fullscreen on a real play-button gesture. Browser controls the safety notification.
// Installed PWAs already omit browser chrome; unsupported/denied requests never stop play.
let fsClick=false,fsPending=false,fsExitAfterRequest=false;
document.addEventListener('click',e=>{if(e.isTrusted){fsClick=true;setTimeout(()=>{fsClick=false},0)}},true);
const fsCurrent=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
const fsStandalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
function fsLayout(){document.body.classList.toggle('copito-fullscreen',!!fsCurrent()||fsStandalone())}
function fsLeave(){
 fsExitAfterRequest=true;
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 if(fsCurrent()&&exit){try{Promise.resolve(exit.call(document)).catch(()=>{})}catch(_){}}
}
function fsEnter(){
 if(!fsClick||fsCurrent()||fsStandalone()||fsPending)return;
 const el=document.documentElement,request=el.requestFullscreen||el.webkitRequestFullscreen;
 if(!request||document.fullscreenEnabled===false)return;
 if(navigator.userActivation&&!navigator.userActivation.isActive)return;
 fsPending=true;fsExitAfterRequest=false;
 try{
 const result=el.requestFullscreen?request.call(el,{navigationUI:'hide'}):request.call(el);
 Promise.resolve(result).then(()=>{if(fsExitAfterRequest)fsLeave();fsLayout()},()=>{}).finally(()=>{fsPending=false});
 }catch(_){fsPending=false}
}
document.addEventListener('fullscreenchange',fsLayout);
document.addEventListener('webkitfullscreenchange',fsLayout);
fsLayout();
const fsStartBase=start;
start=function(l){fsStartBase(l);if(active())fsEnter()};
const fsStartExtra=exStart;
exStart=function(g,n){fsStartExtra(g,n);if(exActive())fsEnter()};
const fsCatalog=catalog;
catalog=function(page=0){fsLeave();return fsCatalog(page)};
