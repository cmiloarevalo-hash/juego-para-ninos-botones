'use strict';
(()=>{
 const $=id=>document.getElementById(id),msg=t=>$('pay-status').textContent=t;
 let cfg,signed=false,licensed=false,busy=false,init=false,loader,attempt=0;
 const refreshButtons=()=>{$('pay-buy').disabled=busy||!cfg?.checkoutEnabled||!signed||licensed||!$('pay-terms').checked;$('pay-play').hidden=!licensed;};
 async function req(path,body){const r=await fetch(path,{cache:'no-store',...(body===undefined?{}:{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})});if(!r.ok)throw Error('No se pudo completar la consulta. Revisa tu cuenta o vuelve a intentarlo.');return r.json()}
 async function state(){
  const s=await req('/api/auth/state');signed=!!s.signedIn;licensed=signed&&!!s.licensed;refreshButtons();
  msg(licensed?'Licencia confirmada. Ya puedes jugar.':!signed?'Inicia sesión con Google desde la portada.':!cfg?.checkoutEnabled?'La compra todavía no está habilitada.':'Tu cuenta está lista para comprar o comprobar una compra.');
  return licensed;
 }
 async function waitForPayment(){
  const current=++attempt;
  for(let i=0;i<15&&current===attempt;i++){
   try{if(await state())return}catch{}
   msg('Pago en comprobación. No vuelvas a pagar; puedes comprobar la licencia más tarde.');
   await new Promise(r=>setTimeout(r,4000));
  }
 }
 function load(){
  if(window.Paddle)return Promise.resolve();
  if(!loader)loader=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.paddle.com/paddle/v2/paddle.js';s.async=true;s.onload=resolve;s.onerror=()=>{loader=null;s.remove();reject(Error('Paddle no disponible.'))};document.head.append(s)});
  return loader;
 }
 $('pay-terms').onchange=refreshButtons;
 $('pay-refresh').onclick=()=>state().catch(e=>msg(e.message));
 $('pay-buy').onclick=async()=>{
  if(busy||!cfg?.checkoutEnabled||!signed||licensed||!$('pay-terms').checked)return;
  busy=true;refreshButtons();
  try{
   if(await state())return;
   if(!signed)throw Error('Inicia sesión primero.');
   await load();
   if(!init){
    if(cfg.mode==='paddle-sandbox')window.Paddle.Environment.set('sandbox');
    window.Paddle.Initialize({token:cfg.clientToken,eventCallback:e=>{
     if(e?.name==='checkout.completed')waitForPayment();
     if(e?.name==='checkout.closed')state().catch(()=>{});
     if(e?.name==='checkout.error')msg('Paddle no pudo abrir o completar el pago.');
    }});init=true;
   }
   const order=await req('/api/paddle/order',{acceptedTerms:true});
   if(!/^txn_[a-z0-9]{26}$/.test(order.transactionId))throw Error('Orden inválida.');
   window.Paddle.Checkout.open({transactionId:order.transactionId,settings:{displayMode:'overlay',locale:'es',allowLogout:false,showAddDiscounts:false}});
   msg('Completa el pago en Paddle. El desbloqueo se comprobará en el servidor.');
  }catch(e){msg(e.message)}finally{busy=false;refreshButtons()}
 };
 (async()=>{try{cfg=await req('/api/config');$('pay-mode').textContent=cfg.mode==='paddle-sandbox'?'Entorno de pruebas: no se cobra dinero real.':cfg.checkoutEnabled?'Compra comercial mediante Paddle.':'Ventas reales aún deshabilitadas.';await state()}catch(e){msg(e.message);refreshButtons()}})();
})();
