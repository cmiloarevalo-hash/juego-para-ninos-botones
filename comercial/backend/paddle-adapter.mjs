// Isolated Paddle transport. Not connected to the pilot Worker or deployed.
const id=(v,p)=>typeof v==='string'&&new RegExp('^'+p+'_[a-z0-9]{26}$').test(v);
const hex=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
const encoder=new TextEncoder();
function base(mode){if(mode==='sandbox')return 'https://sandbox-api.paddle.com';if(mode==='live')return 'https://api.paddle.com';throw Error('Paddle environment not configured')}
async function call(cfg,path,body,transport=fetch){
 if(!cfg.apiKey||!id(cfg.priceId,'pri'))throw Error('Paddle credentials or price missing');
 const r=await transport(base(cfg.mode)+path,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+cfg.apiKey,'Content-Type':'application/json','Paddle-Version':'1'},...(body===undefined?{}:{body:JSON.stringify(body)}),redirect:'error',signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('Paddle API request failed: '+r.status);
 return (await r.json()).data;
}
export async function createPaddleTransaction(cfg,orderId,transport=fetch){
 if(!/^[a-f0-9-]{36}$/.test(orderId))throw Error('Invalid order reference');
 const d=await call(cfg,'/transactions',{items:[{price_id:cfg.priceId,quantity:1}],collection_mode:'automatic',currency_code:cfg.currency||'CLP',custom_data:{copito_order:orderId}},transport);
 if(!id(d?.id,'txn'))throw Error('Invalid transaction response');
 return d.id;
}
export async function readPaddleTransaction(cfg,txn,transport=fetch,includeAdjustments=false){if(!id(txn,'txn'))throw Error('Invalid transaction');return call(cfg,'/transactions/'+txn+(includeAdjustments?'?include=adjustments':''),undefined,transport)}
export function isCompletedCopito(cfg,order,d){
 return !!(id(order?.transactionId,'txn')&&d?.id===order.transactionId&&d.status==='completed'&&d.currency_code===(cfg.currency||'CLP')&&d.custom_data?.copito_order===order.id&&d.items?.length===1&&d.items[0].price?.id===cfg.priceId&&d.items[0].quantity===1&&d.items[0].price?.billing_cycle===null&&d.details?.totals?.grand_total===String(cfg.amount??4990)&&d.details?.totals?.currency_code===(cfg.currency||'CLP')&&d.details?.totals?.balance==='0'&&!d.subscription_id);
}
export async function verifyPaddleSignature(raw,header,key,now=Date.now()){
 if(typeof raw!=='string'||raw.length>262144||typeof header!=='string'||header.length>4096||!key)return false;
 const parts=header.split(';').map(s=>s.trim().split('='));const ts=parts.filter(([k])=>k==='ts');if(ts.length!==1||!/^\d{10}$/.test(ts[0][1]))return false;
 const stamp=ts[0][1];if(Math.abs(now/1000-Number(stamp))>30)return false;
 const signatures=parts.filter(([k,v])=>k==='h1'&&/^[a-f0-9]{64}$/i.test(v));if(!signatures.length)return false;
 const hmac=await crypto.subtle.importKey('raw',encoder.encode(key),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 for(const [,sig] of signatures)if(await crypto.subtle.verify('HMAC',hmac,hex(sig),encoder.encode(stamp+':'+raw)))return true;
 return false;
}
