// Separate Paddle Worker; never deploy over the existing Flow worker.
import {googleRoute,googleEnabled,accountFor,paidFor} from './google-auth.mjs';
import {paddleRoute} from './paddle-fulfillment.mjs';
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'content-type':'application/json;charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const modes=['paddle-sandbox','paddle-live'];
export function paddleConfig(e){
 const live=e.MODE==='paddle-live',token=e.PADDLE_CLIENT_TOKEN||'',price=e.PADDLE_PRICE_ID||'';
 const amount=Number(e.PADDLE_AMOUNT||4990),currency=e.PADDLE_CURRENCY||'CLP';const priceValid=(currency==='USD'&&amount===500)||(currency==='CLP'&&amount===4990);const ready=priceValid&&modes.includes(e.MODE)&&e.PADDLE_SALES_ENABLED==='true'&&(!live||e.PADDLE_LIVE_APPROVED==='true')&&!!e.PADDLE_API_KEY&&!!e.PADDLE_WEBHOOK_SECRET&&/^pri_[a-z0-9]{26}$/.test(price)&&token.startsWith(live?'live_':'test_')&&googleEnabled(e);
 return {mode:e.MODE,amount,currency,googleSignIn:googleEnabled(e),checkoutEnabled:ready,...(ready?{clientToken:token}:{})};
}
export async function paddleFetch(r,e,transport=fetch,keyset){
 const u=new URL(r.url),p=u.pathname,method=r.method;
 if(!modes.includes(e.MODE)||u.origin!==e.PUBLIC_ORIGIN||u.protocol!=='https:')return json({error:'Entorno no disponible'},503);
 try{
  // A marker in the database prevents accidental attachment to pilot D1.
  const marker=await e.DB.prepare('SELECT environment FROM paddle_environment WHERE id=1').bind().first();
  if(marker?.environment!==e.MODE)return json({error:'Base de datos no autorizada'},503);
  if(p.includes('%')||p.includes('\\'))return json({error:'Ruta invalida'},400);
  if(p==='/api/config'&&method==='GET')return json(paddleConfig(e));
  if(p.startsWith('/api/auth/'))return googleRoute(r,e,keyset);
  if(p.startsWith('/api/paddle/')){
   if(p==='/api/paddle/order'&&!paddleConfig(e).checkoutEnabled)return json({error:'Compras deshabilitadas'},503);
   return paddleRoute(r,e,transport);
  }
  if(p.startsWith('/api/')||/^\/(android-pack|descargas)(\/|$)/i.test(p)||/^\/(adult\.js|native-return\.js|android-checkout\.html|android-checkout\.js|android-pair\.js)$/i.test(p))return json({error:'No disponible'},404);
  if(!['GET','HEAD'].includes(method))return json({error:'Metodo no permitido'},405);
  if(p==='/adult.html')return new Response(null,{status:302,headers:{location:'/comprar.html','cache-control':'no-store'}});
  if(/^\/full(\/|$)/i.test(p)){
   if(!await paidFor(e,await accountFor(e,r)))return json({error:'Licencia requerida'},403);
   const a=await e.ASSETS.fetch(r),h=new Headers(a.headers);h.set('cache-control','private, no-store');return new Response(a.body,{status:a.status,headers:h});
  }
  return e.ASSETS.fetch(r);
 }catch{return json({error:'Servicio no disponible'},503)}
}
export default {fetch:(r,e)=>paddleFetch(r,e)};
