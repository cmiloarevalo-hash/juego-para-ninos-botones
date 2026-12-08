'use strict';
(()=>{
 const $=id=>document.getElementById(id),msg=t=>$('portal-status').textContent=t;
 let clientId='',busy=false,loader;
 async function req(path,body){const r=await fetch('/api/auth/'+path,{cache:'no-store',...(body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})});if(!r.ok)throw Error('No se pudo comprobar la cuenta. Intenta nuevamente.');return r.json()}
 function show(s){const signed=!!s?.signedIn,paid=signed&&!!s.licensed;$('portal-signin').hidden=signed;$('portal-logout').hidden=!signed;$('portal-google').replaceChildren();$('portal-play').disabled=!signed;$('portal-download').disabled=!signed;$('portal-buy').hidden=!signed||paid;$('portal-edition').textContent=signed?(paid?'Copito Completo · 100 juegos':'Copito Gratis · 20 juegos'):'Acceso para adultos';msg(signed?'Sesión iniciada. Elige cómo jugar.':'Inicia sesión con tu cuenta Google para continuar.')}
 async function refresh(){const s=await req('state');clientId=s.clientId||clientId;show(s);return s}
 function load(){if(window.google?.accounts?.id)return Promise.resolve();if(!loader)loader=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=()=>{loader=null;s.remove();no(Error('Google no disponible.'))};document.head.append(s)});return loader}
 function error(e){show(null);msg(e.message)}
 $('portal-signin').onclick=async()=>{if(busy)return;busy=true;$('portal-signin').disabled=true;try{if((await refresh()).signedIn)return;await load();const c=await req('challenge',{});google.accounts.id.initialize({client_id:clientId,nonce:c.nonce,auto_select:false,ux_mode:'popup',callback:async r=>{try{show(await req('login',{credential:r.credential,nonce:c.nonce}))}catch(e){error(e)}}});google.accounts.id.renderButton($('portal-google'),{type:'standard',theme:'outline',size:'large',text:'continue_with',locale:'es'});msg('Selecciona Continuar con Google.')}catch(e){error(e)}finally{busy=false;$('portal-signin').disabled=false}};
 $('portal-logout').onclick=async()=>{if(busy)return;busy=true;try{await req('logout',{});window.google?.accounts?.id?.disableAutoSelect();show(null)}catch(e){error(e);$('portal-logout').hidden=false}finally{busy=false}};
 async function go(apk){if(busy)return;busy=true;try{const s=await refresh();if(s.signedIn)location.assign(apk?'/descargas/Copito_v0.9.1_comercial_piloto.apk':s.licensed?'/full/':'/free/')}catch(e){error(e)}finally{busy=false}}
 $('portal-play').onclick=()=>go(false);$('portal-download').onclick=()=>go(true);
 show(null);msg('Comprobando sesión…');refresh().catch(error);
})();