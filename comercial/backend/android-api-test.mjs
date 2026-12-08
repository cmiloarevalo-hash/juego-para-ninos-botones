import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import {generateKeyPair,exportPKCS8,compactVerify} from 'jose';
import worker from './worker.mjs';
import {createHash} from 'node:crypto';
const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex'),origin='https://fixture.example.invalid',id='a'.repeat(64),verifier='b'.repeat(64),sess='c'.repeat(64),subject='fixture-adult',other='d'.repeat(64),packHash='e'.repeat(64);
const keys=await generateKeyPair('RS256',{extractable:true});
const env={MODE:'flow-sandbox',PUBLIC_ORIGIN:origin,GOOGLE_CLIENT_ID:'fixture.apps.googleusercontent.com',ANDROID_SIGNING_KEY:await exportPKCS8(keys.privateKey),ANDROID_PACK_SHA256:packHash,ANDROID_PACK_BYTES:'1234',ANDROID_PACK_PARTS:'2',DB:{prepare(q){return {bind(...args){return {first:async()=>db.prepare(q).get(...args)||null,run:async()=>db.prepare(q).run(...args)}}}}},ASSETS:{fetch:async r=>new Response('fixture part '+new URL(r.url).pathname)}};
db.prepare('INSERT INTO adult_sessions VALUES(?,?,?)').run(hash(sess),subject,Date.now()+600000);
db.prepare('INSERT INTO adult_sessions VALUES(?,?,?)').run(hash(other),'other-adult',Date.now()+600000);
db.prepare('INSERT INTO orders(id,code_hash,amount,currency,state,created) VALUES(?,?,?,?,?,?)').run('order','fixturehash',4990,'CLP','paid',Date.now());
db.prepare('INSERT INTO account_orders VALUES(?,?)').run('order',subject);
const req=(p,b,h={},e=env)=>worker.fetch(new Request(origin+p,b===undefined?{headers:h}:{method:'POST',headers:{origin,'content-type':'application/json',...h},body:JSON.stringify(b)}),e);
const cookie={'cookie':'__Host-copito_adult='+sess},tests=[];
const check=async(name,fn)=>{await fn();tests.push(name);console.log('PASS '+name)};
try{
 await check('disabled signing configuration denies enrollment',async()=>assert.equal((await req('/api/android/start',{id,verifierHash:hash(verifier)},{},{...env,ANDROID_SIGNING_KEY:''})).status,503));
 await check('raw pack paths and unauthorized downloads blocked',async()=>{assert.equal((await req('/android-pack/part-00.bin')).status,403);assert.equal((await req('/api/android/part/00')).status,403)});
 await check('native enrollment creates pending request, proof required',async()=>{assert.equal((await req('/api/android/start',{id,verifierHash:hash(verifier)})).status,201);assert.equal((await req('/api/android/claim',{id,verifier:'f'.repeat(64)})).status,403);assert.equal((await req('/api/android/claim',{id,verifier})).status,202)});
 await check('only paid signed-in account can approve, origin checked',async()=>{assert.equal((await req('/api/android/approve',{id})).status,401);assert.equal((await req('/api/android/approve',{id},{cookie:'__Host-copito_adult='+other})).status,409);assert.equal((await req('/api/android/approve',{id},{...cookie,origin:'https://bad.invalid'})).status,403);assert.equal((await req('/api/android/approve',{id},cookie)).status,200)});
 let token;
 await check('signed license binds edition, device and exact pack, single-use exchange',async()=>{const r=await req('/api/android/claim',{id,verifier});assert.equal(r.status,200);const j=await r.json();token=j.downloadToken;const v=await compactVerify(j.license,keys.publicKey,{algorithms:['RS256']});const m=JSON.parse(new TextDecoder().decode(v.payload));assert.equal(m.device,id);assert.equal(m.sha256,packHash);assert.equal(m.parts,2);assert.equal(m.mode,'sandbox');assert.equal(m.edition,'full');assert.equal((await req('/api/android/claim',{id,verifier})).status,403);await assert.rejects(compactVerify(j.license.slice(0,-5)+'AAAAA',keys.publicKey,{algorithms:['RS256']}))});
 await check('authorized part download, invalid index and revoked purchase denied',async()=>{let h={authorization:'Bearer '+token};assert.equal((await req('/api/android/part/00',undefined,h)).status,200);assert.equal((await req('/api/android/part/02',undefined,h)).status,403);db.prepare("UPDATE orders SET state='revoked'").run();assert.equal((await req('/api/android/part/00',undefined,h)).status,403)});
 await check('expired pair cannot be approved',async()=>{const x='9'.repeat(64);db.prepare('INSERT INTO android_pairs VALUES(?,?,?,NULL)').run(x,hash(verifier),Date.now()-1);db.prepare("UPDATE orders SET state='paid'").run();assert.equal((await req('/api/android/approve',{id:x},cookie)).status,409)});
 fs.writeFileSync(process.argv[2],JSON.stringify({tests,passed:tests.length,fixtureOnly:true,realProviderCalls:0},null,2));
}finally{db.close()}