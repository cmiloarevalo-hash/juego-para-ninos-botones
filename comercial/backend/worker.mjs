const PRICE=4990, CUR='CLP', enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const secret=()=>hex(crypto.getRandomValues(new Uint8Array(24)));
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const json=(v,status=200,extra={})=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...extra}});
const fail=(s,n=400)=>json({error:s},n);
const sql=(e,q,...a)=>e.DB.prepare(q).bind(...a);
const codeOK=s=>typeof s==='string'&&/^[a-f0-9]{48}$/.test(s);
const loopback=u=>['127.0.0.1','localhost','[::1]'].includes(u.hostname);
export async function sign(params,key){let k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await crypto.subtle.sign('HMAC',k,enc.encode(Object.keys(params).sort().map(x=>x+params[x]).join(''))))}
export function validPayment(o,p){return !!p&&p.commerceOrder===o.id&&String(p.flowOrder)===o.flow_order&&p.currency===o.currency&&Number(p.amount)===o.amount&&Number(p.status)===2&&p.paymentData?.currency===o.currency&&Number(p.paymentData?.amount)===o.amount}
async function flow(e,endpoint,params,post=false){
 if(!e.FLOW_API_KEY||!e.FLOW_SECRET_KEY)throw Error('Flow sandbox no configurado');
 const p={...params,apiKey:e.FLOW_API_KEY};p.s=await sign(p,e.FLOW_SECRET_KEY);let body=new URLSearchParams(p),u='https://sandbox.flow.cl/api/payment/'+endpoint;
 const r=await fetch(post?u:u+'?'+body,post?{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body,redirect:'error',signal:AbortSignal.timeout(10000)}:{redirect:'error',signal:AbortSignal.timeout(10000)});
 if(!r.ok){
  let err={};try{err=await r.json()}catch(_){}
  let code=/^\d{1,8}$/.test(String(err.code))?String(err.code):'unknown';
  let m=String(err.message||'').toLowerCase();
  let kind=/firma|signature|secret|api.?key|credencial|autoriz|authentication/.test(m)?'credentials':/email|correo|mail/.test(m)?'email':/url|callback|confirmation|return/.test(m)?'callback':/currency|moneda|amount|monto/.test(m)?'amount':/comercio|merchant|cuenta|account/.test(m)?'account':'other';
  let ex=Error('Flow sandbox rejected');ex.flowDiagnostic={http:r.status,code,kind,endpoint};throw ex
 }
 return r.json()
}
async function refresh(e,o){if(!o.provider_token||o.state==='revoked')return;
 let p=await flow(e,'getStatus',{token:o.provider_token});
 if(validPayment(o,p))await sql(e,"UPDATE orders SET state='paid' WHERE id=? AND state IN ('pending','paid')",o.id).run();
 else if(p.commerceOrder===o.id&&String(p.flowOrder)===o.flow_order&&[3,4].includes(Number(p.status)))await sql(e,"UPDATE orders SET state='revoked' WHERE id=?",o.id).run()
}
async function orderByCode(e,c){if(!codeOK(c))return null;return sql(e,'SELECT * FROM orders WHERE code_hash=?',await hash(c)).first()}
async function access(e,r){let c=(r.headers.get('cookie')||'').match(/(?:^|;\s*)copito_session=([a-f0-9]{48})(?:;|$)/)?.[1];if(!c)return false;return !!await sql(e,"SELECT s.order_id FROM sessions s JOIN orders o ON s.order_id=o.id WHERE s.token_hash=? AND s.expires>? AND o.state='paid'",await hash(c),Date.now()).first()}
async function body(r){if(Number(r.headers.get('content-length')||0)>4096)throw Error('body');let t=await r.text();if(t.length>4096)throw Error('body');return JSON.parse(t)}
export default {async fetch(r,e){let u=new URL(r.url),p=u.pathname,method=r.method,mode=e.MODE||'disabled',mock=mode==='mock'&&loopback(u),sandbox=mode==='flow-sandbox'&&e.PUBLIC_ORIGIN&&u.origin===e.PUBLIC_ORIGIN&&u.protocol==='https:';
 try{
 if(p.includes('%'))return fail('Ruta inválida',400);
 if(p==='/api/config'&&method==='GET')return json({mode:mock?'mock':sandbox&&e.FLOW_TEST_ACCESS?.length>=24&&e.FLOW_API_KEY&&e.FLOW_SECRET_KEY&&e.FLOW_TEST_EMAIL?'flow-sandbox':'disabled',amount:PRICE,currency:CUR,licensed:await access(e,r)});
 if(p.startsWith('/api/')){
  if(p==='/api/flow-confirm'||p==='/api/flow-return'){
   if(!sandbox||method!=='POST')return fail('No disponible',404);
   let t=await r.text();if(t.length>2048)return fail('Solicitud inválida');let token=new URLSearchParams(t).get('token');if(!token)return fail('Solicitud inválida');
   let o=await sql(e,'SELECT * FROM orders WHERE provider_token=?',token).first();if(o)await refresh(e,o);
   return p.endsWith('return')?new Response(null,{status:303,headers:{location:'/adult.html','cache-control':'no-store'}}):json({ok:true})
  }
  if(method!=='POST'||r.headers.get('origin')!==u.origin)return fail('Origen o método inválido',403);
  if(!mock&&!sandbox)return fail('Ventas deshabilitadas',503);
  // Sandbox is for authorized adult testers, not public checkout. No production mode.
  if(sandbox){
   if(!e.FLOW_TEST_ACCESS||e.FLOW_TEST_ACCESS.length<24)return fail('Prueba no habilitada',503);
   let supplied=r.headers.get('x-copito-test-access')||'';
   if(supplied.length>256||await hash(supplied)!==await hash(e.FLOW_TEST_ACCESS))return fail('Acceso de prueba requerido',403);
  }
  let b=await body(r);
  if(p==='/api/order'){
   let id=crypto.randomUUID(),code=secret();
   if(sandbox&&(!e.FLOW_TEST_EMAIL||!e.FLOW_API_KEY||!e.FLOW_SECRET_KEY))return fail('Faltan credenciales de prueba',503);
   await sql(e,'INSERT INTO orders(id,code_hash,amount,currency,state,created) VALUES(?,?,?,?,?,?)',id,await hash(code),PRICE,CUR,'pending',Date.now()).run();
   if(mock)return json({code,amount:PRICE,currency:CUR,state:'pending',simulation:true},201);
   let a=await flow(e,'create',{commerceOrder:id,subject:'Copito Completo (PRUEBA)',currency:CUR,amount:PRICE,email:e.FLOW_TEST_EMAIL,urlConfirmation:e.PUBLIC_ORIGIN+'/api/flow-confirm',urlReturn:e.PUBLIC_ORIGIN+'/api/flow-return'},true);
   let dest=new URL(a.url);if(dest.protocol!=='https:'||dest.hostname!=='sandbox.flow.cl'||!a.token||!a.flowOrder){let ex=Error('Checkout inesperado');ex.flowDiagnostic={kind:'checkout_response',https:dest.protocol==='https:',sandboxHost:dest.hostname==='sandbox.flow.cl',tokenPresent:!!a.token,flowOrderPresent:!!a.flowOrder};throw ex}
   await sql(e,'UPDATE orders SET provider_token=?,flow_order=? WHERE id=?',a.token,String(a.flowOrder),id).run();
   dest.searchParams.set('token',a.token);return json({code,amount:PRICE,currency:CUR,state:'pending',checkout:dest.href,simulation:true},201)
  }
  let o=await orderByCode(e,b.code);if(!o)return fail('Código no encontrado',404);
  if(p==='/api/mock-result'){
   if(!mock)return fail('No disponible',404);
   if(!['paid','rejected','revoked'].includes(b.result))return fail('Resultado inválido');
   await sql(e,"UPDATE orders SET state=? WHERE id=? AND (state='pending' OR (?='revoked' AND state='paid'))",b.result,o.id,b.result).run();
   return json({state:(await orderByCode(e,b.code)).state})
  }
  if(p==='/api/status'||p==='/api/redeem'){
   if(sandbox)await refresh(e,o);o=await orderByCode(e,b.code);
   if(p==='/api/status')return json({state:o.state,amount:o.amount,currency:o.currency});
   if(o.state!=='paid')return fail('Pago no confirmado',409);
   let token=secret();await sql(e,'INSERT INTO sessions(token_hash,order_id,expires) VALUES(?,?,?)',await hash(token),o.id,Date.now()+30*86400000).run();
   return json({licensed:true,play:'/full/'},200,{'set-cookie':'copito_session='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000'+(u.protocol==='https:'?'; Secure':'')})
  }
  return fail('No disponible',404)
 }
 if(p.toLowerCase()==='/full'||p.toLowerCase().startsWith('/full/')){
  if(!await access(e,r))return fail('Se necesita una licencia de prueba válida',403);
  let a=await e.ASSETS.fetch(r),h=new Headers(a.headers);h.set('cache-control','private, no-store');return new Response(a.body,{status:a.status,headers:h})
 }
 if(p==='/descargas/Copito_Gratis_v0.8.4_piloto.apk'&&method==='GET'){
 let a=await e.ASSETS.fetch(r),h=new Headers(a.headers);h.set('content-type','application/vnd.android.package-archive');h.set('content-disposition','attachment; filename="Copito_Gratis_v0.8.4_piloto.apk"');h.set('x-content-type-options','nosniff');return new Response(a.body,{status:a.status,headers:h})
 }
 return e.ASSETS.fetch(r)
 }catch(ex){if(sandbox&&ex.flowDiagnostic&&e.FLOW_TEST_ACCESS&&r.headers.get('x-copito-test-access')===e.FLOW_TEST_ACCESS)return json({error:'Flow sandbox rechazó la solicitud',diagnostic:ex.flowDiagnostic},502);return fail('No se pudo completar la operación',500)}
}};
