// English storefront shares the future single Paddle Live licence database with Spanish.
import {paddleFetch,paddleConfig} from '../../../comercial/backend/paddle-worker.mjs';
import {accountFor,paidFor} from '../../../comercial/backend/google-auth.mjs';
const reply=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
export default {async fetch(r,e){
 const u=new URL(r.url);
 if(e.MODE!=='paddle-live'||e.PADDLE_AMOUNT!=='500'||e.PADDLE_CURRENCY!=='USD'||u.origin!==e.PUBLIC_ORIGIN||u.protocol!=='https:')return reply({error:'Unavailable'},503);
 try{
  const marker=await e.DB.prepare('SELECT environment FROM paddle_environment WHERE id=1').bind().first();if(marker?.environment!=='paddle-live')return reply({error:'Unavailable'},503);
  if(u.pathname==='/api/config'&&r.method==='GET')return reply({...paddleConfig(e),androidReady:false});
  const res=await paddleFetch(r,e);
  // Preserve cookies and statuses from common authentication, but localize errors.
  if(u.pathname.startsWith('/api/')&&res.status>=400){const h=new Headers(res.headers);h.set('content-type','application/json;charset=utf-8');h.delete('content-length');return new Response(JSON.stringify({error:res.status===401?'Sign in with Google.':res.status===503?'Commercial access is not yet available.':'Request unavailable.'}),{status:res.status,headers:h})}
  if(/^\/full(\/|$)/i.test(u.pathname)&&res.status===403)return new Response('Copito Full requires a confirmed license.',{status:403,headers:{'cache-control':'no-store','content-type':'text/plain;charset=utf-8'}});
  return res;
 }catch{return reply({error:'Unavailable'},503)}
}};
