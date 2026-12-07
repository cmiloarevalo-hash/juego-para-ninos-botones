'use strict';
// Reuse one media element; Safari restricts automatic media playback.
const webVoice = new Audio();
webVoice.preload='auto';
webVoice.setAttribute('playsinline','');
stopVoice=function(){voiceToken++;webVoice.pause();webVoice.onended=null;speech=null};
speak=function(key,after){stopVoice();if(!prefs.voice||!speechPaths[key])return;const token=voiceToken;webVoice.src=speechPaths[key];speech=webVoice;webVoice.onended=()=>{if(token===voiceToken&&after)speak(after)};webVoice.play().catch(()=>{})};

// Web 0.6.1: open directly on the full catalogue, not the welcome logo.
const webCatalogue = catalog;
catalog=function(page=0){
  webCatalogue(page);
  land.replaceChildren();
  let d=E('defs',{},land),bg=grad(d,'webCatalogBg',['#e9f5df','#d3e9d3']);
  R(land,-2,-1000,364,2640,bg);
  let h=ui.querySelector('.p-head .p-title');
  if(h){let version=document.createElement('small');version.className='web-version';version.textContent='v0.6.1';h.append(version)}
  // The back control opens the existing welcome/settings screen.
};
catalog(0);
if('serviceWorker' in navigator && location.protocol==='https:'){
  let reg=null,hadController=!!navigator.serviceWorker.controller,updated=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!hadController){hadController=true;return}
    updated=true;
    // Never reload the middle of a child's unfinished game.
    if(view==='catalog'||view==='home')location.reload();
  });
  window.addEventListener('load',async()=>{
    try{reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});await reg.update()}catch(e){console.warn('Offline cache unavailable',e)}
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'){
      if(updated&&(view==='catalog'||view==='home')){location.reload();return}
      if(reg)reg.update().catch(()=>{});
    }
  });
}