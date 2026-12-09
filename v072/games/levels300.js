
'use strict';
// Bounded multi-scene engines for levels 4–30. Goals come from the canonical catalog.
const earlyEngine=makeEngine;
function make300(key,l,p){
 const goal=l.goal,pa=l.params,n=l.number,chapter=Math.floor((n-1)/10),calm=prefs.difficulty==='calm';
 let count=0,round=0,seed=(n*7919+Number(l.gameId.slice(1))*104729)>>>0,selected=null,drag=null;
 const state={tick:()=>{},move:()=>{},dispose:()=>{},dragStart:null,dragEnd:null};
 const live=()=>active()&&session?.level.id===l.id;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function order(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function nextRound(){round++;selected=null;drag=null;p.replaceChildren()}
 function award(x,y){if(!live())return false;count++;gain(x,y);return count>=goal}
 function labelRound(){let g=G(p,180,573);for(let i=0;i<3;i++)star(g,(i-1)*23,0,.25);g.style.pointerEvents='none'}
 function boxAt(x,y,w=100,h=100){let g=G(p,x,y);R(g,-w/2,-h/2,w,h,'#fff8e8ed',15,'#fff',2);return g}
 function makeTap(g,kind,i,fn,match){tag(g,kind,i,match);click(g,fn,'Jugar');return g}
 function done(g){g.style.pointerEvents='none';g.setAttribute('opacity','.15')}
 function mark(g,on,w=92,h=90){let ring=g.querySelector('.selectring');if(!ring){ring=R(g,-w/2,-h/2,w,h,'none',13,'#26734c',4);ring.classList.add('selectring');ring.style.pointerEvents='none'}ring.setAttribute('opacity',on?'1':'0')}
 function water(x,y){let g=G(fx,x,y);for(let i=0;i<5;i++){let d=O(g,(i-2)*11,-28+(i%2)*13,4,8,'#74c9e8');if(d.animate)d.animate([{opacity:1,transform:'translateY(-12px)'},{opacity:0,transform:'translateY(20px)'}],{duration:500})}setTimeout(()=>g.remove(),550)}
 // Partition without ever leaving one unreasonably small final board.
 function batch(rem,max,min=2){if(rem<=max)return rem;return rem-max===1&&max>min?max-1:max}
 function pairSources(sources,targets,place,reuse=false){
   selected=null;drag=null;
   function pick(s){if(s.done)return;let repeated=selected===s;if(selected)mark(selected.g,false);targets.forEach(t=>mark(t.g,false,t.w||80,t.h||80));selected=s;mark(s.g,true);
 if(calm&&(n<=5||key==='deliver'||repeated)){let t=targets.find(z=>!z.done&&z.match===s.match);if(t)drop(t)}
 else if(calm){setTimeout(()=>{if(live()&&selected===s&&!s.done){let t=targets.find(z=>!z.done&&z.match===s.match);if(t)mark(t.g,true,t.w||80,t.h||80)}},1800)}}
   function drop(t){if(!selected||t.done)return;let s=selected;if(s.match!==t.match){tone(430);return}selected=null;s.done=true;mark(s.g,false);targets.forEach(t=>mark(t.g,false,t.w||80,t.h||80));done(s.g);if(!reuse){t.done=true;t.g.style.pointerEvents='none'}place(s,t)}
   sources.forEach((s,i)=>{makeTap(s.g,'source',i,()=>pick(s),s.match);s.g.addEventListener('pointerdown',e=>{if(!live()||s.done||(calm&&n<=5))return;drag={x:e.clientX,y:e.clientY};try{scene.setPointerCapture(e.pointerId)}catch(_){}})});
   targets.forEach((t,i)=>{t.g.drop300=()=>drop(t);tag(t.g,'target',i,t.match);if(!t.g.bound300){t.g.bound300=true;click(t.g,()=>t.g.drop300(),'Colocar aquí')}});
   state.dragEnd=e=>{if(!drag)return;let d=drag;drag=null;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<12)return;let q=coords(e),t=targets.find(t=>!t.done&&Math.abs(q.x-t.x)<(t.w||80)/2+6&&Math.abs(q.y-t.y)<(t.h||80)/2+6);if(t)drop(t)};
 }
 const pos=(i,cols=2,y=240,dy=130)=>[cols===2?94+i%2*172:66+i%3*114,y+Math.floor(i/cols)*dy];
 const itemTypes=['apple','carrot','gift','pear','bread','heart'];
 function item(g,m,x=0,y=0,s=1){if(m==='pear'){let a=G(g,x,y,s);O(a,0,9,20,19,'#b8d977','#7b9b43');O(a,0,-9,12,16,'#b8d977','#7b9b43');P(a,'M0-22Q0-28 7-29','none','#80623e',3);O(a,8,-24,8,4,'#6eac60');return a}if(m==='bread'){let a=G(g,x,y,s);R(a,-27,-17,54,34,'#e8b474',16,'#ad784a',2);for(let x of [-12,0,12])P(a,'M'+x+' -11l-4 10','none','#fff1c8',3);return a}if(m==='diamond'){let a=G(g,x,y,s);P(a,'M0-25L24 0 0 25-24 0Z','#e6b6e2','#9b7799',2);return a}return obj(g,m,x,y,s)}
 if(key==='catch'){
   let basket=basketArt(p,180,525,Math.max(96,pa.basketWidth||100)),bx=180,fall=[],serial=0,clock=0;
   let max=calm?Math.min(3,pa.maxActive):Math.min(4,pa.maxActive);
   let lanes=order([64,180,296]),lane=0;
   function spawn(){let free=lanes.filter(x=>!fall.some(h=>Math.abs(h.x-x)<70&&h.y<280));if(!free.length)return;
     let x=free[lane++%free.length],y=calm?220+((serial+chapter)%3)*100:172,g=U(p,'heart',x,y,1.42);
     let h={x,y,g,finished:false};fall.push(h);
     makeTap(g,'falling',serial++,()=>{if(h.finished)return;if(calm){collect(h)}else{bx=h.x;transform(basket,bx,525,Math.max(96,pa.basketWidth||100)/100)}});
   }
   function collect(h){if(h.finished)return;h.finished=true;h.g.remove();fall=fall.filter(z=>z!==h);if(!award(h.x,h.y)&&calm)fill()}
   function fill(){while(fall.length<Math.min(max,goal-count)){let before=fall.length;spawn();if(before===fall.length)break}}
   fill();state.move=q=>{bx=clamp(q.x,50,310);transform(basket,bx,525,Math.max(96,pa.basketWidth||100)/100)};
   state.tick=dt=>{if(calm)return;clock+=dt;if(clock>=Math.max(.75,pa.spawnMs/1000)){clock=0;fill()}for(let h of fall.slice()){let old=h.y;h.y+=pa.fallSpeed*dt;transform(h.g,h.x,h.y,1.42);if(old<515&&h.y>=515&&Math.abs(h.x-bx)<60){collect(h)}else if(h.y>600){h.finished=true;h.g.remove();fall=fall.filter(z=>z!==h)}}if(!fall.length&&live())fill()};
 }
 if(key==='pop'){
   let balloons=[],serial=0,t=0,spots=order([[90,235],[270,235],[90,385],[270,385],[90,505],[270,505]]);
   function fill(){while(balloons.length<Math.min(calm?4:6,pa.maxActive,goal-count)){let spot=spots.findIndex((_,i)=>!balloons.some(b=>b.slot===i));if(spot<0)break;let [x,y]=spots[spot],g=balloonArt(p,x,y,1.32,(serial+chapter+n)%6),b={x,y,g,slot:spot};balloons.push(b);makeTap(g,'balloon',serial++,()=>{if(!balloons.includes(b))return;balloons=balloons.filter(z=>z!==b);g.remove();if(!award(x,y))fill()})}}
   fill();state.tick=dt=>{if(prefs.reducedMotion)return;t+=dt;for(let b of balloons){let a=calm?2:Math.min(7,pa.driftSpeed/4);transform(b.g,b.x+Math.sin(t*.9+b.slot)*a,b.y+Math.cos(t*.9+b.slot)*a,1.32)}};
 }
 if(key==='find'){
   let empties=pa.emptySpots;function stage(){nextRound();let total=Math.min(calm?4:6,pa.maxSpotsPerScene),good=Math.min(goal-count,Math.max(1,total-Math.min(2,empties))),blank=Math.min(empties,total-good);empties-=blank;let arr=order(Array(good).fill(true).concat(Array(blank).fill(false))),left=good;
     arr.forEach((yes,i)=>{let [x,y]=pos(i,2,235,135),g=G(p,x,y,.9);U(g,'bush',0,0,1);if(yes){O(g,-17,-34,14,8,'#f1b8c5','#fff1e1',2);O(g,14,-34,13,8,'#fff1e1')}hit(g,-69,-62,138,108);makeTap(g,'hide',i,()=>{if(g.style.pointerEvents==='none')return;g.style.pointerEvents='none';g.replaceChildren();if(yes){U(g,'lamb',0,-12,.78);left--;if(!award(x,y)&&left===0)stage()}else{flower(g,0,8,1.6,'#ffd166');tone(510)}},yes?'yes':'no')});
   }stage();
 }
 if(key==='puzzle'){
   let pictures=['lamb','garden','ark','village','rainbow','hearts','family'];
   function stage(){nextRound();let size=batch(goal-count,6),cols=size<=2?size:3,rows=size<=3?1:2,W=300,H=rows===1?132:216,px=30,py=168,defs=E('defs',{},p),id='p300-'+session.id+'-'+round,pic=E('g',{id},defs),type=pictures[(n+round+chapter)%pictures.length];
     R(pic,0,0,W,H,'#bce8fa');P(pic,'M0 '+H*.58+'Q150 '+H*.35+' 300 '+H*.6+'V'+H+'H0Z','#8ac86b');rainbow(pic,150,H*.59,.95);
     if(type==='garden'){for(let i=0;i<5;i++)flower(pic,30+i*60,H*.84,1.25,C[(i+n)%6])}
     else if(type==='ark'){P(pic,'M44 '+H*.68+'H256L225 '+H*.94+'H75Z','#b67b50','#886040',3);for(let i=0;i<3;i++)animal(pic,['rabbit','bird','lamb'][i],90+i*60,H*.58,.55)}
     else if(type==='village'){house(pic,85,H*.78,.9,C[n%6]);house(pic,220,H*.78,.75,C[(n+2)%6])}
     else if(type==='hearts'){for(let i=0;i<3;i++)U(pic,'heart',70+i*80,H*.55+(i%2)*25,.86)}
     else if(type==='family'){U(pic,'lamb',90,H*.66,.72);U(pic,'lamb',210,H*.66,.68)}
     else if(type==='rainbow'){U(pic,'cloud',50,H*.3,.65);U(pic,'cloud',255,H*.24,.65);star(pic,150,H*.78,1)}
     else U(pic,'lamb',150,H*.62,.95);
     board(p,px-6,py-6,W+12,H+12);let cells=[];
     for(let row=0;row<rows;row++){let cc=row===0?cols:size-cols;for(let col=0;col<cc;col++){let w=W/cc,h=H/rows;cells.push({x:col*w,y:row*h,w,h})}}
     function piece(parent,i,x,y,scale=1,opacity=1){let c=cells[i],g=G(parent,x,y,scale),s=E('svg',{x:-c.w/2,y:-c.h/2,width:c.w,height:c.h,viewBox:c.x+' '+c.y+' '+c.w+' '+c.h,overflow:'hidden',opacity},g);E('use',{href:'#'+id},s);R(g,-c.w/2,-c.h/2,c.w,c.h,'none',4,'#fff8e8',3);hit(g,-c.w/2,-c.h/2,c.w,c.h);return g}
     let targets=cells.map((c,i)=>{let x=px+c.x+c.w/2,y=py+c.y+c.h/2,g=piece(p,i,x,y,1,Math.max(.35,pa.guideOpacity||.4));return {g,x,y,w:c.w,h:c.h,match:i}});
     let remaining=order(cells.map((_,i)=>i)),tray=null;
     function deal(){if(tray)tray.remove();tray=G(p);let list=remaining.splice(0,Math.min(calm?2:3,remaining.length)),left=list.length,sources=list.map((i,j)=>{let x=180+(j-(list.length-1)/2)*108,y=470,c=cells[i],scale=Math.min(.88,96/c.w,102/c.h),g=piece(tray,i,x,y,scale);return {g,x,y,match:i}});
       pairSources(sources,targets.filter(t=>!t.done),(s,t)=>{t.g.replaceChildren();piece(t.g,t.match,0,0);left--;let finished=award(t.x,t.y);if(finished)return;if(!left){if(remaining.length)deal();else stage()}});
     }deal();
   }stage();
 }
 if(key==='trace'){
   function stage(){nextRound();let size=batch(goal-count,calm?4:5),pts=Array.from({length:size},(_,i)=>[180+Math.sin((n+round)*.8+i*1.7)*102,500-i*(300/Math.max(1,size-1))]),idx=0,nodes=[];
     let d=pts.map((q,i)=>(i?'L':'M')+q.join(' ')).join(' ');P(p,d,'none','#47765d55',80);P(p,d,'none','#f7e5a9',Math.max(68,pa.pathWidth));let path=P(p,d,'none','#fff6d3',3);path.setAttribute('stroke-dasharray','6 9');
     pts.forEach(([x,y],i)=>{let g=G(p,x,y);star(g,0,0,1.13);hit(g,-33,-33,66,66);g.setAttribute('opacity',i===0?'1':'.58');nodes.push(g);makeTap(g,'waypoint',i,()=>step(i))});let lamb=U(p,'lamb',pts[0][0],pts[0][1]+40,.46);lamb.style.pointerEvents='none';
     function step(i){if(i!==idx){tone(430);return}let [x,y]=pts[i];nodes[i].setAttribute('opacity','.28');nodes[i].style.pointerEvents='none';transform(lamb,x,y+40,.46);idx++;if(nodes[idx])nodes[idx].setAttribute('opacity','1');if(!award(x,y)&&idx===size)stage()}
     state.move=q=>{if(idx<size&&Math.hypot(q.x-pts[idx][0],q.y-pts[idx][1])<35)step(idx)};
   }stage();
 }
 if(key==='grow'){
   function stage(){nextRound();let size=Math.min(goal-count,Math.min(4,pa.maxPlantsPerScene)),left=size;watering(p,285,550,.72).style.pointerEvents='none';
     for(let i=0;i<size;i++){let [x,y]=pos(i,2,250,160),g=G(p,x,y),step=0;pot(g,0,28,1.12);let plant=G(g);P(plant,'M0 15Q-3-8 0-22','none','#57975d',5);O(plant,-10,-10,11,5,'#73b76c');hit(g,-62,-69,124,122);makeTap(g,'plant',i,()=>{if(step>=pa.actionsPerPlant)return;step++;water(x,y);plant.replaceChildren();if(step>=pa.actionsPerPlant){g.style.pointerEvents='none';flower(plant,0,1,2,C[(i+n+round)%6]);left--;if(!award(x,y)&&left===0)stage()}else{P(plant,'M0 15V-30','none','#57975d',5);O(plant,-12,-15,14,7,'#79bd74');O(plant,12,-25,14,7,'#79bd74');tone(580)}})}
   }stage();
 }
 if(key==='deliver'){
   function stage(){nextRound();let size=Math.min(goal-count,pa.maxRecipientsPerScene,3),types=order(itemTypes.slice(0,Math.min(6,pa.objectTypes))),animals=['rabbit','bird','lamb','elephant','giraffe','fish'],targets=[],sources=[],left=size;
     for(let i=0;i<size;i++){let x=180+(i-(size-1)/2)*112,y=270,g=boxAt(x,y,100,140),m=types[(i+round+n)%types.length],animalType=animals[(i+round+n)%animals.length];animal(g,animalType,0,-18,animalType==='lamb'?.68:.9);item(g,m,0,46,.8);targets.push({g,x,y,w:100,h:140,match:m,animalType})}
     order(targets).forEach((t,i)=>{let x=180+(i-(size-1)/2)*112,y=458,g=boxAt(x,y,94,94);item(g,t.match,0,0,1.2);sources.push({g,x,y,match:t.match})});
     pairSources(sources,targets,(s,t)=>{t.g.replaceChildren();R(t.g,-50,-70,100,140,'#fff8e8',15);animal(t.g,t.animalType,0,-17,t.animalType==='lamb'?.75:1);item(t.g,t.match,0,45,.9);let h=U(t.g,'heart',0,-75,.45);if(!prefs.reducedMotion&&h.animate)h.animate([{opacity:.25},{opacity:1}],{duration:550});tone(740);left--;if(!award(t.x,t.y)&&left===0)stage()});
   }stage();
 }
 if(key==='memory'){
   let types=['lamb','rabbit','bird','fish','elephant','giraffe'],cards=[],first=null,preview=0,blocked=0,wrong=[];
   function stage(){nextRound();first=null;wrong=[];blocked=0;let size=Math.min(goal-count,calm?2:Math.min(4,pa.maxPairsPerBoard)),chosen=order(types).slice(0,size),deck=order(chosen.flatMap(t=>[t,t]));cards=[];preview=calm?0:Math.max(.8,pa.previewMs/1000);let cols=size===3?3:2,w=cols===3?100:126,h=size===4?78:size===3?110:126,sy=size===4?200:245,dx=cols===3?112:162;
     deck.forEach((type,i)=>{let x=180+(i%cols-(cols-1)/2)*dx,y=sy+Math.floor(i/cols)*(h+15),g=G(p,x,y),c={g,type,x,y,done:false,face:true,w,h};cards.push(c);tag(g,'card',i,type);draw(c,true);click(g,()=>choose(c),'Animal '+type)});cards[0].g.dataset.suggest='yes';
   }
   function draw(c,on){c.face=on;c.g.replaceChildren();R(c.g,-c.w/2,-c.h/2,c.w,c.h,on?'#fff8e8':'#b6d7bc',13,'#fff',2);if(on)animal(c.g,c.type,0,2,c.type==='lamb'?Math.min(.75,c.h/160):Math.min(1.25,c.h/95));else U(c.g,'heart',0,0,.72);if(first===c)R(c.g,-c.w/2+2,-c.h/2+2,c.w-4,c.h-4,'none',13,'#26734c',4);if(c.done){star(c.g,c.w/2-15,-c.h/2+15,.45);c.g.style.pointerEvents='none'}c.g.dataset.face=on?'up':'down'}
   function choose(c){if(preview>0||blocked>0||c.done||c===first)return;if(!first){first=c;draw(c,true);cards.forEach(z=>z.g.dataset.suggest=!z.done&&z!==c&&z.type===c.type?'yes':'no');scheduleCue();return}let a=first;first=null;draw(c,true);if(a.type===c.type){a.done=c.done=true;draw(a,true);draw(c,true);if(!award(c.x,c.y)&&cards.every(z=>z.done))stage()}else{if(calm){first=c;draw(a,true);draw(c,true);cards.forEach(z=>z.g.dataset.suggest=!z.done&&z!==c&&z.type===c.type?'yes':'no');scheduleCue()}else{draw(a,true);wrong=[a,c];blocked=Math.max(.5,pa.revealMs/1000)}tone(430)}}
   state.tick=dt=>{if(preview>0){preview-=dt;if(preview<=0)cards.forEach(c=>draw(c,false))}if(blocked>0){blocked-=dt;if(blocked<=0){wrong.forEach(c=>draw(c,false));wrong=[]}}};stage();
 }
 if(key==='sort'){
   let colorRound=n>=6&&n%2===0,shapes=colorRound?['rojo','azul','amarillo','verde','morado','naranja']:['circle','star','heart','triangle','square','diamond'];const colorsSort={rojo:'#e65f77',azul:'#559bd4',amarillo:'#e9c84b',verde:'#75b97d',morado:'#a78bd3',naranja:'#ea9e55'};function sortArt(g,m,scale,variant=0){if(!colorRound)return item(g,m,0,0,scale);let a=G(g,0,0,scale),c=colorsSort[m];if(variant%3===1)R(a,-24,-24,48,48,c,8,'#8d8792',2);else if(variant%3===2)P(a,'M0-29L27 23H-27Z',c,'#8d8792',2);else O(a,0,0,26,26,c,'#8d8792',2);return a}
   function stage(){nextRound();let total=shapes.slice(0,Math.min(6,pa.categoryCount)),size=Math.min(goal-count,calm?4:6,pa.maxObjectsPerScene),num=Math.min(total.length,calm?3:4,size),types=Array.from({length:num},(_,i)=>total[(round+i+n)%total.length]),targets=[],sources=[],left=size;
     types.forEach((m,i)=>{let x=180+(i-(types.length-1)/2)*82,y=245,g=boxAt(x,y,76,90);sortArt(g,m,1.1);targets.push({g,x,y,w:76,h:90,match:m})});
     order(Array.from({length:size},(_,i)=>types[i%types.length])).forEach((m,i)=>{let cols=calm?2:3,[x,y]=pos(i,cols,400,110),g=boxAt(x,y,90,90);sortArt(g,m,1.28,i+round+1);sources.push({g,x,y,match:m})});
     pairSources(sources,targets,(s,t)=>{left--;if(!award(t.x,t.y)&&left===0)stage()},true);
   }stage();
 }
 if(key==='stack'){
   function stage(){nextRound();let size=batch(goal-count,n<=3?8:Math.min(6,pa.stageMaxPieces||6)),colors=C.slice(),slots;
     // V2: each roof and doorway belong to exactly one facade. Preserve stage size and match indices.
     if(size===1)slots=[[180,310,'complete']];
     else if(size===2)slots=[[180,310,'wallDone'],[180,225,'roof']];
     else if(size===3)slots=[[180,310,'wall'],[180,225,'roof'],[180,340,'door']];
     else if(size===4)slots=[[105,310,'wallDone'],[255,310,'wallDone'],[105,225,'roof'],[255,225,'roof']];
     else if(size===5)slots=[[105,310,'wallDone'],[255,310,'wall'],[105,225,'roof'],[255,225,'roof'],[255,340,'door']];
     else if(size===6)slots=[[105,310,'wall'],[255,310,'wall'],[105,225,'roof'],[255,225,'roof'],[105,340,'door'],[255,340,'door']];
     else if(size===7)slots=[[105,310,'wallBare'],[255,310,'wall'],[105,225,'roof'],[255,225,'roof'],[105,279,'window'],[105,340,'door'],[255,340,'door']];
     else slots=[[105,310,'wallBare'],[255,310,'wallBare'],[105,225,'roof'],[255,225,'roof'],[105,279,'window'],[255,279,'window'],[105,340,'door'],[255,340,'door']];
     P(p,'M27 376Q21 359 63 359H300Q341 359 333 389H38Z','#b3ab90','#7e8875',3);
     function shape(g,t,col,s=1,a=1){let z=G(g,0,0,s);z.setAttribute('opacity',a);
       function roof(z){P(z,'M-59 20L0-35L59 20Z','#d87573','#9f545d',2);P(z,'M-49 12L0-32L49 12','none','#f4b29e',3);P(z,'M-35 7H35M-19-8H19','none','#bd6569',1.5)}
       function door(z,y=0){R(z,-16,y-23,32,46,'#a86e48',6,'#744e39',2);R(z,-10,y-17,20,34,'#bf875b',4);R(z,6,y,4,4,'#ffe098',2)}
       function windowArt(z,y=-27){R(z,-23,y-15,46,29,'#bde9f5',5,'#fff8e8',3);P(z,'M0 '+(y-13)+'V'+(y+12)+'M-21 '+y+'H21','none','#fff8e8',2)}
       function wall(z,done,bare=false){R(z,-54,-55,108,104,col,6,'#9c795e',2);R(z,-54,41,108,8,'#ad8e68',2);if(!bare)windowArt(z);if(done)door(z,26)}
       if(t==='roof')roof(z);else if(t==='door')door(z);else if(t==='window')windowArt(z,0);else if(t==='complete'){wall(z,true);roof(G(z,0,-75))}else wall(z,t==='wallDone',t==='wallBare');return z
     }
     let built=0,tray=null;function deal(){if(tray)tray.remove();tray=G(p);let k=Math.min(2,size-built),offset=built,ts=[],ss=[],left=k;
       slots.slice(built,built+k).forEach(([x,y,t],i)=>{let g=G(p,x,y),col=colors[(n+round+offset+i)%6];shape(g,t,col,1.15,pa.guideOpacity??.4);let width=t==='roof'?136:t==='door'||t==='window'?60:124,height=t==='roof'?65:t==='door'?62:t==='window'?51:120;hit(g,-width/2,t==='roof'?-40:-height/2,width,height);ts.push({g,x,y,w:width,h:height,match:offset+i,type:t,col})});
       order(ts).forEach((t,i)=>{let x=180+(i-(k-1)/2)*120,y=495,g=G(tray,x,y);R(g,-52,-53,104,106,'#fff8e8',16,'#fff',2);shape(g,t.type,t.col,t.type==='complete'?.48:.82);ss.push({g,x,y,match:t.match})});
       pairSources(ss,ts,(s,t)=>{t.g.replaceChildren();shape(t.g,t.type,t.col,1.15);t.g.style.pointerEvents='none';left--;if(award(t.x,t.y))return;if(!left){built+=k;if(built===size)stage();else deal()}});
     }deal();
   }stage();
 }
 return state;
}
makeEngine=function(key,l,p){return l.number<=3&&key!=='stack'?earlyEngine(key,l,p):make300(key,l,p)};
