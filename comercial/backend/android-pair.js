'use strict';
(()=>{
 const id=new URLSearchParams(location.hash.slice(1)).get('android');
 if(!/^[a-f0-9]{64}$/.test(id||''))return;
 const $=x=>document.getElementById(x),msg=t=>$('android-pair-status').textContent=t;
 $('android-pair').hidden=false;$('android-pair-code').textContent=id.slice(0,8).toUpperCase();
 const refresh=async()=>{try{const c=await fetch('/api/android/config').then(r=>r.json());const a=await fetch('/api/auth/state',{cache:'no-store'}).then(r=>r.json());$('android-approve').disabled=!c.enabled||!a.signedIn||!a.licensed;msg(a.licensed?'Confirma el código mostrado en la APK.':'Identifícate y completa tu compra para activar la APK.')}catch{msg('No hay conexión.')}};
 $('android-approve').onclick=async()=>{try{const r=await fetch('/api/android/approve',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id})}),j=await r.json();if(!r.ok)throw Error(j.error);msg('Dispositivo autorizado. Regresa a Copito y pulsa Descargar juegos.');$('android-approve').disabled=true;clearInterval(timer)}catch(e){msg(e.message)}};
 const timer=setInterval(refresh,3000);refresh();
})();