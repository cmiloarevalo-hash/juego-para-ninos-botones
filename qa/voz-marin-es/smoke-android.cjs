const assert=require("node:assert/strict"); const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const list=await fetch("http://127.0.0.1:9275/json/list").then(r=>r.json());
 const page=list.find(x=>x.type==="page"); assert(page);
 const ws=new WebSocket(page.webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.addEventListener("open",r,{once:true});ws.addEventListener("error",j,{once:true})});
 let id=0;
 async function evaluate(expression){
   const result=await new Promise((resolve,reject)=>{
     const req=++id;const timeout=setTimeout(()=>{ws.removeEventListener("message",cb);reject(new Error(expression+" timeout"))},3500);
     function cb(e){const d=JSON.parse(e.data);if(d.id!==req)return; clearTimeout(timeout);ws.removeEventListener("message",cb);resolve(d)}
     ws.addEventListener("message",cb);
     ws.send(JSON.stringify({id:req,method:"Runtime.evaluate",params:{expression,returnByValue:true,userGesture:true}}));
   });
   if(result.error||result.result?.exceptionDetails)throw new Error(JSON.stringify(result));
   return result.result?.result?.value;
 }
 try{
 const app=await evaluate('({path:location.href, title:document.title, ready:document.readyState, ui:document.body?.innerText?.slice(0,250), expansion:typeof EX_GAMES, base:typeof games})');
 console.log(JSON.stringify({app})); assert.equal(app.expansion,"object");
 const total=await evaluate('EX_GAMES.length+games.length');assert.equal(total,100);
 await evaluate('prefs.voice=true;prefs.guideVoice="auto";[...document.querySelectorAll("button")].find(b=>b.textContent.includes("Prueba de voz IA")).click()');
 await delay(1400);
 const welcome=await evaluate('({src:speech.currentSrc,t:speech.currentTime,playing:!speech.paused,ready:speech.readyState,err:speech.error?.message,dur:speech.duration})'); console.log(JSON.stringify({welcome}));assert.match(welcome.src,/\/audio\/es\/welcome\.wav$/);assert(welcome.t>0&&welcome.playing);
 await evaluate('exMap(EX_GAMES.find(g=>g.id==="G069"));document.querySelector(".ex-nav .ex-listen").click()');
 await delay(1400);
 const map=await evaluate('({src:exAudio.currentSrc,t:exAudio.currentTime,playing:!exAudio.paused,ready:exAudio.readyState,err:exAudio.error?.message,dur:exAudio.duration})');console.log(JSON.stringify({map}));assert.match(map.src,/\/audio\/guide\/r80-G069\.wav$/);assert(map.t>0&&map.playing);
 await evaluate('exStart(EX_GAMES.find(g=>g.id==="G069"),1)');
 await delay(1400);
 const level=await evaluate('({name:exState.g.name,instruction:document.querySelector(".ex-instruction").textContent,src:exAudio.currentSrc,t:exAudio.currentTime,playing:!exAudio.paused,ready:exAudio.readyState,err:exAudio.error?.message,dur:exAudio.duration})');console.log(JSON.stringify({level}));assert.match(level.src,/\/audio\/guide\/r80-G069\.wav$/);assert(level.t>0&&level.playing);assert(level.instruction.includes("con un nombre que rime"));
 await evaluate('stopVoice();exStopAudio();prefs.voice=false;exInstruction(true)');
 await delay(1400);
 assert(await evaluate('exAudio.currentTime>0&&!exAudio.paused'));
 console.log(JSON.stringify({total,forcedReplay:true,entrypoint:"Android WebView API 35",defaultAuto:true}));
 }finally{ws.close()}
})().catch(e=>{console.error(e.stack);process.exitCode=1});