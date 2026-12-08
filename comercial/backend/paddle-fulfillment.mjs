// Candidate for a separate Paddle environment. Never wire this into the Flow pilot.
import {accountFor,paidFor} from './google-auth.mjs';
import {createPaddleTransaction,readPaddleTransaction,isCompletedCopito,verifyPaddleSignature} from './paddle-adapter.mjs';
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store'}});
const sql=(e,q,...a)=>e.DB.prepare(q).bind(...a);
const hex=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
const validTxn=v=>typeof v==='string'&&/^txn_[a-z0-9]{26}$/.test(v);
const validOrder=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v);
const sha=async v=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
const config=e=>({mode:e.MODE==='paddle-live'?'live':'sandbox',apiKey:e.PADDLE_API_KEY,priceId:e.PADDLE_PRICE_ID,amount:Number(e.PADDLE_AMOUNT||4990),currency:e.PADDLE_CURRENCY||'CLP'});
function enabled(e,u){return ['paddle-sandbox','paddle-live'].includes(e.MODE)&&u.protocol==='https:'&&u.origin===e.PUBLIC_ORIGIN&&!!e.PADDLE_WEBHOOK_SECRET&&!!e.PADDLE_API_KEY&&/^pri_[a-z0-9]{26}$/.test(e.PADDLE_PRICE_ID||'')&&!!e.DB}
async function localOrder(e,txn){return sql(e,'SELECT p.order_id AS id,p.transaction_id AS transactionId,p.subject_hash,o.state,o.amount,o.currency FROM paddle_orders p JOIN orders o ON o.id=p.order_id WHERE p.transaction_id=?',txn).first()}
async function reconcile(e,order,transport){
 const d=await readPaddleTransaction(config(e),order.transactionId,transport,true);
 if(!isCompletedCopito(config(e),order,d)||order.amount!==config(e).amount||order.currency!==config(e).currency)return 'unconfirmed';
 // A partial refund also blocks automatic access until manual review; do not
 // auto-restore revoked access if a later or duplicated event arrives.
 const adjustments=d.adjustments??[];
 if(!Array.isArray(adjustments))throw Error('invalid adjustments');
 const blocked=adjustments.some(a=>a.transaction_id===order.transactionId&&a.status==='approved'&&['refund','chargeback'].includes(a.action));
 if(blocked){await sql(e,"UPDATE orders SET state='revoked' WHERE id=? AND state IN ('pending','paid')",order.id).run();return 'revoked'}
 if(order.state==='revoked')return 'revoked';
 await sql(e,"UPDATE orders SET state='paid' WHERE id=? AND state='pending'",order.id).run();
 return 'confirmed';
}
export async function paddleRoute(r,e,transport=fetch){
 const u=new URL(r.url);
 if(!enabled(e,u))return json({error:'Paddle no habilitado'},503);
 if(r.method!=='POST')return json({error:'Método no permitido'},405);
 try{
 if(u.pathname==='/api/paddle/webhook'){
  const raw=await r.text();
  if(!await verifyPaddleSignature(raw,r.headers.get('Paddle-Signature'),e.PADDLE_WEBHOOK_SECRET))return json({error:'Firma inválida'},401);
  const ev=JSON.parse(raw);
  if(!['transaction.completed','adjustment.created','adjustment.updated'].includes(ev.event_type))return json({ok:true,ignored:true});
  const txn=ev.event_type==='transaction.completed'?ev.data?.id:ev.data?.transaction_id;
  if(!validTxn(txn))return json({error:'Evento inválido'},400);
  const order=await localOrder(e,txn);
  if(!order){
   if(ev.event_type==='transaction.completed'&&validOrder(ev.data?.custom_data?.copito_order))return json({error:'Orden pendiente de conciliación'},503);
   return json({ok:true,ignored:true});
  }
  const result=await reconcile(e,order,transport);
  if(ev.event_type==='transaction.completed'&&result==='unconfirmed')return json({error:'Pago no confirmado'},503);
  return json({ok:true,result});
 }
 if(r.headers.get('origin')!==u.origin)return json({error:'Origen inválido'},403);
 const subject=await accountFor(e,r);
 if(!subject)return json({error:'Inicia sesión con Google'},401);
 if(u.pathname==='/api/paddle/state')return json({licensed:await paidFor(e,subject)});
 if(u.pathname!=='/api/paddle/order')return json({error:'No disponible'},404);
 if(e.PADDLE_SALES_ENABLED!=='true'||(e.MODE==='paddle-live'&&e.PADDLE_LIVE_APPROVED!=='true'))return json({error:'Ventas deshabilitadas'},503);
 if(await paidFor(e,subject))return json({error:'Ya tienes Copito Completo'},409);
 let request;try{const raw=await r.text();if(raw.length>1024)throw Error();request=JSON.parse(raw)}catch{return json({error:'Solicitud inválida'},400)}
 if(request?.acceptedTerms!==true)return json({error:'Acepta las condiciones y política de reembolso'},400);
 const existing=await sql(e,'SELECT p.transaction_id,p.order_id,o.state FROM paddle_orders p JOIN orders o ON o.id=p.order_id WHERE p.subject_hash=?',subject).first();
 if(existing){
  if(existing.state==='pending'&&validTxn(existing.transaction_id))return json({transactionId:existing.transaction_id,reused:true});
  return json({error:'Orden existente requiere revisión; no se generará otra automáticamente'},409);
 }
 const orderId=crypto.randomUUID(),codeHash=await sha(crypto.randomUUID()+crypto.randomUUID());
 try{await e.DB.batch([
  sql(e,"INSERT INTO orders(id,code_hash,amount,currency,state,created) VALUES(?, ?,?,?,'pending',?)",orderId,codeHash,config(e).amount,config(e).currency,Date.now()),
  sql(e,'INSERT INTO account_orders(order_id,subject_hash) VALUES(?,?)',orderId,subject),
  sql(e,'INSERT INTO paddle_orders(order_id,subject_hash,accepted_at) VALUES(?,?,?)',orderId,subject,Date.now())
 ])}catch{return json({error:'Orden existente o no disponible'},409)}
 // If the provider times out, retain the local reservation. Operator must
 // reconcile by custom_data before retrying; no duplicate provider charge.
 const txn=await createPaddleTransaction(config(e),orderId,transport);
 await sql(e,'UPDATE paddle_orders SET transaction_id=? WHERE order_id=? AND transaction_id IS NULL',txn,orderId).run();
 return json({transactionId:txn},201);
 }catch{return json({error:'Operación pendiente de revisión'},503)}
}
