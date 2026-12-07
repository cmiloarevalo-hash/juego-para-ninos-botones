
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],port=9407,profile=path.join(root,'build','fullscreen062-'+Date.now());
fs.mkdirSync(path.join(root,'build'),{recursive:true});
const browser=spawn(process.env.COPITO_BROWSER,['--headless=new','--disable-gpu','--window-size=700,900','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0,pending=new Map(),errors=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function wait(expr){for(let i=0;i<40;i++){if(await js(expr))return;await sleep(125)}throw Error('condition: '+expr+' state '+JSON.stringify(await js('({view,fs:!!document.fullscreenElement,pending:fsPending,suppressed:fsSuppressed,click:fsClick,enabled:document.fullscreenEnabled})')))}
async function click(sel){let q=await js('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');if(!e)throw Error("missing");e.scrollIntoView({block:"nearest"});let r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',x:q.x,y:q.y,clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x:q.x,y:q.y,clickCount:1});await sleep(180)}
async function openExtra(){await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L01"]');await wait('view==="ex-play"')}
async function run(){let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(200)}if(!pages?.length)throw Error('Chrome unavailable');ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
await send('Runtime.enable');await send('Page.enable');await send('Page.bringToFront');await send('Page.navigate',{url});await wait('typeof fsEnter==="function"&&view==="catalog"&&document.querySelectorAll("[data-ex-game]").length===90');await js('prefs.voice=false;prefs.sfx=false');
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await js('fsSuppressed=true;true');
await wait('document.querySelector(".kid-motto").textContent==="Jesús me ama por siempre"');
await click('[data-ex-game="G016"]');await wait('!!document.querySelector(".kid-discover")');await click('[data-ex-level="G016-L02"]');
await js('(()=>{while(exActive()){let b=exState.body.querySelector("[data-correct=yes]");if(!b)throw Error("choice");b.click()}return true})()');
await wait('!!document.querySelector(".kid-reward")');
let verify=()=>js('(()=>{let p=document.querySelector(".kid-reward");return {motto:p.querySelector(".ex-win-msg").textContent,party:!!p.querySelector(".kid-party"),heart:!!p.querySelector(".kid-celebrate"),buttons:[...p.querySelectorAll(".kid-action")].map(b=>{let r=b.getBoundingClientRect();return {label:b.textContent,w:r.width,h:r.height,visible:r.top>=0&&r.bottom<=innerHeight,hit:b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}})}})()');
let result=await verify();if(result.motto!=="Jesús me ama por siempre"||!result.party||!result.heart||result.buttons.length!==4||result.buttons.some(b=>b.h<48||!b.visible||!b.hit))throw Error(JSON.stringify(result));
let shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','reward071.png'),Buffer.from(shot.data,'base64'));
await click('.kid-reward [data-ex-action="next"]');await wait('exActive()&&exState.n===3');
await js('exFinish()');await click('.kid-reward [data-ex-action="repeat"]');await wait('exActive()&&exState.n===3');
await js('exFinish()');await click('.kid-reward [data-ex-action="back"]');await wait('view==="ex-map"');
await click('[data-ex-level="G016-L30"]');await js('exFinish()');await click('.kid-reward .ex-home');await wait('view==="catalog"');
await js('exScroll=0;catalog()');await click('[data-game="G01"]');await click('[aria-label="Jugar siguiente nivel"]');await click('[aria-label="¡Vamos!"]');await wait('view==="play"');
await js('(()=>{let n=level.goal;for(let i=0;i<n;i++)gain(180,300);return true})()');await wait('view==="complete"&&!!document.querySelector(".kid-reward")');let base=await verify();if(base.buttons.length!==4||base.buttons.some(b=>!b.hit))throw Error(JSON.stringify(base));
await click('.kid-reward .ex-home');await wait('view==="catalog"');
let all=await js('(()=>{let n=0;for(let g of EX_GAMES){exStart(g,1);exFinish();let p=document.querySelector(".kid-reward");if(!p||p.querySelectorAll(".kid-action").length!==4)throw Error(g.id);n++;}catalog();return n})()');
if(all!==90)throw Error("coverage");
await send('Emulation.setDeviceMetricsOverride',{width:320,height:568,deviceScaleFactor:1,mobile:true});
await js('exStart(EX_GAMES[5],2);exFinish()');let small=await verify();if(small.buttons.some(b=>!b.visible||!b.hit||b.h<48))throw Error(JSON.stringify(small));
console.log(JSON.stringify({newGamesRewardPaths:all,baseReward:base,smallScreen:small,representativeNavigation:true,finalLevelHome:true,errors}));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
