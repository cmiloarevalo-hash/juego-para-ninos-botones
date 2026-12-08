'use strict';
const $=id=>document.getElementById(id),msg=t=>$('message').textContent=t;
const recoveryKey='copito-sandbox-recovery';
async function call(p,b){const key=$('test-access').value;const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json',...(key?{'x-copito-test-access':key}:{})},body:JSON.stringify(b)});let j=await r.json();if(!r.ok)throw Error(j.error);return j}
const run=fn=>async()=>{try{await fn()}catch(e){msg(e.message)}};
try{const saved=sessionStorage.getItem(recoveryKey);if(saved&&/^[a-f0-9]{48}$/.test(saved))$('code').value=saved}catch(_){}
(async()=>{let c=await fetch('/api/config').then(r=>r.json());$('mode').textContent=c.mode==='mock'?'Simulador local activo':c.mode==='flow-sandbox'?'Sandbox de Flow (sin dinero real)':'Compras deshabilitadas';$('order').disabled=c.mode==='disabled';$('check').disabled=c.mode==='disabled';$('redeem').disabled=c.mode==='disabled';$('simulate').hidden=c.mode!=='mock';$('test-access-section').hidden=c.mode!=='flow-sandbox';$('play').hidden=!c.licensed})().catch(()=>msg('No hay conexión con el servidor'));
$('order').onclick=run(async()=>{let o=await call('order',{});$('code').value=o.code;try{sessionStorage.setItem(recoveryKey,o.code)}catch(_){}msg('Orden pendiente. Guarde el código antes de continuar.');$('checkout').hidden=!o.checkout;if(o.checkout)$('checkout').href=o.checkout});
$('check').onclick=run(async()=>msg('Estado: '+(await call('status',{code:$('code').value.trim()})).state));
document.querySelectorAll('[data-result]').forEach(b=>b.onclick=run(async()=>{let r=await call('mock-result',{code:$('code').value.trim(),result:b.dataset.result});msg('Estado simulado: '+r.state);if(r.state!=='paid')$('play').hidden=true}));
$('redeem').onclick=run(async()=>{await call('redeem',{code:$('code').value.trim()});$('play').hidden=false;msg('Licencia de prueba activada. Puede jugar.')});