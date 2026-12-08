'use strict';
(()=>{
 const $=id=>document.getElementById(id),message=t=>$('google-status').textContent=t;
 let state=null,enabled=false,licensed=false,busy=false,loadPromise;
 async function request(path,body){
  const opts=body===undefined?{cache:'no-store'}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),cache:'no-store'};
  const r=await fetch('/api/auth/'+path,opts),j=await r.json();if(!r.ok)throw Error(j.error||'No disponible');return j
 }
 function update(s){
  state=s;licensed=!!s.licensed;
  $('google-start').hidden=!!s.signedIn;$('google-logout').hidden=!s.signedIn;
  $('google-button').replaceChildren();
  window.copitoGoogleCanOrder=!!s.signedIn&&!licensed;$('order').disabled=!window.copitoGoogleCanOrder;
  $('play').hidden=!licensed;
  message(s.signedIn?(licensed?'Compra recuperada. Copito Completo disponible.':'Cuenta identificada. Puedes comprar.'): 'Identifícate para comprar o recuperar tu compra.');
 }
 function loadGoogle(){
  if(window.google?.accounts?.id)return Promise.resolve();
  if(!loadPromise)loadPromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;
   script.onload=()=>resolve();script.onerror=()=>{loadPromise=null;script.remove();reject(Error('Google no está disponible'))};document.head.append(script)
  });return loadPromise
 }
 $('google-start').onclick=async()=>{
  if(busy)return;busy=true;$('google-start').disabled=true;
  try{
   await loadGoogle();const challenge=await request('challenge',{});
   google.accounts.id.initialize({client_id:state.clientId,nonce:challenge.nonce,auto_select:false,ux_mode:'popup',callback:async result=>{
    try{const s=await request('login',{credential:result.credential,nonce:challenge.nonce});update({...s,clientId:state.clientId})}
    catch(e){message(e.message);$('google-button').replaceChildren()}
   }});
   $('google-button').replaceChildren();google.accounts.id.renderButton($('google-button'),{type:'standard',theme:'outline',size:'large',text:'continue_with',locale:'es',shape:'rectangular'});
   message('Selecciona Continuar con Google.')
  }catch(e){message(e.message)}finally{busy=false;$('google-start').disabled=false}
 };
 $('google-logout').onclick=async()=>{try{await request('logout',{});if(window.google?.accounts?.id)google.accounts.id.disableAutoSelect();sessionStorage.removeItem('copito-sandbox-recovery');$('code').value='';$('test-access').value='';$('checkout').hidden=true;$('checkout-help').hidden=true;update({signedIn:false,licensed:false,clientId:state.clientId})}catch(e){message(e.message)}};
 async function init(){
  try{const c=await fetch('/api/config',{cache:'no-store'}).then(r=>r.json());if(!c.googleSignIn)return;
   enabled=true;$('google-account').hidden=false;$('order').disabled=true;update(await request('state'));
  }catch(e){if(enabled){$('order').disabled=true;message('No se pudo comprobar la cuenta.')}}}
 init()
})();