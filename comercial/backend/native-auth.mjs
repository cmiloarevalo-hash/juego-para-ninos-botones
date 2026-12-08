import {verifyIdentity,paidFor,googleEnabled} from './google-auth.mjs';
import {issueAndroidDownload} from './android-api.mjs';
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const sql=(e,q,...a)=>e.DB.prepare(q).bind(...a);
const json=(v,status=200,extra={})=>Response.json(v,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff',...extra}});
const fail=(error,status)=>json({error},status);
export const nativeEnabled=e=>e.MODE==='flow-sandbox'&&googleEnabled(e)&&/^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(e.GOOGLE_ANDROID_CLIENT_ID||'');
export async function nativeRoute(r,e,keyset){
 const u=new URL(r.url),p=u.pathname;
 if(!nativeEnabled(e)||u.origin!==e.PUBLIC_ORIGIN||u.protocol!=='https:')return fail('Identificación Android no disponible',503);
 if(r.method!=='POST')return fail('Método inválido',405);
 if(Number(r.headers.get('content-length')||0)>12000)return fail('Solicitud inválida',400);
 let b;try{const raw=await r.text();if(raw.length>12000)throw Error();b=JSON.parse(raw)}catch{return fail('Solicitud inválida',400)}
 if(p==='/api/native/checkout-exchange'){
  if(r.headers.get('origin')!==u.origin||!valid(b.ticket))return fail('Solicitud inválida',403);
  const row=await sql(e,'DELETE FROM native_checkout_tickets WHERE ticket_hash=? AND expires>? RETURNING subject_hash',await hash(b.ticket),Date.now()).first();
  if(!row)return fail('El enlace de compra venció. Regresa a la aplicación.',403);
  const token=random(),age=2700;
  await sql(e,'INSERT INTO adult_sessions(token_hash,subject_hash,expires) VALUES(?,?,?)',await hash(token),row.subject_hash,Date.now()+age*1000).run();
  return json({signedIn:true,licensed:await paidFor(e,row.subject_hash)},200,{'set-cookie':'__Host-copito_adult='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+age});
 }
 if(!valid(b.device))return fail('Dispositivo inválido',400);
 if(p==='/api/native/challenge'){
  const nonce=random();
  await sql(e,'DELETE FROM native_challenges WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT INTO native_challenges VALUES(?,?,?)',await hash(nonce),b.device,Date.now()+300000).run();
  return json({nonce,clientId:e.GOOGLE_CLIENT_ID});
 }
 if(p==='/api/native/login'){
  if(!valid(b.nonce))return fail('Solicitud inválida',400);
  const c=await sql(e,'DELETE FROM native_challenges WHERE nonce_hash=? AND device=? AND expires>? RETURNING device',await hash(b.nonce),b.device,Date.now()).first();
  if(!c)return fail('Identificación vencida',403);
  let subject;try{subject=await verifyIdentity(b.credential,e.GOOGLE_CLIENT_ID,b.nonce,keyset,e.GOOGLE_ANDROID_CLIENT_ID)}catch{return fail('No se pudo verificar Google',403)}
  const token=random(),expires=Date.now()+30*86400000;
  await sql(e,'DELETE FROM native_sessions WHERE expires<=? OR device=?',Date.now(),b.device).run();
  await sql(e,'INSERT INTO native_sessions VALUES(?,?,?,?)',await hash(token),subject,b.device,expires).run();
  return json({session:token,licensed:await paidFor(e,subject)});
 }
 const t=r.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
 if(!t)return fail('Inicia sesión con Google',401);
 const row=await sql(e,'SELECT subject_hash FROM native_sessions WHERE token_hash=? AND device=? AND expires>?',await hash(t),b.device,Date.now()).first();
 if(!row)return fail('Inicia sesión nuevamente',401);
 const subject=row.subject_hash;
 if(p==='/api/native/state')return json({signedIn:true,licensed:await paidFor(e,subject)});
 if(p==='/api/native/logout'){await sql(e,'DELETE FROM native_sessions WHERE token_hash=?',await hash(t)).run();return json({signedIn:false})}
 if(p==='/api/native/checkout'){
  if(await paidFor(e,subject))return fail('Ya tienes Copito Completo',409);
  const ticket=random();
  await sql(e,'DELETE FROM native_checkout_tickets WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT INTO native_checkout_tickets VALUES(?,?,?)',await hash(ticket),subject,Date.now()+120000).run();
  return json({url:u.origin+'/android-checkout.html#ticket='+ticket});
 }
 if(p==='/api/native/download'){
  if(!await paidFor(e,subject))return fail('Compra pendiente',409);
  return issueAndroidDownload(e,subject,b.device);
 }
 return fail('No disponible',404);
}