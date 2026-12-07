
'use strict';
// Each level is a deterministic, bounded variant of its game's authored activity.
// 1–2 are unchanged. Chapters 1–3 vary arrangement and task length, not time pressure.
function exClone(x){return JSON.parse(JSON.stringify(x))}
function exSeed(g,n){let x=(Number(g.id.slice(1))*100003+n*7919)>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
function exShuffle(a,r){let z=a.slice();for(let i=z.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[z[i],z[j]]=[z[j],z[i]]}return z}
function exCycle(a,n,r){let out=[];while(out.length<n)out.push(...exShuffle(a,r));return out.slice(0,n)}
function exSeq(a,n,r){let out=[];for(let i=0;i<n;i++){let choices=a.filter(x=>x!==out.at(-1));out.push((choices.length?choices:a)[Math.floor(r()*(choices.length||a.length))])}return out}
function exMaze(n,r){
 const grid=n<11?3:4, max=grid===3?5:7, path=[0];
 // Monotone paths always connect opposite corners, without dead ends.
 let x=0,y=0;while(x<grid-1||y<grid-1){if(x===grid-1)y++;else if(y===grid-1)x++;else if(r()<.5)x++;else y++;path.push(y*grid+x)}
 if(n%2===0){return {grid,path:path.map(i=>Math.floor(i/grid)*grid+(grid-1-i%grid))}}
 return {grid,path};
}
const EX_ART_SUBJECTS=['flor','pez','barco','robot','cohete','árbol','helado','cometa','tortuga','tren','caracol','corazón','manzana','sombrero','abeja','regadera','paraguas','globos','seta','búho','estrella','camión','casa de pájaro','arcoíris','taza','luna','oveja','pastel'];
const EX_ART_NAMES=['Flor','Pez','Barco','Robot','Cohete','Árbol','Helado','Cometa','Tortuga','Tren','Caracol','Corazón','Manzana','Sombrero','Abeja','Regadera','Paraguas','Globos','Seta','Búho','Estrella','Camión','Casa de pájaro','Arcoíris','Taza','Luna','Oveja','Pastel'];
function exVariant(g,n){
 const r=exSeed(g,n),tier=Math.floor((n-1)/10),source=n%2?1:2,base=g.levels[source-1],l=exClone(base),m=g.mode,span=3+tier;
 l.voiceBase=source;l.prompt=EX_GENERIC[m]||base.prompt;l.number=n;l.chapter=tier+1;l.variant=n;l.title=base.title+' · '+n;
 // Keep each board small; introduce more turns rather than smaller targets.
 const nums=(max)=>Array.from({length:max},(_,i)=>i);
 const indexSeq=(arr,len)=>exCycle(arr,len,r);
 if(m==='draw'||m==='fill'){l.page='art'+(n-3);l.title=EX_ART_NAMES[n-3];l.prompt=m==='draw'?'Pinta con tu dedo. Elige los colores que quieras.':'Toca una parte del dibujo para llenarla de color.';return l}
 if(['find','shadow','half','orbit','observe','elevator'].includes(m)){l.targets=indexSeq(nums(l.items.length),span+1)}
 if(m==='emotion'){let order=exShuffle(nums(l.targets.length),r);l.targets=order.map(i=>base.targets[i]);l.situations=order.map(i=>base.situations[i])}
 if(m==='listen'){l.answer=indexSeq(nums(l.items.length),span+1)}
 if(m==='reveal'||m==='experiment'){let p=exShuffle(nums(l.items.length),r);l.items=p.map(i=>base.items[i]);if(l.results)l.results=p.map(i=>base.results[i])}
 if(['compose','dress'].includes(m)){l.items=exShuffle(l.items,r);l.slots=m==='dress'?Math.min(l.items.length,3+tier):Math.min(6,3+tier)}
 if(m==='care'){l.steps=base.steps.slice(); /* keep real-world care sequence */}
 if(['pattern','train','program','mirror','rhythm'].includes(m)){l.pattern=exSeq(nums(l.items.length),4+tier,r)}
 if(m==='story'){ /* narrative order remains meaningful; visual selection shuffled in renderer */ }
 if(m==='instrument'){let p=exShuffle(nums(l.notes.length),r);if(g.sound==='piano'){l.notes=[261,294,330,349,392,440,494].slice(0,5+tier);l.items=l.notes.map(()=> '🎹')}else{l.notes=p.map(i=>base.notes[i]);l.items=p.map(i=>base.items[i])}l.goal=l.notes.length}
 if(m==='count'){l.counts=indexSeq(nums(3+tier).map(i=>i+1),2+tier)}
 if(m==='compare'){l.scales=Array.from({length:span},()=>exShuffle([.55,.82,1.1],r))}
 if(m==='balance'){l.weights=indexSeq(nums(3+tier).map(i=>i+1),span)}
 if(m==='mix'){l.recipes=exCycle(base.recipes,span,r)}
 if(m==='switch'){l.states=base.states.map(()=>r()<.5?1:0);l.target=l.states.map(x=>r()<.6?1-x:x);if(l.states.every((v,i)=>v===l.target[i]))l.target[0]=1-l.target[0]}
 if(m==='dial'){l.target=exSeq(nums(l.states.length),span+1,r)}
 if(m==='inflate'){l.steps=indexSeq([3+tier,4+tier,5+tier],span,r)}
 if(m==='signal'){l.goal=span+1}
 if(['match','place','connect'].includes(m)){l.pairs=exShuffle(l.pairs,r)}
 if(m==='drag'){l.items=exShuffle(l.items,r);l.goal=l.items.length}
 if(m==='bins'){let p=exShuffle(nums(l.items.length),r);l.items=p.map(i=>base.items[i]);l.targets=p.map(i=>base.targets[i])}
 if(m==='maze'){Object.assign(l,exMaze(n,r))}
 if(m==='steer'||m==='step'){l.path=exSeq(nums(l.items.length),span+1,r)}
 if(m==='route'){l.routes=Array.from({length:span},()=>{let x=Math.floor(r()*3);return [0,1,2].map(i=>i===x?1:0)})}
 if(m==='turn'){l.order=exCycle(nums(l.items.length),span*2,r)}
 if(m==='share'){l.rounds=2+tier}
 if(m==='breathe'){l.cycles=3+tier}
 if(m==='slider'){l.marks=exSeq([25,50,75],span+1,r)}
 if(m==='hold'){l.goal=2+tier;l.seconds=1+tier*.2}
 if(m==='swipe'){l.directions=exSeq(['up','left','right'],span+1,r)}
 if(m==='slice'){l.items=exShuffle(l.items,r);l.goal=l.items.length}
 if(m==='rub'||m==='torch'){l.items=exShuffle(l.items,r);l.patches=4+tier}
 if(m==='missing'){l.sets=Array.from({length:span},()=>exShuffle(nums(l.items.length),r).slice(0,Math.min(4,l.items.length)));l.missing=l.sets.map(a=>Math.floor(r()*a.length))}
 if(m==='odd'){l.sets=Array.from({length:span},()=>{let [a,b]=exShuffle(nums(l.items.length),r),arr=Array(4+tier%2).fill(a),idx=Math.floor(r()*arr.length);arr[idx]=b;return arr});l.targets=l.sets.map(a=>a.findIndex(x=>a.filter(y=>y===x).length===1))}
 return exContextVariant(g,l,n,tier,r);
}
for(let g of EX_GAMES){g.levels[0].voiceBase=1;g.levels[1].voiceBase=2;for(let n=3;n<=30;n++)g.levels.push(exVariant(g,n))}
if(EX_GAMES.some(g=>g.levels.length!==30))throw Error('Expansion incomplete');
