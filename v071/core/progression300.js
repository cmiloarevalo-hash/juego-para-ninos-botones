
'use strict';
// Shared 30-level progression. Retain the first 3 levels and all saved IDs.
function nextPlayable(g){let lv=levels.filter(l=>l.gameId===g.id);return lv.find(l=>available(l)&&!data.completedLevelIds.includes(l.id))||lv[0]}
nextAvailable=nextPlayable;
const oldMap300=map;
map=function(g){
 game=g;reset('map',g.key);navGame(()=>openGames(),'map');pTitle(g.name);
 const current=nextPlayable(g);
 let sc=div('p-level-scroll'),groups=div('p-level-groups','',sc),currentBtn;
 const chapters=['Amor','Bondad','Alegría'];
 for(let chapter=0;chapter<3;chapter++){
   let block=div('p-chapter','',groups);let title=div('p-chapter-title',chapters[chapter],block);let completed=levels.filter(l=>l.gameId===g.id&&l.number>chapter*10&&l.number<=chapter*10+10&&data.completedLevelIds.includes(l.id)).length;let ct=div('p-chapter-count','★ '+completed+' / 10',title);
   let grid=div('p-level-grid','',block);
   levels.filter(l=>l.gameId===g.id&&Math.floor((l.number-1)/10)===chapter).forEach(l=>{
      let won=data.completedLevelIds.includes(l.id),unlocked=available(l),b=btn('','p-level-tile '+(won?'done':unlocked?'ready':'locked'),()=>intro(l),grid);b.dataset.level=l.id;b.disabled=!unlocked;b.setAttribute('aria-label','Nivel '+l.number+(won?', completado':unlocked?', disponible':', bloqueado'));
      if(unlocked){let s=E('svg',{viewBox:'-30 -30 60 60',class:'p-level-star','aria-hidden':'true'},b);star(s,0,0,1);T(s,0,7,String(l.number),18,'#654c26')}else{iconSVG(b,'lock');let t=div('p-level-num',String(l.number),b)}
      if(l.id===current.id){b.classList.add('p-current');currentBtn=b}
   })
 }
 let b=div('p-map-play');ib('play','Jugar siguiente nivel',()=>intro(current),b,'p-primary');
 if(currentBtn){requestAnimationFrame(()=>{if(view==='map'&&currentBtn.isConnected){let a=currentBtn.getBoundingClientRect(),c=sc.getBoundingClientRect();sc.scrollTop+=Math.max(0,a.top-c.top-c.height*.4)}})}
};
visualProgress=function(p){let g=div('p-progress','',p),goal=level.goal,count=session?.count||0,max=Math.min(goal,10);for(let i=0;i<max;i++){let d=div('p-heart'+(Math.floor(count*max/goal)>i?' filled':''),'',g),s=E('svg',{viewBox:'-30 -30 60 60'},d);U(s,'heart',0,0,.9);d.setAttribute('aria-hidden','true')}g.setAttribute('aria-label',count+' de '+goal);return g};
update=function(){if(!session)return;let c=document.querySelector('#counter');if(c)c.textContent=session.count+' de '+level.goal;let g=ui.querySelector('.p-progress');if(g){g.setAttribute('aria-label',session.count+' de '+level.goal);let max=g.children.length;[...g.children].forEach((e,i)=>e.classList.toggle('filled',i<Math.floor(session.count*max/level.goal)))}};
// Chapter ambience is applied only to the game landscape, not touch objects.
const reset300=reset;
reset=function(v,key='catch',variant=1){reset300(v,key,variant);if(['play','intro','complete'].includes(v)&&variant>=4){let ch=Math.floor((variant-1)/10);let deco=G(land);deco.style.pointerEvents='none';if(ch===1){for(let i=0;i<5;i++)flower(deco,20+i*80,605-(i%2)*16,.55,C[(i+variant)%6])}if(ch===2){for(let i=0;i<6;i++)star(deco,18+(i*67)%325,130+(i*31)%100,.3)} }};
const complete300=complete;
complete=function(){let l=level;complete300();if(l?.number===10||l?.number===20||l?.number===30){let b=ui.querySelector('.p-message');if(b){let t=document.createElement('div');t.className='p-chapter-reward';t.textContent=l.number===30?'★ ★ ★':'★ ★';b.append(t)}if(l.number===30)speak(game.key+'_win','end')}};
// Clear repeated catalogue scenery on Android as well; on web the web layer adds its own version label.
const baseCatalog300=catalog;
catalog=function(page=catalogPage){baseCatalog300(page);land.replaceChildren();let d=E('defs',{},land),bg=grad(d,'catalog300Bg',['#e9f5df','#d3e9d3']);R(land,-2,-1000,364,2640,bg)};
