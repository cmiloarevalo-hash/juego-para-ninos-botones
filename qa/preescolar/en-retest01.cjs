// Browser-driven regression of six redesigned games. No direct input-handler calls.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const base=process.env.QA_ORIGIN||'http://127.0.0.1:58945/',cdp=process.env.QA_CDP||'http://127.0.0.1:9241',root=path.resolve(process.env.QA_REWORK||'qa/evidence/preescolar/en-port/rework01');
const ids=process.argv.slice(2);if(!ids.length)throw Error('Specify game ids');
const sleep=t=>new Promise(r=>setTimeout(r,t)),q=JSON.stringify;
(async()=>{const tab=await(await fetch(cdp+'/json/new?'+encodeURIComponent(base),{method:'PUT'})).json(),ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let n=0,pend=new Map(),errs=[];ws.onmessage=({data})=>{let m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.id&&pend.has(m.id)){let [ok,no]=pend.get(m.id);pend.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}};const call=(method,params={})=>new Promise((ok,no)=>{let id=++n;pend.set(id,[ok,no]);ws.send(JSON.stringify({id,method,params}))});const ev=async expression=>{let r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
await call('Runtime.enable');await call('Page.enable');await call('Network.enable');await call('Network.setCacheDisabled',{cacheDisabled:true});await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await call('Page.navigate',{url:base+'?rework='+Date.now()});await sleep(600);
await ev(`fsSuppressed=true;prefs.voice=false;prefs.sfx=true;prefs.difficulty='normal';prefs.guideVoice='recorded';prefs.reducedMotion=true;const qaPortTimer=exTimer;exTimer=(fn,ms)=>qaPortTimer(fn,Math.max(20,ms*.08));window.__qaAudioLog=[];const qaOldPlay=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(...a){let x={src:this.src};window.__qaAudioLog.push(x);this.addEventListener('playing',()=>x.playing=true,{once:true});return qaOldPlay.apply(this,a)};window.__qaNoteLog=[];const qaOldParam=AudioParam.prototype.setValueAtTime;AudioParam.prototype.setValueAtTime=function(v,t){if(v>50)window.__qaNoteLog.push(v);return qaOldParam.call(this,v,t)};`);
async function click(sel,i=0){let p=await ev(`(()=>{let e=[...document.querySelectorAll(${q(sel)})].filter(e=>!e.disabled&&e.getClientRects().length)[${i}];if(!e)return null;e.scrollIntoView({block:'center',inline:'center'});let r=e.getBoundingClientRect();for(let a of [.5,.35,.65,.2,.8])for(let b of [.5,.35,.65,.2,.8]){let x=r.x+r.width*a,y=r.y+r.height*b,h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return {x,y,label:e.getAttribute('aria-label')}}return null})()`);if(!p)throw Error('Not clickable '+sel+' '+i);await call('Input.dispatchMouseEvent',{type:'mousePressed',x:p.x,y:p.y,button:'left',buttons:1,clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:p.x,y:p.y,button:'left',buttons:0,clickCount:1});await sleep(12);return p.label}
const count=()=>ev('exState.count'),completed=()=>ev('exProgress.completed.includes(exId(exState.g,exState.n))'),won=()=>ev('!!document.querySelector(".kid-reward")'),start=(id,l)=>ev(`exStart(EX_GAMES.find(g=>g.id==='${id}'),${l})`),assert=(v,m)=>{if(!v)throw Error(m)};
async function snap(dir,f){let x=await call('Page.captureScreenshot',{format:'jpeg',quality:83,captureBeyondViewport:false}),b=Buffer.from(x.data,'base64');fs.writeFileSync(path.join(dir,f+'.jpg'),b);return crypto.createHash('sha256').update(b).digest('hex')}
for(let id of ids){let dir=path.join(root,id),rows=[];fs.mkdirSync(dir,{recursive:true});
for(let l=1;l<=30;l++){let rec={id,level:l,steps:[],checks:[],method:'English real-pointer directed retest; exTimer delays compressed to 8 percent, no direct completion'},begin=errs.length;try{
 await start(id,l);await sleep(25);rec.config=await ev('JSON.parse(JSON.stringify(exState.l))');rec.goal=await ev('exState.goal');rec.previousCompletion=await completed();
 const name='L'+String(l).padStart(2,'0');rec.sha256=await snap(dir,name);
 assert(!(await won()),'Premature reward');assert(await count()===0,'Nonzero initial score');assert(await ev('!document.querySelector("[data-ex-action=finish]")'),'Guided bypass exists');
 if(!['G020','G021','G082'].includes(id)){
  const config=rec.config,sequence=config.pattern?config.pattern.map(i=>config.items[i]):config.model;
  const selector=id==='G013'||id==='G014'?'.r80-key':'.r80-choice';
  let wrong=config.items.find(x=>x!==sequence[0]),label=x=>'[aria-label='+q((id==='G013'||id==='G014'||id==='G015'?'Play ':'Add ')+x)+']';
  rec.steps.push(await click(selector+label(wrong)));assert(await count()===0,'Wrong action increments score');rec.checks.push('wrong stays zero');
  if([1,15,30].includes(l)){
    const pre=await completed();rec.steps.push(await click('.qa-free'));await sleep(100);rec.steps.push(await click(selector));assert(!(await won()),'Free mode reward');rec.steps.push(await click('[data-ex-action="free-exit"]'));assert(await ev('view==="ex-map"'),'Free exit did not return to map');assert(await ev(`exProgress.completed.includes(exId(EX_GAMES.find(g=>g.id==='${id}'),${l}))`)===pre,'Free exploration credited level');rec.checks.push('free mode does not credit completion');await start(id,l);await sleep(60)
  }
  await ev('window.__qaAudioLog=[];window.__qaNoteLog=[]');
  for(let j=0;j<sequence.length;j++){rec.steps.push(await click(selector+label(sequence[j])));assert(await count()===j+1,'Incorrect score after correct action '+j+' actual '+await count()+' errors '+errs.slice(begin).join(';'));if(j+1<sequence.length)assert(!(await won()),'Reward before sequence complete');if(id==='G014'||id==='G013')await sleep(35)}
  rec.audio=await ev('window.__qaAudioLog');rec.notes=await ev('window.__qaNoteLog');
  if(id==='G014'){let expected=sequence.map(x=>({'🥁':'drum','🌧️':'rain','🪇':'shaker'}[x]));assert(rec.audio.length===expected.length&&rec.audio.every((x,j)=>x.src.endsWith('/'+expected[j]+'.wav')),'Incorrect sound mapping')}
  if(id==='G013'){assert(sequence.every(x=>rec.notes.includes(config.notes[config.items.indexOf(x)])),'Missing note frequency')}
  if(id==='G018'&&sequence.includes('👃')){assert(await ev('Array.from(exState.body.querySelectorAll("svg text")).some(x=>x.textContent==="👃"&&x.getAttribute("x")==="160"&&x.getAttribute("y")==="109")'),'Nose position incorrect')}
 }else{
  for(let j=0;j<rec.config.patches;j++){rec.steps.push(await click('.r80-reveal'));assert(await count()===j+1,'Reveal did not increment');}
  if(rec.config.find){let target=rec.config.targets[0],wrong=rec.config.items.find(x=>x!==target);rec.steps.push(await click('[aria-label='+q('Found '+wrong)+']'));assert(await count()===rec.config.patches,'Wrong discovered target scored');for(let j=0;j<rec.config.targets.length;j++){rec.steps.push(await click('[aria-label='+q('Found '+rec.config.targets[j])+']'));assert(await count()===rec.config.patches+j+1,'Correct target not scored')}}
 }
 if([1,3,10,15,21,30].includes(l))await snap(dir,name+'-resuelto');
 await sleep(110);assert(await won(),'Reward absent after real completion');assert(await completed(),'Level not persisted');rec.checks.push('full challenge completed by real clicks');
 if([1,10,15,29].includes(l)){rec.steps.push(await click('[data-ex-action="next"]'));assert(await ev('exState.n')===l+1,'Next level mismatch');rec.checks.push('next navigation verified')}
 if(errs.length!==begin)throw Error(errs.slice(begin).join(';'));rec.status='CONFORME';
 }catch(e){rec.status='OBSERVACION';rec.error=e.message;console.log(id+' L'+l+' '+e.message)}rows.push(rec);fs.writeFileSync(path.join(dir,'retest.json'),JSON.stringify(rows,null,2));}
console.log(JSON.stringify({id,levels:rows.length,conforme:rows.filter(x=>x.status==='CONFORME').length,actions:rows.reduce((n,r)=>n+r.steps.length,0),errors:rows.filter(x=>x.error).map(x=>[x.level,x.error])}));
}
ws.close();await fetch(cdp+'/json/close/'+tab.id);
})().catch(e=>{console.error(e);process.exit(1)});
