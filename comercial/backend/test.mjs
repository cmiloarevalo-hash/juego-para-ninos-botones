import assert from 'node:assert/strict';import {spawn} from 'node:child_process';import path from 'node:path';import fs from 'node:fs';import {createHmac} from 'node:crypto';import {sign,validPayment} from './worker.mjs';
const root=process.argv[2],db=process.argv[3],port=8787,base='http://127.0.0.1:'+port;
const launch=()=>spawn(process.execPath,[new URL('./local.mjs',import.meta.url).pathname.replace(/^\/(?=[A-Za-z]:)/,''),root,db,String(port)],{stdio:['ignore','pipe','pipe']});
let child=launch(),results=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
async function ready(){for(let i=0;i<60;i++){try{if((await fetch(base+'/api/config')).ok)return}catch{}await sleep(100)}throw Error('server unavailable')}
async function stop(){await new Promise(r=>{child.once('exit',r);child.kill()})}
async function post(p,b,origin=base){return fetch(base+'/api/'+p,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(b)})}
async function check(name,fn){await fn();results.push(name);console.log('PASS '+name)}
let code,cookie;
try{
 await ready();
 await check('free catalogue and adult page available',async()=>{assert.equal((await fetch(base+'/free/')).status,200);assert.equal((await fetch(base+'/adult.html')).status,200)});
 await check('full page and premium JS/audio denied without license',async()=>{for(let p of ['/full/','/full/expansion/catalog90.js','/full/audio/effects/cow.wav','/FULL/index.html','/%66ull/index.html'])assert.ok([400,403,404].includes((await fetch(base+p)).status),p)});
 await check('untrusted origin rejected',async()=>assert.equal((await post('order',{},'https://example.com')).status,403));
 await check('server sets price, not browser',async()=>{let r=await post('order',{amount:1,currency:'USD',state:'paid'});assert.equal(r.status,201);let j=await r.json();assert.equal(j.amount,4990);assert.equal(j.currency,'CLP');assert.equal(j.state,'pending');code=j.code});
 await check('pending and forged callbacks cannot activate license',async()=>{assert.equal((await post('redeem',{code})).status,409);assert.equal((await post('flow-confirm',{token:'forged'})).status,404);assert.equal((await post('redeem',{code:'a'.repeat(48)})).status,404)});
 await check('mock payment approval and duplicate processing',async()=>{for(let i=0;i<2;i++){let r=await post('mock-result',{code,result:'paid'});assert.equal((await r.json()).state,'paid')}});
 await check('redeem and protected resources',async()=>{let r=await post('redeem',{code});assert.equal(r.status,200);cookie=r.headers.get('set-cookie').split(';')[0];assert.match(r.headers.get('set-cookie'),/HttpOnly/);for(let p of ['/full/','/full/expansion/catalog90.js','/full/audio/effects/cow.wav']){let f=await fetch(base+p,{headers:{cookie}});assert.equal(f.status,200);assert.match(f.headers.get('cache-control'),/no-store/)}});
 await check('license recovery after restart',async()=>{await stop();child=launch();await ready();assert.equal((await fetch(base+'/full/',{headers:{cookie}})).status,200);let r=await post('redeem',{code});assert.equal(r.status,200);let recovered=r.headers.get('set-cookie').split(';')[0];assert.notEqual(recovered,cookie);assert.equal((await fetch(base+'/full/',{headers:{cookie:recovered}})).status,200)});
 await check('rejected payment not licensed',async()=>{let j=await(await post('order',{})).json();await post('mock-result',{code:j.code,result:'rejected'});assert.equal((await post('redeem',{code:j.code})).status,409)});
 await check('revocation blocks old session and new activation',async()=>{await post('mock-result',{code,result:'revoked'});assert.equal((await fetch(base+'/full/',{headers:{cookie}})).status,403);assert.equal((await post('redeem',{code})).status,409)});
 await check('Flow signing matches independent Node HMAC',async()=>{let p={token:'test',apiKey:'example',amount:4990};assert.equal(await sign(p,'dummy-secret'),createHmac('sha256','dummy-secret').update('amount4990apiKeyexampletokentest').digest('hex'))});
 await check('Flow confirmation requires matching order amount currency and paid status',async()=>{let o={id:'one',flow_order:'123',amount:4990,currency:'CLP'},p={commerceOrder:'one',flowOrder:123,amount:4990,currency:'CLP',status:2,paymentData:{amount:4990,currency:'CLP'}};assert.equal(validPayment(o,p),true);for(let x of [{amount:1},{currency:'USD'},{status:1},{commerceOrder:'two'},{flowOrder:456},{paymentData:{amount:1,currency:'CLP'}}])assert.equal(validPayment(o,{...p,...x}),false)});
 fs.writeFileSync(process.argv[4],JSON.stringify({tests:results,passed:results.length,mode:'localhost mock, no real payments',errors:[]},null,2));
}finally{await stop()}
