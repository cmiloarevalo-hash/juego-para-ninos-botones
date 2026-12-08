'use strict';
const CACHE=/*CACHE_NAME*/,FILES=/*ASSETS*/,BYTES=/*BYTES*/;
const SCOPE=new URL(self.registration.scope),MARK=new URL('offline-complete',SCOPE).href;
const allowed=new Set(FILES.map(x=>new URL(x,SCOPE).pathname));
const normalized=url=>{let u=new URL(url);u.search='';u.hash='';if(u.pathname===SCOPE.pathname)u.pathname+='index.html';return u};
let working=null;
self.addEventListener('install',e=>e.waitUntil(Promise.resolve()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function prepare(client){
 const c=await caches.open(CACHE);
 if(await c.match(MARK)){client.postMessage({type:'offline-done',files:FILES.length,bytes:BYTES});return}
 let n=0;
 for(let i=0;i<FILES.length;i+=6){
  await Promise.all(FILES.slice(i,i+6).map(async f=>{let u=new URL(f,SCOPE);if(!await c.match(u.href)){let r=await fetch(u.href,{cache:'reload',credentials:'same-origin'});if(!r.ok||new URL(r.url).origin!==SCOPE.origin||!new URL(r.url).pathname.startsWith(SCOPE.pathname))throw Error('No se pudo descargar '+f);let h=new Headers(r.headers);h.delete("content-encoding");h.delete("content-length");await c.put(u.href,new Response(r.body,{status:r.status,statusText:r.statusText,headers:h}))}n++}));
  client.postMessage({type:'offline-progress',done:n,total:FILES.length});
 }
 await c.put(MARK,new Response('complete'));client.postMessage({type:'offline-done',files:FILES.length,bytes:BYTES});
 // Delete old free-only packs after the new pack is complete.
 for(const k of await caches.keys())if(k.startsWith('copito-free-')&&k!==CACHE)await caches.delete(k)
}
self.addEventListener('message',e=>{
 if(!e.source||!e.source.url||!new URL(e.source.url).pathname.startsWith(SCOPE.pathname))return;
 if(e.data?.type==='offline-status')e.waitUntil((async()=>{let c=await caches.open(CACHE);e.source.postMessage({type:'offline-status',ready:!!await c.match(MARK),files:FILES.length,bytes:BYTES})})());
 if(e.data?.type==='offline-download'){if(!working)working=prepare(e.source).catch(()=>e.source.postMessage({type:'offline-error'})).finally(()=>working=null);e.waitUntil(working)}
});
self.addEventListener('fetch',e=>{
 let u=normalized(e.request.url);
 if(e.request.method!=='GET'||u.origin!==SCOPE.origin||!allowed.has(u.pathname))return;
 // Cache only when an explicit complete pack exists; never cache payment or /full routes.
 e.respondWith((async()=>{let c=await caches.open(CACHE);if(await c.match(MARK)){let hit=await c.match(u.href);if(hit)return hit}return fetch(e.request)})());
});