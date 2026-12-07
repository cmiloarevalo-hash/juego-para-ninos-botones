
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],port=9407,profile=path.join(root,'build','fullscreen062-'+Date.now());
fs.mkdirSync(path.join(root,'build'),{recursive:true});
const browser=spawn(process.env.COPITO_BROWSER,['--no-default-browser-check','--window-size=700,900','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0,pending=new Map(),errors=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function wait(expr){for(let i=0;i<40;i++){if(await js(expr))return;await sleep(125)}throw Error('condition: '+expr+' state '+JSON.stringify(await js('({view,fs:!!document.fullscreenElement,pending:fsPending,suppressed:fsSuppressed,click:fsClick,enabled:document.fullscreenEnabled})')))}
async function click(sel){let q=await js('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');if(!e)throw Error("missing");e.scrollIntoView({block:"nearest"});let r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',x:q.x,y:q.y,clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x:q.x,y:q.y,clickCount:1});await sleep(180)}
async function openExtra(){await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L01"]');await wait('view==="ex-play"')}
async function run(){let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(200)}if(!pages?.length)throw Error('Chrome unavailable');ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
await send('Runtime.enable');await send('Page.enable');await send('Page.bringToFront');await send('Page.navigate',{url});await wait('typeof fsEnter==="function"&&view==="catalog"&&typeof commercialEdition!=="undefined"');await js('prefs.voice=false;prefs.sfx=false');
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await js('fsSuppressed=true;prefs.voice=false;prefs.sfx=true;true');
await wait('document.querySelectorAll("[data-game],[data-ex-game]").length===20');
let edition=await js('({games:commercialEdition.games,levels:commercialEdition.levels})');
if(edition.games!==20||edition.levels!==600)throw Error(JSON.stringify(edition));
await click('[data-ex-game="G091"]');await click('[data-ex-level="G091-L01"]');await wait('view==="ex-play"&&!!document.querySelector(".r80-pipes")');
for(let i=0;i<4;i++)await click('.r80-pipe-end[data-correct="yes"]:not(:disabled)');
await wait('!!document.querySelector(".kid-reward")');
await click('.kid-reward .ex-home');await wait('view==="catalog"');
await click('.commercial-parents');await wait('!!document.querySelector("#parent-answer")');
await js('document.querySelector("#parent-answer").value=String(document.querySelector(".commercial-card label").textContent.match(/[0-9]+/g).map(Number).reduce((a,b)=>a+b))');
await click('#parent-verify');await js('Array.from(document.querySelectorAll(".commercial-card button")).find(b=>b.textContent.includes("Abrir prueba")).id="test-open"');await click('#test-open');await sleep(600);
await wait('document.querySelector("#mode")?.textContent==="Compras deshabilitadas"&&document.querySelector("#order").disabled');
let result={...edition,pipesComplete:true,parentGate:true,ordersDisabled:true,fullDenied:(await fetch(new URL("/full/",url))).status===403,errors};
if(!result.fullDenied)throw Error("premium unprotected");
fs.writeFileSync(path.join(root,'build','copito-public-v02.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
