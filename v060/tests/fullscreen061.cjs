
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],port=9407,profile=path.join(root,'build','fullscreen061-'+Date.now());
fs.mkdirSync(path.join(root,'build'),{recursive:true});
const browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0,pending=new Map(),errors=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function wait(expr){for(let i=0;i<40;i++){if(await js(expr))return;await sleep(125)}throw Error('condition: '+expr+' state '+JSON.stringify(await js('({view,fs:!!document.fullscreenElement,pending:fsPending,click:fsClick,enabled:document.fullscreenEnabled})')))}
async function click(sel){let q=await js('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');if(!e)throw Error("missing");e.scrollIntoView({block:"nearest"});let r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',x:q.x,y:q.y,clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x:q.x,y:q.y,clickCount:1});await sleep(180)}
async function openExtra(){await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L01"]');await wait('view==="ex-play"')}
async function run(){let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(200)}if(!pages?.length)throw Error('Chrome unavailable');ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url});await wait('typeof fsEnter==="function"&&view==="catalog"&&document.querySelectorAll("[data-ex-game]").length===90');await js('prefs.voice=false;prefs.sfx=false');
await js('window.fsTrace=[];window.origEnter=fsEnter;fsEnter=function(){fsTrace.push({click:fsClick,activation:navigator.userActivation?.isActive,standalone:fsStandalone(),pending:fsPending,enabled:document.fullscreenEnabled});return origEnter()};window.nativeFS=document.documentElement.requestFullscreen;document.documentElement.requestFullscreen=function(...a){fsTrace.push({request:true});let r=nativeFS.apply(this,a);r.then(()=>fsTrace.push({resolved:true}),e=>fsTrace.push({rejected:e.message}));return r}');
await openExtra();await sleep(500);const nativeTrace=await js('fsTrace');const nativeAccepted=await js('!!document.fullscreenElement');
if(!nativeTrace.some(e=>e.request)||!nativeTrace.some(e=>e.click&&e.activation))throw Error('native fullscreen was not requested from gesture '+JSON.stringify(nativeTrace));
if(!nativeAccepted){
  await wait('exActive()&&!fsPending');await click('.ex-nav .ex-home');await wait('view==="catalog"');
  // Headless Chromium may reject a legitimate request. Exercise approval/exit callbacks
  // with a controlled browser API stub, not a claim of native fullscreen success.
  await js('window.simFS=null;Object.defineProperty(document,"fullscreenElement",{configurable:true,get:()=>simFS});document.documentElement.requestFullscreen=function(){simFS=this;document.dispatchEvent(new Event("fullscreenchange"));return Promise.resolve()};document.exitFullscreen=function(){simFS=null;document.dispatchEvent(new Event("fullscreenchange"));return Promise.resolve()}');
  await openExtra();
}
await wait('!!document.fullscreenElement&&document.body.classList.contains("copito-fullscreen")');
await click('.ex-nav .ex-pause');await click('[data-ex-action="resume"]');await wait('!!document.fullscreenElement&&exActive()');
await click('.ex-nav .ex-home');await wait('view==="catalog"&&!document.fullscreenElement');
await js('exScroll=0;catalog()');await click('[data-game="G01"]');await click('[aria-label="Jugar siguiente nivel"]');await click('[aria-label="¡Vamos!"]');await wait('view==="play"&&!!document.fullscreenElement');
await click('[aria-label="Menú principal: elegir otro juego"]');await wait('view==="catalog"&&!document.fullscreenElement');
await js('window.fsOriginal=document.documentElement.requestFullscreen;document.documentElement.requestFullscreen=function(){return Promise.reject(new Error("denied in test"))}');
await openExtra();await wait('exActive()&&!document.fullscreenElement&&!fsPending');await click('.ex-nav .ex-home');
await js('document.documentElement.requestFullscreen=undefined;document.documentElement.webkitRequestFullscreen=undefined');
await openExtra();await wait('exActive()&&!document.fullscreenElement');await click('.ex-nav .ex-home');
if(errors.length)throw Error(errors.join('; '));
console.log(JSON.stringify({newGames:90,originalGames:10,nativeAccepted,nativeTrace,fullscreenExtra:true,fullscreenOriginal:true,approvalPath:nativeAccepted?"native":"simulated",pauseResume:true,exitOnCatalog:true,denialFallback:true,unsupportedFallback:true,errors}));
}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
