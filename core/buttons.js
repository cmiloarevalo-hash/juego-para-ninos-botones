
'use strict';
// Independent experimental UI, preserving the 300-level gameplay.
const actionArtColors={ink:'#334b64',blue:'#64a9db',gold:'#f5bb54',pink:'#e795a9',mint:'#83c9b7',violet:'#b7a5df',cream:'#fff8e8'};
function miniGame(g,key){
 const c=actionArtColors;
 switch(key){
 case'catch':basketArt(g,0,12,48);U(g,'heart',-10,-16,.43);U(g,'heart',15,-22,.33);break;
 case'pop':balloonArt(g,-12,-7,.54,0);balloonArt(g,15,-16,.52,1);break;
 case'find':U(g,'bush',0,13,.45);U(g,'lamb',0,-5,.43);break;
 case'puzzle':R(g,-24,-24,48,48,'#fff0ce',6,'#a87d55',2);U(g,'lamb',0,0,.32);P(g,'M0-23V23M-23 0H23','none','#fff',2);break;
 case'trace':P(g,'M-24 23Q18 9-8-7T22-25','none','#e0bd7f',12);star(g,15,-15,.53);break;
 case'grow':pot(g,-8,17,.55);flower(g,-8,9,1.05,'#e795a9');watering(g,21,-10,.33);break;
 case'deliver':animal(g,'rabbit',-15,5,.55);obj(g,'gift',17,7,.65);break;
 case'memory':for(let i=0;i<2;i++){let x=-14+i*28;R(g,x-13,-22,26,44,'#fff8e8',5,'#9e8d79');animal(g,'rabbit',x,2,.37)}break;
 case'sort':rainbow(g,0,7,.27);star(g,-13,17,.43);U(g,'heart',17,17,.4);break;
 case'stack':house(g,0,14,.56);break;
 default:star(g,0,0,.9);
 }
}
function toyShelf(g){const c=actionArtColors;R(g,-24,-22,48,45,'#fff8e8',8,c.ink,2.5);R(g,-20,-18,17,16,'#f5c1d0',4);R(g,3,-18,17,16,'#c6e2f5',4);R(g,-20,3,17,16,'#d9e9bc',4);R(g,3,3,17,16,'#ffe0a3',4);U(g,'heart',-11,-10,.25);balloonArt(g,11,-11,.19,1);U(g,'lamb',-11,11,.15);star(g,11,11,.3)}
function houseShelf(g){const c=actionArtColors;P(g,'M-29-10L0-31 29-10','#dba8e0',c.ink,3);R(g,-24,-11,48,39,'#fff8e8',6,c.ink,2.5);let s=G(g,0,7,.63);toyShelf(s)}
function levelMap(g){const c=actionArtColors;R(g,-24,-25,48,50,'#fff7de',7,c.ink,2);P(g,'M-14 16Q17 8-2-3T14-16','none','#b3cfa7',9);star(g,-13,15,.3);star(g,0,-2,.3);star(g,14,-16,.36);P(g,'M-27-1H-40M-35-8L-42-1-35 6','none',c.ink,4)}
function toySpeaker(g){const c=actionArtColors;P(g,'M-25-10H-13L3-23V23L-13 10H-25Z','#8fc7df',c.ink,2.5);P(g,'M11-11Q24 0 11 11M19-20Q40 0 19 20','none',c.ink,3.5)}
function controlIcon(parent,name,label){
 const c=actionArtColors,s=E('svg',{viewBox:'-40 -36 80 72',class:'toy-icon','aria-hidden':'true'},parent),g=G(s);
 if(name==='home'){houseShelf(g)}
 else if(name==='back'){if(view==='map'){toyShelf(G(g,5,0,.88));P(g,'M-17 0H-35M-27-8L-35 0-27 8','none',c.ink,4)}else levelMap(G(g,6,0,.9))}
 else if(name==='sound'){toySpeaker(g)}
 else if(name==='pause'){R(g,-22,-22,44,44,'#e5e1ed',13,c.ink,2);R(g,-13,-14,10,28,'#6f658b',4);R(g,3,-14,10,28,'#6f658b',4)}
 else if(name==='gear'){let k=G(g);for(let i=0;i<8;i++){let q=G(k);q.setAttribute('transform','rotate('+i*45+')');R(q,-5,-28,10,13,'#9eabc0',3,c.ink,1.5)}O(k,0,0,20,20,'#d2dbe5',c.ink,2);O(k,0,0,8,8,'#fff8e8',c.ink,2)}
 else if(name==='again'){miniGame(G(g,0,0,.72),game?.key);P(g,'M22-18A29 29 0 1 0 23 17M22-29V-16H9','none',c.ink,3.6)}
 else if(name==='next'&&label==='Otro minijuego'){toyShelf(G(g,-7,0,1));P(g,'M20 0H34M28-7L35 0 28 7','none',c.ink,3)}
 else {miniGame(G(g,-8,0,.95),game?.key);if(name==='next'){star(g,28,-16,.35);P(g,'M19 14H34M27 7L35 14 27 21','none',c.ink,3.2)}else{O(g,28,13,12,12,'#fff8e8',c.ink,1.5);P(g,'M25 6L34 13 25 20Z',c.ink)}}
 return s;
}
function kidLabel(name,label){
 if(name==='home')return 'Juegos';
 if(name==='back')return view==='map'||view==='settings'?'Juegos':'Niveles';
 if(name==='sound')return 'Escucha';
 if(name==='pause')return 'Pausa';
 if(name==='again')return 'Otra vez';
 if(name==='gear')return 'Adultos';
 if(name==='next')return label==='Otro minijuego'?'Otros juegos':'Siguiente';
 if(name==='play')return label==='Continuar'?'Seguir':label==='Elegir juego'?'Juegos':'A jugar';
 return label;
}
ib=function(name,label,fn,p=ui,kind='p-small'){
 let large=kind==='p-primary',b=btn('',kind+' toy-control toy-'+name+(large?' toy-main':''),()=>{
  fn();
  if(name==='home'&&view==='catalog')speak('choose');
  else if(name==='back'&&view==='map')speak('map');
  else if(name==='back'&&view==='catalog')speak('choose');
 },p);
 b.setAttribute('aria-label',label);b.dataset.action=name;controlIcon(b,name,label);
 let t=div('toy-label',kidLabel(name,label),b);t.setAttribute('aria-hidden','true');
 
 return b;
};
const buttonHeader=pHeader;
pHeader=function(title,back,say){
 if(view==='catalog'){let b=div('bar p-head toy-catalog-head');ib('gear','Ajustes para adultos',settings,b);pTitle('Elige un juego',b);ib('sound','Escuchar',()=>speak('choose'),b);return b}
 return buttonHeader(title,back,say);
};
// Avoid an extra duplicate home button below the primary action in pause/celebration.
const buttonComplete=complete;
complete=function(){buttonComplete();let dup=ui.querySelector('.p-bottom .toy-home');if(dup)dup.remove()};
const buttonPause=pause;
pause=function(){buttonPause();let dup=ui.querySelector('.p-pausecard .toy-home');if(dup)dup.remove()};
// A brief visual cue after inactivity on a choice screen, not during gameplay.
let choiceHintTimer=null;
const buttonReset=reset;
reset=function(v,key='catch',variant=1){
 if(choiceHintTimer)clearTimeout(choiceHintTimer);
 buttonReset(v,key,variant);
 if(['map','intro','complete'].includes(v)){choiceHintTimer=setTimeout(()=>{if(view!==v||prefs.reducedMotion)return;let b=ui.querySelector('.toy-main');if(b){b.classList.add('toy-nudge');setTimeout(()=>b.classList.remove('toy-nudge'),1600)}},3000)}
};

// On the level map, both navigation controls would return to the same catalogue.
// Show just the house there; keep both distinct destinations while playing.
const navWithBoth=navGame;
navGame=function(back,say,canPause=false){let bar=navWithBoth(back,say,canPause);if(view==='map'){let duplicate=bar.querySelector('.toy-back');if(duplicate)duplicate.remove()}return bar};