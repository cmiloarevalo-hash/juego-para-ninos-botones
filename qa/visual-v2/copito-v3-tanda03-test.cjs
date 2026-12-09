const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto');
const t=process.env.TEMP,cdp='http://127.0.0.1:9241',sleep=n=>new Promise(r=>setTimeout(r,n)),lang=process.argv[2]||'es',subset=process.argv[3]||'all',root=path.join(t,'copito-preschool-v3-runtime',lang),dest=path.join(t,'copito-visual-v2-proposal/qa/visual-v2/tanda03-evidencias');fs.mkdirSync(dest,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css','.png':'image/png','.wav':'audio/wav','.svg':'image/svg+xml'};
(async()=>{const srv=http.createServer((req,res)=>{let u=new URL(req.url,'http://x').pathname,p=path.resolve(root,'.'+(u==='/'?'/index.html':u));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(p).pipe(res)});
await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));let url='http://127.0.0.1:'+srv.address().port+'/',tab=await(await fetch(cdp+'/json/new?'+encodeURIComponent(url),{method:'PUT'})).json(),ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});let n=0,pend=new Map(),errors=[],httpErrors=[],loaded=new Set();ws.onmessage=({data})=>{let m=JSON.parse(data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Network.responseReceived'&&m.params.response.url.includes('/art/visual-v2/')){if(m.params.response.status!==200)httpErrors.push(m.params.response.url);else loaded.add(m.params.response.url.split('/').pop())}if(m.id&&pend.has(m.id)){let [ok,no]=pend.get(m.id);pend.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}};
const call=(method,params={})=>new Promise((ok,no)=>{let id=++n;pend.set(id,[ok,no]);ws.send(JSON.stringify({id,method,params}))}),ev=async(expression,userGesture=false)=>{let r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};const check=(a,m)=>{if(!a)throw Error(m)};
try{await call('Runtime.enable');await call('Page.enable');await call('Network.enable');await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await call('Page.navigate',{url});await sleep(550);await ev("fsSuppressed=true;prefs.voice=false;prefs.sfx=false;prefs.reducedMotion=true;window.__audioStarts=[];for(const C of [OscillatorNode,AudioBufferSourceNode]){const start=C.prototype.start;C.prototype.start=function(when,...a){__audioStarts.push({type:this.constructor.name,when,frequency:this.frequency?.value??null});return start.call(this,when,...a)}}");
async function pos(sel,idx=0){return ev(`(()=>{let e=[...document.querySelectorAll(${JSON.stringify(sel)})].filter(x=>!x.disabled&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden')[${idx}];if(!e)return null;e.scrollIntoView({block:'nearest'});let r=e.getBoundingClientRect();for(let a of [.5,.35,.65,.15,.85,.05,.95])for(let b of [.5,.35,.65,.15,.85,.05,.95]){let x=r.x+r.width*a,y=r.y+r.height*b,h=document.elementFromPoint(x,y);if(h&&(e===h||e.contains(h)))return {x,y}}return null})()`)}
async function click(sel,idx=0){let p=await pos(sel,idx);if(!p)throw Error('Missing/occluded '+sel+' '+idx);await call('Input.dispatchMouseEvent',{type:'mousePressed',...p,button:'left',buttons:1,clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',...p,button:'left',buttons:0,clickCount:1});await sleep(35)}
async function shot(id,l,stage,top=false){if(top)await ev("document.querySelector('.ex-root')?.scrollTo(0,0);document.querySelector('.ex-board')?.scrollTo(0,0)");await sleep(60);let a=await call('Page.captureScreenshot',{format:'jpeg',quality:86,captureBeyondViewport:false});let b=Buffer.from(a.data,'base64'),f=lang+'-'+id+'-L'+l+'-'+stage+'.jpg';fs.writeFileSync(path.join(dest,f),b);return {file:f,sha256:crypto.createHash('sha256').update(b).digest('hex')}}
async function waitFor(expression,ms=4500){let t=Date.now();while(Date.now()-t<ms){if(await ev(expression))return Date.now()-t;await sleep(75)}throw Error('timeout '+expression)}
const start=async(id,l)=>{await ev(`exStart(EX_GAMES.find(g=>g.id==='${id}'),${l});`,true);await sleep(100)};
async function hold(id,l,rec){
 await waitFor("exState.finished",1800);check(await ev("exState.root.dataset.resultHold==='true'&&!document.querySelector('.kid-reward')"),'no final hold '+id);rec.result=await shot(id,l,'result-hold',true);
 await sleep(900);check(await ev("!document.querySelector('.kid-reward')"),'early reward '+id);
 let delay=await waitFor("!!document.querySelector('.kid-reward')",2500);rec.reward=await shot(id,l,'reward');rec.holdWaitAfter900=delay;
 check(await ev("!!document.querySelector('.kid-reward [data-ex-action=next]')"),'next missing '+id);
}
const ids=['G011','G012','G013','G014','G015','G016','G017','G018','G019','G020','G031','G100'];
let records=[],configs=[],musics=['G013','G014','G100'];
const selected=subset==='care'?['G031']:subset==='necklace'?['G015']:subset==='music'?musics:subset==='nonmusic'?ids.filter(x=>!musics.includes(x)):ids;
for(const id of selected){
 for(const l of [1,2,11,21,30]){
  await start(id,l);
  let info=await ev("(()=>{let r=exState.root,p=r.querySelector('.qa-model'),m=p&&!p.hidden?p.querySelector('.qa-model-item .ex-icon'):null,rect=m?.getBoundingClientRect();return {name:exState.g.name,goal:exState.goal,modelW:rect?.width??null,modelFont:m?getComputedStyle(m).fontSize:null,viewport:innerHeight,bodyScroll:exState.body.scrollHeight,assets:r.querySelectorAll('[data-v2-sprite],svg image').length}})()");
  check(info.goal>=1,'goal '+id+' '+l);configs.push({id,l,...info});
  if(l===1||l===30)await shot(id,l,'initial',true)
 }
 await start(id,1);let cfg=await ev('JSON.parse(JSON.stringify(exState.l))'),goal=await ev('exState.goal'),rec={id,l:1,goal,checks:[],initial:await shot(id,1,'play-initial',true)};
 const count=()=>ev('exState.count');
 if(musics.includes(id)){
  await ev("prefs.sfx=true;__audioStarts=[]");
  await click('[data-ex-action=music-preview]');
  await waitFor("!!document.querySelector('.v3-key-playing')",2000);
  rec.preview=await shot(id,1,'preview',true);
  check(await count()===0,'preview scored');check(await ev("[...document.querySelectorAll('.v3-note-key')].every(b=>b.disabled)"),'keys during preview');
  await waitFor("!exState.r80Busy",6500);
  let data=await ev("({state:ac?.state,starts:__audioStarts,keys:[...document.querySelectorAll('.v3-key-name')].map(x=>x.textContent)})");
  let beats=[...new Set(data.starts.map(x=>Math.round(x.when*1000)))];let intervals=beats.slice(1).map((x,i)=>x-beats[i]);
  check(data.state==='running'&&beats.length===cfg.pattern.length,'audio scheduled '+id+' '+JSON.stringify(data));
  check(intervals.every(x=>Math.abs(x-(id==='G014'?780:540))<=2),'beat timing '+id);
  rec.audio={context:data.state,scheduledBeats:beats.length,intervals,noteNames:data.keys,oscillators:data.starts.length};rec.checks.push('model no score, scheduled audio and illuminated keys');
  let wrong=(cfg.pattern[0]+1)%cfg.items.length;await click('.v3-note-key',wrong);check(await count()===0,'wrong note scored');
  for(let i=0;i<goal;i++){await click('.v3-note-key',cfg.pattern[i]);await waitFor('exState.count==='+(i+1),1000)}
  await hold(id,1,rec);
  await start(id,1);await click('.qa-free');check(await ev("exState.qaFree&&document.querySelector('[data-ex-action=finish]')"),'free missing');
  for(let i=0;i<goal+4;i++)await click('.v3-note-key',i%cfg.items.length);
  await sleep(550);check(await ev("!exState.finished&&exState.count===0&&!document.querySelector('.kid-reward')"),'free finished unexpectedly');
  rec.free=await shot(id,1,'free-beyond-goal',true);await click('[data-ex-action=finish]');await waitFor('exState.finished',1500);check(await ev("!document.querySelector('.kid-reward')"),'free early celebration');await waitFor("!!document.querySelector('.kid-reward [data-ex-action=next]')",3500);rec.checks.push('free beyond goal, explicit Done, next available');await ev('prefs.sfx=false')
 }else if(id==='G011'||id==='G012'){
  await waitFor("!!document.querySelector('[data-ex-action=finish]:not(:disabled)')",2500);
  if(id==='G011'){let p=await pos('.ex-draw-canvas');check(!!p,'canvas unavailable');await call('Input.dispatchMouseEvent',{type:'mousePressed',...p,button:'left',buttons:1,clickCount:1});await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:p.x+45,y:p.y+35,button:'left',buttons:1});await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:p.x+45,y:p.y+35,button:'left',buttons:0,clickCount:1})}
  else {let n=await ev("document.querySelectorAll('[data-fill]').length"),painted=0,occluded=[];for(let i=0;i<n;i++){try{await click('[data-fill]',i);painted++}catch(e){occluded.push(i)}}rec.fill={regions:n,tapped:painted,occluded};check(painted>0,'no region painted');await sleep(1200);check(await ev('!exState.finished'),'automatic coloring finish');rec.checks.push('coloring stays open')}
  rec.free=await shot(id,1,'creation',true);await click('[data-ex-action=finish]');await hold(id,1,rec);
 }else if(['G015','G016','G018','G031'].includes(id)){
  await click('.v3-model-help');check(await ev("exState.count===0&&!!document.querySelector('.v3-choice-cue')"),'hint missing or scored '+id);rec.hint=await shot(id,1,'hint',true);
  let wrong=await ev("Array.from(document.querySelectorAll('.r80-row .r80-choice')).findIndex(b=>b.dataset.correct==='no')");if(wrong>=0){await click('.r80-row .r80-choice',wrong);check(await count()===0,'wrong scored '+id)}
  for(let i=0;i<goal;i++){await click('button.r80-choice[data-correct=yes]');check(await count()===i+1,'choice count '+id)}
  await hold(id,1,rec);
  {await start(id,1);await click('.qa-free');await sleep(300);for(let i=0;i<goal+2;i++)await click('.r80-row .r80-choice',i%cfg.items.length);check(await ev('!exState.finished'),'free creation finished');await click('[data-ex-action=finish]');await waitFor('exState.finished');await waitFor("!!document.querySelector('.kid-reward [data-ex-action=next]')");rec.checks.push('free creation Done')}
 }else if(id==='G017'){
  for(let i=0;i<goal;i++){await click('button.r80-choice[data-correct=yes]');check(await count()===i+1,'story count')}
  await hold(id,1,rec)
 }else if(id==='G019'){
  for(let i=0;i<goal;i++){await click('.r80-speaker');await click('.r80-row .r80-choice',cfg.answer[i]);check(await count()===i+1,'animal sound count');await sleep(690)}
  await hold(id,1,rec)
 }else if(id==='G020'){
  for(let i=0;i<cfg.patches;i++){await click('.r80-reveal:not(.r80-uncovered)');check(await count()===i+1,'reveal count')}
  for(let i=0;i<cfg.find;i++){await click('.r80-reveal[data-correct=yes]');check(await count()===cfg.patches+i+1,'find count')}
  await hold(id,1,rec)
 }
 records.push(rec);console.log(JSON.stringify({lang,id,goal,checks:rec.checks,audio:rec.audio,fill:rec.fill}));
 fs.writeFileSync(path.join(dest,lang+'-'+subset+'-results.json'),JSON.stringify({lang,subset,configs,records,loaded:[...loaded],errors,httpErrors},null,2))
}
check(errors.length===0,JSON.stringify(errors));check(httpErrors.length===0,JSON.stringify(httpErrors));console.log(JSON.stringify({lang,subset,configs:configs.length,completed:records.length,loaded:[...loaded],errors,httpErrors}));
}finally{ws.close();await fetch(cdp+'/json/close/'+tab.id);srv.close()}
})().catch(e=>{console.error(e);process.exit(1)})