const fs=require('fs'),path=require('path'),crypto=require('crypto');
const base='http://127.0.0.1:58945/',cdp='http://127.0.0.1:9241',root=path.resolve('qa/evidence/preescolar/en-port/assisted'),ids=process.argv.slice(2),sleep=t=>new Promise(r=>setTimeout(r,t)),q=JSON.stringify;
(async()=>{const tab=await(await fetch(cdp+'/json/new?'+encodeURIComponent(base),{method:'PUT'})).json(),ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let n=0,pend=new Map(),errs=[];ws.onmessage=({data})=>{let m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.id&&pend.has(m.id)){let [ok,no]=pend.get(m.id);pend.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}};const call=(method,params={})=>new Promise((ok,no)=>{let id=++n;pend.set(id,[ok,no]);ws.send(JSON.stringify({id,method,params}))});const ev=async expression=>{let r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
await call('Runtime.enable');await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await call('Page.navigate',{url:base+'?fullAssisted='+Date.now()});await sleep(600);
await ev(`fsSuppressed=true;prefs.voice=false;prefs.sfx=true;prefs.difficulty='normal';prefs.reducedMotion=true;const qaOriginalTimer=exTimer;exTimer=(fn,ms)=>qaOriginalTimer(fn,Math.max(8,ms*.035));`);
const candidates=()=>ev(`Array.from(exState.body.querySelectorAll('button')).map((e,i)=>({i,correct:e.dataset.correct,label:e.getAttribute('aria-label'),text:e.textContent,disabled:e.disabled,visible:!!e.getClientRects().length,action:e.dataset.exAction,cls:e.className})).filter(e=>e.visible&&!e.disabled)`);
const state=()=>ev('({count:exState.count,goal:exState.goal,finished:exState.finished,busy:!!exState.r80Busy,body:exState.body.innerHTML})');
async function click(i,hold=0){let p=await ev(`(()=>{let e=exState.body.querySelectorAll('button')[${i}];if(!e||e.disabled)return null;e.scrollIntoView({block:'center',inline:'center'});let r=e.getBoundingClientRect();for(let a of [.5,.35,.65,.2,.8])for(let b of [.5,.35,.65,.2,.8]){let x=r.x+r.width*a,y=r.y+r.height*b,h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return {x,y,label:e.getAttribute('aria-label')}}return null})()`);if(!p)throw Error('Not clickable '+i);await call('Input.dispatchMouseEvent',{type:'mousePressed',x:p.x,y:p.y,button:'left',buttons:1,clickCount:1});if(hold)await sleep(hold);await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:p.x,y:p.y,button:'left',buttons:0,clickCount:1});return p.label}
async function snap(dir,f){let x=await call('Page.captureScreenshot',{format:'jpeg',quality:83,captureBeyondViewport:false}),b=Buffer.from(x.data,'base64');fs.writeFileSync(path.join(dir,f+'.jpg'),b);return crypto.createHash('sha256').update(b).digest('hex')}
for(let id of ids){let dir=path.join(root,id),rows=[];fs.mkdirSync(dir,{recursive:true});let nums=(process.env.QA_LEVELS||Array.from({length:30},(_,j)=>j+1).join(',')).split(',').map(Number),f=path.join(dir,'retest.json');if(fs.existsSync(f))rows=JSON.parse(fs.readFileSync(f,'utf8')).filter(r=>!nums.includes(r.level));
for(let l of nums){let rec={id,level:l,steps:[],checks:[],method:'assisted real pointer; exTimer delays compressed; no direct completion; no bypass button'},begin=errs.length;try{
 await ev(`exStart(EX_GAMES.find(g=>g.id==='${id}'),${l})`);await sleep(12);let c=await ev('JSON.parse(JSON.stringify(exState.l))'),a=await state();rec.goal=a.goal;let name='L'+String(l).padStart(2,'0');rec.sha256=await snap(dir,name);
 if(id==='G079'){rec.status='OBSERVACION';rec.error='Voluntary relaxation needs separate protocol';}
 else{
 let stuck=0,iterations=0;while(!a.finished&&iterations++<100){if(a.busy){await sleep(45);a=await state();continue}
 let cs=await candidates(),b=cs.find(x=>x.correct==='yes'&&!['finish','free-exit'].includes(x.action)&&!(/I.m done|Finish|Free play|Help|Build Free/.test(x.label||'')));
 if(!b)throw Error('No eligible marked action; '+JSON.stringify(cs).slice(0,240));
 let label=await click(b.i,b.action==='hold'?Math.ceil((c.seconds||1)*1000)+150:0);rec.steps.push(label);
 await sleep(15);let next=await state();if(next.count===a.count&&next.body===a.body&&!next.busy&&!next.finished)stuck++;else stuck=0;
 if(stuck>=4)throw Error('No change after repeated action '+label);a=next;}
 if(!a.finished)throw Error('No finish within action budget');
 if(a.count!==a.goal)throw Error('Score mismatch');
 if(!await ev('exProgress.completed.includes(exId(exState.g,exState.n))'))throw Error('Completion not persisted');
 if(errs.length!==begin)throw Error(errs.slice(begin).join(';'));
 rec.status='CONFORME_ASISTIDO';rec.endCount=a.count;if([1,3,10,15,21,30].includes(l))await snap(dir,name+'-resuelto');
 }
 }catch(e){rec.status='OBSERVACION';rec.error=e.message;}rows.push(rec);rows.sort((a,b)=>a.level-b.level);fs.writeFileSync(path.join(dir,'retest.json'),JSON.stringify(rows,null,2));}
 console.log(JSON.stringify({id,n:rows.length,ok:rows.filter(x=>x.status==='CONFORME_ASISTIDO').length,actions:rows.reduce((n,x)=>n+x.steps.length,0),firstError:rows.find(x=>x.error)?.error}));
}
ws.close();await fetch(cdp+'/json/close/'+tab.id);
})().catch(e=>{console.error(e);process.exit(1)});
