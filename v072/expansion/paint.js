
'use strict';
// Two different paper activities. Each page has its own saved record and preview.
const EX_ART_DB='copito-cuadernos-v060',EX_ART_STORE='pages';
const artMemory=new Map();let artDBPromise;
function artDB(){if(!artDBPromise)artDBPromise=new Promise(resolve=>{try{let r=indexedDB.open(EX_ART_DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(EX_ART_STORE))r.result.createObjectStore(EX_ART_STORE,{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=r.onblocked=()=>resolve(null)}catch(_){resolve(null)}});return artDBPromise}
async function artLoad(id){
 if(artMemory.has(id))return artMemory.get(id);
 try{let db=await artDB();if(db){let data=await new Promise((resolve,reject)=>{let req=db.transaction(EX_ART_STORE,'readonly').objectStore(EX_ART_STORE).get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});if(data){artMemory.set(id,data);return data}}}catch(_){}
 try{let r=JSON.parse(localStorage.getItem(EX_ART_DB+':'+id));if(r){artMemory.set(id,r);return r}}catch(_){}
 return null;
}
async function artSave(record){
 artMemory.set(record.id,record);
 try{let db=await artDB();if(db){await new Promise((resolve,reject)=>{let tx=db.transaction(EX_ART_STORE,'readwrite');tx.objectStore(EX_ART_STORE).put(record);tx.oncomplete=()=>resolve();tx.onerror=tx.onabort=()=>reject(tx.error)});return true}}catch(_){}
 try{localStorage.setItem(EX_ART_DB+':'+record.id,JSON.stringify(record));return true}catch(_){return false}
}
function exPaintPreview(g,n,b){artLoad(exId(g,n)).then(rec=>{if(rec?.thumb&&b.isConnected){let img=exNode('img','ex-art-preview',b);img.src=rec.thumb;img.alt='Tu dibujo guardado';img.loading='lazy'}}).catch(()=>{})}
const ART_COLORS=['#ec5d7e','#ec9d38','#f3d34c','#6ab978','#59bfc9','#548dd1','#9c76d6','#e790c8','#855843','#364259','#ffffff'];
const ART_NAMES=['Rosa','Naranja','Amarillo','Verde','Turquesa','Azul','Violeta','Rosado','Café','Negro','Blanco'];
const ART_W=360,ART_H=440;
function artRegion(tag,attrs){return {tag,attrs}}
const ART_PAGES={
 butterfly:[
 artRegion('path',{d:'M178 210 C126 86 32 45 27 137 C22 200 82 229 172 237 Z'}),
 artRegion('path',{d:'M182 210 C234 86 328 45 333 137 C338 200 278 229 188 237 Z'}),
 artRegion('path',{d:'M172 239 C69 202 27 251 58 320 C86 372 147 334 176 263 Z'}),
 artRegion('path',{d:'M188 239 C291 202 333 251 302 320 C274 372 213 334 184 263 Z'}),
 artRegion('ellipse',{cx:180,cy:236,rx:18,ry:78}),
 artRegion('circle',{cx:180,cy:151,r:25}),
 artRegion('circle',{cx:93,cy:149,r:29}),
 artRegion('circle',{cx:267,cy:149,r:29}),
 artRegion('circle',{cx:105,cy:286,r:20}),
 artRegion('circle',{cx:255,cy:286,r:20}),
 artRegion('path',{d:'M0 410 Q55 376 116 409 Q177 375 240 410 Q301 379 360 410 L360 440 L0 440Z'}),
 artRegion('circle',{cx:315,cy:48,r:26})
 ],
 house:[
 artRegion('path',{d:'M0 335 Q90 290 180 335 Q270 290 360 335 L360 440 L0 440Z'}),
 artRegion('rect',{x:71,y:195,width:218,height:153,rx:7}),
 artRegion('path',{d:'M42 198 L180 79 L318 198Z'}),
 artRegion('rect',{x:150,y:265,width:62,height:83,rx:6}),
 artRegion('rect',{x:91,y:220,width:46,height:47,rx:5}),
 artRegion('rect',{x:225,y:220,width:46,height:47,rx:5}),
 artRegion('rect',{x:246,y:90,width:28,height:55,rx:3}),
 artRegion('circle',{cx:49,cy:58,r:31}),
 artRegion('path',{d:'M206 349 L274 440 L111 440 L154 349Z'}),
 artRegion('path',{d:'M20 319 L20 270 L34 270 L34 319Z'}),
 artRegion('path',{d:'M4 260 C-5 229 11 207 28 213 C46 199 69 228 52 255 C60 278 5 289 4 260Z'}),
 artRegion('path',{d:'M311 322 L311 271 L327 271 L327 322Z'}),
 artRegion('path',{d:'M288 258 C279 226 303 204 320 213 C342 204 360 230 349 256 C358 285 292 287 288 258Z'})
 ]};
function artSvg(page,colors,interactive=false){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+ART_W+' '+ART_H);svg.setAttribute('width',ART_W);svg.setAttribute('height',ART_H);svg.classList.add('ex-coloring-svg');svg.setAttribute('aria-label',page==='house'?'Casa y jardín':page==='butterfly'?'Mariposa y pradera':EX_ART_NAMES[Number(page.slice(3))]||'Dibujo');
 function make(tag,attrs){let e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));svg.append(e);return e}
 make('rect',{x:0,y:0,width:ART_W,height:ART_H,fill:'#fffefa'});
 (ART_PAGES[page]||ART_PAGES.butterfly).forEach((r,i)=>{
   let shape=make(r.tag,{...r.attrs,fill:colors?.[i]||'#fffefa',stroke:'#47536a','stroke-width':3.3,'stroke-linejoin':'round','stroke-linecap':'round'});
   shape.dataset.fill=i;if(interactive){shape.setAttribute('role','button');shape.setAttribute('tabindex','0');shape.setAttribute('aria-label','Zona '+(i+1));shape.style.cursor='pointer'}
 });
 if(page==='butterfly'){
  ['M166 132Q144 100 126 109','M194 132Q216 100 234 109','M170 153Q180 162 190 153'].forEach(d=>make('path',{d,fill:'none',stroke:'#47536a','stroke-width':4,'stroke-linecap':'round','pointer-events':'none'}));
  for(let x of [170,190])make('circle',{cx:x,cy:143,r:2.5,fill:'#47536a','pointer-events':'none'});
 }else if(page==='house'){
  for(let x of [114,248])make('path',{d:'M'+x+' 221V266 M'+(x-22)+' 243H'+(x+22),stroke:'#47536a','stroke-width':2.3,'pointer-events':'none'});
  make('circle',{cx:199,cy:306,r:3.2,fill:'#47536a','pointer-events':'none'});
 }
 return svg;
}
function artSvgUrl(svg){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))}
function artImage(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}
function artCanvas(w=ART_W*2,h=ART_H*2){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function artWhite(ctx,w,h){ctx.fillStyle='#fffefa';ctx.fillRect(0,0,w,h)}
function artMeadow(ctx,w,h){
 artWhite(ctx,w,h);ctx.save();ctx.scale(w/ART_W,h/ART_H);ctx.strokeStyle='#b7c3c7';ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(0,343);ctx.quadraticCurveTo(90,280,180,343);ctx.quadraticCurveTo(270,284,360,343);ctx.stroke();
 ctx.beginPath();ctx.arc(285,60,31,0,Math.PI*2);ctx.stroke();
 for(let i=0;i<8;i++){let a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(285+Math.cos(a)*40,60+Math.sin(a)*40);ctx.lineTo(285+Math.cos(a)*50,60+Math.sin(a)*50);ctx.stroke()}
 // Three original flower outlines and a sheep-shaped cloud.
 for(let x of [52,180,304]){
   let y=298+(x%4)*3;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-6,y+45,x,y+78);ctx.stroke();
   for(let j=0;j<5;j++){let a=j*Math.PI*2/5;ctx.beginPath();ctx.arc(x+Math.cos(a)*18,y+Math.sin(a)*18,12,0,Math.PI*2);ctx.stroke()}
   ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.stroke();
 }
 ctx.beginPath();ctx.moveTo(28,100);ctx.bezierCurveTo(10,78,43,49,66,66);ctx.bezierCurveTo(91,29,126,65,115,92);ctx.bezierCurveTo(155,94,142,126,104,128);ctx.lineTo(43,128);ctx.quadraticCurveTo(13,128,28,100);ctx.stroke();ctx.restore();
}
function artThumb(canvas){let c=artCanvas(180,220);c.getContext('2d').drawImage(canvas,0,0,180,220);return c.toDataURL('image/png')}
async function artExport(canvas,name){
 let blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)return;
 // Download the PNG directly; native Share can be invoked from the saved image.
 let a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function artTools(s,onColor,undo,save,download,{brush,erase}={}){
 const p=s.root,tools=exEl('ex-art-tools',p),palette=exEl('ex-palette',tools);let chosen=ART_COLORS[0],swatches=[];
 ART_COLORS.forEach((color,i)=>{let b=exNode('button','ex-swatch',palette);b.type='button';b.style.background=color;b.setAttribute('aria-label',ART_NAMES[i]);b.dataset.color=color;b.onclick=()=>{if(!exActive())return;chosen=color;swatches.forEach(z=>z.classList.toggle('selected',z===b));onColor(color);exTone()};swatches.push(b)});swatches[0].classList.add('selected');
 let row=exEl('ex-art-actions',tools);
 if(brush){let thick=exBtn(row,'●','Grosor',()=>{let width=brush();thick.querySelector('.ex-icon').style.fontSize=Math.min(33,15+width*.4)+'px'},'ex-art-btn');thick.dataset.exAction='brush'}
 if(erase){let b=exBtn(row,'▱','Goma',()=>{erase();swatches.forEach(z=>z.classList.remove('selected'))},'ex-art-btn');b.dataset.exAction='erase'}
 exBtn(row,'↶','Deshacer',undo,'ex-art-btn').dataset.exAction='undo';
 exBtn(row,'💾','Guardar',save,'ex-art-btn',{sound:false}).dataset.exAction='save';
 exBtn(row,'⬇','Imagen',download,'ex-art-btn',{sound:false}).dataset.exAction='export';
 return tools;
}
function artSaveIndicator(s){let status=exEl('ex-art-status',s.root,'Tus dibujos se guardan en este dispositivo');return status}
function artMark(s){if(exState!==s)return;exCompleteId();s.count=1;exProgressView()}
// Completion is an explicit choice in both books; guided filling also celebrates once
// the large, accessible regions have been painted. White is a valid chosen color.
function artFinishControl(s,save){
 s.root.classList.add('art-session');
 let b=exBtn(s.root,'🌟','Terminé',async()=>{
   if(!exActive()||b.disabled)return;b.disabled=true;
   try{s.artSaveFailed=(await save())===false}catch(_){s.artSaveFailed=true}
   if(exState===s&&exActive()){s.count=s.goal;exProgressView();exFinish()}else if(b.isConnected)b.disabled=false
 },'ex-large art-finish',{sound:false});
 b.dataset.exAction='finish';b.disabled=true;return b
}
function artVisibleRegions(svg,page){
 const shapes=[...svg.querySelectorAll('[data-fill]')];
 // Butterfly: all wings, body, head and four spots. Sun and ground are optional.
 if(page==='butterfly')return shapes.slice(0,10).map(e=>e.dataset.fill);
 // Test actual visible area, excluding fully covered shapes and tiny details.
 // Sample in SVG user coordinates, choosing the topmost painted region.
 try{
  const seen=shapes.map(()=>({n:0,minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity}));
  if(!shapes.every(e=>typeof e.isPointInFill==='function'))throw Error('geometry unsupported');
  for(let y=4;y<ART_H;y+=8)for(let x=4;x<ART_W;x+=8){
   const point=new DOMPoint(x,y);
   for(let i=shapes.length-1;i>=0;i--)if(shapes[i].isPointInFill(point)){
    let a=seen[i];a.n++;a.minX=Math.min(a.minX,x);a.maxX=Math.max(a.maxX,x);a.minY=Math.min(a.minY,y);a.maxY=Math.max(a.maxY,y);break
   }
  }
  const required=shapes.filter((_,i)=>seen[i].n>=12&&seen[i].maxX-seen[i].minX>=16&&seen[i].maxY-seen[i].minY>=16).map(e=>e.dataset.fill);
  return required.length?required:shapes.slice(0,1).map(e=>e.dataset.fill)
 }catch(_){return []} // Manual finish always available; do not impose unreachable conditions.
}
EX_MODES.draw=s=>{
 let p=s.body,recId=exId(s.g,s.n),ink=ART_COLORS[0],width=16,eraser=false,history=[],changed=false,stroke=false,previous=null,ready=false,saveVersion=0;
 exGoal(1);p.classList.add('ex-art-board');let page=exEl('ex-paper',p),back=artCanvas(),canvas=artCanvas();back.className='ex-paper-background';canvas.className='ex-draw-canvas';canvas.setAttribute('aria-label','Hoja para pintar con el dedo');canvas.dataset.exAction='draw';page.append(back,canvas);
 let bg=back.getContext('2d'),ctx=canvas.getContext('2d');if(s.l.page==='meadow')artMeadow(bg,back.width,back.height);else artWhite(bg,back.width,back.height);if(s.l.page.startsWith('art')){artImage(artSvgUrl(artSvg(s.l.page,{},false))).then(im=>{if(exState===s)bg.drawImage(im,0,0,back.width,back.height)}).catch(()=>{})}
 let status;
 function composite(){let c=artCanvas();let x=c.getContext('2d');x.drawImage(back,0,0);x.drawImage(canvas,0,0);return c}
 function save(){if(!ready)return Promise.resolve(false);let version=++saveVersion,rec={id:recId,type:'draw',image:canvas.toDataURL('image/png'),thumb:artThumb(composite()),updated:Date.now()};status.textContent='Guardando…';
 return artSave(rec).then(ok=>{if(exState===s&&version===saveVersion)status.textContent=ok?'✓ Guardado en Mis dibujos':'No se pudo guardar. Descarga la imagen.';return ok});}
 function snapshot(){history.push(ctx.getImageData(0,0,canvas.width,canvas.height));if(history.length>8)history.shift()}
 function undo(){if(!ready||!history.length)return;ctx.putImageData(history.pop(),0,0);save()}
 artTools(s,c=>{ink=c;eraser=false},undo,()=>save(),()=>artExport(composite(),'Copito-'+recId),{brush:()=>{width=width===8?16:width===16?30:8;return width},erase:()=>{eraser=true}});
 status=artSaveIndicator(s);let finish=artFinishControl(s,save);s.progress.hidden=true;status.textContent='Abriendo tu cuaderno…';
 artLoad(recId).then(async r=>{if(exState!==s)return;if(r?.image){try{let im=await artImage(r.image);if(exState!==s)return;ctx.drawImage(im,0,0,canvas.width,canvas.height)}catch(_){}}ready=true;finish.disabled=false;status.textContent=r?'✓ Dibujo recuperado':'Pinta con el dedito';if(exProgress.completed.includes(recId)){s.count=1;exProgressView()}});
 function point(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}
 function line(a,b){ctx.save();ctx.globalCompositeOperation=eraser?'destination-out':'source-over';ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineWidth=eraser?42:width*2;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();if(a[0]===b[0]&&a[1]===b[1]){ctx.beginPath();ctx.arc(a[0],a[1],ctx.lineWidth/2,0,Math.PI*2);ctx.fill()}ctx.restore()}
 canvas.addEventListener('pointerdown',e=>{if(!exActive()||!ready)return;e.preventDefault();snapshot();stroke=true;previous=point(e);line(previous,previous);changed=true;try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
 canvas.addEventListener('pointermove',e=>{if(!stroke||!exActive())return;let q=point(e);line(previous,q);previous=q});
 function end(){if(!stroke)return;stroke=false;previous=null;if(changed){changed=false;save()}}
 ['pointerup','pointercancel','lostpointercapture'].forEach(x=>canvas.addEventListener(x,end));s.cleanups.push(()=>{if(stroke)end()});
};
EX_MODES.fill=s=>{
 let p=s.body,recId=exId(s.g,s.n),selected=ART_COLORS[0],colors={},history=[],ready=false,saveVersion=0,finishing=false,hintTimer=null,autoTimer=null;
 let autoUsed=exProgress.completed.includes(recId);
 p.classList.add('ex-art-board');let page=exEl('ex-paper',p),svg=artSvg(s.l.page,colors,true);page.append(svg);let status;
 const required=artVisibleRegions(svg,s.l.page);s.artRequired=required.slice();
 exGoal(Math.max(1,required.length));
 const shapes=[...svg.querySelectorAll('[data-fill]')];
 function missing(){return required.filter(i=>!Object.prototype.hasOwnProperty.call(colors,i))}
 function clearHint(){shapes.forEach(e=>e.classList.remove('art-hint'));if(hintTimer)clearTimeout(hintTimer);hintTimer=null}
 function scheduleHint(){clearHint();if(!ready||!exActive()||autoUsed||!missing().length)return;hintTimer=setTimeout(()=>{
  if(exState!==s||!exActive())return;let e=shapes.find(e=>e.dataset.fill===missing()[0]);if(e)e.classList.add('art-hint')
 },4500)}
 function update(){s.count=required.length?required.length-missing().length:0;exProgressView()}
 async function raster(){let c=artCanvas(),ctx=c.getContext('2d');artWhite(ctx,c.width,c.height);let im=await artImage(artSvgUrl(artSvg(s.l.page,colors,false)));ctx.drawImage(im,0,0,c.width,c.height);return c}
 function save(){if(!ready)return Promise.resolve(false);let version=++saveVersion,rec={id:recId,type:'fill',colors:{...colors},thumb:artSvgUrl(artSvg(s.l.page,colors,false)),updated:Date.now()};status.textContent='Guardando…';
 return artSave(rec).then(ok=>{if(exState===s&&version===saveVersion)status.textContent=ok?'✓ Guardado en Mis dibujos':'No se pudo guardar. Descarga la imagen.';return ok})}
 function apply(){shapes.forEach(e=>e.setAttribute('fill',colors[e.dataset.fill]||'#fffefa'));update()}
 function cancelAuto(){if(autoTimer)clearTimeout(autoTimer);autoTimer=null}
 function checkCompletion(){
  cancelAuto();if(autoUsed||!required.length||missing().length||finishing)return;
  // Give the child time to see the final color and optionally continue painting.
  autoTimer=setTimeout(async()=>{
   if(!exActive()||exState!==s||missing().length||autoUsed||finishing)return;
   finishing=true;autoUsed=true;clearHint();try{s.artSaveFailed=(await save())===false}catch(_){s.artSaveFailed=true}
   if(exState===s&&exActive()){s.count=s.goal;exProgressView();exFinish()}
  },850)
 }
 function fill(e){if(!ready||!exActive()||finishing)return;let i=e.dataset.fill;
  if(colors[i]!==selected){history.push({...colors});if(history.length>16)history.shift();colors[i]=selected;apply();exTone();save()}
  scheduleHint();checkCompletion()
 }
 shapes.forEach(e=>{e.addEventListener('click',()=>fill(e));e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();fill(e)}})});
 artTools(s,c=>{selected=c;clearHint();scheduleHint()},()=>{if(history.length){cancelAuto();colors=history.pop();apply();save();scheduleHint()}},()=>save(),async()=>{try{await artExport(await raster(),'Copito-'+recId)}catch(_){}});
 status=artSaveIndicator(s);let finish=artFinishControl(s,()=>{cancelAuto();clearHint();finishing=true;autoUsed=true;return save()});
 status.textContent='Abriendo tu libro…';
 artLoad(recId).then(rec=>{if(exState!==s)return;if(rec?.colors)colors={...rec.colors};ready=true;apply();finish.disabled=false;status.textContent=rec?'✓ Dibujo recuperado':'Toca una zona para colorear';scheduleHint()});
 s.cleanups.push(()=>{clearHint();cancelAuto()});
};