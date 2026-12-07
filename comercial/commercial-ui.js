'use strict';
const commercialEdition=Object.freeze({name:COMMERCIAL_FULL?'Copito Completo':'Copito Gratis',games:COMMERCIAL_FULL?100:20,levels:COMMERCIAL_FULL?3000:600});
const allowedExtra=new Set(EX_GAMES.map(g=>g.id));
const commercialMap=exMap,commercialStart=exStart;
exMap=function(g){if(g&&allowedExtra.has(g.id))return commercialMap(g)};
exStart=function(g,n){if(g&&allowedExtra.has(g.id))return commercialStart(g,n)};
function parentPanel(){
 if(document.querySelector('.commercial-modal'))return;
 const layer=document.createElement('div');layer.className='commercial-modal';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','Para padres');document.body.append(layer);
 const card=document.createElement('div');card.className='commercial-card';layer.append(card);
 const el=(tag,t,p=card)=>{let e=document.createElement(tag);e.textContent=t;p.append(e);return e};
 const close=el('button','Cerrar');close.className='commercial-close';close.onclick=()=>layer.remove();
 const closeKey=e=>{if(e.key==='Escape'){layer.remove();document.removeEventListener('keydown',closeKey)}};document.addEventListener('keydown',closeKey);
 el('h2','Para padres');el('p','Para continuar, resuelva esta operación.');
 let a=12+Math.floor(Math.random()*8),b=3+Math.floor(Math.random()*6);
 el('label',a+' + '+b+' =').htmlFor='parent-answer';let answer=el('input','');answer.id='parent-answer';answer.inputMode='numeric';answer.autocomplete='off';
 let feedback=el('p','');feedback.setAttribute('role','status');let verify=el('button','Continuar');verify.id='parent-verify';
 verify.onclick=()=>{if(answer.value.trim()!==String(a+b)){feedback.textContent='Inténtelo nuevamente.';return}
 card.replaceChildren(close);el('h2','Copito · Para padres');el('p','Juego infantil sin anuncios, sin compras durante las partidas y sin suscripciones en el plan inicial.');
 el('h3','Copito Gratis');el('p','20 juegos · 600 actividades · ambos cuadernos de pintura.');
 el('h3','Copito Completo');el('p','100 juegos · 3.000 actividades · pago único propuesto: $4.990 CLP.');
 el('p','Prototipo de revisión. Las compras no están disponibles. No solicitamos datos ni efectuamos cobros.');
 let disabled=el('button','Compra aún no habilitada');disabled.disabled=true;disabled.id='purchase-disabled';
 el('p','La edición completa requiere un sistema de licencias verificado. Esta pantalla no desbloquea juegos.');
 };answer.focus();
}
const commercialCatalog=catalog;
catalog=function(page=0){
 let out=commercialCatalog(page);let banner=ui.querySelector('.ex-catalog-banner');
 if(!banner)return out;
 banner.querySelector('.ex-catalog-big').textContent=commercialEdition.games+' juegos';
 banner.querySelector('.ex-catalog-sub').textContent=commercialEdition.levels+' actividades';
 ui.querySelectorAll('.ex-section').forEach(sec=>{let tiles=sec.querySelectorAll('[data-ex-game],[data-game]').length;if(!tiles){sec.remove();return}let t=sec.querySelector('.ex-section-title');if(t)t.textContent=t.textContent.replace(/ · \d+$/,' · '+tiles)});
 // Jump shortcuts are rebuilt from visible sections so no dead jumps remain.
 let q=ui.querySelector('.ex-quick');if(q){q.replaceChildren();ui.querySelectorAll('.ex-section').forEach(sec=>{let b=exNode('button','ex-jump',q,sec.querySelector('.ex-section-title').textContent.split(' ')[0]);b.onclick=()=>sec.scrollIntoView({block:'start'})})}
 let p=exNode('button','commercial-parents',banner,'Para padres');p.type='button';p.onclick=parentPanel;
 return out
};
