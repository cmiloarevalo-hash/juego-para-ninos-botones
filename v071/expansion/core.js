
'use strict';
const EX_KEY='copitoExpansion070';
let exProgress={completed:[]},exGame=null,exState=null,exScroll=0,exCatalog=null,exAudio=new Audio(),exSpeechToken=0;
try{let s=JSON.parse(localStorage.getItem(EX_KEY)||localStorage.getItem('copitoExpansion060'));if(Array.isArray(s?.completed))exProgress.completed=[...new Set(s.completed.filter(id=>{let m=/^(G\d{3})-L(\d{2})$/.exec(id);return m&&EX_GAMES.some(g=>g.id===m[1])&&Number(m[2])>=1&&Number(m[2])<=30}))];}catch(_){}
exAudio.preload='auto';exAudio.setAttribute('playsinline','');
const exId=(g,n)=>g.id+'-L'+String(n).padStart(2,'0');
function exSave(){try{localStorage.setItem(EX_KEY,JSON.stringify(exProgress))}catch(_){}}
function exNode(tag,cls,parent,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(parent)parent.append(e);return e}
function exEl(cls,parent,text){return exNode('div',cls,parent,text)}
function exIcon(p,icon,cls='ex-icon'){return exEl(cls,p,icon)}
function exBtn(p,icon,label,fn,cls='ex-choice',opts={}){
 const b=exNode('button',cls,p);b.type='button';b.setAttribute('aria-label',label||icon);if(icon)exIcon(b,icon);if(label&&opts.label!==false)exEl('ex-label',b,label);
 b.addEventListener('click',e=>{if(opts.nav||exActive()){if(opts.sound!==false)exTone(opts.note);fn(e,b)}});return b;
}
function exActive(){return exState&&view==='ex-play'&&!exState.finished&&!exState.paused}
function exStopAudio(){exSpeechToken++;exAudio.pause();exAudio.onended=null;stopVoice()}
function exSpeak(path,force=false){if(!prefs.voice&&!force)return;exStopAudio();let token=exSpeechToken;exAudio.src=path;exAudio.play().catch(()=>{});return token}
function exInstruction(force=false){if(exState)exSpeak(exState.n<=2?'audio/extra/'+exState.g.id+'-'+exState.n+'.wav':'audio/guide/'+exState.g.mode+'.wav',force)}
const EX_SOUNDS={
 soft:[392,'sine',.13],piano:[523,'triangle',.21],drum:[130,'triangle',.12],chime:[660,'sine',.19],pop:[500,'sine',.09],bell:[784,'sine',.22],bird:[660,'sine',.1],wood:[240,'triangle',.12],water:[440,'sine',.15],click:[330,'triangle',.07],wind:[294,'sine',.2]
};
function exTone(note,win=false){
 if(!prefs.sfx)return;
 try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});
 const [f,type,d]=EX_SOUNDS[exState?.g.sound]||EX_SOUNDS.soft;
 const now=ac.currentTime,seq=win?[1,1.25,1.5]:[1];
 seq.forEach((ratio,i)=>{let o=ac.createOscillator(),a=ac.createGain(),t=now+i*.1;o.type=type;o.frequency.setValueAtTime((note||f)*ratio,t);
 if(['pop','bird','water'].includes(exState?.g.sound)&&!note)o.frequency.exponentialRampToValueAtTime(f*1.3,t+d*.6);
 a.gain.setValueAtTime(.001,t);a.gain.exponentialRampToValueAtTime(.035,t+.018);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(ac.destination);o.start(t);o.stop(t+d+.01)});
 }catch(_){}
}
function exClean(){exStopAudio();if(exState){for(const f of exState.cleanups)try{f()}catch(_){}exState=null}}
function exTimer(fn,ms){const s=exState;let t;const run=()=>{if(exState!==s||s.finished)return;if(s.paused){t=setTimeout(run,150);return}if(exActive())fn()};t=setTimeout(run,ms);s?.cleanups.push(()=>clearTimeout(t));return t}
function exInterval(fn,ms){let s=exState,t=setInterval(()=>{if(exState===s&&exActive())fn()},ms);s?.cleanups.push(()=>clearInterval(t));return t}
function exMark(b,on=true){if(b){b.dataset.hint=on?'yes':'no';b.classList.toggle('ex-highlight',on)}}
function exGood(b,yes=true){if(b)b.dataset.correct=yes?'yes':'no';return b}
function exNudge(b){if(!b)return;b.classList.remove('ex-wiggle');void b.offsetWidth;b.classList.add('ex-wiggle');}
function exShake(b){exNudge(b)} // Never lose progress or punish an incorrect touch.
function exSceneStyle(root,g){
 root.dataset.theme=g.theme;let st=EX_STAGES[g.stage],themes={
 paper:['#fffdf4','#f3debb','✎'],studio:['#ffedf5','#e6c7f1','✿'],music:['#dfe4fa','#c5b5e9','♫'],theatre:['#efd8ed','#ca9fb5','✦'],
 garden:['#c6e9f4','#a9d49a','❀'],forest:['#cfe4c1','#83bd95','♧'],nest:['#e6ecbe','#c2d598','✿'],ocean:['#c4edf6','#80b9dc','≈'],
 sky:['#c9ebfc','#e5f4f8','☁'],savanna:['#fff0c2','#dabd85','♧'],home:['#f9e8d9','#e7cdb7','⌂'],bath:['#e2f2fc','#c0ddf0','◌'],
 wardrobe:['#f6e0e5','#e6c7c0','✿'],kitchen:['#fff0ce','#e8c8ad','◦'],bedroom:['#d9d6ef','#a9b4df','✦'],
 playroom:['#fff4cb','#e5d7f4','✿'],road:['#daecf7','#bcc9cc','▧'],sand:['#fff0bf','#e0bb82','◦'],city:['#d9e8f8','#b9c7de','⌂'],
 lab:['#f0edf8','#d5e0e8','◌'],night:['#8191c8','#a5addb','✦'],picnic:['#e5f4ce','#f4dfbd','❀'],farm:['#e5edc4','#c5d49a','♧'],
 space:['#5d6a9f','#929acf','✦'],prehistoric:['#e4e8bd','#acbf93','♧'],island:['#d9f3ef','#ecd6a0','≈'],cave:['#9a9cb8','#676989','✦'],
 snow:['#edf8ff','#d2e6f3','❄'],adventure:['#e5e6f5','#c7b9dd','✦'],workshop:['#e2f0eb','#c1d2d1','◈']};
 let [a,b,mark]=themes[g.theme]||[st[2],st[2],'✿'];root.style.setProperty('--ex-bg1',a);root.style.setProperty('--ex-bg2',b);root.style.setProperty('--ex-accent',st[3]);
 const backdrop=exEl('ex-scenery',root);backdrop.setAttribute('aria-hidden','true');
 for(let i=0;i<8;i++){let k=exEl('ex-scenery-mark',backdrop,mark);k.style.left=(7+(i*37)%86)+'%';k.style.top=(8+(i*23)%83)+'%';k.style.fontSize=(24+i%3*12)+'px'}
 const hill=exEl('ex-hill',backdrop);hill.style.background=b;
}
function exHeader(parent,screen){
 let bar=exEl('ex-nav',parent);
 exBtn(bar,'🏠','Juegos',()=>catalog(), 'ex-navbtn ex-home',{nav:true});
 if(screen==='play'){
 exBtn(bar,'🗺️',['draw','fill'].includes(exGame.mode)?'Páginas':'Niveles',()=>exMap(exGame), 'ex-navbtn ex-back',{nav:true});
 exBtn(bar,'⏸','Pausa',()=>exPause(), 'ex-navbtn ex-pause',{nav:true});
 exBtn(bar,'🔊','Escucha',()=>exInstruction(true),'ex-navbtn ex-listen',{nav:true});
 }else{
 exEl('ex-headname',bar,exGame?.name||'Juego para niños');
 exBtn(bar,'🔊','Escucha',()=>exSpeak('audio/extra/'+exGame.id+'-1.wav',true),'ex-navbtn ex-listen',{nav:true});
 }
 return bar;
}
const exOldReset=reset;
reset=function(v,key='catch',variant=1){exClean();exOldReset(v,key,variant)};
function exRoot(g,v){reset(v);actors.replaceChildren();land.replaceChildren();let root=exEl('ex-root',ui);exSceneStyle(root,g);return root}
function exMap(g){
 exGame=g;let root=exRoot(g,'ex-map');exHeader(root,'map');let card=exEl('ex-map-body',root);
 exIcon(card,g.icon,'ex-cover-hero');exEl('ex-map-title',card,g.name);exEl('ex-map-stage',card,EX_STAGES[g.stage][1]);
 let paint=['draw','fill'].includes(g.mode);
 let current=g.levels.findIndex((l,i)=>!exProgress.completed.includes(exId(g,i+1)))+1;if(current===0)current=30;
 const play=exBtn(card,g.icon,paint?'Abrir cuaderno':'A jugar',()=>exStart(g,current),'ex-large ex-next',{nav:true});play.dataset.exContinue=current;
 for(let chapter=0;chapter<3;chapter++){
  const group=exEl('ex-level-chapter',card),heading=exEl('ex-chapter-caption',group,['Amor','Bondad','Alegría'][chapter]+' · '+(chapter*10+1)+'–'+(chapter*10+10));
  const grid=exEl('ex-level-grid30'+(paint?' ex-art-grid30':''),group);
  for(let n=chapter*10+1;n<=chapter*10+10;n++){
   let l=g.levels[n-1],done=exProgress.completed.includes(exId(g,n)),b=exBtn(grid,done?'⭐':paint?'📄':'🌟',String(n),()=>exStart(g,n),'ex-level-tile30'+(done?' ex-level-finished':'')+(n===current?' ex-level-current':''),{nav:true});
   b.dataset.exLevel=exId(g,n);b.setAttribute('aria-label',(paint?'Página ':'Nivel ')+n+' — '+l.title);if(paint){exEl('ex-page-label',b,l.title);exPaintPreview(g,n,b)}
  }
 }
}
function exStart(g,n){if(!g?.levels[n-1])return;
 exGame=g;let root=exRoot(g,'ex-play'),l=g.levels[n-1];
 exState={g,n,l,root,body:null,cleanups:[],count:0,goal:1,finished:false,paused:false,round:0};
 exHeader(root,'play');let title=exEl('ex-playtitle',root,g.name+' · '+n),p=exEl('ex-instruction',root,l.prompt);p.setAttribute('aria-live','polite');
 exState.progress=exEl('ex-progress',root);exState.body=exEl('ex-board',root);
 const mode=EX_MODES[g.mode];if(!mode)throw Error('Missing mode '+g.mode);mode(exState);
 exInstruction();
}
function exGoal(n){exState.goal=Math.max(1,n);exProgressView()}
function exProgressView(){
 let s=exState;if(!s?.progress)return;let n=Math.min(s.goal,10),p=s.progress;p.replaceChildren();p.setAttribute('aria-label',s.count+' de '+s.goal);
 for(let i=0;i<n;i++)exEl('ex-progress-dot'+(i<Math.floor(s.count*n/s.goal)?' filled':''),p,'♥');
}
function exStep(n=1){
 if(!exActive())return false;let s=exState;s.count=Math.min(s.goal,s.count+n);exProgressView();if(s.count>=s.goal){exFinish();return true}return false;
}
function exCompleteId(){let id=exId(exState.g,exState.n);if(!exProgress.completed.includes(id)){exProgress.completed.push(id);exSave()}}
function exFinish(){
 if(!exActive())return;let s=exState;s.finished=true;exCompleteId();exTone(undefined,true);
 const layer=exEl('ex-overlay',s.root),card=exEl('ex-reward',layer);exIcon(card,'🌟','ex-win-star');exEl('ex-win-title',card,'¡Muy bien!');exEl('ex-win-msg',card,['Jesús me ama por siempre','Gracias por compartir','¡Qué alegría!'][s.g.stage%3]);
 exBtn(card,s.n<30?s.g.icon:'🏠',s.n<30?'Siguiente':'Otros juegos',()=>s.n<30?exStart(s.g,s.n+1):catalog(),'ex-large ex-next',{nav:true}).dataset.exAction='next';
 exBtn(card,'↻','Otra vez',()=>exStart(s.g,s.n),'ex-large ex-repeat',{nav:true});
 exBtn(card,'🗺️','Actividades',()=>exMap(s.g),'ex-large ex-back',{nav:true});
}
function exPause(){
 if(!exState||exState.finished||exState.paused)return;let s=exState;s.paused=true;exStopAudio();
 let overlay=exEl('ex-overlay',s.root),card=exEl('ex-reward',overlay);exEl('ex-win-title',card,'Pausa');
 exBtn(card,s.g.icon,'Seguir',()=>{overlay.remove();s.paused=false},'ex-large ex-next',{nav:true}).dataset.exAction='resume';
 exBtn(card,'🏠','Juegos',()=>catalog(),'ex-large ex-home',{nav:true});
}
function exClear(){exState.body.replaceChildren();return exState.body}
function exTray(p,cls='ex-choices'){return exEl(cls,p)}
function exPrompt(p,icon,label){let b=exEl('ex-prompt',p);exIcon(b,icon,'ex-prompt-icon');if(label)exEl('ex-prompt-label',b,label);return b}
function exChoices(p,arr,handler,cls='ex-choices'){let row=exTray(p,cls);return arr.map((x,i)=>{let b=exBtn(row,x,'Opción '+(i+1),(e,b)=>handler(i,b),'ex-choice',{label:false});b.dataset.choice=String(i);return b})}
function exRandomOrder(n,offset=0){return Array.from({length:n},(_,i)=>(i+offset)%n)}
function exTarget(b,yes=true){exGood(b,yes);exMark(b,yes);return b}
function exPlayAudio(i){if(!exState)return;exSpeak('audio/extra/'+exState.g.id+'-'+exState.l.voiceBase+'-s'+i+'.wav',true)}
function exCatalogTile(g,p){const b=exBtn(p,g.icon,g.name,()=>{exScroll=exCatalog?.scrollTop||0;exMap(g)},'ex-catalog-tile',{nav:true});b.style.setProperty('--tile-bg',EX_STAGES[g.stage][2]);b.dataset.exGame=g.id;let visual=exEl('ex-tile-scenery',b);visual.setAttribute('aria-hidden','true');exEl('ex-tile-count',b,exProgress.completed.filter(x=>x.startsWith(g.id+'-')).length+' / 30');return b}
const exOriginalCatalog=catalog;
catalog=function(page=0){
 exClean();exOriginalCatalog(0);let old=ui.querySelector('.p-catalog-scroll');if(!old)return;
 let oldGrid=old.querySelector('.p-catalog-all');let nodes=[...oldGrid.children];oldGrid.replaceChildren();oldGrid.classList.remove('p-catalog','p-catalog-all');oldGrid.className='ex-catalog-groups';
 exCatalog=old;let top=exEl('ex-catalog-banner',oldGrid);exEl('ex-catalog-big',top,'100 juegos');exEl('ex-catalog-sub',top,'3000 niveles y actividades · v0.7.1');
 let quick=exEl('ex-quick',oldGrid);
 let section=exEl('ex-section',oldGrid);section.id='ex-base';exEl('ex-section-title',section,'🐑 Aventuras de Copito · 10');let grid=exEl('ex-catalog-grid',section);nodes.forEach(b=>{grid.append(b);b.addEventListener('click',()=>{exScroll=old.scrollTop},{capture:true})});
 const addJump=(text,id)=>{let b=exNode('button','ex-jump',quick,text);b.onclick=()=>{let dest=document.getElementById(id);old.scrollTop+=dest.getBoundingClientRect().top-old.getBoundingClientRect().top-4;exScroll=old.scrollTop}};
 addJump('🐑','#base'.replace('#','ex-'));
 EX_STAGES.forEach((st,i)=>{let sec=exEl('ex-section',oldGrid);sec.id='ex-stage-'+i;sec.style.setProperty('--stage-bg',st[2]);exEl('ex-section-title',sec,st[0]+' '+st[1]+' · 10');let grid=exEl('ex-catalog-grid',sec);EX_GAMES.filter(g=>g.stage===i).forEach(g=>exCatalogTile(g,grid));addJump(st[0],sec.id)});
 old.addEventListener('scroll',()=>{if(view==='catalog')exScroll=old.scrollTop},{passive:true});old.scrollTop=exScroll;
};
const EX_MODES={};
