// Private owner preview. Not a licensing service or commercial release.
const enc=new TextEncoder();
const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(value))),b=>b.toString(16).padStart(2,'0')).join('');
const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&[...a].reduce((n,c,i)=>n|(c.charCodeAt(0)^b.charCodeAt(i)),0)===0;
const headers={'cache-control':'private, no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','x-robots-tag':'noindex, nofollow, noarchive'};
const respond=(s,status=200,extra={})=>new Response(s,{status,headers:{...headers,...extra}});
const gate=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Copito – Private English Preview</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#e6f1df;font:18px system-ui;color:#244c37}main{padding:32px;max-width:380px;text-align:center}h1{font-size:28px}small{display:block;color:#526d5e}</style><main><h1>🐑 Copito – Jesus Loves Me</h1><p id="status">Private English preview. Open the complete invitation link.</p><small>Owner access only · No payments</small></main><script>(async()=>{const token=location.hash.slice(1);if(!/^[a-f0-9]{64}$/.test(token))return;history.replaceState(null,'','/');const status=document.getElementById('status');status.textContent='Opening your game…';try{const r=await fetch('/__preview/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token}),credentials:'same-origin'});if(!r.ok)throw Error();location.replace('/')}catch{status.textContent='Invitation unavailable. Open the complete invitation link again.'}})()</script></html>`;
export default {async fetch(r,e){
 const u=new URL(r.url);
 if(u.origin!==e.PUBLIC_ORIGIN||u.protocol!=='https:'||!(/^[a-f0-9]{64}$/).test(e.PREVIEW_TOKEN||'')||Date.now()>=Date.parse(e.PREVIEW_EXPIRES)||!Number.isFinite(Date.parse(e.PREVIEW_EXPIRES)))return respond('Preview unavailable',403);
 const session=await digest('copito-preview-session:'+e.PREVIEW_TOKEN);
 if(u.pathname==='/__preview/login'){
  if(r.method!=='POST'||r.headers.get('origin')!==u.origin)return respond('Forbidden',403);
  try{
   const raw=await r.text();if(raw.length>256)return respond('Forbidden',403);
   const token=JSON.parse(raw).token;
   if(!equal(token,e.PREVIEW_TOKEN))return respond('Forbidden',403);
   const age=Math.min(1209600,Math.floor((Date.parse(e.PREVIEW_EXPIRES)-Date.now())/1000));
   return respond('OK',200,{'set-cookie':'__Host-copito_en_preview='+session+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+Math.max(age,0)});
  }catch{return respond('Forbidden',403)}
 }
 if(!['GET','HEAD'].includes(r.method))return respond('Method not allowed',405);
 const cookies=(r.headers.get('cookie')||'').split(';').map(s=>s.trim());
 const c=cookies.find(s=>s.startsWith('__Host-copito_en_preview='))?.split('=')[1];
 if(!equal(c,session)){
  if(u.pathname==='/')return respond(gate,200,{'content-type':'text/html; charset=utf-8','content-security-policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});
  return respond('Private preview',403);
 }
 if(u.pathname.startsWith('/__preview/')||u.pathname.startsWith('/api/'))return respond('Not available',404);
 const a=await e.ASSETS.fetch(r),h=new Headers(a.headers);
 for(const [k,v] of Object.entries(headers))h.set(k,v);
 return new Response(a.body,{status:a.status,headers:h});
}};
