
'use strict';
function exIndexBtn(b,i){b.dataset.index=i;return b}
function exChoiceRounds(s,targets,render,handler){
 exGoal(targets.length);let r=0;
 const next=()=>{if(exActive())render(r,targets[r],advance)};
 function advance(){if(!exStep()){r++;next()}}
 next();
}
function exSceneObject(p,icon,cls='ex-object'){return exIcon(p,icon,cls)}
function exChoiceBoard(s,targets,config={}){
 exChoiceRounds(s,targets,(r,target,advance)=>{
 const p=exClear();
 if(config.intro)config.intro(p,r,target);
 else exPrompt(p,config.promptIcon?.(r,target)||s.l.items[target],config.label||"Look for this drawing");
 let arr=config.arr?.(r,target)||s.l.items;
 let buttons=exChoices(p,arr,(i,b)=>{if(i===target){exNudge(b);advance()}else exShake(b)},config.cls||'ex-choices');
 buttons.forEach((b,i)=>exGood(b,i===target));
 });
}
EX_MODES.find=s=>exChoiceBoard(s,s.l.targets,{label:"Find this drawing"});
EX_MODES.shadow=s=>exChoiceBoard(s,s.l.targets,{intro:(p,r,t)=>{let v=exPrompt(p,s.l.items[t],"Find his shadow");v.querySelector('.ex-prompt-icon').classList.add('ex-shadow')}});
EX_MODES.half=s=>exChoiceBoard(s,s.l.targets,{intro:(p,r,t)=>{let b=exPrompt(p,s.l.items[t],"Find the other half");b.querySelector('.ex-prompt-icon').classList.add('ex-half-left')},arr:()=>s.l.items,cls:'ex-choices ex-halves'});
EX_MODES.emotion=s=>exChoiceBoard(s,s.l.targets,{intro:(p,r,t)=>{exSceneObject(p,s.l.situations[r],'ex-object ex-situation');exPrompt(p,s.l.items[t],"How does it feel?")}});
EX_MODES.observe=s=>{
 let n=0;const targets=s.l.targets;exGoal(targets.length);let p=s.body;
 function round(){p.replaceChildren();let target=targets[n];exPrompt(p,s.l.items[target],"Animal from the photo");let safari=exEl('ex-camera-scene',p);let idx=0,animal=exIcon(safari,s.l.items[idx],'ex-object'),btn;
 const go=exBtn(p,'➜',"Look at another one",()=>{idx=(idx+1)%s.l.items.length;animal.textContent=s.l.items[idx];exGood(btn,idx===target);exGood(go,idx!==target)},'ex-large ex-back');go.dataset.exAction='scan';
 btn=exBtn(p,'📷',"Take photo",()=>{if(idx===target){animal.classList.add('ex-photo-flash');if(!exStep()){n++;round()}}else exNudge(animal)},'ex-large ex-next');exGood(btn,idx===target);exGood(go,idx!==target)
 }round();
};
EX_MODES.odd=s=>{
 exGoal(s.l.sets.length);let r=0;
 function round(){let p=exClear(),arr=s.l.sets[r].map(i=>s.l.items[i]);exPrompt(p,'🔎',"Tap the one that's different");
 let bs=exChoices(p,arr,(i,b)=>{if(i===s.l.targets[r]){if(!exStep()){r++;round()}}else exShake(b)});bs.forEach((b,i)=>exGood(b,i===s.l.targets[r]))}
 round();
};
EX_MODES.missing=s=>{
 let r=0;exGoal(s.l.sets.length);function round(){let p=exClear(),arr=s.l.sets[r],missing=s.l.missing[r],target=arr[missing];
 let sample=exEl('ex-sample',p);arr.forEach(i=>exIcon(sample,s.l.items[i],'ex-sample-icon'));
 let row=exEl('ex-sequence',p);arr.forEach((i,j)=>exIcon(row,j===missing?'❔':s.l.items[i],j===missing?'ex-slot empty':'ex-slot'));
 let bs=exChoices(p,s.l.items,(i,b)=>{if(i===target){if(!exStep()){r++;round()}}else exShake(b)});bs.forEach((b,i)=>exGood(b,i===target))}
 round();
};
EX_MODES.listen=s=>{
 let r=0;exGoal(s.l.answer.length);
 function round(){let p=exClear(),target=s.l.answer[r];
 let speaker=exBtn(p,'🔊',"Listen to sound",()=>exPlayAudio(target),'ex-audio-button',{sound:false});speaker.dataset.exAction='listen';
 let hint=exPrompt(p,s.l.items[target],"Watch and listen");hint.classList.add('ex-audio-clue');
 let bs=exChoices(p,s.l.items,(i,b)=>{if(i===target){if(!exStep()){r++;round()}}else exShake(b)});bs.forEach((b,i)=>exGood(b,i===target));
 // The speaker can replay the sound without interrupting the spoken instruction.
 }round();
};
EX_MODES.reveal=s=>{
 const p=s.body,arr=s.l.items;exGoal(arr.length);let grid=exTray(p,'ex-reveal-grid');
 arr.forEach((item,i)=>{let b=exBtn(grid,s.l.cover,"Discover "+(i+1),()=>{if(b.dataset.open)return;b.dataset.open='1';b.querySelector('.ex-icon').textContent=item;b.classList.add('ex-revealed');b.disabled=true;exStep()},'ex-reveal');exGood(b);b.dataset.index=i});
};
EX_MODES.compose=s=>{
 let p=s.body,l=s.l,slots=l.slots||3;exGoal(slots);
 let stage=exEl('ex-compose-stage',p);if(l.base)exIcon(stage,l.base,'ex-compose-base');let tray=exEl('ex-composed',stage);
 exEl('ex-progress-caption',p,"Choose the ones you like the most");
 let bs=exChoices(p,l.items,(i,b)=>{let k=exIcon(tray,l.items[i],'ex-decoration');k.style.setProperty('--tilt',((s.count%3)-1)*8+'deg');exNudge(k);exStep()});bs.forEach(b=>exGood(b));
};
EX_MODES.dress=s=>{
 const p=s.body,l=s.l;exGoal(l.slots);let stage=exEl('ex-dress-stage',p);exIcon(stage,l.base,'ex-dress-base');let cloth=exEl('ex-dress-accessories',stage);
 let selected=new Set(),bs=exChoices(p,l.items,(i,b)=>{if(selected.has(i)){exShake(b);return}selected.add(i);let v=exIcon(cloth,l.items[i],'ex-wear');v.style.top=(18+(selected.size-1)*20)+'%';v.style.left=(selected.size%2?14:58)+'%';b.disabled=true;b.dataset.correct='no';exStep()});bs.forEach(b=>exGood(b));
};
EX_MODES.care=s=>{
 let p=s.body,l=s.l,r=0;exGoal(l.steps.length);let stage=exEl('ex-care-stage',p);let pet=exIcon(stage,l.pet,'ex-pet');let need=exIcon(stage,l.items[l.steps[0]],'ex-need');let history=exEl('ex-small-history',stage);
 let bs=exChoices(p,l.items,(i,b)=>{if(i!==l.steps[r]){exShake(b);return}exIcon(history,l.items[i],'ex-history-icon');exNudge(pet);if(!exStep()){r++;need.textContent=l.items[l.steps[r]];bs.forEach((z,j)=>exTarget(z,j===l.steps[r]))}else pet.classList.add('ex-happy')});
 bs.forEach((b,i)=>exTarget(b,i===l.steps[0]));
};
function exPattern(s,style='pattern'){
 let l=s.l,p=s.body,seq=l.pattern,r=0;exGoal(seq.length);
 let stage=exEl('ex-pattern-stage ex-pattern-'+style,p),model=exEl('ex-model',stage),answer=exEl('ex-sequence',stage);
 if(style==='program'){let a=exIcon(stage,'🤖','ex-robot-avatar');a.id='ex-robot-avatar'}
 if(style==='train')exIcon(stage,'🚂','ex-engine-icon');
 seq.forEach((x,i)=>{exIcon(model,l.items[x],'ex-slot');exIcon(answer,'·','ex-slot empty')});
 let bs=exChoices(p,l.items,(i,b)=>{if(i!==seq[r]){exShake(b);return}
 let a=answer.children[r];a.textContent=l.items[i];a.classList.remove('empty');
 if(style==='program'){let robot=stage.querySelector('.ex-robot-avatar'),d=[[0,-1],[1,0],[0,1],[-1,0]][i];s.robotX=Math.max(-50,Math.min(50,(s.robotX||0)+d[0]*14));s.robotY=Math.max(-20,Math.min(20,(s.robotY||0)+d[1]*8));robot.style.transform='translate('+s.robotX+'px,'+s.robotY+'px)'}
 if(!exStep()){r++;bs.forEach((z,j)=>exGood(z,j===seq[r]));answer.children[r].classList.add('ex-highlight')}});
 bs.forEach((b,i)=>exGood(b,i===seq[0]));answer.children[0].classList.add('ex-highlight');
}
EX_MODES.pattern=s=>exPattern(s);
EX_MODES.train=s=>exPattern(s,'train');
EX_MODES.program=s=>exPattern(s,'program');
EX_MODES.mirror=s=>{
 let p=s.body,l=s.l,r=0;exGoal(l.pattern.length);
 let board=exEl('ex-mirror-stage',p),left=exEl('ex-mirror-wing',board),right=exEl('ex-mirror-wing',board);
 l.pattern.forEach((x,i)=>{exIcon(left,l.items[x],'ex-mirror-dot');let b=exEl('ex-mirror-dot empty',right,'·');b.dataset.mirror=i});
 let bs=exChoices(p,l.items,(i,b)=>{if(i!==l.pattern[r]){exShake(b);return}let dest=right.children[r];dest.textContent=l.items[i];dest.classList.remove('empty');if(!exStep()){r++;bs.forEach((z,j)=>exGood(z,j===l.pattern[r]));exMark(right.children[r])}});
 bs.forEach((b,i)=>exGood(b,i===l.pattern[0]));exMark(right.children[0]);
};
EX_MODES.story=s=>{
 let p=s.body,l=s.l,r=0;exGoal(l.order.length);let stage=exEl('ex-story-stage',p);let frame=exIcon(stage,'📖','ex-story-frame');let row=exEl('ex-story-row',p);
 const bs=l.order.map((idx,i)=>{let b=exBtn(row,l.items[idx],"Story panel "+(i+1),()=>{if(i!==r){exShake(b);return}frame.textContent=l.items[idx];exNudge(frame);b.classList.add('ex-told');b.disabled=true;b.dataset.correct='no';if(!exStep()){r++;exTarget(bs[r])}},'ex-story-card',{label:false});return b});
 bs.forEach((b,i)=>exTarget(b,i===0));
};
EX_MODES.instrument=s=>{
 let l=s.l,p=s.body,seen=new Set();exGoal(l.goal);
 let stage=exEl('ex-music-stage',p),notes=exEl('ex-notes',stage);exIcon(stage,s.g.icon,'ex-instrument-icon');
 let row=exEl('ex-keys',p);row.dataset.keys=l.notes.length;let colors=['#e69bac','#f6ca70','#a6d29b','#91c9e5','#baa8e2','#edb4d9','#f0ad79'];
 l.notes.forEach((hz,i)=>{let b=exBtn(row,s.g.sound==='piano'?'♪':l.items[i],"Note "+(i+1),()=>{exTone(hz);exIcon(notes,'♫','ex-floating-note');while(notes.children.length>8)notes.firstChild.remove();exNudge(b);if(!seen.has(i)){seen.add(i);b.classList.add('ex-played');b.dataset.correct='no';exStep()}},'ex-key',{label:false,sound:false});b.style.background=colors[i%colors.length];exGood(b);});
};
EX_MODES.rhythm=s=>{
 const l=s.l,p=s.body;let r=0;exGoal(l.pattern.length);let pulse=exEl('ex-rhythm-pulse',p);exIcon(pulse,'♫','ex-object');let bs=exChoices(p,l.items,(i,b)=>{if(i!==l.pattern[r]){exShake(b);return}exNudge(pulse);exTone(i===0?130:i===1?370:520);if(!exStep()){r++;bs.forEach((z,j)=>exTarget(z,j===l.pattern[r]))}});
 bs.forEach((b,i)=>exTarget(b,i===l.pattern[0]));
};
EX_MODES.count=s=>{
 let r=0,added=0;exGoal(s.l.counts.length);
 function round(){let p=exClear(),goal=s.l.counts[r];let model=exEl('ex-count-model',p);for(let i=0;i<goal;i++)exIcon(model,'●','ex-count-dot');let tray=exEl('ex-count-tray',p);exIcon(tray,s.l.targetIcon,'ex-object');let contents=exEl('ex-count-items',tray);let b=exBtn(p,s.l.items[0],"Add One",()=>{added++;exIcon(contents,s.l.items[0],'ex-count-item');if(added===goal){if(!exStep()){r++;added=0;round()}}},'ex-large ex-next');exGood(b)}
 round();
};
EX_MODES.compare=s=>{
 let r=0;exGoal(s.l.scales.length);
 function round(){let p=exClear(),scales=s.l.scales[r],goal=scales.indexOf(s.l.kind==='big'?Math.max(...scales):Math.min(...scales));exPrompt(p,s.l.kind==='big'?'⬆️':'⬇️',s.l.kind==='big'?"The Biggest":"The smallest");let bs=exChoices(p,s.l.items,(i,b)=>{if(i===goal){if(!exStep()){r++;round()}}else exShake(b)},'ex-choices ex-compare');bs.forEach((b,i)=>{b.querySelector('.ex-icon').style.fontSize=(65*scales[i])+'px';exGood(b,i===goal)})}round();
};
EX_MODES.balance=s=>{
 let r=0,amount=0;exGoal(s.l.weights.length);
 function round(){let p=exClear(),need=s.l.weights[r];let balance=exEl('ex-balance',p),beam=exEl('ex-beam',balance),left=exEl('ex-pan left',beam),right=exEl('ex-pan right',beam);let fulcrum=exEl('ex-fulcrum',balance);fulcrum.textContent='▲';
 for(let i=0;i<need;i++)exIcon(left,s.l.items[0],'ex-weight');
 beam.style.transform='rotate(-10deg)';
 let b=exBtn(p,s.l.items[0],"Put fruit",()=>{amount++;exIcon(right,s.l.items[0],'ex-weight');beam.style.transform='rotate('+(-10+10*amount/need)+'deg)';if(amount===need){if(!exStep()){r++;amount=0;round()}}},'ex-large ex-next');exGood(b);
 }round();
};
EX_MODES.mix=s=>{
 let r=0,selected=[];exGoal(s.l.recipes.length);
 function round(){let p=exClear(),rec=s.l.recipes[r],model=exEl('ex-mix-recipe',p);exIcon(model,s.l.items[rec[0]],'ex-sample-icon');exIcon(model,'+','ex-sample-icon');exIcon(model,s.l.items[rec[1]],'ex-sample-icon');let bowl=exEl('ex-mix-bowl',p);exIcon(bowl,'🥣','ex-object');let contents=exEl('ex-mix-contents',bowl);
 let bs=exChoices(p,s.l.items,(i,b)=>{if(!rec.slice(0,2).includes(i)||selected.includes(i)){exShake(b);return}selected.push(i);b.disabled=true;b.dataset.correct='no';exIcon(contents,s.l.items[i],'ex-sample-icon');if(selected.length===2){bowl.style.background=rec[2];contents.textContent=rec[3];if(!exStep()){r++;selected=[];round()}}});bs.forEach((b,i)=>exGood(b,rec.slice(0,2).includes(i)));
 }round();
};
EX_MODES.experiment=s=>{
 let l=s.l,p=s.body;exGoal(l.items.length);let tank=exEl('ex-experiment-tank '+(s.g.theme==='ocean'?'ex-water-tank':'ex-magnet-tank'),p);exIcon(tank,s.g.theme==='ocean'?'🌊':'🧲','ex-experiment-bg');let result=exIcon(tank,'','ex-experiment-result');
 let used=new Set(),bs=exChoices(p,l.items,(i,b)=>{if(used.has(i))return;used.add(i);b.disabled=true;b.dataset.correct='no';result.textContent=l.items[i];result.dataset.effect=l.results[i];exNudge(result);exStep()});bs.forEach(b=>exGood(b));
};
EX_MODES.switch=s=>{
 let l=s.l,p=s.body,states=l.states.slice();exGoal(1);let model=exEl('ex-switch-model',p);l.target.forEach((on,i)=>{let el=exIcon(model,l.items[i],'ex-lamp');el.classList.toggle('ex-off',!on)});
 let stage=exEl('ex-switchboard',p),bs=l.items.map((x,i)=>exBtn(stage,x,"Switch "+(i+1),()=>{states[i]=1-states[i];render();if(states.every((v,j)=>v===l.target[j]))exStep()},'ex-switch',{label:false}));
 function render(){bs.forEach((b,i)=>{b.classList.toggle('ex-off',!states[i]);b.setAttribute('aria-pressed',!!states[i]);exGood(b,states[i]!==l.target[i])})}render();
};
EX_MODES.dial=s=>{
 let l=s.l,p=s.body,r=0,i=0;exGoal(l.target.length);let model=exPrompt(p,l.states[l.target[0]],"Turn to this drawing");let dial=exEl('ex-dial',p);let object=exIcon(dial,s.g.icon,'ex-dial-center');
 let buttons=l.states.map((x,j)=>{let b=exBtn(dial,x,"Position "+(j+1),()=>{i=j;object.textContent=x;object.style.transform='rotate('+(j*360/l.states.length)+'deg)';if(j===l.target[r]){if(!exStep()){r++;model.querySelector('.ex-prompt-icon').textContent=l.states[l.target[r]];buttons.forEach((z,k)=>exGood(z,k===l.target[r]))}}else exNudge(object)},'ex-dial-pos',{label:false});let a=(j/l.states.length)*Math.PI*2-Math.PI/2;b.style.left=(50+39*Math.cos(a))+'%';b.style.top=(50+39*Math.sin(a))+'%';return b});buttons.forEach((b,j)=>exGood(b,j===l.target[0]));
};
EX_MODES.elevator=s=>{
 let l=s.l,r=0;exGoal(l.targets.length);let p=s.body,model=exPrompt(p,l.items[l.targets[0]],"Visit this floor");let tower=exEl('ex-tower',p),floors=[];
 l.items.forEach((x,i)=>{let b=exBtn(tower,x,"Floor "+(i+1),()=>{if(i!==l.targets[r]){exShake(b);return}floors.forEach(z=>z.classList.remove('ex-visited'));b.classList.add('ex-visited');if(!exStep()){r++;model.querySelector('.ex-prompt-icon').textContent=l.items[l.targets[r]];floors.forEach((z,j)=>exGood(z,j===l.targets[r]))}},'ex-floor');floors.push(b)});floors.forEach((b,i)=>exGood(b,i===l.targets[0]));
};
EX_MODES.inflate=s=>{
 let r=0,steps=0,l=s.l;exGoal(l.steps.length);let p=s.body,stage=exEl('ex-inflate-stage',p),bubble=exEl('ex-bubble',stage,'✧');
 let b=exBtn(p,'🫧',"Blow bubbles",()=>{steps++;bubble.style.transform='scale('+(0.4+steps/l.steps[r]*.65)+')';if(steps===l.steps[r]){if(!exStep()){r++;steps=0;bubble.style.transform='scale(.4)';bubble.style.background=['#a7d9ec','#d0b4e8','#bce2cc'][r%3]}}},'ex-large ex-next');exGood(b);
};
EX_MODES.signal=s=>{
 let p=s.body,l=s.l,green=false;exGoal(l.goal);
 let street=exEl('ex-signal-stage',p),light=exIcon(street,'🛑','ex-signal-light'),person=exIcon(street,l.avatar||'🚶','ex-walker');let b;
 function set(on){green=on;light.textContent=green?'🟢':'🛑';light.classList.toggle('ex-green',on);exGood(b,green);b.disabled=!green}
 b=exBtn(p,'👣',"Walk",()=>{if(!green)return;exNudge(person);person.style.left=(14+(s.count+1)*65/l.goal)+'%';if(!exStep()){set(false);exTimer(()=>set(true),650)}},'ex-large ex-next');
 set(false);exTimer(()=>set(true),650);
};
