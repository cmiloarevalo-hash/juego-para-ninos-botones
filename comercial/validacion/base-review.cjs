
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const root=process.argv[2],mode=process.argv[3]||'calm',remote=process.env.COPITO_WEB_URL,port=mode==='normal'?9395:9394;
const chrome=process.env.COPITO_BROWSER,profile=path.join(root,'build','base080-'+mode+'-'+Date.now());
fs.mkdirSync(path.join(root,'build'),{recursive:true});
const browser=spawn(chrome,['--headless=new','--disable-gpu','--no-sandbox','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const sleep=t=>new Promise(r=>setTimeout(r,t));let ws,seq=0,pending=new Map(),errors=[];
function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
async function js(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function run(){let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();if(pages?.length)break}catch(_){}await sleep(200)}if(!pages?.length)throw Error('Chrome unreachable');ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:360,height:800,deviceScaleFactor:1,mobile:true});
await send('Page.navigate',{url:remote||'file:///'+path.join(root,'assets','index.html').replaceAll('\\','/')});await sleep(1500);
let init=await js('({games:games.length,levels:levels.length,unique:new Set(levels.map(l=>l.id)).size,enabled:levels.filter(l=>l.status==="playable").length,available:levels.filter(available).length})');if(init.games!==10||init.levels!==300||init.unique!==300||init.enabled!==300||init.available!==10)throw Error('catalog '+JSON.stringify(init));
await js('prefs.voice=false;prefs.sfx=false;prefs.difficulty='+JSON.stringify(mode)+';prefs.reducedMotion=true;save();window.realTimeout300=window.setTimeout.bind(window);window.setTimeout=(fn,ms,...args)=>realTimeout300(fn,ms===350?1:ms,...args)');
await js('window.solve300='+function(gid){
  return (async()=>{
    let out=[],touchWarnings=[];
    function all(kind){return [...actors.querySelectorAll('[data-kind="'+kind+'"]')].filter(e=>e.isConnected&&e.style.pointerEvents!=='none'&&!['.15','.12','.28'].includes(e.getAttribute('opacity')))}
    function hitPoint(e){let m=e.getScreenCTM?.(),b=e.getBoundingClientRect();let cand=[];if(m)cand.push([m.e,m.f]);for(let u of [.5,.25,.75,.15,.85])for(let v of [.5,.25,.75,.15,.85])cand.push([b.x+b.width*u,b.y+b.height*v]);for(let [x,y] of cand){if(x<1||x>innerWidth-1||y<1||y>innerHeight-1)continue;let t=document.elementFromPoint(x,y);if(t===e||e.contains(t))return [x,y]}return null}
    function tap(e,kind){if(!e)throw Error('Missing '+kind+' at '+level.id+' count '+session.count);let q=hitPoint(e);if(!q){touchWarnings.push({id:level.id,kind,index:e.dataset.index,match:e.dataset.match});let m=e.getScreenCTM();q=m?[m.e,m.f]:[180,320]}e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:1,clientX:q[0],clientY:q[1],buttons:1,pointerType:'touch'}))}
    const gameObj=games.find(g=>g.id===gid),lv=levels.filter(l=>l.gameId===gid);
    for(let l of lv.slice(0,1)){
      if(!available(l))throw Error('locked '+l.id);
      map(gameObj);let nodes=ui.querySelectorAll('[data-level]');if(nodes.length!==30)throw Error('map count '+nodes.length);
      let b=ui.querySelector('[data-level="'+l.id+'"]');if(!b||b.disabled)throw Error('unavailable map '+l.id);
      b.click();if(view!=='intro')throw Error('intro '+l.id);
      let go=ui.querySelector('button[aria-label="¡Vamos!"]');if(!go)throw Error('go');go.click();if(!active()||level.id!==l.id)throw Error('start '+l.id);
      let tries=0,seen=new Set(),startCount=0;
      while(active()&&tries++<Math.max(160,l.goal*30)){
        let key=gameObj.key,pre=session.count;
        if(key==='catch'){
          let h=all('falling')[0];
          if(prefs.difficulty==='calm'){if(h)tap(h,'falling');if(active())for(let i=0;i<25;i++)session.engine.tick(.08)}
          else{if(h){let x=Number(/translate\(([-.\d]+)/.exec(h.getAttribute('transform')||'')?.[1]);if(Number.isFinite(x))session.engine.move({x,y:510})}for(let j=0;j<8&&active();j++)session.engine.tick(.08)}
        }else if(key==='pop')tap(all('balloon')[0],'balloon');
        else if(key==='find')tap(all('hide').find(e=>e.dataset.match==='yes'),'hide');
        else if(key==='trace'){let arr=all('waypoint');tap(arr.find(e=>e.getAttribute('opacity')==='1')||arr[0],'waypoint')}
        else if(key==='grow')tap(all('plant')[0],'plant');
        else if(key==='memory'){
          if(prefs.difficulty==='normal')for(let i=0;i<80&&active();i++)session.engine.tick(.08);
          let a=all('card').filter(e=>!seen.has(e)),first=a[0],second=a.find(e=>e!==first&&e.dataset.match===first?.dataset.match);
          tap(first,'card');tap(second,'card');seen.add(first);seen.add(second);
        }else{
          let s=all('source')[0];tap(s,'source');if((prefs.difficulty==='normal'||l.number>5&&['puzzle','sort','stack'].includes(key))&&active()){let t=all('target').find(e=>e.dataset.match===s.dataset.match);tap(t,'target')}
        }
        if(!session)break;
        if(session.count!==pre)startCount=session.count;
      }
      if(!session?.finished||session.count!==l.goal)throw Error('uncompleted '+l.id+' '+JSON.stringify({count:session?.count,goal:l.goal,tries,view}));
      await new Promise(r=>realTimeout300(r,5));
      if(view!=='complete'||!data.completedLevelIds.includes(l.id))throw Error('completion '+l.id+' '+view);
      let next=ui.querySelector('button[aria-label="Siguiente nivel"]');
      if(l.number<30){if(!next||!available(lv[l.number]))throw Error('next unlock '+l.id)}else{if(next||!ui.querySelector('button[aria-label="Otro minijuego"]'))throw Error('end '+l.id)}
      out.push({id:l.id,goal:l.goal,mode:prefs.difficulty,actions:tries,result:'PASS'});
      if(l.number===30){let b=ui.querySelector('button[aria-label="Otro minijuego"]');b.click();if(view!=='catalog')throw Error('final return '+l.id)}
    }
    return {results:out,touchWarnings};
  })();
}.toString());
let results=[],warnings=[];
for(let i=1;i<=10;i++){let gid='G'+String(i).padStart(2,'0');let r=await js('solve300('+JSON.stringify(gid)+')');results.push(...r.results);warnings.push(...r.touchWarnings);console.log(gid+' '+mode+' '+r.results.length+'/1 PASS, hit warnings '+r.touchWarnings.length);if(r.touchWarnings.length)console.log(JSON.stringify(r.touchWarnings.slice(0,8)));fs.writeFileSync(path.join(root,'build','lenovo-base.json'),JSON.stringify({init,mode,results,warnings,errors},null,2))}
let total=await js('data.completedLevelIds.length');if(total!==10)throw Error('total '+total);await sleep(300);await send('Page.reload');await sleep(1000);let persisted=await js('data.completedLevelIds.length');if(persisted!==10)throw Error('persist '+persisted);let locked=await js('levels.filter(available).length');if(locked!==20)throw Error('unlocks '+locked);if(errors.length)throw Error('browser errors '+errors.join('; '));
fs.writeFileSync(path.join(root,'build','lenovo-base.json'),JSON.stringify({init,mode,results,total,persisted,unlocked:locked,warnings,errors,method:'CDP mobile viewport; synthetic touch pointerdown to game elements; hit-test via elementFromPoint; accelerated engine time and completion delay; no physical phone'},null,2));console.log(JSON.stringify({mode,total,persisted,unlocked:locked,warnings:warnings.length,errors}))
}
run().catch(e=>{console.error(e.stack||e);process.exitCode=1}).finally(async()=>{try{await send('Browser.close')}catch(_){}if(ws)ws.close();browser.kill()});
