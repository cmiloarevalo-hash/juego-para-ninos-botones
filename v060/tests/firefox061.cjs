
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],url=process.argv[3],port=9410,profile=path.join(root,'build','firefox061-'+Date.now());
fs.mkdirSync(profile,{recursive:true});
fs.writeFileSync(path.join(profile,'user.js'),'user_pref("browser.shell.checkDefaultBrowser", false);\nuser_pref("browser.aboutwelcome.enabled", false);\nuser_pref("browser.startup.homepage_override.mstone", "ignore");\n');
const browser=spawn('C:/Program Files/Mozilla Firefox/firefox.exe',['-no-remote','-profile',profile,'--remote-debugging-port',String(port),'--width','720','--height','900','about:blank'],{stdio:['ignore','pipe','pipe']});
let ws,seq=0,pending=new Map(),context,trace=[],errors=[];const sleep=t=>new Promise(r=>setTimeout(r,t));
browser.stderr.on('data',x=>{let s=x.toString().trim();if(s)trace.push(s)});
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('script.evaluate',{expression:'JSON.stringify(('+expression+'))',target:{context},awaitPromise:true});if(r.type==='exception')throw Error(JSON.stringify(r.exceptionDetails));return JSON.parse(r.result.value)}
async function wait(expr){for(let i=0;i<80;i++){try{if(await js(expr))return}catch(_){}await sleep(150)}throw Error('condition '+expr+' '+JSON.stringify(await js('({view,fs:!!document.fullscreenElement,pending:fsPending})')))}
async function click(sel){let q=await js('(()=>{let e=document.querySelector('+JSON.stringify(sel)+');if(!e)throw Error("missing");e.scrollIntoView({block:"nearest",inline:"nearest"});let r=e.getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}})()');
await send('input.performActions',{context,actions:[{type:'pointer',id:'mouse',parameters:{pointerType:'mouse'},actions:[{type:'pointerMove',x:q.x,y:q.y,duration:30,origin:'viewport'},{type:'pointerDown',button:0},{type:'pause',duration:60},{type:'pointerUp',button:0}]}]});await sleep(250)}
async function run(){
 for(let i=0;i<80;i++){try{ws=new WebSocket('ws://127.0.0.1:'+port+'/session');await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});break}catch(_){ws=null;await sleep(250)}}
 if(!ws)throw Error('Firefox BiDi unavailable: '+trace.join(' '));
 ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.type==='error'?p.reject(Error(m.error+': '+m.message)):p.resolve(m.result)}}else if(m.method==='log.entryAdded'&&m.params?.type==='javascript'&&m.params?.level==='error')errors.push(m.params.text)};
 let sess=await send('session.new',{capabilities:{alwaysMatch:{acceptInsecureCerts:false}}});let tree=await send('browsingContext.getTree',{});context=tree.contexts[0].context;
 await send('session.subscribe',{events:['log.entryAdded'],contexts:[context]});
 await send('browsingContext.navigate',{context,url,wait:'complete'});await send('browsingContext.activate',{context});await sleep(500);await wait('typeof fsEnter==="function"&&view==="catalog"&&document.querySelectorAll("[data-ex-game]").length===90');await js('(prefs.voice=false,prefs.sfx=false,true)');
 await js('(()=>{window.fsTrace=[];let old=fsEnter;fsEnter=function(){fsTrace.push({click:fsClick,activation:navigator.userActivation?.isActive,enabled:document.fullscreenEnabled,focus:document.hasFocus(),standalone:fsStandalone()});return old()};let req=document.documentElement.requestFullscreen;document.documentElement.requestFullscreen=function(...args){fsTrace.push({request:true});let p=req.apply(this,args);p.then(()=>fsTrace.push({resolved:true}),e=>fsTrace.push({denied:e.message}));return p};document.addEventListener("fullscreenerror",()=>fsTrace.push({error:true}));return true})()');
const activate=spawn('powershell.exe',['-NoProfile','-Command',"(Get-Process firefox | Where-Object MainWindowHandle -ne 0 | Sort-Object StartTime -Descending | Select-Object -First 1) | ForEach-Object { (New-Object -ComObject WScript.Shell).AppActivate($_.Id) }"],{stdio:'ignore'});await new Promise(r=>activate.on('exit',r));await send('browsingContext.activate',{context});await sleep(400);
console.log('FOCUS '+JSON.stringify(await js('({focus:document.hasFocus(),visibility:document.visibilityState})')));
await click('[data-ex-game="G011"]');await click('[data-ex-level="G011-L01"]');await sleep(700);console.log('TRACE '+JSON.stringify(await js('fsTrace')));await wait('view==="ex-play"&&!fsPending');const newNative=await js('!!document.fullscreenElement');const newTrace=await js('fsTrace.slice()');if(!newTrace.some(x=>x.request&&x.request===true))throw Error('no native request');
 let screenshot=await send('browsingContext.captureScreenshot',{context,origin:'viewport'});fs.writeFileSync(path.join(root,'build','firefox-fullscreen061.png'),Buffer.from(screenshot.data,'base64'));
 await click('.ex-nav .ex-pause');await click('[data-ex-action="resume"]');await wait('exActive()');
 await click('.ex-nav .ex-home');await wait('view==="catalog"&&!document.fullscreenElement');
 await js('(exScroll=0,catalog(),true)');await click('[data-game="G01"]');await click('[aria-label="Jugar siguiente nivel"]');await click('[aria-label="¡Vamos!"]');await wait('view==="play"&&!fsPending');const originalNative=await js('!!document.fullscreenElement');const allTrace=await js('fsTrace');if(allTrace.filter(x=>x.request).length<2)throw Error('no original fullscreen request');
 await click('[aria-label="Menú principal: elegir otro juego"]');await wait('view==="catalog"&&!document.fullscreenElement');
 if(errors.length)throw Error(errors.join('; '));
 console.log(JSON.stringify({browser:sess.capabilities.browserName,version:sess.capabilities.browserVersion,engine:'Gecko',nativeFullscreen:newNative&&originalNative,newGame:true,originalGame:true,newNative,originalNative,trace:allTrace,fallback:!newNative||!originalNative,pauseResume:true,exitOnCatalog:true,errors}));
}
run().catch(e=>{console.error(e.stack||e);console.error(trace.slice(-6).join('\n'));process.exitCode=1}).finally(async()=>{try{if(ws&&ws.readyState===1){await send('session.end',{});ws.close()}}catch(_){}browser.kill()});
