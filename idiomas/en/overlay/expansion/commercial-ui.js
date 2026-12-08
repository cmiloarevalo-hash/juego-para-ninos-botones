'use strict';
const commercialEdition=Object.freeze({name:COMMERCIAL_FULL?"Copito Full":"Copito Free",games:COMMERCIAL_FULL?100:20,levels:COMMERCIAL_FULL?3000:600});
const allowedExtra=new Set(EX_GAMES.map(g=>g.id));
const commercialMap=exMap,commercialStart=exStart;
exMap=function(g){if(g&&allowedExtra.has(g.id))return commercialMap(g)};
exStart=function(g,n){if(g&&allowedExtra.has(g.id))return commercialStart(g,n)};
function parentPanel(){
 if(document.querySelector('.commercial-modal'))return;
 const layer=document.createElement('div');layer.className='commercial-modal';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',"For parents");document.body.append(layer);
 const card=document.createElement('div');card.className='commercial-card';layer.append(card);
 const el=(tag,t,p=card)=>{let e=document.createElement(tag);e.textContent=t;p.append(e);return e};
 const close=el('button',"Close");close.className='commercial-close';close.onclick=()=>layer.remove();
 const closeKey=e=>{if(e.key==='Escape'){layer.remove();document.removeEventListener('keydown',closeKey)}};document.addEventListener('keydown',closeKey);
 el('h2',"For parents");el('p',"Solve this addition problem to continue.");
 let a=12+Math.floor(Math.random()*8),b=3+Math.floor(Math.random()*6);
 el('label',a+' + '+b+' =').htmlFor='parent-answer';let answer=el('input','');answer.id='parent-answer';answer.inputMode='numeric';answer.autocomplete='off';
 let feedback=el('p','');feedback.setAttribute('role','status');let verify=el('button',"Continue");verify.id='parent-verify';
 verify.onclick=()=>{if(answer.value.trim()!==String(a+b)){feedback.textContent="Try again.";return}
 card.replaceChildren(close);el('h2',"Copito · For parents");let credits=el('a',"Credits and licences");credits.href='credits.html';el('p',"A game for children without ads, in-game purchases or subscriptions.");
 el('h3',"Copito Free");el('p',"20 games · 600 activities · both painting notebooks.");
 el('h3',"Copito Full");el('p',"100 games · 3,000 activities · proposed single payment: $4,990 CLP.");
 el('p',"Private English preview. No real payments.");
 el('p','English language preview. Payments are not available here.');
 el('p',"The full edition requires a verified licensing system. This screen does not unlock games.");
 };answer.focus();
}
const commercialCatalog=catalog;
catalog=function(page=0){
 let out=commercialCatalog(page);let banner=ui.querySelector('.ex-catalog-banner');
 if(!banner)return out;
 banner.querySelector('.ex-catalog-big').textContent=commercialEdition.games+" games";
 banner.querySelector('.ex-catalog-sub').textContent=commercialEdition.levels+" activities";
 ui.querySelectorAll('.ex-section').forEach(sec=>{let tiles=sec.querySelectorAll('[data-ex-game],[data-game]').length;if(!tiles){sec.remove();return}let t=sec.querySelector('.ex-section-title');if(t)t.textContent=t.textContent.replace(/ · \d+$/,' · '+tiles)});
 // Jump shortcuts are rebuilt from visible sections so no dead jumps remain.
 let q=ui.querySelector('.ex-quick');if(q){q.replaceChildren();ui.querySelectorAll('.ex-section').forEach(sec=>{let b=exNode('button','ex-jump',q,sec.querySelector('.ex-section-title').textContent.split(' ')[0]);b.onclick=()=>sec.scrollIntoView({block:'start'})})}
 let p=exNode('button','commercial-parents',banner,"For parents");p.type='button';p.onclick=parentPanel;
 return out
};
