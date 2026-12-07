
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
let full=process.argv[4]==='full',expected=full?100:20;
let state=await js('({edition:commercialEdition,base:document.querySelectorAll("[data-game]").length,extra:document.querySelectorAll("[data-ex-game]").length,extraIds:EX_GAMES.map(g=>g.id),levels:levels.length+EX_GAMES.reduce((n,g)=>n+g.levels.length,0),storage:STORE,extraStore:EX_KEY,artDB:EX_ART_DB})');
if(state.base+state.extra!==expected||state.levels!==expected*30||!state.storage.includes("Commercial")||!state.artDB.includes("commercial"))throw Error(JSON.stringify(state));
await click('.commercial-parents');await wait('!!document.querySelector("#parent-answer")');
if(await js('document.querySelector(".commercial-card").textContent.includes("$4.990")'))throw Error('offer before gate');
await js('document.querySelector("#parent-answer").value="0"');await click('#parent-verify');await wait('document.querySelector(".commercial-card").textContent.includes("Inténtelo nuevamente")');
await js('document.querySelector("#parent-answer").value=String(document.querySelector(".commercial-card label").textContent.match(/[0-9]+/g).map(Number).reduce((a,b)=>a+b))');
await click('#parent-verify');await wait('document.querySelector("#purchase-disabled")?.disabled===true');
let shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','commercial-'+(full?'full':'free')+'-parents.png'),Buffer.from(shot.data,'base64'));
await click('.commercial-close');await wait('!document.querySelector(".commercial-modal")');
await click('[data-ex-game="G012"]');await click('[data-ex-level="G012-L01"]');await wait('view==="ex-play"&&!document.querySelector(".art-finish").disabled');
await click('[data-fill="0"]');await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');
await click('.kid-reward .ex-home');await wait('view==="catalog"');
await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L30"]');await wait('view==="ex-play"&&!document.querySelector(".art-finish").disabled');
await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');await click('.kid-reward .ex-home');await wait('view==="catalog"');
if(!full){await js('exStart({id:"G100",levels:[{}]},1);true');await wait('view==="catalog"');}
await send('Page.reload');await sleep(600);await wait('view==="catalog"&&exProgress.completed.includes("G012-L01")&&exProgress.completed.includes("G011-L30")');
let result={...state,wrongAnswerRejected:true,adultOfferProtected:true,checkoutDisabled:true,paintSaved:true,reload:true,errors};
fs.writeFileSync(path.join(root,'build','commercial-'+(full?'full':'free')+'.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
