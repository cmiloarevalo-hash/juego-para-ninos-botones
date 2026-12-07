
'use strict';
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],from=Number(process.argv[4]||0),to=Number(process.argv[5]||8),port=9401,profile=path.join(root,'build','expansion070-test-'+Date.now());
const sleep=t=>new Promise(r=>setTimeout(r,t));
let browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
let ws,seq=0,pending=new Map(),errors=[];
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function shot(name){let r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(root,'build','v070-'+name+'.png'),Buffer.from(r.data,'base64'))}
async function run(){
 let pages;for(let i=0;i<70;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(150)}if(!pages?.length)throw Error('Chrome unreachable');
 ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
 await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
 await send('Page.navigate',{url});await sleep(1700);
 const init=await js('({view,original:games.length,originalLevels:levels.length,newGames:EX_GAMES.length,newLevels:EX_GAMES.reduce((a,g)=>a+g.levels.length,0),sections:document.querySelectorAll(".ex-section").length,tiles:document.querySelectorAll(".ex-catalog-tile").length,oldTiles:document.querySelectorAll("[data-game]").length,modeCount:Object.keys(EX_MODES).length,storage:STORE})');
 if(init.view!=='catalog'||init.original!==10||init.originalLevels!==300||init.newGames!==90||init.newLevels!==2700||init.sections!==10||init.tiles!==90||init.oldTiles!==10||init.modeCount!==50||init.storage!=='copitoBase070')throw Error('catalog '+JSON.stringify(init));
 console.log('CATALOG '+JSON.stringify(init));await shot('catalog');
 await js('prefs.sfx=false;prefs.voice=false;prefs.reducedMotion=true;save();window.originalExTimer=exTimer;exTimer=(fn,ms)=>originalExTimer(fn,Math.min(ms,10));exPlayAudio=()=>{}');
 await js('window.exTestStage='+function(stage){
 return (async()=>{
 const results=[],warnings=[],failures=[];
 const sleep=t=>new Promise(r=>setTimeout(r,t));
 function hit(e){let b=e.getBoundingClientRect();for(let y of [.5,.25,.75,.12,.88])for(let x of [.5,.25,.75,.12,.88]){let X=b.left+b.width*x,Y=b.top+b.height*y;if(X<0||Y<0||X>=innerWidth||Y>=innerHeight)continue;let t=document.elementFromPoint(X,Y);if(t===e||e.contains(t))return [X,Y]}return null}
 function touch(e,kind){if(!e)throw Error('missing control '+kind);e.scrollIntoView({block:'nearest',inline:'nearest'});let p=hit(e);if(!p){warnings.push({id:exId(exState?.g||EX_GAMES.find(g=>g.stage===stage),exState?.n||1),kind,cls:e.className?.baseVal||String(e.className),label:e.getAttribute('aria-label'),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height});p=[e.getBoundingClientRect().x+4,e.getBoundingClientRect().y+4]}
 let r=e.getBoundingClientRect();if(e.tagName==='BUTTON'&&kind!=='catalog'&&r.width<44||e.tagName==='BUTTON'&&kind!=='catalog'&&r.height<44)warnings.push({id:exState?exId(exState.g,exState.n):'',kind:'small-'+kind,width:r.width,height:r.height,label:e.getAttribute('aria-label')});
 e.click?e.click():e.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:p[0],clientY:p[1]}));return p;}
 function pointer(e,type,x,y){e.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:1,pointerType:'touch',clientX:x,clientY:y,buttons:type==='pointerup'?0:1}))}
 const selected=EX_GAMES.filter(g=>g.stage===stage);
 for(let g of selected)for(let n=1;n<=30;n++){
  try{
   if(n===1){if(view!=='catalog')catalog();let tile=document.querySelector('[data-ex-game="'+g.id+'"]');touch(tile,'catalog')}else exMap(g);
   if(view!=='ex-map'||document.querySelectorAll('[data-ex-level]').length!==30)throw Error('map');
   touch(document.querySelector('[data-ex-level="'+exId(g,n)+'"]'),'level');
   if(view!=='ex-play'||exState.g.id!==g.id||exState.n!==n)throw Error('start');
   let s=exState,tries=0;if(g.mode==='hold')s.l.seconds=.04;
   if(g.mode==='draw'||g.mode==='fill'){
    for(let t=0;t<40&&document.querySelector('.ex-art-status')?.textContent.includes('Abriendo');t++)await sleep(30);
    let colors=[...document.querySelectorAll('.ex-swatch')];touch(colors[2],'color');
    if(g.mode==='draw'){let c=document.querySelector('[data-ex-action=draw]');c.scrollIntoView({block:'nearest'});let r=c.getBoundingClientRect(),x=r.left+r.width*.3,y=r.top+r.height*.3;pointer(c,'pointerdown',x,y);pointer(c,'pointermove',x+r.width*.3,y+r.height*.2);pointer(c,'pointerup',x+r.width*.3,y+r.height*.2);if(c.getContext('2d').getImageData(Math.floor(c.width*.3),Math.floor(c.height*.3),1,1).data[3]===0)throw Error('drawing stroke missing')}
    else{let reg=document.querySelector('[data-fill="0"]');touch(reg,'region');if(reg.getAttribute('fill')!=='#f3d34c')throw Error('fill not applied')}
    touch(document.querySelector('[data-ex-action=save]'),'save');
    for(let t=0;t<50&&!exProgress.completed.includes(exId(g,n));t++)await sleep(30);
    let rec=await artLoad(exId(g,n));if(!rec?.thumb||!exProgress.completed.includes(exId(g,n)))throw Error('painting save');
    // Return to the map, reopen the same page, and compare its persisted appearance.
    exMap(g);touch(document.querySelector('[data-ex-level="'+exId(g,n)+'"]'),'reopen');
    for(let t=0;t<40&&document.querySelector('.ex-art-status')?.textContent.includes('Abriendo');t++)await sleep(30);
    if(g.mode==='draw'){let c=document.querySelector('[data-ex-action=draw]');if(c.getContext('2d').getImageData(Math.floor(c.width*.3),Math.floor(c.height*.3),1,1).data[3]===0)throw Error('painting restore')}
    else if(document.querySelector('[data-fill="0"]').getAttribute('fill')!=='#f3d34c')throw Error('color restore');
    results.push({id:exId(g,n),name:g.name,mode:g.mode,goal:1,result:'PASS',saved:true});catalog();continue;
   }
   while(!s.finished&&tries++<150){
    let action=s.body.querySelector('[data-ex-action="hold"]');
    if(action){action.scrollIntoView({block:'nearest'});let q=hit(action)||[action.getBoundingClientRect().left+10,action.getBoundingClientRect().top+10];let before=s.count;pointer(action,'pointerdown',...q);for(let k=0;k<60&&s.count===before&&!s.finished;k++)await sleep(45);pointer(action,'pointerup',...q);if(s.count===before&&!s.finished)throw Error('hold no progress');continue}
    let candidates=[...s.body.querySelectorAll('[data-correct="yes"]')].filter(e=>!e.disabled&&e.isConnected);
    let choice=candidates.find(e=>e.hasAttribute('data-ex-drop'))||candidates[0];
    if(!choice){if(g.mode==='signal'){await sleep(80);continue}throw Error('no usable choice, count='+s.count+' goal='+s.goal)}
    touch(choice,g.mode);
    if(exState!==s)throw Error('unexpected view change');
   }
   if(!s.finished||s.count!==s.goal||!exProgress.completed.includes(exId(g,n)))throw Error('incomplete: '+s.count+'/'+s.goal+' tries '+tries);
   if(!s.root.querySelector('.ex-reward [data-ex-action=next]'))throw Error('no completion navigation');
   results.push({id:exId(g,n),name:g.name,mode:g.mode,goal:s.goal,actions:tries,result:'PASS'});
   catalog();
  }catch(e){failures.push({id:exId(g,n),name:g.name,mode:g.mode,error:String(e.message||e),view,goal:exState?.goal,count:exState?.count});try{catalog()}catch(_){}}
 }
 return {results,warnings,failures};
 })();
 }.toString());
 let results=[],warnings=[],failures=[];
 for(let stage=from;stage<=to;stage++){
  let r=await js('exTestStage('+stage+')');results.push(...r.results);warnings.push(...r.warnings);failures.push(...r.failures);
  console.log('STAGE '+(stage+1)+': '+r.results.length+'/300 passed, '+r.warnings.length+' hit/size notes, '+r.failures.length+' failures');
  if(r.failures.length)console.log(JSON.stringify(r.failures));if(r.warnings.length)console.log(JSON.stringify(r.warnings.slice(0,12)));
  fs.writeFileSync(path.join(root,'build','v070-test-'+from+'-'+to+'.json'),JSON.stringify({init,results,warnings,failures,errors},null,2));
 }
 let completed=await js('exProgress.completed.length');await sleep(350);await send('Page.reload');await sleep(1400);let persisted=await js('exProgress.completed.length');
 if(completed!==persisted)failures.push({error:'Progress lost on reload',completed,persisted});
 let expected=(to-from+1)*300;if(completed!==results.length)failures.push({error:'Unexpected completed count',completed,passed:results.length});
 let out={init,results,warnings,failures,errors,total:expected,completed,persisted,method:'CDP mobile viewport 360x800; DOM click on game elements, hit-testing and target dimensions; shortened hold durations and signal timers; synthetic touch pointer drawing; no physical devices'};
 fs.writeFileSync(path.join(root,'build','v070-test-'+from+'-'+to+'.json'),JSON.stringify(out,null,2));console.log(JSON.stringify({total:expected,passed:results.length,completed,persisted,warnings:warnings.length,failures:failures.length,errors}));
 if(failures.length||errors.length||results.length!==expected)process.exitCode=1;
}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
