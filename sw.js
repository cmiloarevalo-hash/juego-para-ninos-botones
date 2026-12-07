const CACHE='copito-buttons-v050-r2';const ASSETS=["./","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./art/scenes.js","./audio/es/catch.wav","./audio/es/catch_win.wav","./audio/es/choose.wav","./audio/es/deliver.wav","./audio/es/deliver_win.wav","./audio/es/end.wav","./audio/es/find.wav","./audio/es/find_win.wav","./audio/es/grow.wav","./audio/es/grow_win.wav","./audio/es/help.wav","./audio/es/map.wav","./audio/es/memory.wav","./audio/es/memory_win.wav","./audio/es/next.wav","./audio/es/pause.wav","./audio/es/pop.wav","./audio/es/pop_win.wav","./audio/es/puzzle.wav","./audio/es/puzzle_win.wav","./audio/es/sort.wav","./audio/es/sort_win.wav","./audio/es/stack.wav","./audio/es/stack_win.wav","./audio/es/trace.wav","./audio/es/trace_win.wav","./audio/es/welcome.wav","./core/app.js","./core/preschool.js","./core/ui.css","./core/web.js","./data/catalog.js","./games/engines.js","./games/levels300.js","./core/progression300.js","./core/buttons.js"];
const REV='051';
const versioned=ASSETS.filter(p=>/\.(?:js|css|webmanifest|png)$/.test(p)).map(p=>p+'?v='+REV);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...ASSETS,...versioned].map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('copito-buttons-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
    if(r.mode==='navigate'){
    try{const fresh=await fetch(new Request(r,{cache:'no-cache'}));if(fresh.ok)return fresh;throw Error('navigation HTTP '+fresh.status)}
    catch(_){return await c.match('./index.html')||await c.match('./')}
  }
  const url=new URL(r.url);
  // Unversioned scripts/styles must consult the network so clients cannot mix releases.
  if(/\.(?:js|css|webmanifest)$/.test(url.pathname)&&!url.searchParams.has('v')){
    try{const fresh=await fetch(new Request(r,{cache:'no-cache'}));if(fresh.ok){await c.put(r,fresh.clone());return fresh}}catch(_){}
  }
  let hit=await c.match(r.url);if(!hit)return fetch(r);
  const range=r.headers.get('range');if(!range)return hit;
  const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(!m)return fetch(r);
  const b=await hit.arrayBuffer(),start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),b.byteLength-1):b.byteLength-1;
  if(start>=b.byteLength||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.byteLength}});
  return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+b.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
 })())
});