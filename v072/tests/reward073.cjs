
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
let result=await js('(()=>{fsSuppressed=true;prefs.voice=true;prefs.sfx=false;let captured=[];const orig=guideSay;guideSay=(text,fallback)=>{captured.push(text)};let count=0;function check(){let card=document.querySelector(".kid-reward");if(!card||card.textContent.includes("Jesús")||card.querySelector(".ex-win-title").textContent!=="¡Muy bien!"||captured.at(-1)!=="¡Muy bien!")throw Error("reward "+count);card.querySelector(".kid-reward-listen").click();if(captured.at(-1)!=="¡Muy bien!")throw Error("replay");count++}for(let g of EX_GAMES){exStart(g,1);exFinish();check()}for(let g of games){let l=levels.find(x=>x.gameId===g.id&&x.number===1);game=g;level=l;complete();check()}guideSay=orig;catalog();if(!document.querySelector(".kid-motto").textContent.includes("Jesús me ama por siempre"))throw Error("catalog identity");return {count,spoken:captured.filter(t=>t==="¡Muy bien!").length}})()');
if(result.count!==100)throw Error(JSON.stringify(result));
await js('prefs.guideVoice="recorded";exStart(EX_GAMES[5],1);exFinish();true');
await wait('exAudio.src.includes("joy073.wav")&&exAudio.readyState>=2');
let audio=await js('({src:exAudio.src,duration:exAudio.duration,error:exAudio.error?.message||null})');if(audio.error||audio.duration>3)throw Error(JSON.stringify(audio));
let shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','reward073.png'),Buffer.from(shot.data,'base64'));
console.log(JSON.stringify({result,audio,errors}));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
