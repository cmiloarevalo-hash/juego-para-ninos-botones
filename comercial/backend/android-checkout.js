'use strict';
(async()=>{
 const t=new URLSearchParams(location.hash.slice(1)).get('ticket');history.replaceState(null,'',location.pathname);
 try{
  if(!/^[a-f0-9]{64}$/.test(t||''))throw Error('Enlace vencido. Regresa a Copito.');
  const r=await fetch('/api/native/checkout-exchange',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ticket:t}),cache:'no-store'}),j=await r.json();
  if(!r.ok)throw Error(j.error);
  location.replace('/adult.html#native-payment');
 }catch(e){document.getElementById('status').textContent=e.message}
})();