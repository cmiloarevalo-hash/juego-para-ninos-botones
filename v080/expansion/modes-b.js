
'use strict';
function exDropSources(s,sources,targets,correct,onMatch,{auto=false,reuse=false}={}){
 let picked=null,drag=null,preventClick=false;
 const setPick=(i,b)=>{if(b.disabled)return;if(picked!==null)exMark(sources[picked],false);picked=i;exMark(b);targets.forEach((t,j)=>exGood(t,correct(i,j)&&!t.disabled));if(auto&&prefs.difficulty==='calm'){let j=targets.findIndex((t,j)=>correct(i,j)&&!t.disabled);if(j>=0)drop(j,targets[j])}};
 function drop(j,t){if(picked===null||t.disabled)return;let i=picked;if(!correct(i,j)){exShake(t);return}let src=sources[i];picked=null;src.disabled=true;src.dataset.correct='no';src.classList.add('ex-used');exMark(src,false);if(!reuse){t.disabled=true;t.classList.add('ex-revealed')}targets.forEach(t=>exGood(t,false));onMatch(i,j,src,t)}
 sources.forEach((b,i)=>{
   exGood(b);b.dataset.exSource=i;
   b.onclick=e=>{if(!exActive()||preventClick)return;setPick(i,b)};
   b.addEventListener('pointerdown',e=>{if(!exActive()||b.disabled)return;preventClick=false;drag={i,x:e.clientX,y:e.clientY};try{b.setPointerCapture(e.pointerId)}catch(_){}});
   b.addEventListener('pointerup',e=>{if(!drag||drag.i!==i)return;let d=drag;drag=null;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<12)return;preventClick=true;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-ex-drop]');if(t){let j=Number(t.dataset.exDrop);if(picked!==null)exMark(sources[picked],false);picked=i;exMark(b);drop(j,t)}setTimeout(()=>preventClick=false,80)});
   b.addEventListener('pointercancel',()=>{drag=null;preventClick=false});
 });
 targets.forEach((b,j)=>{b.dataset.exDrop=j;b.onclick=()=>{if(exActive())drop(j,b)}});
}
function exMatching(s,kind){
 let l=s.l,p=s.body,pairs=l.pairs;exGoal(pairs.length);
 let top=exEl('ex-matching-targets ex-match-'+kind,p),bottom=exEl('ex-matching-sources',p),offset=s.n===1?1:2;
 let destOrder=exRandomOrder(pairs.length,offset%pairs.length);
 let targets=destOrder.map((idx,j)=>{let b=exBtn(top,pairs[idx][1],'Lugar '+(j+1),()=>{},'ex-drop',{label:false});if(kind==='place')b.classList.add('ex-place-outline');return b});
 let sources=pairs.map((pair,i)=>exBtn(bottom,pair[0],'Objeto '+(i+1),()=>{},'ex-source',{label:false}));
 exDropSources(s,sources,targets,(i,j)=>i===destOrder[j],(i,j,src,t)=>{
   t.querySelector('.ex-icon').classList.remove('ex-shadow');t.classList.remove('ex-place-outline');
   if(kind==='connect'){t.classList.add('ex-pipe-connected');exEl('ex-connection',t,'≈');}
   else exEl('ex-check',t,'✓');
   exTone();exStep()
 });
}
EX_MODES.match=s=>exMatching(s,'match');
EX_MODES.place=s=>exMatching(s,'place');
EX_MODES.connect=s=>exMatching(s,'connect');
EX_MODES.drag=s=>{
 let p=s.body,l=s.l;exGoal(l.goal);let dest=exEl('ex-destination',p),target=exBtn(dest,l.dest,'Destino',()=>{},'ex-drop ex-bigdrop',{label:false}),contents=exEl('ex-dest-contents',dest);
 let row=exEl('ex-matching-sources',p),sources=l.items.map((x,i)=>exBtn(row,x,'Objeto '+(i+1),()=>{},'ex-source',{label:false}));
 exDropSources(s,sources,[target],()=>true,(i,j,src,t)=>{exIcon(contents,l.items[i],'ex-history-icon');exNudge(target);exStep()},{auto:false,reuse:true});
};
EX_MODES.bins=s=>{
 let l=s.l,p=s.body;exGoal(l.items.length);let row=exEl('ex-matching-targets ex-bins',p);
 let targets=l.bins.map((x,i)=>{let b=exBtn(row,x,'Recipiente '+(i+1),()=>{},'ex-drop',{label:false});let cue=exEl('ex-bin-sample',b);let example=l.items[l.targets.indexOf(i)];if(example)exIcon(cue,example,'ex-history-icon');return b});
 let tray=exEl('ex-matching-sources',p),sources=l.items.map((x,i)=>exBtn(tray,x,'Guardar objeto '+(i+1),()=>{},'ex-source',{label:false}));
 exDropSources(s,sources,targets,(i,j)=>l.targets[i]===j,(i,j,src,t)=>{exIcon(t.querySelector('.ex-bin-sample'),l.items[i],'ex-history-icon');exStep()},{auto:false,reuse:true});
};
EX_MODES.maze=s=>{
 let l=s.l,p=s.body,step=0;exGoal(l.path.length-1);let board=exEl('ex-maze',p);board.style.gridTemplateColumns='repeat('+l.grid+',1fr)';let cells=[];
 for(let i=0;i<l.grid*l.grid;i++){
 let walk=l.path.includes(i),b=exBtn(board,walk?'·':'🌿','Casilla '+(i+1),()=>{if(i!==l.path[step+1]){exShake(b);return}cells[l.path[step]].querySelector('.ex-icon').textContent='·';cells[l.path[step]].classList.remove('ex-occupied');step++;b.querySelector('.ex-icon').textContent=l.items[0];b.classList.add('ex-occupied');if(!exStep())refresh()},'ex-maze-cell'+(walk?' ex-path':' ex-wall'),{label:false});
 if(!walk)b.disabled=true;cells.push(b);
 }
 function refresh(){cells.forEach((b,i)=>{exTarget(b,i===l.path[step+1]);if(i===l.path[step])b.querySelector('.ex-icon').textContent=l.items[0]});}
 cells[l.path[0]].classList.add('ex-occupied');cells[l.path.at(-1)].querySelector('.ex-icon').textContent=l.items[1];refresh();
};
EX_MODES.steer=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.path.length);let board=exEl('ex-steer-stage',p),avatar=exIcon(board,l.avatar,'ex-steer-avatar'),spots=exEl('ex-steer-spots',board),bs=[];
 const coords=[[17,25],[78,23],[28,72],[75,72]];
 l.items.forEach((x,i)=>{let b=exBtn(spots,x,'Destino '+(i+1),()=>{if(i!==l.path[r]){exShake(b);return}avatar.style.left=coords[i][0]+'%';avatar.style.top=(coords[i][1]+(coords[i][1]<50?18:-18))+'%';exNudge(b);if(!exStep()){r++;refresh()}},'ex-steer-spot',{label:false});b.style.left=coords[i][0]+'%';b.style.top=coords[i][1]+'%';bs.push(b)});
 function refresh(){bs.forEach((b,i)=>exTarget(b,i===l.path[r]))}refresh();
 let move=null;
 avatar.addEventListener('pointerdown',e=>{if(!exActive())return;move={x:e.clientX,y:e.clientY};try{avatar.setPointerCapture(e.pointerId)}catch(_){}});
 avatar.addEventListener('pointermove',e=>{if(!move||!exActive())return;let rect=board.getBoundingClientRect();avatar.style.left=Math.max(8,Math.min(92,(e.clientX-rect.left)/rect.width*100))+'%';avatar.style.top=Math.max(8,Math.min(92,(e.clientY-rect.top)/rect.height*100))+'%'});
 avatar.addEventListener('pointerup',e=>{if(!move)return;move=null;let b=bs[l.path[r]],rect=b?.getBoundingClientRect();if(rect&&e.clientX>=rect.left-15&&e.clientX<=rect.right+15&&e.clientY>=rect.top-15&&e.clientY<=rect.bottom+15)b.click()});
 avatar.addEventListener('pointercancel',()=>move=null);
};
EX_MODES.orbit=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.targets.length);let board=exEl('ex-orbit-stage',p);exIcon(board,'🚀','ex-orbit-ship');let bs=[];
 l.items.forEach((x,i)=>{let a=(i/l.items.length)*Math.PI*2-Math.PI/2,b=exBtn(board,x,'Planeta '+(i+1),()=>{if(i!==l.targets[r]){exShake(b);return}let ship=board.querySelector('.ex-orbit-ship');ship.style.left=(50+Math.cos(a)*25)+'%';ship.style.top=(50+Math.sin(a)*25)+'%';if(!exStep()){r++;refresh()}},'ex-planet',{label:false});b.style.left=(50+34*Math.cos(a))+'%';b.style.top=(50+34*Math.sin(a))+'%';bs.push(b)});
 function refresh(){bs.forEach((b,i)=>exTarget(b,i===l.targets[r]))}refresh();
};
EX_MODES.step=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.path.length);let board=exEl('ex-river',p);let lamb=exIcon(board,'🐑','ex-river-avatar'),row=exEl('ex-stepping-stones',board);
 let bs=l.items.map((x,i)=>exBtn(row,x,'Piedra '+(i+1),()=>{if(i!==l.path[r]){exShake(b);return}lamb.style.left=(18+i*32)+'%';lamb.style.top=(70-(r+1)*50/l.path.length)+'%';if(!exStep()){r++;refresh()}},'ex-stone',{label:false}));
 function refresh(){bs.forEach((b,i)=>exTarget(b,i===l.path[r]))}refresh();
};
EX_MODES.route=s=>{
 let p=s.body,l=s.l,r=0;exGoal(l.routes.length);
 function round(){let p=exClear(),route=l.routes[r],board=exEl('ex-tubes',p);exIcon(board,l.items[0],'ex-tube-ball');let row=exEl('ex-tube-row',board);
 route.forEach((v,i)=>{let b=exBtn(row,'','Tubo '+(i+1),()=>{if(!v){exShake(b);return}b.classList.add('ex-revealed');if(!exStep()){r++;round()}},'ex-tube',{label:false});exEl('ex-tube-top',b);let pipe=exEl('ex-pipe',b);pipe.style.background=v?'#9ed4e5':'#d3c2e6';exIcon(b,v?l.items[1]:'🧱','ex-tube-end');exGood(b,!!v)});
 }round();
};
EX_MODES.turn=s=>{
 let p=s.body,l=s.l,r=0;exGoal(l.order.length);let stage=exEl('ex-turn-stage',p);exIcon(stage,l.equipment,'ex-object');let player=exIcon(stage,'','ex-turn-player');let bs=exChoices(p,l.items,(i,b)=>{if(i!==l.order[r]){exShake(b);return}player.textContent=l.items[i];exNudge(player);if(!exStep()){r++;bs.forEach((z,j)=>exTarget(z,j===l.order[r]))}});
 bs.forEach((b,i)=>exTarget(b,i===l.order[0]));
};
EX_MODES.share=s=>{
 let l=s.l,p=s.body,round=0,served=new Set();exGoal(l.items.length*l.rounds);
 let table=exEl('ex-sharing-stage',p);exIcon(table,l.food,'ex-food');
 const row=exEl('ex-share-row',p),bs=l.items.map((x,i)=>exBtn(row,x,'Amigo '+(i+1),(e,b)=>{if(served.has(i)){exShake(b);return}served.add(i);exIcon(b,l.food,'ex-portion');b.dataset.correct='no';b.classList.add('ex-served');if(!exStep()&&served.size===l.items.length){round++;served.clear();bs.forEach(z=>{z.querySelectorAll('.ex-portion').forEach(t=>t.remove());z.classList.remove('ex-served');exGood(z)})}},'ex-friend',{label:false}));
 bs.forEach(b=>exGood(b));
};
EX_MODES.breathe=s=>{
 let l=s.l,p=s.body;exGoal(l.cycles);let board=exEl('ex-breathe-stage',p),flower=exIcon(board,l.items[0],'ex-breathe-flower');flower.setAttribute('aria-hidden','true');
 let b=exBtn(p,'🌸','Acompañar',()=>{exNudge(flower);exStep()},'ex-large ex-next');exGood(b);
 if(!prefs.reducedMotion)flower.classList.add('ex-breathing');
};
EX_MODES.slider=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.marks.length);let stage=exEl('ex-slider-stage',p),actor=exIcon(stage,l.items[0],'ex-slider-actor'),other=exIcon(stage,l.items[1],'ex-slider-other');let shadow=exEl('ex-slider-shadow',stage);let bar=exEl('ex-slider-track',p),target=exEl('ex-slider-target',bar);let knob=exEl('ex-slider-knob',bar,l.items[0]),bs=[];
 const set=x=>{knob.style.left=x+'%';actor.style.left=(10+x*.8)+'%';shadow.style.width=(15+Math.abs(50-x)*1.2)+'%';shadow.style.transform='skewX('+((50-x)*.45)+'deg)'};
 let vals=[15,20,25,35,40,50,60,65,75,80,85];let choices=[...new Set(l.marks.concat([25,50,75]))].sort((a,b)=>a-b);
 const row=exEl('ex-slider-buttons',p);
 choices.forEach((x,i)=>{let b=exBtn(row,'●','Marca '+(i+1),()=>{set(x);if(x===l.marks[r]){if(!exStep()){r++;refresh()}}else exNudge(target)},'ex-slider-choice',{label:false});b.dataset.mark=x;bs.push(b)});
 function refresh(){target.style.left=l.marks[r]+'%';bs.forEach(b=>exTarget(b,Number(b.dataset.mark)===l.marks[r]))}refresh();set(50);
 let drag=false;const value=e=>{let rect=bar.getBoundingClientRect();return Math.max(0,Math.min(100,(e.clientX-rect.left)/rect.width*100))};
 bar.addEventListener('pointerdown',e=>{if(!exActive())return;drag=true;try{bar.setPointerCapture(e.pointerId)}catch(_){}set(value(e))});
 bar.addEventListener('pointermove',e=>{if(drag&&exActive())set(value(e))});
 bar.addEventListener('pointerup',e=>{if(!drag||!exActive())return;drag=false;let x=value(e);if(Math.abs(x-l.marks[r])<=10){set(l.marks[r]);if(!exStep()){r++;refresh()}}});
 bar.addEventListener('pointercancel',()=>drag=false);
};
EX_MODES.hold=s=>{
 let l=s.l,p=s.body,elapsed=0,holding=false,last=0;exGoal(l.goal);let stage=exEl('ex-hold-stage',p),actor=exIcon(stage,l.items[0],'ex-hold-actor'),dest=exIcon(stage,l.items[1],'ex-hold-dest');let gauge=exEl('ex-hold-gauge',stage),fill=exEl('ex-hold-fill',gauge);let b=exBtn(p,l.items[0],'Mantener pulsado',()=>{},'ex-large ex-hold-button',{sound:false});b.dataset.exAction='hold';exGood(b);
 function set(){fill.style.width=Math.min(100,elapsed/(l.seconds*1000)*100)+'%'}
 b.addEventListener('pointerdown',e=>{if(!exActive())return;holding=true;last=performance.now();b.classList.add('ex-pressed');try{b.setPointerCapture(e.pointerId)}catch(_){}});
 const release=()=>{holding=false;b.classList.remove('ex-pressed')};
 ['pointerup','pointercancel','lostpointercapture'].forEach(x=>b.addEventListener(x,release));
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){holding=true;last=performance.now();e.preventDefault()}});
 b.addEventListener('keyup',release);
 exInterval(()=>{if(!holding)return;let now=performance.now();elapsed+=Math.min(70,now-last);last=now;set();if(elapsed>=l.seconds*1000){elapsed=0;release();exNudge(dest);exTone();if(!exStep())set()}},40);
};
EX_MODES.swipe=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.directions.length);let board=exEl('ex-swipe-stage',p),avatar=exIcon(board,l.avatar,'ex-swipe-avatar'),marker=exIcon(board,'☁️','ex-swipe-cloud');
 const map={up:[50,17,'⬆️'],left:[17,48,'⬅️'],right:[83,48,'➡️'],down:[50,83,'⬇️']};let row=exEl('ex-direction-row',p),bs={};
 function act(d){if(d!==l.directions[r]){exNudge(marker);return}let xy=map[d];avatar.style.left=xy[0]+'%';avatar.style.top=xy[1]+'%';exTone();if(!exStep()){r++;refresh()}}
 ['left','up','right'].forEach(d=>{let b=exBtn(row,map[d][2],'Mover '+d,()=>act(d),'ex-dir',{label:false});bs[d]=b});
 function refresh(){let d=l.directions[r],xy=map[d];marker.style.left=xy[0]+'%';marker.style.top=xy[1]+'%';Object.entries(bs).forEach(([k,b])=>exTarget(b,k===d))}refresh();
 let start=null;board.addEventListener('pointerdown',e=>{if(!exActive())return;start=[e.clientX,e.clientY];try{board.setPointerCapture(e.pointerId)}catch(_){}});
 board.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.hypot(dx,dy)<25)return;act(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy<0?'up':'down')});
 board.addEventListener('pointercancel',()=>start=null);
};
EX_MODES.slice=s=>{
 let l=s.l,p=s.body,r=0;exGoal(l.goal);let tray=exEl('ex-slice-stage',p),fruit=exBtn(tray,l.items[0],'Deslizar fruta',()=>{if(performance.now()>=suppressUntil)cut()},'ex-fruit',{sound:false,label:false});fruit.dataset.exAction='slice';exGood(fruit);
 let halves=exEl('ex-fruit-halves',tray),done=false,start=null,suppressUntil=0;
 function cut(){if(done||!exActive())return;done=true;halves.replaceChildren();exIcon(halves,l.items[r],'ex-cut-half ex-half-left');exIcon(halves,l.items[r],'ex-cut-half ex-half-right');exTone();if(!exStep()){r++;fruit.querySelector('.ex-icon').textContent=l.items[r];done=false}}
 fruit.addEventListener('pointerdown',e=>{if(!exActive())return;start=[e.clientX,e.clientY];try{fruit.setPointerCapture(e.pointerId)}catch(_){}});
 fruit.addEventListener('pointerup',e=>{if(!start)return;let d=Math.hypot(e.clientX-start[0],e.clientY-start[1]);start=null;if(d>18){suppressUntil=performance.now()+400;cut();e.preventDefault()}});
 fruit.addEventListener('pointercancel',()=>start=null);
};
function exRub(s,torch=false){
 let l=s.l,p=s.body;exGoal(l.patches);let board=exEl('ex-rub-stage'+(torch?' ex-torch-stage':''),p),patches=[];
 if(s.g.name==='Baño de burbujas'||s.g.name==='Cepilla los dientes')board.classList.add('ex-clean-stage');
 let grid=exEl('ex-rub-grid',board),isClean=board.classList.contains('ex-clean-stage');
 function clear(b,i){if(!exActive()||b.dataset.cleared)return;b.dataset.cleared='yes';b.classList.add('ex-cleared');b.querySelector('.ex-icon').textContent=l.items[i%l.items.length];b.dataset.correct='no';exTone();exStep()}
 for(let i=0;i<l.patches;i++){
   let b=exBtn(grid,torch?'◈':isClean?'🟤':'☁️','Frotar zona '+(i+1),()=>clear(b,i),'ex-rub-patch',{label:false,sound:false});b.dataset.rub=i;exGood(b);patches.push(b);
 }
 let rubbing=false;board.addEventListener('pointerdown',e=>{if(!exActive())return;rubbing=true;let b=e.target.closest('[data-rub]');if(b)clear(b,Number(b.dataset.rub));try{board.setPointerCapture(e.pointerId)}catch(_){}});
 board.addEventListener('pointermove',e=>{if(!rubbing||!exActive())return;let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-rub]');if(b)clear(b,Number(b.dataset.rub))});
 const stop=()=>rubbing=false;['pointerup','pointercancel','lostpointercapture'].forEach(x=>board.addEventListener(x,stop));
}
EX_MODES.rub=s=>exRub(s,false);
EX_MODES.torch=s=>exRub(s,true);
