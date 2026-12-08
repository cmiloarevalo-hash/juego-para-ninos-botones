'use strict';
(async()=>{
 if(!('serviceWorker'in navigator)||!['https:','http:'].includes(location.protocol))return;
 const el=id=>document.getElementById(id),status=el('offline-status'),btn=el('offline-download'),bar=el('offline-progress');
 try{
  await navigator.serviceWorker.register('/free/sw.js',{scope:'/free/',updateViaCache:'none'});
  const reg=await navigator.serviceWorker.ready;if(!status)return;
  const mb=b=>(b/1048576).toFixed(1)+' MB';
  navigator.serviceWorker.addEventListener('message',e=>{
   const m=e.data||{};
   if(m.type==='offline-status'){status.textContent=m.ready?'Juegos disponibles sin conexión.':'Descarga aproximada: '+mb(m.bytes);btn.disabled=m.ready;bar.max=m.files;bar.value=m.ready?m.files:0}
   if(m.type==='offline-progress'){status.textContent='Descargando '+m.done+' de '+m.total+' archivos…';bar.max=m.total;bar.value=m.done}
   if(m.type==='offline-done'){status.textContent='Juegos disponibles sin conexión.';bar.max=m.files;bar.value=m.files;btn.disabled=true}
   if(m.type==='offline-error'){status.textContent='Descarga incompleta. Comprueba conexión y espacio, e intenta otra vez.';btn.disabled=false}
  });
  btn.onclick=()=>{btn.disabled=true;status.textContent='Descargando…';reg.active.postMessage({type:'offline-download'})};
  reg.active.postMessage({type:'offline-status'});
 }catch(_){if(status)status.textContent='Este navegador no pudo habilitar la descarga sin conexión.'}
})();