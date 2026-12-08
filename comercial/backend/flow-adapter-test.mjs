import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {flow,checkoutResponse} from './worker.mjs';
const e={FLOW_API_KEY:' fixture-key ',FLOW_SECRET_KEY:' fixture-secret '};
const p={commerceOrder:'fixture-order',amount:4990,currency:'CLP',email:' fixture@example.invalid ',urlConfirmation:'https://example.invalid/api/flow-confirm',urlReturn:'https://example.invalid/api/flow-return',subject:'Copito (PRUEBA)',timeout:1800};
const orig=globalThis.fetch;
let calls=0;
try{
 globalThis.fetch=async(u,opts)=>{
  calls++;assert.equal(u,'https://sandbox.flow.cl/api/payment/create');assert.equal(opts.method,'POST');assert.equal(opts.redirect,'manual');assert.equal(opts.headers['content-type'],'application/x-www-form-urlencoded');
  const a=Object.fromEntries(new URLSearchParams(opts.body));const s=a.s;delete a.s;
  assert.equal(a.apiKey,'fixture-key');assert.equal(a.email,'fixture@example.invalid');
  assert.equal(s,createHmac('sha256','fixture-secret').update(Object.keys(a).sort().map(k=>k+a[k]).join('')).digest('hex'));
  return Response.json({url:'https://sandbox.flow.cl/app/pay',token:'fixture-token',flowOrder:123})
 };
 const x=await flow(e,'create',p,true);assert.equal(checkoutResponse(x),'https://sandbox.flow.cl/app/pay?token=fixture-token');
 for(const bad of [{url:'https://www.flow.cl/app/pay',token:'x',flowOrder:1},{url:'not url'},{url:'https://sandbox.flow.cl/app/pay',token:'',flowOrder:1}]){
  assert.throws(()=>checkoutResponse(bad),ex=>!!ex.flowDiagnostic)
 }
 await assert.rejects(flow(e,'create',{...p,email:'wrong'},true),ex=>ex.flowDiagnostic.kind==='email_format');
 globalThis.fetch=async()=>Response.json({code:101,message:'Firma incorrecta'}, {status:400});
 await assert.rejects(flow(e,'create',p,true),ex=>ex.flowDiagnostic.kind==='credentials'&&ex.flowDiagnostic.code==='101');
 globalThis.fetch=async()=>new Response(null,{status:307,headers:{location:'https://example.invalid'}});
 await assert.rejects(flow(e,'create',p,true),ex=>ex.flowDiagnostic.kind==='unexpected_redirect');
 globalThis.fetch=async()=>new Response('<html>error</html>',{status:502});
 await assert.rejects(flow(e,'create',p,true),ex=>ex.flowDiagnostic.kind==='non_json_response');
 globalThis.fetch=async()=>{throw new Error('network')};
 await assert.rejects(flow(e,'create',p,true),ex=>ex.flowDiagnostic.kind==='network_failure');
 assert.equal(calls,1);console.log('PASS official form encoding, HMAC, trimmed inputs, checkout allowlist, diagnostics; provider calls=0');
}finally{globalThis.fetch=orig}