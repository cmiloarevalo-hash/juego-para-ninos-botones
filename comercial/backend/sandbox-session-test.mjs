import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import worker from './worker.mjs';
const db=new DatabaseSync(':memory:');
db.exec(fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
const origin='https://copito-fixture.example.invalid';
const env={MODE:'flow-sandbox',PUBLIC_ORIGIN:origin,FLOW_TEST_ACCESS:'fixture-operator-only-0123456789',FLOW_API_KEY:'fixture-key',FLOW_SECRET_KEY:'fixture-signing',FLOW_TEST_EMAIL:'fixture@example.invalid',DB:{prepare(q){return {bind(...args){return {first:async()=>db.prepare(q).get(...args)||null,run:async()=>db.prepare(q).run(...args)}}}}},ASSETS:{fetch:async()=>new Response('fixture full game',{status:200})}};
const req=(p,b={},headers={},e=env)=>worker.fetch(new Request(origin+p,{method:'POST',headers:{origin,'content-type':'application/json',...headers},body:JSON.stringify(b)}),e);
const realFetch=globalThis.fetch,realNow=Date.now;
let orders=new Map(),count=0,tests=[];
const check=(name,fn)=>Promise.resolve().then(fn).then(()=>{tests.push(name);console.log('PASS '+name)});
const admin={'x-copito-test-access':env.FLOW_TEST_ACCESS};
function full(cookie){return worker.fetch(new Request(origin+'/full/',{headers:cookie?{cookie}:{}}),env)}
try{
 globalThis.fetch=async(url,opts={})=>{
  const u=new URL(url);assert.equal(u.hostname,'sandbox.flow.cl');assert.equal(opts.redirect,'manual');
  if(u.pathname.endsWith('/create')){
   const p=Object.fromEntries(new URLSearchParams(opts.body));assert.equal(p.amount,'4990');assert.equal(p.currency,'CLP');
   const token='fixture-provider-'+(++count);
   orders.set(token,{commerceOrder:p.commerceOrder,flowOrder:count,currency:'CLP',amount:4990,status:1,paymentData:{currency:'CLP',amount:4990}});
   return Response.json({url:'https://sandbox.flow.cl/app/pay',token,flowOrder:count})
  }
  assert.ok(u.pathname.endsWith('/getStatus'));
  const data=orders.get(u.searchParams.get('token'));assert.ok(data);return Response.json(data)
 };
 let code,cookie,secondCode,secondCookie,provider;
 await check('unauthenticated order and recovery denied',async()=>{
  assert.equal((await req('/api/order')).status,403);assert.equal((await req('/api/redeem',{code:'f'.repeat(48)})).status,403);assert.equal(count,0)
 });
 await check('authorized order issues scoped secure session',async()=>{
  let r=await req('/api/order',{},admin);assert.equal(r.status,201);let j=await r.json();code=j.code;provider=new URL(j.checkout).searchParams.get('token');const h=r.headers.get('set-cookie');assert.match(h,/^__Host-copito_test_order=/);for(const a of ['HttpOnly','Secure','SameSite=Strict','Path=/','Max-Age=7200'])assert.ok(h.includes(a));assert.ok(!h.includes(env.FLOW_TEST_ACCESS));cookie=h.split(';')[0]
 });
 await check('session survives new request, pending does not unlock',async()=>{
  let r=await req('/api/status',{code},{cookie});assert.equal(r.status,200);assert.equal((await r.json()).state,'pending');assert.equal((await req('/api/redeem',{code},{cookie})).status,409);assert.equal((await full()).status,403)
 });
 await check('session cannot create another order or invoke mock approval',async()=>{
  assert.equal((await req('/api/order',{},{cookie})).status,403);assert.equal((await req('/api/mock-result',{code,result:'paid'},{cookie})).status,403);assert.equal(count,1)
 });
 await check('session is isolated to one order and same origin',async()=>{
  let r=await req('/api/order',{},admin);assert.equal(r.status,201);secondCode=(await r.json()).code;secondCookie=r.headers.get('set-cookie').split(';')[0];assert.equal((await req('/api/status',{code:secondCode},{cookie})).status,403);assert.equal((await req('/api/status',{code},{cookie:secondCookie})).status,403);assert.equal((await req('/api/status',{code},{cookie,origin:'https://other.example.invalid'})).status,403)
 });
 await check('tampered, expired and rotated sessions denied',async()=>{
  let modified=cookie.slice(0,-1)+(cookie.endsWith('a')?'b':'a');assert.equal((await req('/api/status',{code},{cookie:modified})).status,403);
  Date.now=()=>realNow()+7201000;try{assert.equal((await req('/api/status',{code},{cookie})).status,403)}finally{Date.now=realNow}
  assert.equal((await req('/api/status',{code},{cookie},{...env,FLOW_TEST_ACCESS:'different-fixture-operator-012345'})).status,403)
 });
 await check('provider confirmation and return, paid order redeemed without re-entering operator key',async()=>{
  const p=orders.get(provider);p.status=2;p.paymentData.amount=1;
  let form=new URLSearchParams({token:provider});
  const callback=()=>worker.fetch(new Request(origin+'/api/flow-confirm',{method:'POST',body:form}),env);
  assert.equal((await callback()).status,200);assert.equal((await req('/api/redeem',{code},{cookie})).status,409);
  p.paymentData.amount=4990;
  assert.equal((await callback()).status,200);
  const ret=await worker.fetch(new Request(origin+'/api/flow-return',{method:'POST',body:form}),env);assert.equal(ret.status,303);assert.equal(ret.headers.get('location'),'/adult.html');
  const r=await req('/api/redeem',{code},{cookie});assert.equal(r.status,200);assert.equal((await r.json()).licensed,true);const license=r.headers.get('set-cookie').split(';')[0];assert.equal((await full(license)).status,200);assert.equal((await full()).status,403);
  assert.equal((await req('/api/redeem',{code})).status,403)
 });
 await check('previous order recovery still requires operator key',async()=>{
  assert.equal((await req('/api/redeem',{code})).status,403);assert.equal((await req('/api/redeem',{code},admin)).status,200)
 });
 await check('checkout preserves original browser tab',async()=>{
  const html=fs.readFileSync(new URL('./adult.html',import.meta.url),'utf8');assert.match(html,/<a id="checkout" hidden target="_blank" rel="noopener noreferrer">/);const js=fs.readFileSync(new URL('./adult.js',import.meta.url),'utf8');assert.ok(js.includes("checkout-help').hidden=!o.checkout"))
 });
 fs.writeFileSync(process.argv[2],JSON.stringify({mode:'in-memory provider fixture',tests,passed:tests.length,realProviderCalls:0},null,2));
}finally{globalThis.fetch=realFetch;Date.now=realNow;db.close()}