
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
await send('Runtime.enable');await send('Page.enable');await send('Page.bringToFront');await send('Page.navigate',{url});await wait('typeof fsEnter==="function"&&view==="catalog"&&document.querySelectorAll("[data-ex-game]").length===90');await js('prefs.voice=false;prefs.sfx=false');
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await js('fsSuppressed=true;prefs.voice=false;prefs.sfx=true;true');
let checked=[], shots=[];
async function capture(id){let a=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','v080-'+id+'.png'),Buffer.from(a.data,'base64'));shots.push(id)}
for(let id of ['G019','G061'])for(let n of [1,2]){
 await js('exStart(EX_GAMES.find(g=>g.id==="'+id+'"),'+n+')');await wait('!!document.querySelector(".r80-speaker")');
 if(await js('!!document.querySelector(".ex-audio-clue")||!!document.querySelector(".r80-right")'))throw Error('answer exposed');
 let order=await js('exState.l.answer.slice()');
 for(let i=0;i<order.length;i++){
  await click('.r80-speaker');await wait('exAudio.readyState>=2&&exAudio.currentTime>.04');
  let expected=await js('SO80[exState.l.items[exState.l.answer['+i+']]]');
  let media=await js('({src:exAudio.src,time:exAudio.currentTime,duration:exAudio.duration,paused:exAudio.paused,error:exAudio.error?.message||null})');
  if(!media.src.endsWith('/'+expected+'.wav')||media.error||media.duration<=0)throw Error(JSON.stringify(media));checked.push({id,n,expected,...media});
  if(i===0&&n===1)await capture(id);
  await click('.r80-row button[data-correct="yes"]');await sleep(750)
 }
 await wait('!!document.querySelector(".kid-reward")');
}
await js('exStart(EX_GAMES.find(g=>g.id==="G091"),1)');await capture('pipes-before');
for(let i=0;i<2;i++){await click('.r80-pipe-end[data-correct="yes"]:not(:disabled)');await click('.r80-pipe-end[data-correct="yes"]:not(:disabled)');if(i===0)await capture('pipes-flow')}
await wait('!!document.querySelector(".kid-reward")');
for(let id of ['G032','G034','G035','G036','G046','G047','G057','G060','G070','G087','G093','G098','G099']){await js('exStart(EX_GAMES.find(g=>g.id==="'+id+'"),1)');await capture(id)}
await js('game=games.find(g=>g.id==="G10");start(levels.find(l=>l.gameId==="G10"&&l.number===1));true');await click('.r80-base-create');await click('[aria-label="Construir columna 2"]');await click('[aria-label="Construir columna 2"]');await capture('creative-base');await click('.r80-base-finish');await wait('!!document.querySelector(".kid-reward")');
for(let id of ['G016','G073','G084']){
 await js('exStart(EX_GAMES.find(g=>g.id==="'+id+'"),1)');await sleep(500);
 await click('.r80-row button');await wait('artMemory.get(exId(exState.g,exState.n))?.items?.length===1');
 await js('exStart(EX_GAMES.find(g=>g.id==="'+id+'"),1)');await sleep(400);
 await click('.r80-row button');await wait('artMemory.get(exId(exState.g,exState.n))?.items?.length===2');
}
let out={audio:checked,shots,pipes:true,creativeBase:true,composeSave:true,errors};fs.writeFileSync(path.join(root,'build','interaction080.json'),JSON.stringify(out,null,2));console.log(JSON.stringify({clips:checked.length,unique:[...new Set(checked.map(x=>x.expected))],shots,pipes:true,creativeBase:true,composeSave:true,errors}));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
