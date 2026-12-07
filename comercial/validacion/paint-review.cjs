
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],port=9407,profile=path.join(root,'build','fullscreen062-'+Date.now());
fs.mkdirSync(path.join(root,'build'),{recursive:true});
const browser=spawn(process.env.COPITO_BROWSER,['--headless=new','--disable-gpu','--no-sandbox','--window-size=700,900','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0,pending=new Map(),errors=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function wait(expr){for(let i=0;i<40;i++){if(await js(expr))return;await sleep(125)}throw Error('condition: '+expr+' state '+JSON.stringify(await js('({view,fs:!!document.fullscreenElement,pending:fsPending,suppressed:fsSuppressed,click:fsClick,enabled:document.fullscreenEnabled})')))}
async function click(sel){let q=await js('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');if(!e)throw Error("missing");e.scrollIntoView({block:"nearest"});let r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()');await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',x:q.x,y:q.y,clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',x:q.x,y:q.y,clickCount:1});await sleep(180)}
async function openExtra(){await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L01"]');await wait('view==="ex-play"')}
async function run(){let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(200)}if(!pages?.length)throw Error('Chrome unavailable');ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
await send('Runtime.enable');await send('Page.enable');await send('Page.bringToFront');await send('Page.navigate',{url});await wait('typeof fsEnter==="function"&&view==="catalog"&&document.querySelectorAll("[data-ex-game]").length===10');await js('prefs.voice=false;prefs.sfx=false');
await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await js('fsSuppressed=true;prefs.voice=false;prefs.sfx=false;true');
await js('exStart(EX_GAMES[1],1)');await wait('!document.querySelector(".art-finish").disabled');
let geometry=await js('(()=>{let p=document.querySelector(".art-finish"),r=p.getBoundingClientRect(),paper=document.querySelector(".ex-paper").getBoundingClientRect(),pal=document.querySelector(".ex-palette").getBoundingClientRect();return {button:r.toJSON(),paper:paper.toJSON(),palette:pal.toJSON(),h:innerHeight,hit:p.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}})()');
if(!geometry.hit||geometry.button.bottom>geometry.h||geometry.button.height<48||geometry.paper.height<170)throw Error(JSON.stringify(geometry));
let snap=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','paint072-before.png'),Buffer.from(snap.data,'base64'));
let results=[];
for(let n of [1,30]){
 await js('exStart(EX_GAMES[1],'+n+')');await wait('!document.querySelector(".art-finish").disabled');
 let result=await js('(async()=>{let s=exState,svg=s.body.querySelector("svg"),ids=s.artRequired;let missing=[];for(let id of ids){let el=svg.querySelector("[data-fill=\\""+id+"\\"]"),r=el.getBoundingClientRect(),hit=null;for(let y=Math.max(0,r.top+1);y<Math.min(innerHeight,r.bottom);y+=3){for(let x=Math.max(0,r.left+1);x<Math.min(innerWidth,r.right);x+=3){if(document.elementFromPoint(x,y)===el){hit=[x,y];break}}if(hit)break}if(!hit)missing.push(id);else el.dispatchEvent(new MouseEvent("click",{bubbles:true,clientX:hit[0],clientY:hit[1]}))}return {page:s.n,required:ids.length,missing,count:s.count,goal:s.goal}})()');
 if(!result.required||result.missing.length||result.count!==result.goal)throw Error(JSON.stringify(result));
 await wait('!!document.querySelector(".kid-reward")');
 if(n===1){let shot=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','paint072-finished.png'),Buffer.from(shot.data,'base64'))}
 let saved=await js('artLoad(exId(exState.g,exState.n)).then(r=>({colors:Object.keys(r.colors).length,done:exProgress.completed.includes(r.id)}))');if(!saved.done||saved.colors<result.required)throw Error('save '+JSON.stringify(saved));
 results.push({...result,auto:true,saved});
}
await js('exStart(EX_GAMES[1],1)');await wait('!document.querySelector(".art-finish").disabled');await sleep(1000);if(await js('!!document.querySelector(".kid-reward")'))throw Error("reopen auto");
await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');await click('.kid-reward [data-ex-action="repeat"]');await wait('exActive()&&!document.querySelector(".art-finish").disabled');await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');await click('.kid-reward [data-ex-action="next"]');await wait('exActive()&&exState.n===2');
for(let n of [1,30]){
 await js('exStart(EX_GAMES[0],'+n+')');await wait('!document.querySelector(".art-finish").disabled');
 await js('(()=>{let c=document.querySelector(".ex-draw-canvas"),r=c.getBoundingClientRect();let x=r.x+r.width*.5,y=r.y+r.height*.5;for(let [type,dx] of [["pointerdown",0],["pointermove",20],["pointerup",20]])c.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:1,clientX:x+dx,clientY:y}));return true})()');
 await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');let saved=await js('artLoad(exId(exState.g,exState.n)).then(r=>({image:!!r.image,done:exProgress.completed.includes(r.id)}))');if(!saved.image||!saved.done)throw Error('draw '+n);results.push({draw:n,...saved});
}
await send('Emulation.setDeviceMetricsOverride',{width:320,height:568,deviceScaleFactor:1,mobile:true});await js('exStart(EX_GAMES[1],1)');await wait('!document.querySelector(".art-finish").disabled');let small=await js('(()=>{let b=document.querySelector(".art-finish"),r=b.getBoundingClientRect(),p=document.querySelector(".ex-paper").getBoundingClientRect();return {bottom:r.bottom,height:r.height,viewport:innerHeight,paper:p.height,hit:b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}})()');if(!small.hit||small.bottom>small.viewport||small.height<48||small.paper<80)throw Error('small '+JSON.stringify(small));
await click('.art-finish');await wait('!!document.querySelector(".kid-reward")');
await send('Page.reload');await sleep(1200);await wait('typeof view!=="undefined"&&view==="catalog"&&exProgress.completed.includes("G011-L30")&&exProgress.completed.includes("G012-L30")');let restored=await js('artLoad("G012-L01").then(r=>Object.keys(r.colors).length)');if(restored<10)throw Error('restore');
fs.writeFileSync(path.join(root,'build','lenovo-paint.json'),JSON.stringify({results,small,geometry,restored,errors},null,2));console.log(JSON.stringify({fill:2,draw:2,small,restored,errors}));
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
