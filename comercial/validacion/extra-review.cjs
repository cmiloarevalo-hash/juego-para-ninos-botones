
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
await js('fsSuppressed=true;prefs.voice=false;prefs.sfx=false;prefs.reducedMotion=true;true');
await js('window.oldTimer080=exTimer;exTimer=(fn,ms)=>oldTimer080(fn,Math.min(ms,12));');
let from=Number(process.argv[4]||0),to=Number(process.argv[5]||43),ids=await js('EX_GAMES.filter(g=>R80[g.id]).map(g=>g.id).sort()'),out=[],failures=[];
for(let id of ids.slice(from,to+1))for(let n of [1,30]){
 try{
 let r=await js('(async()=>{let g=EX_GAMES.find(g=>g.id==='+JSON.stringify(id)+');exStart(g,'+n+');let s=exState,tries=0,notes=[],before=s.body.innerHTML,finish=s.body.querySelector("[data-ex-action=finish]");let wait=t=>new Promise(r=>setTimeout(r,t));let choose=()=>[...s.body.querySelectorAll("[data-correct=yes]")].filter(e=>!e.disabled&&e.isConnected&&e.getClientRects().length).find(e=>e.dataset.exAction!=="finish");function click(e){let r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,t=document.elementFromPoint(x,y);if(!t||!e.contains(t))notes.push({label:e.getAttribute("aria-label"),w:r.width,h:r.height,x,y,hit:t?.className});e.click()}  if(finish){for(let i=0;i<3;i++){let b=choose();if(b)click(b);await wait(25)}click(finish)}  else while(!s.finished&&tries++<250){if(s.r80Busy){await wait(20);continue}let b=choose();if(!b){await wait(20);continue}if(b.dataset.exAction==="hold"){let r=b.getBoundingClientRect();s.l.seconds=.06;b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,pointerId:1,clientX:r.x+r.width/2,clientY:r.y+r.height/2}));await wait(150);b.dispatchEvent(new PointerEvent("pointerup",{bubbles:true,pointerId:1}));}else click(b);await wait(15)}  for(let t=0;t<20&&!s.finished;t++)await wait(20);  return {id:exId(g,s.n),done:s.finished,goal:s.goal,count:s.count,tries,changed:s.body.innerHTML!==before,reward:!!s.root.querySelector(".kid-reward"),persist:exProgress.completed.includes(exId(g,s.n)),notes}})()');
 if(!r.done||!r.reward||!r.persist)throw Error(JSON.stringify(r));
 out.push(r);
 }catch(e){failures.push({id,n,error:String(e.message||e)});await js('catalog()')}
}
let report={count:out.length,failures,errors,out};fs.writeFileSync(path.join(root,'build','lenovo-extra.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({passed:out.length,notes:out.flatMap(x=>x.notes).slice(0,18),failures,errors}));if(failures.length)process.exitCode=1;
if(errors.length)throw Error(errors.join('; '));

}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
