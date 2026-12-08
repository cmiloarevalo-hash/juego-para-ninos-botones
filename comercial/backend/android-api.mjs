import {accountFor,paidFor,googleEnabled} from './google-auth.mjs';
import {importPKCS8,CompactSign} from 'jose';
const enc=new TextEncoder(),hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const sql=(e,q,...a)=>e.DB.prepare(q).bind(...a);
const json=(v,status=200)=>Response.json(v,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
const fail=(error,status)=>json({error},status);
const enabled=e=>googleEnabled(e)&&e.MODE==='flow-sandbox'&&!!e.ANDROID_SIGNING_KEY&&valid(e.ANDROID_PACK_SHA256)&&/^\d+$/.test(e.ANDROID_PACK_BYTES||'')&&/^[1-9]\d?$/.test(e.ANDROID_PACK_PARTS||'');
export const androidEnabled=enabled;
const maxAge=15*60*1000;
export async function androidRoute(r,e){
 const u=new URL(r.url),p=u.pathname;
 if(!enabled(e)||u.protocol!=='https:'||u.origin!==e.PUBLIC_ORIGIN)return fail('Activación Android no disponible',503);
 if(p==='/api/android/config'&&r.method==='GET')return json({enabled:true,mode:'sandbox'});
 if(p.startsWith('/api/android/part/')&&r.method==='GET'){
  const t=r.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  const part=p.match(/^\/api\/android\/part\/(\d{2})$/)?.[1];
  if(!t||!part||Number(part)>=Number(e.ANDROID_PACK_PARTS))return fail('Descarga no autorizada',403);
  const row=await sql(e,'SELECT subject_hash FROM android_downloads WHERE token_hash=? AND expires>?',await hash(t),Date.now()).first();
  if(!row||!await paidFor(e,row.subject_hash))return fail('Descarga no autorizada',403);
  const a=await e.ASSETS.fetch(new Request(u.origin+'/android-pack/part-'+part+'.bin'));
  const h=new Headers(a.headers);h.set('cache-control','private, no-store');h.set('content-type','application/octet-stream');h.set('x-content-type-options','nosniff');return new Response(a.body,{status:a.status,headers:h})
 }
 if(r.method!=='POST')return fail('Método inválido',405);
 if(Number(r.headers.get('content-length')||0)>2048)return fail('Solicitud inválida',400);
 let b;try{const raw=await r.text();if(raw.length>2048)throw Error();b=JSON.parse(raw)}catch{return fail('Solicitud inválida',400)}
 if(p==='/api/android/start'){
  if(!valid(b.id)||!valid(b.verifierHash))return fail('Solicitud inválida',400);
  await sql(e,'DELETE FROM android_pairs WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT OR IGNORE INTO android_pairs(id,verifier_hash,expires) VALUES(?,?,?)',b.id,b.verifierHash,Date.now()+maxAge).run();
  return json({started:true,expiresIn:900},201)
 }
 if(p==='/api/android/approve'){
  if(r.headers.get('origin')!==u.origin||!valid(b.id))return fail('Origen inválido',403);
  const sub=await accountFor(e,r);if(!sub)return fail('Inicia sesión con Google',401);
  if(!await paidFor(e,sub))return fail('Compra pendiente',409);
  const row=await sql(e,'UPDATE android_pairs SET subject_hash=? WHERE id=? AND subject_hash IS NULL AND expires>? RETURNING id',sub,b.id,Date.now()).first();
  return row?json({approved:true}):fail('Solicitud vencida o utilizada',409)
 }
 if(p==='/api/android/claim'){
  if(!valid(b.id)||!valid(b.verifier))return fail('Solicitud inválida',400);
  const verifierHash=await hash(b.verifier),row=await sql(e,'SELECT subject_hash FROM android_pairs WHERE id=? AND verifier_hash=? AND expires>?',b.id,verifierHash,Date.now()).first();
  if(!row)return fail('Solicitud vencida o inválida',403);
  if(!row.subject_hash)return json({pending:true},202);
  if(!await paidFor(e,row.subject_hash))return fail('Compra pendiente',409);
  const consumed=await sql(e,'DELETE FROM android_pairs WHERE id=? AND verifier_hash=? AND subject_hash=? AND expires>? RETURNING id',b.id,verifierHash,row.subject_hash,Date.now()).first();
  if(!consumed)return fail('Solicitud utilizada',409);
  return issueAndroidDownload(e,row.subject_hash,b.id)
 }
 return fail('No disponible',404)
}
export async function issueAndroidDownload(e,subject,device){
 if(!enabled(e))return fail('Activación Android no disponible',503);
  const t=random();
  await sql(e,'DELETE FROM android_downloads WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT INTO android_downloads(token_hash,subject_hash,expires) VALUES(?,?,?)',await hash(t),subject,Date.now()+3600000).run();
  const manifest={type:'copito-android-license-v1',mode:'sandbox',edition:'full',device:device,sha256:e.ANDROID_PACK_SHA256,bytes:Number(e.ANDROID_PACK_BYTES),parts:Number(e.ANDROID_PACK_PARTS),issued:Date.now()};
  const key=await importPKCS8(e.ANDROID_SIGNING_KEY,'RS256');
  const license=await new CompactSign(enc.encode(JSON.stringify(manifest))).setProtectedHeader({alg:'RS256',typ:'copito-license'}).sign(key);
  return json({license,downloadToken:t})
}
