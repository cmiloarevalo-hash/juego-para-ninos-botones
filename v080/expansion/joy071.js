
'use strict';
// The approved celebration: one meaning per symbol, no automatic advance.
const KID_MOTTO='Jesús me ama por siempre';
function kidSvg(p,markup,cls){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 120 110');s.setAttribute('class',cls);s.setAttribute('aria-hidden','true');s.innerHTML=markup;p.append(s);return s
}
function kidCopito(p,role){
 let sign=role==='discover'?'<g transform="translate(84 70)"><circle cx="0" cy="0" r="17" fill="#c4ebf7" stroke="#486c8a" stroke-width="5"/><path d="M12 13L26 29" stroke="#486c8a" stroke-width="9" stroke-linecap="round"/><path d="M-8-7L-2-10" stroke="white" stroke-width="3" stroke-linecap="round"/></g>':role==='celebrate'?'<path d="M60 106C23 84 40 67 60 82C80 67 97 84 60 106Z" fill="#e78aa4" stroke="#b85d78" stroke-width="2"/>':'<g transform="translate(91 65) rotate(16)"><path d="M-9 15V-8Q-9-15-4-15Q0-15 0-9V-18Q4-24 8-18V-9Q13-17 16-10V-2Q23-6 23 2L16 20Z" fill="#f2c78e" stroke="#9d7353" stroke-width="2.3" stroke-linejoin="round"/><path d="M22-19L29-25M27-10L36-11" stroke="#d49f57" stroke-width="3" stroke-linecap="round"/></g>';
 return kidSvg(p,'<ellipse cx="60" cy="83" rx="39" ry="9" fill="#829f95" opacity=".16"/><rect x="37" y="63" width="13" height="27" rx="6" fill="#af9480"/><rect x="68" y="63" width="13" height="27" rx="6" fill="#af9480"/><ellipse cx="24" cy="42" rx="17" ry="10" fill="#e5aeb6" transform="rotate(25 24 42)"/><ellipse cx="96" cy="42" rx="17" ry="10" fill="#e5aeb6" transform="rotate(-25 96 42)"/><path d="M32 70C12 59 16 36 30 30C21 9 47 5 60 17C77 1 100 14 92 30C111 38 109 63 88 70C92 88 68 89 60 79C45 92 27 86 32 70Z" fill="#fff9e9" stroke="#b7a398" stroke-width="2"/><ellipse cx="60" cy="49" rx="26" ry="26" fill="#e8cdb5"/><ellipse cx="51" cy="44" rx="3.1" ry="4.5" fill="#51475b"/><ellipse cx="69" cy="44" rx="3.1" ry="4.5" fill="#51475b"/><circle cx="43" cy="55" r="5" fill="#e8a3b0"/><circle cx="77" cy="55" r="5" fill="#e8a3b0"/>'+ (role==='discover'?'<ellipse cx="60" cy="59" rx="5" ry="6" fill="#92667a"/>':'<path d="M52 56Q60 68 68 56" fill="none" stroke="#92667a" stroke-width="3" stroke-linecap="round"/>')+sign,'kid-copito kid-'+role)
}
function kidParty(p){
 let colors=['#eb8fa8','#e6b34f','#82bcca','#9d89cd','#8dc297'];let shapes='';
 for(let i=0;i<18;i++){let x=7+(i*37)%106,y=5+(i*29)%91,c=colors[i%5];shapes+=i%3===0?'<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+c+'"/>':'<rect x="'+x+'" y="'+y+'" width="5" height="9" rx="1.5" fill="'+c+'" transform="rotate('+(i*37%180)+' '+x+' '+y+')"/>'}
 return kidSvg(p,'<g class="kid-confetti">'+shapes+'</g><g transform="translate(58 57)"><path d="M-33 27L-13-27L32 10Z" fill="#e9b255" stroke="#ae7842" stroke-width="2.5" stroke-linejoin="round"/><path d="M-28 9L5-12M-32 22L19 1" stroke="#f9df91" stroke-width="6"/><ellipse cx="9" cy="-8" rx="29" ry="8" transform="rotate(40 9 -8)" fill="#d78dad" stroke="#ae7842" stroke-width="2"/><path d="M15-24Q22-43 36-37M29-9Q48-18 49-30M35 4Q57 9 59-3" fill="none" stroke="#8db7d6" stroke-width="4" stroke-linecap="round"/></g>','kid-party')
}
function kidGuide(text,file,force=false){
 if(!prefs.voice&&!force)return;exStopAudio();guideSay(text,()=>exSpeak('audio/guide/'+file+'.wav',force))
}
function kidReward(root,actions,base=false){
 const layer=exEl('ex-overlay kid-reward-layer',root),card=exEl('ex-reward kid-reward',layer);
 layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','¡Muy bien!');
 const hero=exEl('kid-reward-art',card);kidParty(hero);kidCopito(hero,'celebrate');if(prefs.reducedMotion)hero.classList.add('kid-no-motion');
 exEl('ex-win-title',card,'¡Muy bien!');if(actions.saveFailed)exEl('ex-art-status',card,'No se pudo guardar. Sigue pintando para descargar tu dibujo.');
 const add=(p,icon,label,fn,cls,aria,action)=>{
 let b=exBtn(p,icon,label,fn,'ex-large kid-action '+cls,{nav:true});if(aria)b.setAttribute('aria-label',aria);if(action)b.dataset.exAction=action;return b
 };
 if(actions.next)add(card,'🌟','Siguiente',actions.next,'ex-next',base?'Siguiente nivel':'Siguiente','next');
 const row=exEl('kid-reward-row',card);
 add(row,actions.art?'🖍️':'↻',actions.art?'Seguir pintando':'Otra vez',actions.repeat,'ex-repeat',base?'Repetir nivel':actions.art?'Seguir pintando':'Otra vez','repeat');
 add(row,'🗺️','Niveles',actions.back,'ex-back','Niveles','back');
 const home=add(card,'🏠','Juegos',actions.home,'ex-home',base?'Menú principal: elegir otro juego':'Juegos','home');
 if(!actions.next){home.dataset.exAction='next';home.setAttribute('aria-label',base?'Otro minijuego':'Otros juegos')}
 let replay=exBtn(card,'🔊','Escucha',()=>kidGuide('¡Muy bien!','joy073',true),'kid-reward-listen',{nav:true,sound:false});
 kidGuide('¡Muy bien!','joy073');
}
exFinish=function(){
 if(!exActive())return;let s=exState;s.finished=true;exCompleteId();s.root.dataset.resultHold='true';
 // Preserve the completed scene before showing the celebration. Cancel on navigation.
 let timer=setTimeout(()=>{if(exState!==s||view!=='ex-play')return;delete s.root.dataset.resultHold;exTone(undefined,true);
 kidReward(s.root,{art:['draw','fill'].includes(s.g.mode),saveFailed:s.artSaveFailed,next:s.n<30?()=>exStart(s.g,s.n+1):null,repeat:()=>exStart(s.g,s.n),back:()=>exMap(s.g),home:()=>catalog()});},2400);
 s.cleanups.push(()=>clearTimeout(timer));
};
complete=function(){
 let l=level,g=game;reset('complete',g.key,l.number);actors.replaceChildren();
 const next=byId(l.next);kidReward(ui,{next:l.number<30&&next&&available(next)?()=>start(next):null,repeat:()=>start(l),back:()=>map(g),home:()=>catalog(Math.floor(games.indexOf(g)/2))},true)
};
// One companion illustration at the catalogue entrance; a magnifier at the activity selector.
// No repetitive mascot overlay during the activity.
const kidCatalogue=catalog;
catalog=function(page=0){
 let out=kidCatalogue(page),banner=ui.querySelector('.ex-catalog-banner');if(banner){
 const panel=exEl('kid-welcome',banner);kidCopito(panel,'accompany');exEl('kid-motto',panel,KID_MOTTO);
 let b=exBtn(panel,'🔊','Escucha',()=>kidGuide(KID_MOTTO,'motto071',true),'kid-reward-listen',{nav:true,sound:false});}
 return out
};
const kidMap=exMap;
exMap=function(g){
 kidMap(g);let bar=ui.querySelector('.ex-nav .ex-listen');
 if(bar){let icon=bar.querySelector('.ex-icon');if(icon){icon.replaceChildren();kidCopito(icon,'discover');}bar.setAttribute('aria-label','Descubre: escuchar cómo jugar');let t=bar.querySelector('.ex-label');if(t)t.textContent='Descubre'}
};

const artInstruction072=exInstruction;
exInstruction=function(force=false){
 if(exState&&['draw','fill'].includes(exState.g.mode)){
  const draw=exState.g.mode==='draw';kidGuide(draw?'Pinta con tu dedo. Cuando quieras terminar, toca la estrella.':'Elige un color y toca el dibujo. Cuando quieras terminar, toca la estrella.',draw?'draw072':'fill072',force);
 }else artInstruction072(force)
};