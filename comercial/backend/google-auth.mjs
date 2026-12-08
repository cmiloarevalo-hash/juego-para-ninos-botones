import {createRemoteJWKSet,jwtVerify} from 'jose';
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'),{timeoutDuration:10000});
const enc=new TextEncoder(),hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const sql=(e,q,...a)=>e.DB.prepare(q).bind(...a);
const cookie=(r,name)=>(r.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1);
const makeCookie=(name,value,age)=>name+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+age;
const validSecret=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const reply=(data,status=200,extra={})=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...extra}});
const fail=(error,status)=>reply({error},status);
export const googleEnabled=e=>typeof e.GOOGLE_CLIENT_ID==='string'&&/^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(e.GOOGLE_CLIENT_ID);
export async function verifyIdentity(token,clientId,nonce,keyset=keys,authorizedParty=clientId){
 if(typeof token!=='string'||token.length>8192||!validSecret(nonce))throw Error('invalid assertion');
 const {payload:p}=await jwtVerify(token,keyset,{algorithms:['RS256'],audience:clientId,issuer:['https://accounts.google.com','accounts.google.com'],requiredClaims:['sub','exp','iat','nonce'],maxTokenAge:'10m',clockTolerance:10});
 if(p.nonce!==nonce||typeof p.sub!=='string'||p.sub.length>255||!p.sub||p.email_verified!==true||typeof p.email!=='string'||(p.azp&&p.azp!==clientId&&p.azp!==authorizedParty))throw Error('identity claims');
 // Persistent pseudonymous identity, not an email lookup. No profile or Google token retained.
 return hash('google:'+p.sub)
}
export async function accountFor(e,r){
 if(!googleEnabled(e))return null;
 const token=cookie(r,'__Host-copito_adult');if(!validSecret(token))return null;
 return (await sql(e,'SELECT subject_hash FROM adult_sessions WHERE token_hash=? AND expires>?',await hash(token),Date.now()).first())?.subject_hash||null
}
export async function paidFor(e,subject){
 if(!subject)return false;
 return !!await sql(e,"SELECT o.id FROM account_orders a JOIN orders o ON o.id=a.order_id WHERE a.subject_hash=? AND o.state='paid' LIMIT 1",subject).first()
}
export async function bindOrder(e,id,subject){await sql(e,'INSERT INTO account_orders(order_id,subject_hash) VALUES(?,?)',id,subject).run()}
export async function orderOwner(e,id){return (await sql(e,'SELECT subject_hash FROM account_orders WHERE order_id=?',id).first())?.subject_hash||null}
export async function googleRoute(r,e,keyset=keys){
 const u=new URL(r.url),path=u.pathname;
 if(!googleEnabled(e)||u.origin!==e.PUBLIC_ORIGIN||u.protocol!=='https:'||!['flow-sandbox','paddle-sandbox','paddle-live'].includes(e.MODE))return fail('Identificación no habilitada',503);
 if(path==='/api/auth/state'&&r.method==='GET'){
  const sub=await accountFor(e,r);return reply({signedIn:!!sub,licensed:await paidFor(e,sub),clientId:e.GOOGLE_CLIENT_ID})
 }
 if(r.method!=='POST'||r.headers.get('origin')!==u.origin)return fail('Origen o método inválido',403);
 if(path==='/api/auth/challenge'){
  const nonce=random(),browser=random(),expires=Date.now()+300000;
  await sql(e,'DELETE FROM google_challenges WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT INTO google_challenges(browser_hash,nonce_hash,expires) VALUES(?,?,?)',await hash(browser),await hash(nonce),expires).run();
  return reply({nonce},200,{'set-cookie':makeCookie('__Host-copito_google_challenge',browser,300)})
 }
 if(path==='/api/auth/login'){
  const browser=cookie(r,'__Host-copito_google_challenge');if(!validSecret(browser))return fail('Inicia sesión nuevamente',403);
  if(Number(r.headers.get('content-length')||0)>12000)return fail('Solicitud inválida',400);
  let b;try{const raw=await r.text();if(raw.length>12000)throw Error();b=JSON.parse(raw)}catch{return fail('Solicitud inválida',400)}
  if(!validSecret(b.nonce))return fail('Inicia sesión nuevamente',403);
  // Atomic consumption makes the browser-bound challenge single-use, even with concurrent requests.
  const c=await sql(e,'DELETE FROM google_challenges WHERE browser_hash=? AND nonce_hash=? AND expires>? RETURNING browser_hash',await hash(browser),await hash(b.nonce),Date.now()).first();
  if(!c)return fail('Inicia sesión nuevamente',403);
  let sub;try{sub=await verifyIdentity(b.credential,e.GOOGLE_CLIENT_ID,b.nonce,keyset)}catch{return fail('No se pudo verificar Google. Intenta nuevamente.',403)}
  const previous=cookie(r,'__Host-copito_adult');if(validSecret(previous))await sql(e,'DELETE FROM adult_sessions WHERE token_hash=?',await hash(previous)).run();
  const token=random();await sql(e,'DELETE FROM adult_sessions WHERE expires<=?',Date.now()).run();
  await sql(e,'INSERT INTO adult_sessions(token_hash,subject_hash,expires) VALUES(?,?,?)',await hash(token),sub,Date.now()+30*86400000).run();
  return reply({signedIn:true,licensed:await paidFor(e,sub)},200,{'set-cookie':makeCookie('__Host-copito_adult',token,2592000)})
 }
 if(path==='/api/auth/logout'){
  const token=cookie(r,'__Host-copito_adult');if(validSecret(token))await sql(e,'DELETE FROM adult_sessions WHERE token_hash=?',await hash(token)).run();
  return reply({signedIn:false,licensed:false},200,{'set-cookie':makeCookie('__Host-copito_adult','',0)})
 }
 return fail('No disponible',404)
}