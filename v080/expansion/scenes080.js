
'use strict';
const R80={},P80={};
const C80={'🔴':'#e96275','🟡':'#f1c744','🔵':'#4d95dc','🟢':'#68b780','🟣':'#a17bd2','🟠':'#ec9a4e','⭐':'#e8b64c','💛':'#f3cb55','🔺':'#d86876'};
function sc80(s,m,cls=''){let p=exEl('r80-scene '+cls,s.body),v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox',s.g.id==='G036'?'0 -45 320 300':'0 0 320 210');if(s.root.dataset.v2)v.setAttribute('preserveAspectRatio','none');v.setAttribute('aria-hidden','true');v.innerHTML=m;p.append(v);return {p,v}}
function t80(x,y,t,z=40){let asset=v2Asset(t);if(asset){let animal=asset.startsWith('animal-')||asset==='copito';return v2Pic(asset,x,y,z*(animal?1.38:1.18),z*(animal?1.02:['G036','G026'].includes(exState?.g?.id)?1.12:.78))}return '<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-size="'+z+'">'+t+'</text>'}
function land80(sky='#c4e6f5',grass='#a7d39a'){return '<rect width="320" height="210" fill="'+sky+'"/><path d="M0 145Q85 125 160 146T320 140V210H0Z" fill="'+grass+'"/>'}
function row80(s){return exEl('r80-row',s.body)}
function b80(p,x,label,fn,cls='r80-choice'){let b=exBtn(p,x,label,fn,cls,{label:false,sound:false});exGood(b);return b}
function end80(s){if(exState===s&&exActive()){s.count=s.goal;exProgressView();exFinish()}}
function fin80(s,label='Terminé'){let b=exBtn(s.body,'🌟',label,()=>end80(s),'ex-large r80-finish',{sound:false});b.dataset.exAction='finish';exGood(b);return b}
function prog80(s){s.count=Math.min(s.goal,s.count+1);exProgressView()}
function delay80(s,fn,ms=650){s.r80Busy=true;exTimer(()=>{s.r80Busy=false;fn()},ms)}
function step80(s,ms=650){if(s.r80Busy)return;prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s)},ms)}
const SO80={'🐦':'bird','🐄':'cow','🐱':'cat','🐶':'dog','🐑':'sheep','🐔':'hen','🐸':'frog','🔔':'bell','🚪':'door','📞':'phone','⏰':'clock','🚗':'car','🚂':'train','🥁':'drum'};
function sound80(s,i){let k=SO80[s.l.items[i]];if(['G019','G061'].includes(s.g.id))exSpeak('audio/effects/'+k+'.wav',true);else if(s.g.id==='G069')exSpeak('audio/guide/r80-rhyme-'+s.l.voiceBase+'-'+i+'.wav',true);else exPlayAudio(i)}
function listen80(s){let r=0;exGoal(s.l.answer.length);
 function round(){s.body.replaceChildren();let target=s.l.answer[r],played=false,bs=[];let speaker=exBtn(s.body,'🔊','Escuchar',()=>{played=true;sound80(s,target);exGood(speaker,false);bs.forEach((b,i)=>{b.disabled=false;exGood(b,i===target)})},'ex-large r80-speaker',{sound:false});speaker.dataset.exAction='listen';exGood(speaker);
 let row=row80(s);bs=s.l.items.map((x,i)=>{let b=b80(row,x,'Opción '+(i+1),()=>{if(!played||s.r80Busy)return;if(i!==target){exNudge(b);if(s.g.id!=='G069')sound80(s,i);return}b.classList.add('r80-right');prog80(s);bs.forEach(x=>x.disabled=true);speaker.disabled=true;delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;round()}},600)});b.disabled=true;exGood(b,false);return b});
 let help=exBtn(s.body,'💡','Ayuda',()=>{played=true;bs.forEach((b,i)=>{b.disabled=false;exGood(b,i===target);exMark(b,i===target)});sound80(s,target);exGood(speaker,false)},'r80-help',{sound:false});exGood(help,false);
 if(s.g.id==='G069'){let names=exBtn(s.body,'👂','Escuchar opciones',()=>exSpeak('audio/guide/r80-rhyme-options-'+s.l.voiceBase+'.wav',true),'r80-help',{sound:false});exGood(names,false)}if(['G019','G061'].includes(s.g.id)){let bank=exEl('r80-row',s.body);bank.hidden=true;let toggle=exBtn(s.body,'🎵','Conocer sonidos',()=>{bank.hidden=!bank.hidden},'r80-help',{sound:false});exGood(toggle,false);s.l.items.forEach((x,i)=>{let b=b80(bank,x,'Escuchar '+x,()=>sound80(s,i));exGood(b,false)})}
 }round()}
['G019','G061','G064','G069'].forEach(id=>R80[id]=listen80);
Object.assign(P80,{G019:'Toca el parlante, escucha al animal y elige su dibujo. Puedes conocer los sonidos primero.',G061:'Escucha el sonido y toca el objeto que lo produce.',G064:'Escucha la palabra y toca el dibujo que corresponde.',G069:'Escucha la palabra y busca un dibujo cuyo nombre rime. Puedes pedir ayuda.'});
function art80(s){let id=s.g.id,l=s.l,st=sc80(s,''),items=[],coords=[],persistent=["G016","G073","G084"].includes(id),ready=!persistent;exGoal(Math.max(1,l.slots||3));s.progress.hidden=true;
 function render(){let m='<rect width="320" height="210" rx="15" fill="#fff4dd"/>';
 if(id==='G035'){m+='<path d="M117 111L160 201L203 111Z" fill="#dca16c" stroke="#9a693d" stroke-width="3"/><path d="M129 124L179 167M140 150L190 124" stroke="#bc8652" stroke-width="3"/>';let cl={'🍓':'#e98eaa','🍫':'#9f6c4d','🍌':'#f4d984','🫐':'#9294dc','🍦':'#f6e8b1','🍋':'#f7df63','🍊':'#f2a05e','🍇':'#a588cf','🥝':'#93c56d','🍒':'#dc7793'};items.slice(-4).forEach((x,i)=>m+='<circle cx="160" cy="'+(107-i*26)+'" r="35" fill="'+(cl[x]||'#f2b6bd')+'" stroke="#b98972" stroke-width="2"/>'+t80(160,107-i*26,x,20))}
 else if(id==='G036'){m+='<ellipse cx="160" cy="110" rx="112" ry="87" fill="#dfae6e" stroke="#bc8650" stroke-width="5"/><ellipse cx="160" cy="110" rx="98" ry="72" fill="#f4d274" stroke="#da8155" stroke-width="9"/>';items.slice(-18).forEach((x,i)=>{let a=i*2.4,r=20+12*(i%5);m+=t80(160+Math.cos(a)*r,110+Math.sin(a)*r,x,25)})}
 else if(id==='G018'){m+='<ellipse cx="160" cy="105" rx="82" ry="89" fill="#e7b991" stroke="#ac806a" stroke-width="3"/>';let eyes=items.findLast(x=>['👀','👁️','👓','🕶️'].includes(x));m+=eyes?t80(160,78,eyes,62):'<circle cx="130" cy="78" r="9" fill="#58454e"/><circle cx="190" cy="78" r="9" fill="#58454e"/>';let mouth=items.findLast(x=>['😊','😄','😃','👄','😮','😋'].includes(x));m+=mouth&&mouth!=='😮'?'<path d="M130 132Q160 166 190 132" fill="none" stroke="#9e5d65" stroke-width="6" stroke-linecap="round"/>':'<ellipse cx="160" cy="137" rx="20" ry="9" fill="#9e5d65"/>';let nose=items.findLast(x=>x==='👃');if(nose)m+=t80(160,109,nose,36);let hat=items.findLast(x=>['🎩','🧢','👒'].includes(x));if(hat)m+=t80(160,27,hat,62);let bow=items.findLast(x=>x==='🎀'),flower=items.findLast(x=>x==='🌸');if(bow)m+=t80(91,48,bow,42);if(flower)m+=t80(229,48,flower,42);items.filter(x=>!['👀','👁️','👓','🕶️','😊','😄','😃','👄','😮','😋','👃','🎩','🧢','👒','🎀','🌸'].includes(x)).slice(-2).forEach((x,i)=>m+=t80(i?231:87,72,x,34))}
 else{let base=l.base||({G016:'💌',G073:'💌',G084:'🏰'}[id]||'📄');m+='<rect x="24" y="20" width="272" height="170" rx="15" fill="#fffdf5" stroke="#e5cba0" stroke-width="3"/>'+t80(160,106,base,82);items.forEach((x,i)=>m+=t80(coords[i]?.[0]||55+(i*73)%210,coords[i]?.[1]||48+(i*43)%115,x,32))}st.v.innerHTML=m}
 function persist(){if(persistent&&ready)artSave({id:exId(s.g,s.n),type:'compose',items:items.slice(),coords:coords.slice(),thumb:artSvgUrl(st.v),updated:Date.now()}).catch(()=>{})} render();let row=row80(s),chosen=null;l.items.forEach(x=>b80(row,x,'Añadir '+x,()=>{if(!ready)return;chosen=x;items.push(x);if(items.length>25){items.shift();coords.shift()}render();persist();exTone();prog80(s)}));
 if(['G016','G073','G084'].includes(id))st.p.addEventListener('click',e=>{if(!ready||!chosen||!exActive())return;let r=st.v.getBoundingClientRect();items.push(chosen);coords[items.length-1]=[(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*210];render();persist()});
 let undo=exBtn(s.body,'↶','Quitar último',()=>{if(!ready)return;items.pop();coords.pop();render();persist()},'r80-help',{sound:false});exGood(undo,false);fin80(s,id==='G036'?'Servir':id==='G035'?'Listo':'Terminé');if(persistent)artLoad(exId(s.g,s.n)).then(r=>{if(exState!==s)return;if(r?.type==='compose'){items=Array.isArray(r.items)?r.items.filter(x=>l.items.includes(x)):[];coords=Array.isArray(r.coords)?r.coords:[];render()}ready=true}).catch(()=>{ready=true})
}
['G018','G035','G036','G016','G073','G084'].forEach(id=>R80[id]=art80);
Object.assign(P80,{G018:'Cambia la cara y elige accesorios. Toca la estrella para terminar.',G035:'Escoge los sabores para hacer tu helado. Toca listo cuando termines.',G036:'Añade ingredientes a tu pizza. Toca servir cuando esté lista.',G016:'Elige sellos y decora tu postal. Toca la estrella cuando termines.',G073:'Decora la tarjeta para un amigo. Toca la estrella cuando termines.',G084:'Decora tu castillo. Toca la estrella cuando termines.'});
function clean80(s){let teeth=s.g.id==='G034',n=Math.min(6,Math.max(4,s.l.patches||4)),spots=[];
 let m=teeth?'<rect width="320" height="210" fill="#fce1da"/><ellipse cx="160" cy="100" rx="138" ry="77" fill="#e88e99"/><ellipse cx="160" cy="100" rx="117" ry="57" fill="#903f55"/><path d="M82 144Q160 182 238 144" fill="#eea0ad"/>':'<rect width="320" height="210" fill="#c7e8f4"/><g fill="#f1c8a1" stroke="#bb8d73" stroke-width="3"><path d="M65 180L55 102Q52 82 67 82L81 106L83 47Q86 32 97 40L106 96L112 29Q123 18 132 30L137 99L146 45Q156 35 164 48L165 117L181 98Q195 91 195 106L169 180Z"/><path d="M255 180L265 102Q268 82 253 82L239 106L237 47Q234 32 223 40L214 96L208 29Q197 18 188 30L183 99L174 45Q164 35 156 48L155 117L139 98Q125 91 125 106L151 180Z"/></g>';
 if(teeth)for(let i=0;i<6;i++)m+='<rect x="'+(65+(i%3)*70)+'" y="'+(i<3?49:108)+'" width="50" height="53" rx="13" fill="#fffdf0" stroke="#e7cfba" stroke-width="2"/>';
 if(!teeth)m=v2Wash();let st=sc80(s,m,'r80-clean');exGoal(n);let tool=exIcon(st.p,teeth?'🪥':'🧼','r80-tool');
 for(let i=0;i<n;i++){let x=teeth?90+(i%3)*70:i%2?218:105,y=teeth?(i<3?75:134):75+Math.floor(i/2)*39,b=b80(st.p,'🟤','Limpiar mancha '+(i+1),()=>clear(b),'r80-spot');b.style.left=x/3.2+'%';b.style.top=y/2.1+'%';spots.push(b)}
 function clear(b){if(!exActive()||b.disabled)return;b.disabled=true;exGood(b,false);b.querySelector('.ex-icon').textContent=teeth?'✨':'🫧';b.classList.add('r80-cleaned');tool.style.left=b.style.left;tool.style.top=b.style.top;exTone();prog80(s);if(s.count>=s.goal)delay80(s,()=>end80(s),850)}
 let drag=false;st.p.addEventListener('pointerdown',e=>{drag=true;let b=e.target.closest('.r80-spot');if(b)clear(b)});st.p.addEventListener('pointermove',e=>{if(drag){let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.r80-spot');if(b)clear(b)}});['pointerup','pointercancel','pointerleave'].forEach(e=>st.p.addEventListener(e,()=>drag=false))
}
R80.G032=R80.G034=clean80;Object.assign(P80,{G032:'Pasa el jabón por las manchas de las manos.',G034:'Pasa el cepillo por las manchas de los dientes.'});


function world80(s){let tree=s.g.id==='G025',st=sc80(s,''),l=s.l,seen=new Set();exGoal(l.states.length);
 function render(x){let night=['🌙','🌗'].includes(x),fall=x==='🍂',winter=x==='❄️',spring=x==='🌸',m=land80(night?'#394675':x==='🌇'?'#f3ba8d':'#c1e6f5',night?'#52766c':fall?'#d7bd83':winter?'#e9f2f6':'#a6d39b');m+=t80(266,37,night?'🌙':x==='🌇'?'🌇':'☀️',48);
 if(night)for(let i=0;i<12;i++)m+=t80(15+(i*47)%280,10+(i*23)%85,'✦',12);
 if(tree){m+='<path d="M151 177V70L165 70V177Z" fill="#9a7051"/><path d="M158 104L109 64M158 120L210 66" stroke="#9a7051" stroke-width="8" stroke-linecap="round"/>';for(let i=0;i<12;i++){let xx=85+i%4*42,yy=38+Math.floor(i/4)*32;m+=winter?t80(xx,yy,'❄️',23):fall?t80(xx,yy,'🍂',33):'<circle cx="'+xx+'" cy="'+yy+'" r="27" fill="#80b879"/>'+(spring?t80(xx,yy,'🌸',23):'')}if(fall)m+=t80(220,179,'🍂',30)+t80(95,187,'🍂',30)}
 else{m+='<path d="M88 101L160 46L232 101V179H88Z" fill="#f5dcaf" stroke="#a58c77" stroke-width="3"/><path d="M76 103L160 37L244 103Z" fill="#c98d87"/><rect x="145" y="132" width="30" height="47" rx="3" fill="#a57c63"/><rect x="103" y="116" width="29" height="29" rx="4" fill="'+(night?'#ffdd7b':'#8ac5e8')+'"/><rect x="188" y="116" width="29" height="29" rx="4" fill="'+(night?'#ffdd7b':'#8ac5e8')+'"/>';m+=t80(46,168,night?'😴':'🐑',35)}st.v.innerHTML=m}
 render(l.states[0]);let row=row80(s);l.states.forEach(x=>b80(row,x,'Cambiar paisaje',()=>{render(x);exTone();if(!seen.has(x)){seen.add(x);prog80(s)}}));fin80(s)}
R80.G025=R80.G060=world80;Object.assign(P80,{G025:'Toca las flores y hojas para cambiar el árbol. Toca la estrella cuando termines.',G060:'Toca el sol o la luna para cambiar el paisaje. Toca la estrella cuando termines.'});
function pipe80(s){let pairs=s.l.pairs,n=pairs.length,order=exRandomOrder(n,1),picked=-1,used=new Set();exGoal(n);let st=sc80(s,'','r80-pipes'),a=[],b=[];st.v.setAttribute('preserveAspectRatio','none');
 function y(i){return 25+i*160/Math.max(1,n-1)}
 function render(){let m='<rect width="320" height="210" fill="#e5f0f2"/>';for(let i=0;i<n;i++){let c=C80[pairs[i][0]]||'#83a5c8',j=order.indexOf(i),d='M48 '+y(i)+'H104L216 '+y(j)+'H272';m+='<path d="M0 '+y(i)+'H49M272 '+y(j)+'H320" stroke="#536d83" stroke-width="24" fill="none"/><path d="M0 '+y(i)+'H49M272 '+y(j)+'H320" stroke="'+c+'" stroke-width="17" fill="none"/>';if(used.has(i))m+='<path d="'+d+'" stroke="#536d83" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="'+d+'" stroke="'+c+'" stroke-width="15" fill="none"/><path class="r80-flow" d="'+d+'" stroke="#d9faff" stroke-width="7" stroke-dasharray="7 11" fill="none"/>'}st.v.innerHTML=m}
 render();pairs.forEach((p,i)=>{let x=b80(st.p,p[0],'Entrada '+(i+1),()=>{if(s.r80Busy)return;picked=i;a.forEach((e,k)=>{exMark(e,k===i);exGood(e,false)});b.forEach((e,j)=>exGood(e,order[j]===i&&!e.disabled))},'r80-pipe-end');x.style.left='13%';x.style.top=y(i)/2.1+'%';a.push(x)});
 order.forEach((i,j)=>{let x=b80(st.p,pairs[i][1],'Salida '+(j+1),()=>{if(picked!==i){exNudge(x);return}used.add(i);a[i].disabled=true;exGood(a[i],false);x.disabled=true;exGood(x,false);picked=-1;a.forEach(e=>exGood(e,!e.disabled));render();prog80(s);if(used.size===n)delay80(s,()=>end80(s),1000)},'r80-pipe-end');x.style.left='87%';x.style.top=y(j)/2.1+'%';b.push(x);exGood(x,false)})}
R80.G091=pipe80;P80.G091='Toca una entrada y una salida del mismo color para conectar el agua.';
function motion80(s){let id=s.g.id,l=s.l,st=sc80(s,''),r=0,phase=0;exGoal(id==='G046'?l.marks.length:id==='G087'?l.goal:(l.target||[0,1,2]).length);
 let bike=id==='G047',gear=id==='G093',rocket=id==='G087';
 function render(){let m=land80(rocket?'#424d80':gear?'#e9f0ee':'#c1e5f3',rocket?'#7e8ca6':id==='G046'?'#e0c18c':'#b0d7a2');
 if(bike){let x=18+Math.min(r,5)*18;for(let dx of [0,85])m+='<g transform="translate('+(x+50+dx)+' 151) rotate('+(r*100)+')"><circle r="30" fill="#f6f1de" stroke="#536270" stroke-width="7"/><path d="M-24 0H24M0 -24V24M-17 -17L17 17M-17 17L17 -17" stroke="#536270" stroke-width="3"/></g>';m+='<path d="M'+(x+50)+' 151l37 -57l48 57h-85l38 -57l23 0l24 57" fill="none" stroke="#d97d88" stroke-width="6" stroke-linecap="round"/>'}
 else if(gear){for(let i=0;i<3;i++){let cx=75+i*85,rr=i===1?36:40,c=['#5ca5d3','#e2a25d','#91bf86'][i];m+='<g transform="translate('+cx+' 105) rotate('+((i%2?-1:1)*r*36+(i%2?15:0))+')">';for(let k=0;k<12;k++)m+='<rect x="-9" y="'+(-rr-8)+'" width="18" height="15" rx="3" transform="rotate('+k*30+')" fill="'+c+'"/>';m+='<circle r="'+rr+'" fill="'+c+'" stroke="#607884" stroke-width="3"/><circle r="11" fill="#fff4de"/></g>'}}
 else if(rocket){for(let i=0;i<12;i++)m+=t80(15+(i*43)%288,14+(i*29)%130,'✦',12);m+='<g class="'+(phase?'r80-launch':'')+'">'+t80(160,phase&&prefs.reducedMotion?50:152,'🚀',72)+(phase?t80(160,189,'🔥',28):'')+'</g>'}
 else{let xx=phase===2?218:45;m+='<path d="M14 185Q61 126 120 185Z" fill="#b69156"/><rect x="229" y="139" width="64" height="45" rx="6" fill="#8faec0"/>';for(let i=0;i<Math.min(5,r);i++)m+='<circle cx="'+(236+i*11)+'" cy="150" r="8" fill="#b69156"/>';m+='<rect x="'+(xx-35)+'" y="143" width="70" height="24" rx="12" fill="#65727b"/><rect x="'+(xx-25)+'" y="101" width="48" height="43" rx="5" fill="#e9b24b"/><rect x="'+(xx-13)+'" y="107" width="25" height="24" fill="#a7dbec"/><path d="M'+xx+' 119L'+(xx+35)+' 65L'+(xx+59)+' '+(phase===0?148:105)+'" fill="none" stroke="#dba849" stroke-width="12" stroke-linecap="round"/><path d="M'+(xx+46)+' '+(phase===0?147:104)+'h32l-7 21h-27Z" fill="#9a7951"/>';if(phase>0)m+=t80(xx+61,100,'🟤',20)}st.v.innerHTML=m}
 render();let row=row80(s),btn=b80(row,bike?'🚲':gear?'⚙️':rocket?'🚀':'🚜',bike?'Pedalear':gear?'Girar':rocket?'Despegar':'Recoger arena',()=>act(),'ex-large r80-choice');
 function act(){if(!exActive()||s.r80Busy)return;if(id==='G046'){phase++;if(phase===1){render();btn.querySelector('.ex-icon').textContent='➡️';btn.setAttribute('aria-label','Transportar arena');return}if(phase===2){render();btn.querySelector('.ex-icon').textContent='⬇️';btn.setAttribute('aria-label','Vaciar arena');return}phase=0;r++;render();btn.querySelector('.ex-icon').textContent='🚜';btn.setAttribute('aria-label','Recoger arena');step80(s)}
 else if(rocket){phase=1;render();exTone();delay80(s,()=>{phase=0;r++;render();step80(s,400)},850)}else{r++;render();exTone();step80(s,450)}}}
['G046','G047','G087','G093'].forEach(id=>R80[id]=motion80);Object.assign(P80,{G046:'Recoge arena, lleva la pala al balde y vacíala.',G047:'Toca la bicicleta para pedalear y mira cómo giran las ruedas.',G087:'Toca el cohete y mira cómo despega.',G093:'Toca los engranajes y mira cómo giran juntos.'});
function discover80(s){let cave=s.g.id==='G086',l=s.l,n=Math.min(6,l.patches||4),seen=new Set();exGoal(n);let st=sc80(s,cave?'<rect width="320" height="210" fill="#333650"/><path d="M0 0L40 70L85 18L150 68L210 10L270 62L320 0V210H0Z" fill="#57546e"/><path d="M0 180L67 145L105 185L185 140L240 177L320 145V210H0Z" fill="#46445b"/>':land80('#dcecf3','#bdd8a4'),'r80-discovery'+(cave?' r80-cave':' r80-magnifier'));
 if(cave)st.v.innerHTML=v2Cave();let pts=[[65,57],[160,73],[255,50],[82,151],[207,151],[275,151]],items=[],lens=exIcon(st.p,cave?'🔦':'🔍','r80-tool');
 for(let i=0;i<n;i++){let [x,y]=pts[i],b=b80(st.p,cave?'?':l.items[i%l.items.length],'Explorar rincón '+(i+1),()=>show(i),'r80-discover-spot');b.style.left=x/3.2+'%';b.style.top=y/2.1+'%';items.push(b)}
 function show(i){if(seen.has(i)||!exActive())return;let b=items[i];seen.add(i);b.querySelector('.ex-icon').textContent=l.items[i%l.items.length];b.classList.add('r80-found');lens.style.left=b.style.left;lens.style.top=b.style.top;st.p.style.setProperty('--lx',b.style.left);st.p.style.setProperty('--ly',b.style.top);exGood(b,false);exTone();prog80(s);if(seen.size===n)delay80(s,()=>end80(s),900)}
 let drag=false;st.p.addEventListener('pointerdown',()=>drag=true);st.p.addEventListener('pointermove',e=>{if(drag){let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.r80-discover-spot');let i=items.indexOf(b);if(i>=0)show(i)}});['pointerup','pointercancel','pointerleave'].forEach(e=>st.p.addEventListener(e,()=>drag=false))}
R80.G057=R80.G086=discover80;Object.assign(P80,{G057:'Mueve la lupa por el jardín para ampliar los dibujos.',G086:'Mueve la linterna por la cueva para descubrir tesoros.'});
function room80(s){let l=s.l,r=0,pts=[[47,70],[156,151],[255,72],[65,158],[255,162],[156,44]];exGoal(l.targets.length);
 let clue=exPrompt(s.body,l.items[l.targets[0]],'Busca en la habitación'),st=sc80(s,'<rect width="320" height="210" fill="#f5e4d5"/><path d="M0 142H320V210H0Z" fill="#d5bd9b"/><rect x="18" y="40" width="81" height="84" rx="5" fill="#c7e5f4" stroke="#b59c88" stroke-width="5"/><path d="M58 40V124M18 82H99" stroke="white" stroke-width="4"/><rect x="208" y="42" width="96" height="83" rx="5" fill="#dec2a3"/><path d="M208 84H304" stroke="#b59777" stroke-width="5"/><ellipse cx="160" cy="171" rx="86" ry="24" fill="#c1c6e7"/>','r80-room');
 let bs=l.items.map((x,i)=>{let b=b80(st.p,x,'Buscar '+x,()=>{if(i!==l.targets[r]){exNudge(b);return}exNudge(b);if(!exStep()){r++;clue.querySelector('.ex-prompt-icon').textContent=l.items[l.targets[r]];refresh()}},'r80-room-item');b.style.left=pts[i%6][0]/3.2+'%';b.style.top=pts[i%6][1]/2.1+'%';return b});function refresh(){bs.forEach((b,i)=>exGood(b,i===l.targets[r]))}refresh()}
R80.G070=room80;P80.G070='Busca el objeto del modelo dentro de la habitación.';
function build80(s){let doors=s.g.id==='G099',l=s.l,pairs=l.pairs,n=pairs.length,order=exRandomOrder(n,l.qaOrder??1),used=new Set(),picked=-1;exGoal(n);let st=sc80(s,land80(),'r80-build'),targets=exEl('r80-build-targets',st.p),source=row80(s),a=[],b=[];
 st.v.innerHTML=land80()+(doors?'':'<path d="M55 90L160 28L265 90V183H55Z" fill="#f4dfb7" stroke="#967f72" stroke-width="4"/><path d="M45 91L160 22L275 91Z" fill="#c78785" stroke="#967f72" stroke-width="3"/>');
 pairs.forEach((p,i)=>{let btn=b80(source,doors?'🔑':p[0],'Elegir '+p[0],()=>{picked=i;a.forEach((e,k)=>{exMark(e,k===i);exGood(e,false)});b.forEach((e,j)=>exGood(e,order[j]===i&&!e.disabled))});if(doors){btn.style.background=C80[p[0]]||'#f4d67b';exEl('r80-key-shape',btn,p[0])}a.push(btn)});
 order.forEach((i,j)=>{let q=pairs[i][1],btn=b80(targets,doors?'🚪':q,'Lugar '+(j+1),()=>{if(picked!==i){exNudge(btn);return}used.add(i);a[i].disabled=true;exGood(a[i],false);btn.disabled=true;exGood(btn,false);btn.classList.add('r80-placed');btn.querySelector('.ex-icon').textContent=doors?['🎁','🐇','🌻','🧸'][j%4]:q;btn.querySelector('.r80-key-shape')?.remove();picked=-1;a.forEach(e=>exGood(e,!e.disabled));prog80(s);if(used.size===n)delay80(s,()=>end80(s),900)},'r80-build-slot');if(doors){btn.style.borderColor=C80[q]||'#af926c';exEl('r80-key-shape',btn,q)}else{btn.classList.add('r80-empty-slot');let pos={'🪟':[36,45],'🚪':[50,70],'🌳':[84,72],'🌷':[20,82],'🪑':[67,79]}[q]||[30+j*17,75];btn.style.position='absolute';btn.style.left=pos[0]+'%';btn.style.top=pos[1]+'%';btn.style.transform='translate(-50%,-50%)'}b.push(btn);exGood(btn,false)})}
R80.G098=R80.G099=build80;Object.assign(P80,{G098:'Coloca las piezas en la casa.',G099:'Elige una llave y abre la puerta del mismo color o forma.'});


const STORY80={"G017":[[["🐑","🐇","Copito encontró a un conejito. Hola, amigo."],["🐇","⚽","El conejo invitó a Copito a jugar con la pelota."],["🐑","❤️","Jugaron juntos y se despidieron con cariño."]],[["🐑","🧺","Copito llevaba una canasta de frutas."],["🐦","🍎","Vio un pajarito y compartió una fruta."],["🐑","🌻","Después disfrutaron del jardín juntos."]],[["🐑","🌧️","Copito vio que empezaba a llover."],["🐇","☂️","Su amigo trajo un paraguas."],["🐑","🌈","Cuando salió el sol, apareció un arcoíris."]]],"G066":[[["🌰","🌱","Una semilla cayó en la tierra."],["🌱","💧","Con agua y luz apareció un brote."],["🌿","🌻","Con el tiempo creció una flor."]],[["🥚","🐛","De un huevito salió una oruga."],["🐛","🟤","La oruga formó una crisálida."],["🦋","🌷","Después salió una mariposa."]],[["☁️","🌧️","Las nubes trajeron lluvia."],["🌧️","💧","El agua llegó al suelo."],["☀️","🌈","El sol y las gotitas formaron un arcoíris."]]],"G076":[[["🐑","☀️","Copito despertó y disfrutó del sol."],["🐑","🍞","Compartió el desayuno con su familia."],["🐑","❤️","Copito dio gracias por el cariño."]],[["🐑","🌱","Copito encontró una plantita."],["🐑","💧","Le dio agua y cuidó sus hojas."],["🐑","🌷","Disfrutó la flor y dio gracias."]],[["🐑","🧸","Copito jugó con su juguete favorito."],["🐇","🤝","Compartió el juguete con un amigo."],["🐑","🌙","Al anochecer recordó su día con alegría."]]],"G080":[[["🐑","🐇","Copito vio a su amigo. ¿Quieres saludar?"],["🐇","⚽","Los amigos eligieron jugar juntos."],["🐑","❤️","Se alegraron de compartir."]],[["🐑","😢","Copito vio a un amigo que estaba triste."],["🐇","💬","Se acercó y escuchó lo que le pasaba."],["🐑","🤝","Le ofreció compañía. Cada amigo puede sentirse distinto."]],[["🐑","🧸","Dos amigos querían el mismo juguete."],["🐇","💬","Conversaron y decidieron turnarse."],["🐑","😊","Pudieron seguir jugando juntos."]]]};
const EXTRA_STORY80={"G017":[[["🐶","💧","El perrito tenía sed y Copito le llevó agua."],["🐶","🍖","Después preparó su comida."],["🐶","🛏️","El perrito descansó contento."]],[["🐱","🧶","Un gatito encontró una madeja de lana."],["🐱","🧸","Jugó con su juguete."],["🐱","😴","Luego se durmió en un lugar tranquilo."]],[["🌱","💧","Copito cuidó una semilla en el jardín."],["🌻","☀️","Una flor creció con la luz del sol."],["🐑","🦋","Una mariposa llegó a visitarla."]],[["🎈","🎁","Copito preparó una sorpresa para su amigo."],["🐇","🎂","Su amigo llegó a la fiesta."],["🐑","🎉","Todos celebraron juntos."]],[["🐑","🚂","Copito subió al tren con su familia."],["🚂","🛤️","El tren recorrió el paisaje."],["🏠","👋","Llegaron y saludaron a sus amigos."]],[["🐑","🛶","Copito paseó en un bote con un adulto."],["🌊","🏝️","Vieron una isla en el lago."],["🐑","🐚","En la orilla encontraron una concha."]],[["🖍️","📄","Copito eligió una hoja y sus lápices."],["🐑","🎨","Pintó un dibujo de colores."],["🐑","💌","Se lo regaló a alguien que quería."]],[["🐦","🌾","Un pajarito encontró alimento."],["🐦","🪺","Volvió a su nido."],["🐣","🐦","Allí estaba su polluelo."]],[["🐑","🌙","Llegó la noche en casa."],["📖","🐑","Copito escuchó un cuento."],["🛏️","😴","Después se preparó para dormir."]],[["🐑","🥕","Copito cosechó una zanahoria."],["🧺","🐇","La llevó en una canasta al conejo."],["🐑","😊","El conejo recibió el regalo."]],[["❄️","🐑","Copito vio caer la nieve."],["⛄","🧣","Hizo un muñeco con bufanda."],["🐑","⭐","Se divirtió mirando su creación."]],[["🐑","🎹","Copito descubrió un piano."],["🐇","♫","Su amigo escuchó las notas."],["🐑","❤️","Inventaron una melodía juntos."]],[["🐑","🦋","Copito vio una mariposa en el camino."],["🦋","🌼","La mariposa voló hacia una flor."],["🐑","😊","Copito sonrió al verla."]]],"G066":[[["🥚","🐣","El pollito salió del huevo."],["🐥","🌾","Creció comiendo y descansando."],["🐔","☀️","Con el tiempo se convirtió en gallina."]],[["🍎","🌱","Una semilla de manzana empezó a brotar."],["🌳","☀️","Con los años creció un árbol."],["🌳","🍎","El manzano dio nuevas manzanas."]],[["🧱","🧱","Ponemos bloques uno sobre otro."],["🧱","🏠","Las paredes sostienen el techo."],["🏠","🪴","La casa tiene un pequeño jardín."]],[["🪵","🪚","Un adulto trabaja la madera."],["🪵","🪑","Las piezas forman una silla."],["🪑","🎨","La silla queda lista para usar."]],[["🥛","🍓","Tenemos leche y frutillas."],["🥣","🍓","Un adulto mezcla los ingredientes."],["🍨","😊","Después de enfriarlos tenemos helado."]],[["🧼","💧","Mojamos las manos y usamos jabón."],["🫧","🧼","Lavamos bien todas las partes de las manos con jabón."],["💧","✨","Enjuagamos las manos y quedan limpias."]],[["📄","🖍️","Una hoja está en blanco."],["🎨","📄","Los colores se convierten en un dibujo."],["💌","❤️","Podemos compartir nuestro dibujo."]],[["☀️","🌇","El día termina y el cielo cambia de color."],["🌙","⭐","Llega la noche."],["🌅","☀️","A la mañana siguiente vuelve la luz."]],[["🍂","❄️","En otoño caen hojas y llega el frío."],["🌱","☀️","En primavera aparecen nuevos brotes."],["🌷","🌼","Muchas flores se abren."]],[["🥣","🧁","Un adulto prepara la mezcla de un pastel."],["🧁","🎂","El pastel se hornea y se enfría."],["🎂","🍽️","Está listo para compartir."]],[["☁️","❄️","Cuando hace frío puede nevar."],["❄️","⛄","Con la nieve hacemos un muñeco."],["☀️","💧","Al calentarse, la nieve se derrite."]],[["🧊","☀️","Un cubito de hielo recibe calor."],["🧊","💧","El hielo empieza a derretirse."],["💧","🥛","Ahora tenemos agua líquida."]],[["🌱","🌿","Una planta pequeña crece."],["🌿","🍓","Aparecen flores y después frutos."],["🍓","🧺","Cuando maduran podemos recogerlos."]]],"G076":[[["🏠","👨‍👩‍👧","Copito está en casa con su familia."],["🍲","🏠","Prepararon una comida juntos."],["🐑","❤️","Copito agradece estar acompañado."]],[["🐦","🌾","Copito encontró un pajarito."],["🐦","🪺","Lo vio regresar a su nido."],["🐑","😊","Disfrutó mirando la naturaleza."]],[["🌧️","☂️","Comenzó a llover."],["☂️","🏡","Copito pudo refugiarse en casa."],["🐑","💛","Dio gracias por un lugar calentito."]],[["📚","🖍️","Copito encontró sus lápices y libros."],["🎨","🐑","Pudo dibujar un mundo de colores."],["🐑","😊","Agradeció ese momento de juego."]],[["🍎","🧺","Copito tenía una canasta de manzanas."],["🐇","🤝","Compartió algunas con un amigo."],["🐑","💛","Agradeció tener algo para compartir."]],[["🌳","🌼","Copito salió a caminar por el jardín."],["🦋","🌼","Vio flores y mariposas."],["🐑","🙏","Dio gracias por la naturaleza."]],[["🧸","🎁","Copito recibió un juguete."],["👋","🐇","Invitó a un amigo a jugar."],["🐑","❤️","Agradeció el cariño de sus amigos."]],[["🛏️","☀️","Copito despertó descansado."],["🧦","🐑","Se vistió para empezar el día."],["🌸","😊","Disfrutó de un nuevo día."]],[["🥛","🍞","Copito preparó la mesa."],["🍓","🐑","Compartió su desayuno."],["🐑","🙏","Dio gracias por los alimentos."]],[["💧","🪴","Copito regó su maceta."],["🌷","🐑","La vio florecer."],["🐑","😊","Agradeció poder cuidarla."]],[["📖","🌙","Al anochecer Copito escuchó un cuento."],["⭐","🐑","Miró las estrellas."],["😴","❤️","Se durmió agradecido."]],[["🧹","🏠","Copito ayudó a ordenar la casa."],["🤝","🐇","Su amigo también colaboró."],["🐑","😊","Agradecieron poder ayudarse."]],[["🐑","🎵","Copito escuchó una canción."],["🐇","🎹","Compartió un momento de música."],["🐑","❤️","Agradeció disfrutar con su amigo."]]],"G080":[[["🧸","🐇","Un amigo tenía un juguete."],["🐑","👋","Copito le preguntó si quería jugar."],["🤝","😊","Decidieron compartirlo."]],[["🍎","🧺","Copito tenía algunas manzanas."],["🐇","🍎","Ofreció una a su amigo."],["🤝","💛","Comieron juntos."]],[["📄","🖍️","Copito y su amigo hicieron un dibujo."],["💌","🐇","Prepararon una tarjeta."],["😊","❤️","Se la regalaron con cariño."]],[["🌧️","🐇","La lluvia sorprendió a los amigos."],["☂️","🤝","Compartieron el paraguas."],["🌈","😊","Se alegraron al ver el arcoíris."]],[["🧱","🐑","Copito empezó a construir."],["🐇","🤝","Su amigo quiso ayudar."],["🏠","😊","Construyeron juntos."]],[["😟","🐑","Un amigo estaba preocupado."],["👂","💬","Copito escuchó lo que quería decir."],["😌","❤️","Le ofreció compañía sin obligarlo a hablar."]],[["🎈","🐇","Un amigo celebraba su cumpleaños."],["👋","🎁","Copito lo saludó y le llevó un regalo."],["😊","❤️","Compartieron la alegría."]],[["⚽","🐑","Dos amigos querían jugar a la pelota."],["👣","🤝","Se organizaron por turnos."],["⭐","😊","Los dos pudieron jugar."]],[["🪴","💧","Copito cuidaba una planta."],["🐇","🤝","Su amigo le ayudó con el agua."],["🌻","😊","Vieron crecer la flor."]],[["📚","🐑","Copito eligió un libro."],["👂","📖","Su amigo escuchó el cuento."],["😊","❤️","Disfrutaron una historia juntos."]],[["🧸","🐇","Los amigos discutieron por un juguete."],["💬","🤝","Se escucharon y buscaron una solución."],["❤️","😊","Pudieron volver a jugar."]],[["🌸","🐑","Copito recogió una flor."],["💌","👋","Hizo una tarjeta y saludó a su amigo."],["😊","❤️","Compartieron un momento amable."]],[["🐑","😮","Copito vio que su amigo necesitaba ayuda."],["🐇","💬","Le preguntó qué necesitaba."],["🤝","❤️","Lo acompañó respetando su decisión."]]]};
for(const id of Object.keys(EXTRA_STORY80))STORY80[id].push(...EXTRA_STORY80[id]);
function story80(s){let pool=STORY80[s.g.id],idx=(s.n-1)%pool.length,story=pool[idx],i=0;exGoal(story.length);let st=sc80(s,''),caption=exEl('r80-story-text',s.body),row=row80(s);
 function render(){let f=story[i];st.v.innerHTML=(s.g.id==='G017'?v3StoryGarden():land80('#e1eef5','#c9dfb0'))+t80(85,113,f[0],s.g.id==='G017'?105:78)+t80(230,113,f[1],s.g.id==='G017'?99:72);caption.textContent=f[2]}
 function read(force=false){exSpeak('audio/guide/r80-story-'+s.g.id+'-'+idx+'-'+i+'.wav',force)}s.r80StoryRead=read;
 render();let listen=b80(row,'🔊','Escuchar escena',()=>read(true));exGood(listen,false);
 b80(row,'🌟','Continuar cuento',()=>{prog80(s);if(s.count>=s.goal){end80(s);return}i++;render();read()},'ex-large r80-choice');
 let reaction=b80(row,'❤️','Reaccionar',()=>{exNudge(st.p);exTone(523)});exGood(reaction,false)
}
['G017','G066','G076','G080'].forEach(id=>R80[id]=story80);
Object.assign(P80,{G017:'Escucha cada escena. Toca la estrella para seguir el cuento.',G066:'Escucha cada escena y mira cómo cambia. Toca la estrella para seguir.',G076:'Escucha los momentos del día y disfruta recordando las cosas buenas.',G080:'Escucha el cuento de los amigos. Toca la estrella para seguir.'});
R80.G071=s=>{let l=s.l,r=0,st=sc80(s,''),row=row80(s);exGoal(l.situations.length);function render(face){st.v.innerHTML=land80('#fce8c9','#b8d6a5')+t80(75,104,l.situations[r],75)+t80(214,105,face||'🐑',88)}render();l.items.forEach(x=>b80(row,x,'¿Cómo se siente?',()=>{if(s.r80Busy)return;render(x);exTone();prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render()}},1000)}))};
P80.G071='Mira qué pasó. Elige cómo crees que se siente tu amigo.';
R80.G079=s=>{s.progress.hidden=true;let st=sc80(s,land80('#d5eaf2','#b7d5b1')+t80(160,117,'🐑',76));let flower=exIcon(st.p,'🌸','r80-breathe');if(!prefs.reducedMotion)flower.classList.add('r80-breathe-animate');fin80(s)};
P80.G079='Mira a Copito y respira con calma. Toca la estrella cuando quieras salir.';
function music80(s){let l=s.l;exGoal(l.notes?.length||l.pattern.length);s.progress.hidden=true;let st=sc80(s,'<rect width="320" height="210" fill="#ece4fa"/>'+t80(160,100,s.g.id==='G013'?'🎹':s.g.id==='G014'?'🥁':'🔔',95)),row=exEl('r80-keys',s.body),colors=['#e99eaf','#f4cc70','#a8d09b','#91c9e5','#bba8df','#efb1d9','#f0ad79'];
 let notes=l.notes||[130,370,520].slice(0,l.items.length);notes.forEach((hz,i)=>{let b=b80(row,s.g.id==='G013'?'♪':l.items[i]||'🔔','Nota '+(i+1),()=>{if(s.g.id==='G014'){const effect={'🥁':'drum','🌧️':'rain','🪇':'shaker'}[l.items[i]];if(effect&&prefs.sfx)exSpeak('audio/effects/'+effect+'.wav',true)}else exTone(hz);exNudge(b);st.v.innerHTML='<rect width="320" height="210" fill="#ece4fa"/>'+t80(45+i*34,75+(i%2)*55,'♫',74);prog80(s)},'r80-key');b.style.background=colors[i%colors.length]});fin80(s)}
R80.G013=R80.G014=R80.G100=music80;
Object.assign(P80,{G013:'Toca las teclas. Inventa una melodía y termina con la estrella.',G014:'Toca los instrumentos e inventa un ritmo. Termina con la estrella.',G100:'Toca las campanas e inventa una melodía. Termina con la estrella.'});


function experiment80(s){let l=s.l,id=s.g.id,seen=new Set(),st=sc80(s,''),r=0;s.progress.hidden=true;exGoal(l.items.length);
 function render(item,effect){let water=id==='G054',m=water?'<rect width="320" height="210" fill="#e4f3f9"/><rect y="94" width="320" height="116" fill="#80c6df"/><path d="M0 95Q20 88 40 95T80 95T120 95T160 95T200 95T240 95T280 95T320 95" fill="none" stroke="#e1faff" stroke-width="4"/><rect y="189" width="320" height="21" fill="#c8b68f"/>':'<rect width="320" height="210" fill="#e6edf2"/><path d="M208 49V127Q208 165 246 165T284 127V49" stroke="#d6767b" stroke-width="31" fill="none"/><path d="M208 49V76M284 49V76" stroke="#afbdc7" stroke-width="31"/>';
 if(item){let x=water?160:effect==='near'?168:58,y=water?(effect==='up'?88:168):106;m+='<g class="r80-result">'+t80(x,y,item,56)+'</g>'}st.v.innerHTML=m}
 render();let row=row80(s);l.items.forEach((x,i)=>b80(row,x,'Probar '+x,()=>{render(x,l.results[i]);if(!seen.has(i)){seen.add(i);prog80(s)}exTone()}));fin80(s);
}
R80.G054=R80.G055=experiment80;P80.G054='Toca un objeto. Mira si queda en la superficie o llega al fondo. Puedes repetir.';P80.G055='Prueba los objetos. Mira cuáles atrae el imán. Puedes repetir.';
R80.G053=s=>{let l=s.l,chosen=[],seen=0,st=sc80(s,''),palette={'🔴':[218,66,87],'🟡':[246,202,65],'🔵':[65,130,215],'⚪':[253,250,240]},mix={'🔴🟡':'#ef984b','🔵🟡':'#76b46c','🔴🔵':'#a27bbd','⚪🔴':'#ea99aa','⚪🔵':'#92b7e3','⚪🟡':'#f8e59a'};
 exGoal(l.recipes.length);s.progress.hidden=true;
 function render(){let key=chosen.slice().sort().join(''),rev=chosen.slice().sort().reverse().join(''),c=chosen.length===2&&chosen[0]===chosen[1]?(C80[chosen[0]]||'#fffdf4'):chosen.length===2?mix[key]||mix[rev]||C80[chosen[0]]||'#eee0c0':chosen.length?C80[chosen[0]]||'#fff':'#fff8e4';st.v.innerHTML='<rect width="320" height="210" fill="#edf3e9"/><ellipse cx="160" cy="125" rx="108" ry="53" fill="#c0d3c7" stroke="#829a90" stroke-width="4"/><ellipse cx="160" cy="105" rx="96" ry="40" fill="'+c+'" stroke="#829a90" stroke-width="3"/>'+chosen.map((x,i)=>t80(111+i*98,36,x,33)).join('')}
 render();let row=row80(s);l.items.forEach(x=>b80(row,x,'Mezclar '+x,()=>{if(chosen.length===2)chosen=[];chosen.push(x);render();if(chosen.length===2)prog80(s);exTone()}));fin80(s)};
P80.G053='Elige dos colores de pintura y mira cómo se mezclan. Prueba otras combinaciones.';
function water80(s){let l=s.l,isRain=s.g.id==='G028',st=sc80(s,''),f=0,r=0;exGoal(l.goal);
 function render(){let m=isRain?land80('#c4e6f5','#a7d39a'):'<rect width="320" height="210" fill="#fff2db"/>';if(isRain){m+=t80(160,44,'☁️',78);for(let i=0;i<Math.floor(f*12);i++)m+='<path d="M'+(70+i*15)+' '+(73+i%3*22)+'l-6 15" stroke="#62a6d9" stroke-width="4" stroke-linecap="round"/>';m+=t80(160,166,l.items[1]==='🌧️'?'🌱':l.items[1],45+Math.min(3,r)*8)}else{m+=t80(109,49,'🫗',63)+'<path d="M117 91H203L192 186H128Z" fill="#e2f4f7" stroke="#89aab9" stroke-width="4"/><path d="M'+(128+(1-f)*0)+' '+(186-f*90)+'H'+(192)+'L192 186H128Z" fill="#85c7e2"/>';if(f>0)m+='<path d="M145 66L155 99" stroke="#85c7e2" stroke-width="6" stroke-linecap="round"/>'}st.v.innerHTML=m}
 render();let b=exBtn(s.body,isRain?'☁️':'🫗','Mantener pulsado',()=>{},'ex-large r80-finish',{sound:false});b.dataset.exAction='hold';exGood(b);let holding=false,last=0;function stop(){holding=false}b.addEventListener('pointerdown',e=>{holding=true;last=performance.now();try{b.setPointerCapture(e.pointerId)}catch(_){}});['pointerup','pointercancel','lostpointercapture'].forEach(e=>b.addEventListener(e,stop));
 exInterval(()=>{if(!holding||s.r80Busy)return;let now=performance.now();f=Math.min(1,f+Math.min(80,now-last)/(l.seconds*1000));last=now;render();if(f>=1){holding=false;r++;prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{f=0;render()}},700)}},45)
}
R80.G028=R80.G058=water80;Object.assign(P80,{G028:'Mantén el dedo sobre la nube y mira cómo cae la lluvia sobre la planta.',G058:'Mantén pulsada la jarra y mira cómo se llena el vaso.'});
function care80(s){let l=s.l,st=sc80(s,''),chosen=[],row=row80(s);exGoal(l.steps.length);s.progress.hidden=true;
 function render(x){st.v.innerHTML=land80('#fae5cf','#bad5a1')+t80(160,102,l.pet,95)+(x?t80(160,174,x,42):'')+(chosen.length?t80(246,39,'❤️',36):'')}
 render();l.items.forEach(x=>b80(row,x,'Ofrecer '+x,()=>{chosen.push(x);render(x);exTone();exNudge(st.p);prog80(s)}));fin80(s)}
R80.G031=R80.G072=care80;Object.assign(P80,{G031:'Elige qué ofrecerle a tu mascota. Puedes cuidarla y darle cariño.',G072:'Elige cómo acompañar a tu amigo. Puedes ofrecer ayuda y compañía.'});
function dress80(s){let l=s.l,st=sc80(s,''),selected={};exGoal(l.slots);s.progress.hidden=true;
 function render(){let snow=s.g.id==='G089',m=land80(snow?'#d9eaf4':'#cce6f0',snow?'#f1f8fa':'#b7d4a2')+t80(160,106,snow?'⛄':'🐑',120);for(let [type,x] of Object.entries(selected)){let xy={head:[160,40],neck:[160,95],face:[160,79],feet:[160,167],body:[160,132]}[type]||[160,112];m+=t80(...xy,x,type==='body'?56:42)}st.v.innerHTML=m}
 render();let row=row80(s);l.items.forEach(x=>b80(row,x,'Vestir '+x,()=>{let type=['🧢','🎩','👒','🪖'].includes(x)?'head':['🧣','🎀'].includes(x)?'neck':x==='🥕'||x==='👓'?'face':['👟','🧦','🥾'].includes(x)?'feet':'body';selected[type]=x;render();prog80(s);exTone()}));fin80(s)}
R80.G033=R80.G089=dress80;Object.assign(P80,{G033:'Elige ropa para Copito. Cámbiala cuando quieras y termina con la estrella.',G089:'Decora el muñeco de nieve y termina cuando quieras.'});
R80.G042=s=>{let l=s.l,st=sc80(s,''),phase=0,r=0;exGoal(l.goal);function render(){st.v.innerHTML='<rect width="320" height="210" fill="#d0e8f4"/><rect y="78" width="320" height="86" fill="#82939c"/>'+Array.from({length:6},(_,i)=>'<rect x="'+(125+i*13)+'" y="81" width="8" height="80" fill="white"/>').join('')+t80(55,phase===2?58:183,'🧑',38)+t80(88,phase===2?59:183,'🧒',32)+t80(269,42,phase===0?'🛑':'🟢',42)}
 render();let row=row80(s);let b=b80(row,'👀','Mira con un adulto',()=>{if(s.r80Busy)return;if(phase===0){phase=1;render();b.querySelector('.ex-icon').textContent='👣';b.setAttribute('aria-label','Cruzar acompañado')}else if(phase===1){phase=2;render();prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{phase=0;render();b.querySelector('.ex-icon').textContent='👀';b.setAttribute('aria-label','Mira con un adulto')}},850)}},'ex-large r80-choice')};
P80.G042='Detente y mira con un adulto. Cuando sea seguro, cruza acompañado.';
function tubeBall80(s){let l=s.l,r=0,st=sc80(s,''),row=row80(s);exGoal(l.routes.length);let bs=[];function render(choice=-1){let a=l.routes[r],m='<rect width="320" height="210" fill="#e5f0ed"/>'+t80(160,20,'⚽',32);a.forEach((v,i)=>{let x=65+i*95;m+='<path d="M'+x+' 42V160" stroke="#8aaebf" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M'+x+' 42V160" stroke="#d1e7ee" stroke-width="25" fill="none"/>'+t80(x,188,v?'🧺':'🧱',40);if(i===choice)m+='<g class="r80-ball-drop">'+t80(x,42,'⚽',26)+'</g>'});st.v.innerHTML=m}
 function round(){render();row.replaceChildren();bs=l.routes[r].map((v,i)=>{let b=b80(row,'⬇️','Tubo '+(i+1),()=>{if(s.r80Busy)return;render(i);delay80(s,()=>{if(v){prog80(s);if(s.count>=s.goal){end80(s);return}r++;round()}else render()},800)});exGood(b,!!v);return b})}round()};
R80.G097=tubeBall80;P80.G097='Prueba por dónde cae la pelota. Busca el tubo que llega a la cesta.';


function pattern80(s){let l=s.l,id=s.g.id,seq=l.pattern,chosen=[],r=0,free=false;exGoal(seq.length);let st=sc80(s,''),row=row80(s),model=exEl('r80-row',s.body);
 seq.forEach(x=>exIcon(model,l.items[x],'r80-mini'));if(id==='G041'){model.classList.add('v2-train-model');s.body.insertBefore(model,st.p);model.children[0]?.classList.add('v2-model-current')}function render(){let m=land80('#f5e8de','#d8e4c2');
 if(id==='G015'){m='<rect width="320" height="210" fill="#fce8f1"/><path d="M35 28Q32 190 160 191Q288 190 285 28" stroke="#bf8b8d" stroke-width="5" fill="none"/>';let a=chosen;let n=Math.max(seq.length,a.length);for(let i=0;i<n;i++){let t=(i+1)/(n+1)*Math.PI,x=160-120*Math.cos(t),y=25+145*Math.sin(t);m+=i<a.length?t80(x,y,l.items[a[i]],34):'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#fff" stroke="#cdaab1" stroke-dasharray="3 3"/>'}}
 else if(id==='G041'){m=v2Landscape('safari');let step=seq.length<=4?288/(seq.length+1):62,offset=Math.max(0,chosen.length-3)*step,left=16+step/2-offset,y=164-step*.73*(478/576-.5); m+='<path d="M8 164H312M8 177H312" stroke="#6f7982" stroke-width="4"/>';for(let x=10;x<320;x+=18)m+='<path d="M'+x+' 161v19" stroke="#a17d59" stroke-width="3"/>';m+=v2Pic('engine',left,y,step,step*.73);chosen.forEach((x,i)=>{let xx=left+(i+1)*step;m+=v2Pic(V2_TRAIN[l.items[x]],xx,y,step,step*.73)});for(let i=chosen.length;i<seq.length;i++){let xx=left+(i+1)*step;m+='<rect x="'+(xx-step*.45)+'" y="'+(y-step*.18)+'" width="'+step*.90+'" height="'+step*.36+'" rx="4" fill="#fff5df" fill-opacity=".45" stroke="#997e63" stroke-dasharray="4 3"/>'}}
 else if(id==='G092'){m='<rect width="320" height="210" fill="#e0eef0"/>';for(let x=0;x<5;x++)for(let y=0;y<4;y++)m+='<rect x="'+(35+x*51)+'" y="'+(5+y*50)+'" width="48" height="47" rx="8" fill="#f9f6e4" stroke="#c1d4d5"/>';let dx=[0,1,0,-1],dy=[-1,0,1,0],x=2,y=2;for(let k of chosen){x=Math.max(0,Math.min(4,x+dx[k]));y=Math.max(0,Math.min(3,y+dy[k]))}m+=t80(59+x*51,29+y*50,'🤖',40)}
 else{m='<rect width="320" height="210" fill="#f7e4f0"/><path d="M153 105Q34 -16 22 66Q-5 155 153 154Q55 221 153 186M167 105Q286 -16 298 66Q325 155 167 154Q265 221 167 186" fill="#f9ccdf" stroke="#b88cba" stroke-width="4"/><ellipse cx="160" cy="121" rx="10" ry="65" fill="#a68bc7"/>';seq.forEach((x,i)=>{let xx=60+i%2*42,yy=50+Math.floor(i/2)*42;m+=t80(xx,yy,l.items[x],27)+ (i<chosen.length?t80(320-xx,yy,l.items[chosen[i]],27):'<circle cx="'+(320-xx)+'" cy="'+yy+'" r="11" fill="#fff" stroke="#b88cba" stroke-dasharray="3 3"/>')})}st.v.innerHTML=m}
 let bs=l.items.map((x,i)=>b80(row,x,'Añadir '+x,()=>{if(s.r80Busy)return;if(!free&&i!==seq[r]){exNudge(bs[i]);return}chosen.push(i);render();exTone();if(free){prog80(s);return}prog80(s);if(s.count>=s.goal){delay80(s,()=>end80(s),850);return}r++;refresh()}));function refresh(){bs.forEach((b,i)=>exGood(b,free||i===seq[r]));if(id==='G041')Array.from(model.children).forEach((e,i)=>{e.classList.toggle('v2-model-current',i===r);e.classList.toggle('v2-model-done',i<r)})}render();refresh();
 if(['G015','G096'].includes(id)){let b=exBtn(s.body,'🎨','Crear libremente',()=>{free=true;chosen=[];s.count=0;exProgressView();render();refresh();model.hidden=true},'r80-help',{sound:false});exGood(b,false);let f=fin80(s);exGood(f,false)}
}
['G015','G041','G092','G096'].forEach(id=>R80[id]=pattern80);Object.assign(P80,{G015:'Copia el collar de colores o crea el tuyo.',G041:'Engancha los vagones en el orden del modelo.',G092:'Toca las flechas del modelo y mira cómo se mueve el robot.',G096:'Copia los colores de un ala de la mariposa o crea tu diseño.'});
function reveal80(s){let l=s.l,id=s.g.id,items=l.items,n=id==='G020'?Math.min(6,l.patches):items.length,st=sc80(s,id==='G020'?land80('#5567a0','#96a8bf'):id==='G082'?land80('#d5c39e','#b59b71'):land80('#cbe7f1','#bdd49c'),'r80-discovery'),seen=new Set(),bs=[];exGoal(n);let pts=[[62,57],[160,62],[258,57],[62,148],[160,150],[258,148]];
 for(let i=0;i<n;i++){let [x,y]=pts[i],b=b80(st.p,id==='G020'?'☁️':id==='G082'?'🪨':l.cover,'Descubrir',()=>open(i),'r80-reveal');b.style.left=x/3.2+'%';b.style.top=y/2.1+'%';bs.push(b)}
 function open(i){if(seen.has(i))return;seen.add(i);let b=bs[i];b.classList.add('r80-uncovered');b.querySelector('.ex-icon').textContent=items[i%items.length];b.disabled=true;exGood(b,false);exTone(620);prog80(s);if(seen.size===n)delay80(s,()=>end80(s),900)}
 let drag=false;st.p.addEventListener('pointerdown',()=>drag=true);st.p.addEventListener('pointermove',e=>{if(drag){let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.r80-reveal'),i=bs.indexOf(b);if(i>=0)open(i)}});['pointerup','pointercancel','pointerleave'].forEach(e=>st.p.addEventListener(e,()=>drag=false))}
['G020','G021','G082'].forEach(id=>R80[id]=reveal80);Object.assign(P80,{G020:'Mueve tu dedo sobre las nubes para descubrir el cielo.',G021:'Toca los huevos para ver qué animal nace.',G082:'Toca o frota las rocas para descubrir dinosaurios.'});
R80.G022=s=>{let l=s.l,r=0,amount=0,st=sc80(s,''),row=row80(s);exGoal(l.counts.length);
 function render(){let m=land80('#d9ebf5','#a7d39a')+t80(160,72,'🐦',74)+'<path d="M92 121H228L207 155H113Z" fill="#c69a67" stroke="#9e754b" stroke-width="4"/><path d="M160 155V204" stroke="#96714c" stroke-width="9"/>';for(let i=0;i<l.counts[r];i++)m+='<circle cx="'+(100+i*26)+'" cy="22" r="7" fill="#96714c"/>';for(let i=0;i<amount;i++)m+=t80(115+i*18,127,l.items[0],18);if(amount===l.counts[r])m+=t80(236,72,'❤️',28);st.v.innerHTML=m}
 render();b80(row,l.items[0],'Añadir semilla',()=>{if(s.r80Busy)return;amount++;render();if(amount===l.counts[r]){prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;amount=0;render()}},850)}},'ex-large r80-choice')};P80.G022='Pon semillas en el comedero hasta igualar los puntos. Mira al pajarito.';
R80.G030=s=>{let l=s.l,r=0,i=0,photos=[],clue=exPrompt(s.body,l.items[l.targets[0]],'Animal de la foto'),st=sc80(s,''),album=exEl('r80-row',s.body),row=row80(s);exGoal(l.targets.length);
 function render(){st.v.innerHTML=v2Landscape('safari')+t80(160,115,l.items[i],164)+'<path d="M18 44V22H52M268 22H302V44M18 165V188H52M268 188H302V165" stroke="#fffdf2" stroke-width="4" stroke-linecap="round" fill="none"/>';exGood(next,i!==l.targets[r]);exGood(camera,i===l.targets[r])}
 let next=b80(row,'➡️','Mirar otro animal',()=>{if(s.r80Busy)return;i=(i+1)%l.items.length;render()});
 let camera=b80(row,'📷','Tomar foto',()=>{if(s.r80Busy)return;if(i!==l.targets[r]){exNudge(camera);return}let a=exIcon(album,l.items[i],'r80-photo');exNudge(a);photos.push(l.items[i]);prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;clue.querySelector('.ex-prompt-icon').textContent=l.items[l.targets[r]];render()}},800)});render()};
P80.G030='Busca al animal del dibujo. Toca la cámara para guardar su foto en el álbum.';
R80.G038=s=>{let l=s.l,states=l.states.slice(),st=sc80(s,''),row=row80(s),bs=[];exGoal(1);
 function render(){let dark=states[0]===0,m='<rect width="320" height="210" fill="'+(dark?'#4a5074':'#f9e7cd')+'"/><rect x="200" y="30" width="88" height="82" rx="5" fill="'+(dark?'#27375c':'#bee5f5')+'" stroke="#aa947f" stroke-width="5"/><path d="M244 30V112M200 71H288" stroke="#f2e6d5" stroke-width="4"/><rect x="35" y="125" width="135" height="63" rx="9" fill="#a9a9cc"/><rect x="38" y="120" width="50" height="35" rx="9" fill="#fff3dc"/>'+t80(93,126,dark?'😴':'🐑',54)+t80(45,52,'💡',48);if(!dark)m+='<circle cx="45" cy="52" r="36" fill="#ffe48a" opacity=".3"/>';if(dark)m+=t80(245,59,'🌙',38)+t80(217,93,'✦',17);st.v.innerHTML=m;bs.forEach((b,i)=>{b.classList.toggle('r80-off',!states[i]);exGood(b,states[i]!==l.target[i])})}
 l.items.forEach((x,i)=>bs.push(b80(row,x,'Interruptor '+(i+1),()=>{if(s.r80Busy)return;states[i]=1-states[i];render();if(states.every((v,j)=>v===l.target[j]))step80(s,1000)})));render()};
P80.G038='Apaga la luz y deja el cielo preparado para que Copito duerma.';
R80.G039=s=>{let l=s.l,r=0,st=sc80(s,''),row=row80(s),sliced=[];exGoal(l.goal);function render(cut=false){let m='<rect width="320" height="210" fill="#e7c9a5"/><ellipse cx="160" cy="165" rx="140" ry="30" fill="#f6efe0" stroke="#b89c83" stroke-width="3"/>';sliced.slice(-6).forEach((x,i)=>{let cx=60+i*39; m+='<defs><clipPath id="tray80left'+i+'"><rect x="'+(cx-18)+'" y="145" width="18" height="34"/></clipPath><clipPath id="tray80right'+i+'"><rect x="'+cx+'" y="145" width="18" height="34"/></clipPath></defs><g transform="translate(-3)" clip-path="url(#tray80left'+i+')">'+t80(cx,161,x,28)+'</g><g transform="translate(3)" clip-path="url(#tray80right'+i+')">'+t80(cx,161,x,28)+'</g>'});let x=l.items[Math.min(r,l.items.length-1)];if(cut){m+='<defs><clipPath id="cut80left"><rect x="0" width="160" height="210"/></clipPath><clipPath id="cut80right"><rect x="160" width="160" height="210"/></clipPath></defs><g transform="translate(-20)" clip-path="url(#cut80left)">'+t80(160,75,x,100)+'</g><g transform="translate(20)" clip-path="url(#cut80right)">'+t80(160,75,x,100)+'</g>'}else m+='<g data-fruit-target="true" style="pointer-events:all"><rect x="98" y="13" width="124" height="124" fill="transparent"/>'+t80(160,75,x,100)+'<path d="M160 25V123" stroke="#fffdf5" stroke-width="3" stroke-dasharray="5 5" opacity=".85" pointer-events="none"/></g>';st.v.innerHTML=m;b.querySelector('.ex-icon').textContent=x}
 let b=b80(row,l.items[0],'Partir fruta',()=>cut(),'ex-large r80-choice');render();function cut(){if(!exActive()||s.r80Busy)return;sliced.push(l.items[r]);render(true);prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render()}},800)}st.p.addEventListener('pointerdown',e=>{if(e.target.closest('[data-fruit-target]'))cut()});st.p.addEventListener('pointermove',e=>{if(e.buttons&&e.target.closest('[data-fruit-target]'))cut()})};
P80.G039='Toca o desliza por la fruta para partirla y ponerla en la bandeja.';
R80.G048=s=>{let l=s.l,r=0,floor=0,st=sc80(s,''),row=row80(s);exGoal(l.targets.length);function render(){let n=l.items.length,m='<rect width="320" height="210" fill="#d5e8f0"/><rect x="35" y="8" width="250" height="196" rx="8" fill="#e1c9ac"/>';l.items.forEach((x,i)=>{let y=181-i*155/Math.max(1,n-1);m+='<rect x="175" y="'+(y-19)+'" width="83" height="38" fill="#f9f1df" stroke="#b7a58d" stroke-width="3"/>'+t80(218,y,x,31)});let y=181-floor*155/Math.max(1,n-1);m+='<rect x="66" y="'+(y-22)+'" width="70" height="44" rx="5" fill="#9db7cb" stroke="#617f95" stroke-width="3"/>'+t80(101,y,'🐑',33)+t80(20,20,l.items[l.targets[Math.min(r,l.targets.length-1)]],27);st.v.innerHTML=m}
 let bs=l.items.map((x,i)=>b80(row,x,'Visitar piso',()=>{if(s.r80Busy)return;floor=i;render();if(i!==l.targets[r])return;prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},750)}));function refresh(){bs.forEach((b,i)=>exGood(b,i===l.targets[r]))}render();refresh()};
P80.G048='Busca el amigo del dibujo y toca su piso. Mira cómo sube el ascensor.';


// G078: age-specific original illustrations, independent of device emoji fonts.
const FARM78={
 '🐔':{es:['pollito','gallina'],en:['Chick','Hen'],body:'#f5c45b',head:'#f8d56f',kind:'bird'},
 '🐄':{es:['ternero','vaca'],en:['Calf','Cow'],body:'#f9f3e9',head:'#f9f3e9',kind:'cow'},
 '🐏':{es:['cordero','carnero'],en:['Lamb','Ram'],body:'#f6eee1',head:'#bca184',kind:'sheep'},
 '🐈':{es:['gatito','gato'],en:['Kitten','Cat'],body:'#e6aa67',head:'#efb777',kind:'cat'},
 '🐕':{es:['cachorro','perro'],en:['Puppy','Dog'],body:'#b98354',head:'#d19b6b',kind:'dog'}
};
function farmArt78(el,key,young,small=false){
 const a=FARM78[key],k=a.kind,body=a.body,head=a.head,ink='#665043';let x=young?40:37,y=young?34:27,hr=young?17:12,by=young?51:48,rx=young?20:25,ry=young?13:17;
 const oval=(cx,cy,rx,ry,fill)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.7"/>';
 const path=(d,fill='none',stroke=ink,w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 let m='';
 if(k==='bird'){
  if(!young)m+=path('M17 43Q2 18 15 20L28 37Q17 12 29 18L37 38', '#b85c45');
  m+=path(young?'M32 58v7m-4 0h8m15-7v7m-4 0h8':'M30 61v10m-5 0h10m15-10v10m-5 0h10','none','#ab703f');
  m+=oval(40,by,rx,ry,body)+oval(40,by,young?10:15,8,'#e8a447');
  m+=oval(51,y,hr,hr,head)+path('M'+(51+hr-2)+' '+(y-2)+'l9 4-9 5z','#ee973d');
  if(!young)m+=path('M42 17Q41 6 47 13Q49 3 53 12Q60 5 61 17','#d75c53');
  m+='<circle cx="56" cy="'+(y-3)+'" r="2.3" fill="'+ink+'"/>';
 }else{
  m+=path('M21 48Q8 43 12 29','none',ink,3);
  for(let lx of [23,50])m+=path('M'+lx+' 54v'+(young?9:14)+'h6v-'+(young?9:14),body);
  m+=oval(37,by,rx,ry,body);
  if(k==='cow')m+=path('M17 44q10-11 20-5l-3 14-15 5z','#655a55')+oval(48,51,7,5,'#655a55');
  if(k==='sheep')for(let cx of [21,32,43,54])m+=oval(cx,45,9,10,'#f6eee1');
  if(k==='cat')m+=path('M'+(x-hr)+' '+(y-6)+'l1 -17 15 13z',head)+path('M'+(x+hr)+' '+(y-6)+'l-1 -17 -15 13z',head);
  if(k==='dog')m+=oval(x-hr+1,y+2,6,young?12:16,'#98633f')+oval(x+hr-1,y+2,6,young?12:16,'#98633f');
  if(k==='cow')m+=oval(x-hr,y-1,7,4,head)+oval(x+hr,y-1,7,4,head)+(!young?path('M27 19l-4 -8 9 5m17 0 8 -5 -3 8','#decba5'):'');
  if(k==='sheep'&&!young)m+=path('M25 22q-14 -12 -15 2q0 12 10 6m28-8q14-12 15 2q0 12-10 6','none','#b0895e',5);
  m+=oval(x,y,hr,hr*.9,head);
  if(k==='cow')m+=oval(x,y+7,hr*.7,5,'#edb5b0');
  if(k==='dog')m+=oval(x,y+6,hr*.58,6,'#f0c89f');
  let eyes=young?6:4;for(let dx of [-eyes,eyes])m+='<circle cx="'+(x+dx)+'" cy="'+(y-2)+'" r="'+(young?2.6:2)+'" fill="'+ink+'"/>';
  m+=path('M'+(x-2)+' '+(y+4)+'h4m-2 0v3m-3 1q3 3 6 0','none',ink,1.6);
  if(k==='cat')m+=path('M'+(x-5)+' '+(y+5)+'l-10 -3m10 6-10 3m20-6 10-3m-10 6 10 3','none',ink,1);
 }
 let symbol=el.textContent;el.textContent='';let fallback=document.createElement('span');fallback.hidden=true;fallback.textContent=symbol;el.append(fallback);
 let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 80 78');svg.setAttribute('aria-hidden','true');svg.style.cssText='display:block;width:'+(small?'30px':young?'48px':'58px')+';max-width:100%;height:'+(small?'29px':young?'47px':'57px')+';pointer-events:none';svg.innerHTML=m;el.append(svg);el.dataset.farmSpecies=key;el.dataset.farmAge=young?'young':'adult';
}

function matchScene80(s){let id=s.g.id,l=s.l,pairs=l.pairs,n=pairs.length,order=exRandomOrder(n,l.qaOrder??1),selected=-1,used=new Set();exGoal(n);
 let st=sc80(s,''),src=row80(s),a=[],b=[];
 const animals={'🐕':'🐶','🐈':'🐱','🐏':'🐑','🐄':'🐄','🐔':'🐔','🦉':'🦉','🐇':'🐇','🐻':'🐻','🐿️':'🐿️','🐦':'🐦'};
 function render(){let m=id==='G037'?'<rect width="320" height="210" fill="#eddac4"/><ellipse cx="160" cy="120" rx="148" ry="77" fill="#c6a281" stroke="#a17e64" stroke-width="4"/>':id==='G078'||id==='G024'?land80('#cce7f3','#a9d298'):'<rect width="320" height="210" fill="#e7e5d6"/><path d="M0 165H320V210H0Z" fill="#c6b28e"/>';
 if(id==='G024')m+=t80(32,39,'🌳',64)+t80(284,39,'🌳',64);
 if(id==='G095')m+='<rect x="14" y="130" width="292" height="43" rx="8" fill="#bd996a" stroke="#9a7a54" stroke-width="4"/>';
 st.v.innerHTML=m}
 render();let tr=exEl('r80-match-targets',st.p);
 pairs.forEach((p,i)=>{let icon=p[0];let btn=b80(src,icon,id==='G078'?'Cría de animal':'Elegir '+p[0],()=>{selected=i;a.forEach((e,k)=>{exMark(e,k===i);exGood(e,false)});b.forEach((e,j)=>exGood(e,order[j]===i&&!e.disabled))});if(id==='G078'){btn.classList.add('r80-small-animal');btn.setAttribute('aria-label',FARM78[p[1]].es[0]);farmArt78(btn.querySelector('.ex-icon'),p[1],true)}a.push(btn)});
 order.forEach((i,j)=>{let q=pairs[i][1],btn=b80(tr,q,'Lugar '+(j+1),()=>{if(selected!==i){exNudge(btn);return}used.add(i);a[i].disabled=true;exGood(a[i],false);btn.disabled=true;exGood(btn,false);btn.classList.add('r80-placed');if(id==='G078'){farmArt78(exEl('r80-baby',btn,pairs[i][0]),q,true,true);let snd=SO80[animals[q]||q];if(snd)exSpeak('audio/effects/'+snd+'.wav',true)}else if(id==='G095'){exEl('r80-baby',btn,'✨');exTone()}else if(id==='G024'){exEl('r80-baby',btn,pairs[i][0]);exTone()}else exTone();selected=-1;a.forEach(e=>exGood(e,!e.disabled));prog80(s);if(used.size===n)delay80(s,()=>end80(s),850)},'r80-build-slot');if(id==='G037')btn.classList.add('r80-empty-slot');if(id==='G078'){btn.setAttribute('aria-label',FARM78[q].es[1]);farmArt78(btn.querySelector('.ex-icon'),q,false)}b.push(btn);exGood(btn,false)})
}
['G024','G037','G078','G095'].forEach(id=>R80[id]=matchScene80);Object.assign(P80,{G024:'Une cada señal con el animal. Algunas son huellas, plumas o alimentos.',G037:'Coloca el plato, el vaso y los cubiertos sobre la mesa.',G078:'Busca al animal adulto que se parece a cada cría.',G095:'Une cada herramienta con el objeto que puede ayudar a trabajar.'});
function cargo80(s){let id=s.g.id,l=s.l,n=l.items.length,st=sc80(s,''),row=row80(s),chosen=-1,used=new Set();exGoal(n);let bs=[],targets=[];
 function render(){let m=id==='G026'?v2Pond():land80('#fae8d1','#c8d5ae');
 if(id==='G077'){m+=t80(260,43,'🐑',57);l.bins.forEach((b,i)=>m+=t80(65+i*95,90,b,75))}
 else if(id!=='G026')m+=t80(160,100,l.dest||'🛒',105);
 [...used].forEach((i,j)=>{let x=id==='G026'?85+(j%3)*70:55+(j%4)*65,y=id==='G026'?80+Math.floor(j/3)*48:130+Math.floor(j/4)*32;m+='<g class="'+(id==='G026'?'r80-swim':'')+'">'+t80(x,y,l.items[i],id==='G026'?67:34)+'</g>'});st.v.innerHTML=m}
 render();l.items.forEach((x,i)=>bs.push(b80(row,x,'Elegir '+x,()=>{chosen=i;bs.forEach((b,k)=>{exGood(b,false);exMark(b,k===i)});targets.forEach((b,j)=>exGood(b,id==='G077'?l.targets[i]===j:true))})));
 let dest=id==='G077'?l.bins:[id==='G026'?'🌊':l.dest||'🛒'];
 let tr=exEl('r80-cargo-targets',st.p);dest.forEach((x,j)=>{let b=b80(tr,x,'Colocar aquí',()=>{if(chosen<0)return;if(id==='G077'&&l.targets[chosen]!==j){exNudge(b);return}used.add(chosen);bs[chosen].disabled=true;chosen=-1;bs.forEach(e=>exGood(e,!e.disabled));targets.forEach(e=>exGood(e,false));render();exTone();prog80(s);if(used.size===n)delay80(s,()=>end80(s),850)},'r80-cargo');targets.push(b);exGood(b,false)})
}
R80.G026=R80.G077=cargo80;Object.assign(P80,{G026:'Elige un pez y llévalo al estanque. Mira cómo nada.',G077:'Elige algo para compartir y colócalo en su caja.'});
function fly80(s){let l=s.l,id=s.g.id,r=0,pos=[160,115],st=sc80(s,''),row=row80(s),bs={};exGoal(l.directions.length);let dirs={up:[160,38,'⬆️'],left:[53,91,'⬅️'],right:[267,91,'➡️']};
 function render(){let d=dirs[l.directions[Math.min(r,l.directions.length-1)]],m=land80('#c7e6f8','#b6d5b3')+t80(d[0],d[1],'☁️',64);if(id==='G090')m+='<path d="M160 210Q'+(pos[0]+40)+' 165 '+pos[0]+' '+pos[1]+'" stroke="#947f88" stroke-width="2" fill="none"/>';m+='<g class="r80-fly">'+t80(pos[0],pos[1],id==='G090'?'🪁':'✈️',67)+'</g>';st.v.innerHTML=m}
 function act(d){if(s.r80Busy)return;let p=dirs[d];pos=[p[0],p[1]+18];render();exTone(420);if(d!==l.directions[r])return;prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},650)}
 for(let d of ['left','up','right'])bs[d]=b80(row,dirs[d][2],'Mover hacia '+d,()=>act(d));function refresh(){Object.entries(bs).forEach(([k,b])=>exGood(b,k===l.directions[r]))}
 let start;st.p.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];try{st.p.setPointerCapture(e.pointerId)}catch(_){}});st.p.addEventListener('pointerup',e=>{if(!start)return;let dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.hypot(dx,dy)>18&&(Math.abs(dx)>Math.abs(dy)||dy<0))act(Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'up':null)});render();refresh()}
R80.G044=R80.G090=fly80;Object.assign(P80,{G044:'Desliza el avión de papel hacia la nube, o toca una flecha.',G090:'Lleva la cometa hacia las nubes y mira cómo se mueve su cuerda.'});
function trail80(s){let id=s.g.id,l=s.l,p=l.path,idx=0,n=l.grid,st=sc80(s,id==='G050'?'<rect width="320" height="210" fill="#d5e0e4"/>':land80('#d6e7ee','#cad8a7'),'r80-trail');exGoal(p.length-1);
 let grid=exEl('r80-trail-grid',st.p);grid.style.gridTemplateColumns='repeat('+n+',1fr)';let bs=[];
 for(let i=0;i<n*n;i++){let on=p.includes(i),b=b80(grid,on?'·':id==='G050'?'▧':'🌿','Casilla '+(i+1),()=>{if(i!==p[idx+1]||s.r80Busy){exNudge(b);return}idx++;render();prog80(s);if(idx===p.length-1){b.querySelector('.ex-icon').textContent=id==='G050'?'🚉':'🎁';delay80(s,()=>end80(s),1000)}},'r80-trail-cell');if(!on){b.disabled=true;b.classList.add('r80-wall')}else b.classList.add('r80-path');bs.push(b)}
 function render(){bs.forEach((b,i)=>{if(!p.includes(i))return;let icon=i===p[idx]?id==='G050'?'🚇':'🧭':i===p.at(-1)?id==='G050'?'🚉':'🧰':id==='G050'?'═':'·';b.querySelector('.ex-icon').textContent=icon;exMark(b,i===p[idx+1]);exGood(b,i===p[idx+1])})}render()}
R80.G050=R80.G085=trail80;Object.assign(P80,{G050:'Sigue las vías para llevar el tren hasta la estación.',G085:'Sigue el camino del mapa hasta encontrar el tesoro.'});
R80.G056=s=>{let st=sc80(s,''),row=row80(s),seen=new Set(),positions=[15,50,85];exGoal(3);s.progress.hidden=true;
 function render(x){let sunx=32+x*2.55,suny=35+Math.abs(x-50)*.95,shift=(160-sunx)*.85,len=Math.max(20,Math.abs(shift));let m=land80('#c8e5f5','#a8d099')+'<ellipse cx="'+(160+shift*.45)+'" cy="177" rx="'+(len*.58+19)+'" ry="11" fill="#657963" opacity=".42"/>'+t80(sunx,suny,'☀️',50)+'<path d="M153 171V88H167V171" fill="#a27b54"/><circle cx="160" cy="80" r="49" fill="#79b581"/>';st.v.innerHTML=m}
 render(15);positions.forEach((x,i)=>b80(row,['🌅','☀️','🌇'][i],'Mover el sol',()=>{render(x);if(!seen.has(x)){seen.add(x);prog80(s)}exTone()}));fin80(s)};
P80.G056='Mueve el sol. Mira cómo cambia la dirección y el largo de la sombra.';
R80.G063=s=>{let l=s.l,r=0,st=sc80(s,''),row=row80(s);exGoal(l.targets.length);function render(full=false){let x=l.items[l.targets[r]];st.v.innerHTML='<rect width="320" height="210" fill="#f5eee0"/><defs><clipPath id="h80"><rect width="160" height="210"/></clipPath></defs><g '+(full?'':'clip-path="url(#h80)"')+'>'+t80(160,108,x,152)+'</g>'}
 let bs=l.items.map((x,i)=>{let b=b80(row,x,'Otra mitad',()=>{if(s.r80Busy)return;if(i!==l.targets[r]){exNudge(b);return}render(true);prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},850)});b.querySelector('.ex-icon').classList.add('ex-half-right');return b});function refresh(){bs.forEach((b,i)=>exGood(b,i===l.targets[r]))}render();refresh()};
P80.G063='Busca la mitad que completa el dibujo. Mira cómo se unen.';


R80.G074=s=>{let l=s.l,r=0,st=sc80(s,''),row=row80(s);exGoal(l.order.length);
 function render(i=-1){let m=land80('#d1e9f4','#b3d59c');if(l.equipment==='🎠'){m+='<path d="M85 72L160 25L235 72Z" fill="#e9b69c"/><ellipse cx="160" cy="151" rx="80" ry="24" fill="#d0b7db"/><path d="M100 72V151M160 72V151M220 72V151" stroke="#ad8aa0" stroke-width="5"/>'}else m+='<path d="M95 171V60H148L239 171" stroke="#6a98b0" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M95 80H133M95 108H133M95 136H133" stroke="#6a98b0" stroke-width="5"/>';if(i>=0)m+='<g class="r80-slide">'+t80(145,63,l.items[i],50)+'</g>';l.items.forEach((x,k)=>{if(k!==i)m+=t80(40+k*60,188,x,33)});st.v.innerHTML=m}
 let bs=l.items.map((x,i)=>b80(row,x,'Turno del amigo',()=>{if(s.r80Busy)return;if(i!==l.order[r]){exNudge(bs[i]);return}render(i);prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},1000)}));function refresh(){bs.forEach((b,i)=>exTarget(b,i===l.order[r]))}render();refresh()};
P80.G074='Dale un turno a cada amigo y mira cómo juega.';
R80.G081=s=>{let l=s.l,r=0,pos=0,st=sc80(s,''),row=row80(s);exGoal(l.targets.length);
 let names={'🌍':'Tierra, un planeta','🪐':'Saturno, un planeta','🌕':'La Luna','☀️':'El Sol, una estrella'};
 function render(){let m='<rect width="320" height="210" fill="#39476f"/>';for(let i=0;i<20;i++)m+=t80(10+(i*47)%300,8+(i*37)%190,'✦',10);l.items.forEach((x,i)=>{let xx=60+i*200/Math.max(1,l.items.length-1);m+=t80(xx,70,x,57);if(i===l.targets[r])m+='<circle cx="'+xx+'" cy="70" r="35" fill="none" stroke="#f4d67b" stroke-width="3"/>'});m+=t80(60+pos*200/Math.max(1,l.items.length-1),147,'🚀',54);st.v.innerHTML=m}
 let bs=l.items.map((x,i)=>b80(row,x,names[x]||'Visitar astro',()=>{if(s.r80Busy)return;pos=i;render();exSpeak('audio/guide/r80-astro-'+iName(x)+'.wav');if(i===l.targets[r]){prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},1100)}}));function refresh(){bs.forEach((b,i)=>exGood(b,i===l.targets[r]))}render();refresh()};
function iName(x){return {'🌍':'earth','🪐':'saturn','🌕':'moon','☀️':'sun'}[x]}
P80.G081='Visita el astro que brilla. Escucha si es un planeta, una luna o una estrella.';
R80.G083=s=>{let l=s.l,r=0,st=sc80(s,''),row=row80(s),pos=[160,55],pts=[[62,147],[160,155],[258,147],[256,75]];exGoal(l.path.length);
 function render(){let m='<rect width="320" height="210" fill="#79bfd7"/><path d="M0 172Q80 150 160 178T320 165V210H0Z" fill="#d7cb9c"/>';for(let i=0;i<l.items.length;i++){let [x,y]=pts[i];m+=t80(x,y,l.items[i],44);if(i===l.path[r])m+='<circle cx="'+x+'" cy="'+y+'" r="30" stroke="#fce7a5" stroke-width="3" fill="none"/>'}m+='<g transform="translate('+pos[0]+' '+pos[1]+')"><ellipse cx="0" cy="0" rx="17" ry="21" fill="#f0c8a1" stroke="#46687d" stroke-width="4"/><rect x="-17" y="-9" width="34" height="13" rx="6" fill="#bce9f1" stroke="#46687d" stroke-width="3"/><path d="M-14 20L-20 46L-4 42L0 23L7 44L23 45L14 20Z" fill="#576a9a"/><circle cx="23" cy="-19" r="5" fill="none" stroke="#e1faff" stroke-width="2"/><circle cx="30" cy="-34" r="7" fill="none" stroke="#e1faff" stroke-width="2"/></g>';st.v.innerHTML=m}
 let bs=l.items.map((x,i)=>b80(row,x,'Visitar tesoro',()=>{if(s.r80Busy)return;pos=[pts[i][0],pts[i][1]-40];render();if(i!==l.path[r])return;prog80(s);delay80(s,()=>{if(s.count>=s.goal)end80(s);else{r++;render();refresh()}},650)}));function refresh(){bs.forEach((b,i)=>exGood(b,i===l.path[r]))}render();refresh()};
P80.G083='Guía al buzo hacia el tesoro que brilla.';

// Apply overrides only to specifically reviewed games, retain the remaining engines.
for(const mode of Object.keys(EX_MODES)){let old=EX_MODES[mode];EX_MODES[mode]=s=>{let custom=R80[s.g.id];if(custom){s.root.classList.add('r80-session');custom(s)}else old(s)}}
const instruction080=exInstruction;
exInstruction=function(force=false){if(exState?.r80StoryRead){exState.r80StoryRead(force);return}if(exState&&P80[exState.g.id])kidGuide(P80[exState.g.id],'r80-'+exState.g.id,force);else instruction080(force)};
for(let g of EX_GAMES){if(P80[g.id])for(let l of g.levels)l.prompt=P80[g.id]}
// Preserve the guided original construction and offer a separate creative activity.
const hud080=hud;
hud=function(){hud080();if(game?.key==='stack'&&view==='play'){let b=btn('🎨 Crear','r80-base-create',()=>freeBuild080(),ui);b.setAttribute('aria-label','Construir libremente')}};
function freeBuild080(){
 if(!active()||game.key!=='stack'||session.freeBuild)return;
 session.freeBuild=true;session.engine?.dispose?.();session.engine={tick(){},move(){},dispose(){}};
 actors.replaceChildren();stopHelp();let p=actors,heights=[0,0,0],colors=['#e5a1ad','#f0cd75','#8fc49b','#87b6dd','#b69bda'],chosen=0;
 P(p,'M30 495Q20 475 70 476H288Q342 480 326 506H36Z','#9fa59d','#6f8279',3);
 let layers=G(p),columns=G(p);
 for(let i=0;i<3;i++){let x=65+i*115,b=G(columns,x,287);R(b,-49,-174,98,350,'#fff8e833',14,'#fff8e8',2);click(b,()=>{if(heights[i]>=4)return;let y=453-heights[i]*70;heights[i]++;let z=R(layers,x-48,y-32,96,64,colors[chosen],8,'#9c8b7b',3);z.style.pointerEvents='none';tone(480+heights[i]*80)},'Construir columna '+(i+1))}
 let palette=div('r80-base-palette','',ui);colors.forEach((c,i)=>{let b=btn('■','r80-base-color',()=>{chosen=i;palette.querySelectorAll('button').forEach((e,k)=>e.classList.toggle('r80-base-selected',i===k))},palette);b.style.background=c;b.setAttribute('aria-label','Color '+(i+1));if(i===0)b.classList.add('r80-base-selected')});
 let finish=btn('🌟 Terminé','r80-base-finish',()=>{if(!active())return;for(let i=session.count;i<level.goal;i++)gain(180,420)},ui);finish.setAttribute('aria-label','Terminé');
 document.querySelector('.r80-base-create')?.remove()
}
const cue080=cue;
cue=function(){cue080();if(active()&&game.key==='trace'&&helpNode&&!prefs.reducedMotion){let a=[...actors.querySelectorAll('[data-kind="waypoint"]')].filter(e=>e.style.pointerEvents!=='none');if(a.length>1){let m=a[0].getCTM(),n=a[1].getCTM();if(m&&n&&!helpNode.dataset.pathGuide){helpNode.dataset.pathGuide='yes';let g=G(helpNode);g.style.pointerEvents='none';let arrow=P(g,'M-10 0H10M4-6L10 0 4 6','none','#c88c3e',4);g.setAttribute('transform','translate(0 -25) rotate('+(Math.atan2(n.f-m.f,n.e-m.e)*180/Math.PI)+')')}}}}
// QA #2 — level differentiation. Keep creative exploration separate from guided completion.
const QA6=['G013','G014','G015','G016','G018','G020'];
const QA_PROMPTS={
 G013:'Mira la melodía de colores y toca las teclas en ese orden. También puedes jugar libremente.',
 G014:'Mira el modelo y toca los sonidos en ese orden. También puedes jugar libremente.',
 G015:'Copia el collar del modelo, una cuenta a la vez. También puedes crear tu propio collar.',
 G016:'Decora la postal con los sellos del modelo. También puedes crear libremente.',
 G018:'Coloca los accesorios del modelo en la cara. También puedes crear libremente.',
 G020:'Descubre los dibujos escondidos. Si aparece un modelo, busca sus dibujos.'
};
const QA_COLORS=['🔴','🟡','🔵','🟢','🟣','🟠','🩷'];
const QA_NOTES=[262,294,330,349,392,440,494];
const QA_STAMPS=[
 ['🌼','🦋','🐝','🌷','🐞','🌿','🌻'],['⭐','🌙','☁️','✨','🪐','🌟','🚀'],['🐑','🐇','🐦','🐶','🐱','🦆','🐢'],
 ['🎈','🎁','🎂','🎉','🧁','⭐','💛'],['🌊','🐚','🐠','🐬','🪸','🐙','⭐'],['🍎','🍐','🍓','🍇','🍊','🍉','🍌']];
const QA_FACES=[['👀','👃','😊','🎀','👓','🎩','🌸'],['👁️','👃','😮','🧢','🕶️','🎀','🌸'],['👀','👃','😋','👒','👓','🌸','🎀']];
const QA_SKIN=['#e7b991','#b77e56','#f1c7a5','#925e47','#d99d78','#f5d5b4'];
const QA_SKY=[['#b6dcf1','#b0d2a5','🌷'],['#5465a4','#92a5c8','🌙'],['#a2c4e5','#b3d9a2','🌳'],['#ccb9e7','#f0c3d2','🎈'],['#79bfcf','#b3d9d0','🌊'],['#e9c5a3','#b2c7a4','🌳']];
function qaRand(n,salt){let x=(n*7919+salt*104729)>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
function qaSequence(n,k,len,salt){
 // Unique within each game across all 30 levels, including equal-length bands.
 let used=new Set(),result;
 for(let j=1;j<=n;j++){let r=qaRand(j,salt),b=Math.floor((j-1)/5),kk=salt===14?(b===0?2:3):salt===13?Math.min(7,3+b):Math.min(6,3+Math.floor(b/2)),ll=salt===14?Math.max(j>=4?3:2,2+b):salt===13?2+b:3+b;
  let x=Array.from({length:ll},(_,i)=>i<2&&b===0?(j+i)%kk:Math.floor(r()*kk));
  let key=()=>x.join(',');while(used.has(key())){let i=x.length-1;while(i>=0&&++x[i]===kk){x[i]=0;i--}if(i<0)throw Error('Sequence capacity')}
  used.add(key());result=x
 }return result
}
function qaConfig(g,n){let b=Math.floor((n-1)/5),r=qaRand(n,Number(g.id.slice(1))),l=g.levels[n-1],id=g.id;
 if(['G013','G014','G015'].includes(id)){let k=id==='G014'?(b===0?2:3):id==='G013'?Math.min(7,3+b):Math.min(6,3+Math.floor(b/2));
  l.items=id==='G014'?['🥁','🌧️','🪇'].slice(0,k):QA_COLORS.slice(0,k);l.pattern=qaSequence(n,k,0,Number(id.slice(1)));l.goal=l.pattern.length;if(id==='G013')l.notes=QA_NOTES.slice(0,k)
 }else if(id==='G016'){l.theme=(n-1)%6;l.variant=Math.floor((n-1)/6);let pool=QA_STAMPS[l.theme];l.items=exShuffle(pool,r).slice(0,Math.min(7,4+b));l.model=exShuffle(l.items,r).slice(0,Math.min(l.items.length,2+Math.floor(b/1.5)));l.slots=l.model.length;l.base=['🌷','🌙','🐑','🎁','🐚','🍎'][l.theme]
 }else if(id==='G018'){l.theme=(n-1)%6;l.variant=Math.floor((n-1)/6);let pool=QA_FACES[(n-1)%3];let mandatory=['👃',pool[0],pool[2]],extra=exShuffle(pool.slice(3),r);l.model=exShuffle(mandatory.slice(0,Math.min(3,2+b)).concat(extra.slice(0,Math.min(3,Math.max(0,b-1)))),r);l.items=exShuffle([...new Set([...l.model,...pool])],r);l.slots=l.model.length;
 }else if(id==='G020'){l.theme=(n-1)%6;l.variant=Math.floor((n-1)/6);l.patches=Math.min(6,3+Math.floor(b/1.5));l.items=exShuffle(QA_STAMPS[l.theme],r).slice(0,l.patches);l.find=b>=4?2:b>=2?1:0;l.targets=exShuffle(l.items,r).slice(0,l.find);l.goal=l.patches+l.find;}
 l.prompt=QA_PROMPTS[id];l.qaBand=b+1;
}
for(let g of EX_GAMES)if(QA6.includes(g.id))for(let n=1;n<=30;n++)qaConfig(g,n);
function qaInstruction(s,text){let p=s.root.querySelector('.ex-instruction');if(p)p.textContent=text}
function qaModel(s,values){let p=exEl('qa-model',s.body),label=exEl('qa-model-label',p,'Mira el modelo'),row=exEl('qa-model-row',p);let slots=values.map(x=>{let e=exEl('qa-model-item',row);exIcon(e,x);return e});return {p,slots,update(count){slots.forEach((x,i)=>{x.classList.toggle('qa-done',i<count);x.classList.toggle('qa-current',i===count)})}}}
function qaFreeControls(s,render){let b=exBtn(s.body,'🎨','Juego libre',()=>{if(s.r80Busy)return;s.qaFree=true;s.body.replaceChildren();s.count=0;exProgressView();s.progress.hidden=true;qaInstruction(s,'Juega libremente. Vuelve a las actividades cuando quieras.');render();exInstruction()},'r80-help qa-free',{sound:false});exGood(b,false)}
function qaFreeExit(s){let b=exBtn(s.body,'🗺️','Volver a los retos',()=>exMap(s.g),'ex-large r80-finish',{sound:false});b.dataset.exAction='free-exit';exGood(b,false)}
function qaFinish(s){if(exActive()&&!s.qaFree&&s.count===s.goal)exFinish()}
function qaAudio(s,i){if(s.g.id==='G014'){const effect={'🥁':'drum','🌧️':'rain','🪇':'shaker'}[s.l.items[i]];if(effect&&prefs.sfx)exSpeak('audio/effects/'+effect+'.wav',true)}else if(['G013','G100'].includes(s.g.id))exTone(s.l.notes[i]);else exTone(440+i*55)}
function qaSequencePlay(s,free=false){
 let l=s.l,id=s.g.id,seq=l.pattern,chosen=[],bs=[],model=null;
 exGoal(seq.length);s.progress.hidden=free;let st=sc80(s,''),row=exEl(id==='G015'?'r80-row':'r80-keys qa-music-keys',s.body);
 function render(){
  let m='<rect width="320" height="210" fill="'+(id==='G015'?'#fce8f1':'#ece4fa')+'"/>';
  if(id==='G015'){m+='<path d="M35 28Q32 190 160 191Q288 190 285 28" stroke="#bf8b8d" stroke-width="5" fill="none"/>';let n=free?Math.max(6,chosen.length):seq.length;for(let i=0;i<n;i++){let a=(i+1)/(n+1)*Math.PI,x=160-120*Math.cos(a),y=25+145*Math.sin(a);m+=i<chosen.length?t80(x,y,l.items[chosen[i]],38):'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#fff" stroke="#cdaab1" stroke-dasharray="3 3"/>'}}
  else{m+=t80(160,64,id==='G013'?'🎹':id==='G100'?'🔔':'🥁',75);let a=chosen.slice(-7);a.forEach((x,i)=>m+=t80(160-(a.length-1)*20+i*40,156,l.items[x],32));}
  st.v.innerHTML=m;
 }
 if(!free){model=qaModel(s,seq.map(i=>l.items[i]));model.update(0)}
 function refresh(){if(free)return;model.update(s.count);bs.forEach((b,i)=>exGood(b,i===seq[s.count]))}
 l.items.forEach((x,i)=>{let b=b80(row,x,'Tocar '+x,()=>{if(s.r80Busy)return;qaAudio(s,i);if(!free&&i!==seq[s.count]){exNudge(b);return}if(free&&chosen.length>=12)chosen.shift();chosen.push(i);render();if(!free){prog80(s);refresh();if(s.count===s.goal)delay80(s,()=>qaFinish(s),650)}},id==='G015'?'r80-choice':'r80-key');if(['G013','G100'].includes(id))b.style.background=['#e99eaf','#f4cc70','#91c9e5','#a8d09b','#bba8df','#f0ad79','#efb1d9'][i];bs.push(b)});
 render();refresh();
 if(free){let undo=exBtn(s.body,'↶','Quitar último',()=>{chosen.pop();render()},'r80-help',{sound:false});exGood(undo,false);qaFreeExit(s)}
 else{if(id!=='G015'){let playing=false;let b=exBtn(s.body,'🔊','Escuchar modelo',()=>{if(playing||s.r80Busy)return;playing=true;s.r80Busy=true;function step(i){if(exState!==s||s.qaFree)return;if(i>=seq.length){playing=false;s.r80Busy=false;return}qaAudio(s,seq[i]);model.slots[i].classList.add('qa-preview');exTimer(()=>{model.slots[i].classList.remove('qa-preview');step(i+1)},id==='G014'?1500:520)}step(0)},'r80-help',{sound:false});exGood(b,false)}qaFreeControls(s,()=>qaSequencePlay(s,true))}
}
function qaFace(s,items){let l=s.l,skin=QA_SKIN[l.theme],rx=[82,75,88,72,85][l.variant],ry=[89,92,83,91,85][l.variant];let m='<rect width="320" height="210" fill="#fff4dd"/><ellipse cx="160" cy="105" rx="'+rx+'" ry="'+ry+'" fill="'+skin+'" stroke="#8f6a5a" stroke-width="3"/>';
 let eyes=items.findLast(x=>['👀','👁️'].includes(x));m+=eyes==='👁️'?t80(130,78,eyes,28)+t80(190,78,eyes,28):eyes?t80(160,78,eyes,57):'<circle cx="130" cy="78" r="8" fill="#58454e"/><circle cx="190" cy="78" r="8" fill="#58454e"/>';
 let mouth=items.findLast(x=>['😊','😮','😋'].includes(x));m+=mouth==='😊'?'<path d="M130 132Q160 162 190 132" fill="none" stroke="#9e5d65" stroke-width="6" stroke-linecap="round"/>':mouth==='😋'?'<path d="M137 133Q160 156 183 133" fill="#a35460"/><ellipse cx="160" cy="143" rx="9" ry="8" fill="#ef8c9b"/>':'<ellipse cx="160" cy="137" rx="'+(mouth==='😮'?12:20)+'" ry="'+(mouth==='😮'?15:8)+'" fill="#9e5d65"/>';
 let glasses=items.findLast(x=>['👓','🕶️'].includes(x));if(glasses)m+=t80(160,78,glasses,58);if(items.includes('👃'))m+=t80(160,109,'👃',36);
 let hat=items.findLast(x=>['🎩','🧢','👒'].includes(x));if(hat)m+=t80(160,27,hat,62);
 if(items.includes('🎀'))m+=t80(91,48,'🎀',42);if(items.includes('🌸'))m+=t80(229,48,'🌸',42);return m
}
function qaPost(s,items,coords=[]){let l=s.l,colors=['#fff1d6','#e4e6fa','#e5f0da','#fce0e8','#d8eff6','#f8e6c8'],m='<rect width="320" height="210" fill="'+colors[l.theme]+'"/><rect x="12" y="10" width="296" height="190" rx="16" fill="#fffdf5" stroke="#c7ae99" stroke-width="3"/>';m+=t80(160,104,l.base,57);
 let pts=[[63,51],[257,51],[63,151],[257,151],[160,43],[160,164],[160,104]].map(([x,y],i)=>[x+(l.variant%3-1)*8,y+(l.variant%2?6:-4)]);
 for(let i=0;i<items.length;i++){let p=coords[i]||pts[i%pts.length];m+=t80(p[0],p[1],items[i],34)}return m
}
function qaArtPlay(s,free=false){let l=s.l,id=s.g.id,items=[],coords=[],chosen=null,ready=!free||id!=='G016',bs=[],model=null;
 exGoal(l.model.length);s.progress.hidden=free;let st=sc80(s,''),row=row80(s);
 const render=()=>st.v.innerHTML=id==='G018'?qaFace(s,items):qaPost(s,items,coords);
 const persist=()=>{if(free&&id==='G016'&&ready)artSave({id:exId(s.g,s.n),type:'compose',items:items.slice(),coords:coords.slice(),thumb:artSvgUrl(st.v),updated:Date.now()}).catch(()=>{})};
 if(!free){model=qaModel(s,l.model);model.update(0)}
 function refresh(){if(free)return;model.update(s.count);bs.forEach((b,i)=>exGood(b,l.items[i]===l.model[s.count]))}
 l.items.forEach(x=>{let b=b80(row,x,'Añadir '+x,()=>{if(!ready||s.r80Busy)return;if(!free&&x!==l.model[s.count]){exNudge(b);return}chosen=x;items.push(x);if(items.length>25){items.shift();coords.shift()}render();persist();exTone();if(!free){prog80(s);refresh();if(s.count===s.goal)delay80(s,()=>qaFinish(s),650)}});bs.push(b)});
 if(free&&id==='G016'){st.p.addEventListener('click',e=>{if(!ready||!chosen||!exActive())return;let r=st.v.getBoundingClientRect();items.push(chosen);coords[items.length-1]=[(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*210];if(items.length>25){items.shift();coords.shift()}render();persist()});artLoad(exId(s.g,s.n)).then(r=>{if(exState!==s||!s.qaFree)return;if(r?.type==='compose'){items=Array.isArray(r.items)?r.items.filter(x=>[...QA_STAMPS.flat(),'❤️','💌'].includes(x)).slice(-25):[];coords=Array.isArray(r.coords)?r.coords.slice(-25):[];render()}ready=true}).catch(()=>{ready=true})}
 if(free){let undo=exBtn(s.body,'↶','Quitar último',()=>{if(!ready)return;items.pop();coords.pop();render();persist()},'r80-help',{sound:false});exGood(undo,false);qaFreeExit(s)}else qaFreeControls(s,()=>qaArtPlay(s,true));
 render();refresh();
}
function qaRevealPlay(s){let l=s.l,seen=new Set(),bs=[],found=0,phase=false,sky=QA_SKY[l.theme],cover=s.g.id==='G021'?'🥚':s.g.id==='G082'?'🪨':['🍃','☁️','🌿','🎀','🫧','🍃'][l.theme],st=sc80(s,'','r80-discovery'),goal=l.patches+l.find;
 exGoal(goal);st.v.innerHTML=s.g.id==='G082'?v2Landscape('dino'):land80(sky[0],sky[1])+t80(160,104,sky[2],48);
 let layouts=[[[54,52],[160,49],[266,52],[54,153],[160,157],[266,153]],[[65,54],[254,54],[160,153],[52,153],[266,153],[160,49]],[[52,62],[160,52],[268,62],[83,151],[237,151],[160,155]],[[54,52],[266,52],[54,153],[266,153],[160,52],[160,153]],[[54,65],[160,48],[266,65],[54,154],[160,158],[266,154]]];
 let pts=layouts[l.variant],model=l.find?qaModel(s,l.targets):null;if(model){model.p.hidden=true;model.update(0)}
 function click(i){if(s.r80Busy)return;let b=bs[i];if(!phase){if(seen.has(i))return;seen.add(i);b.querySelector('.ex-icon').textContent=l.items[i];b.classList.add('r80-uncovered');b.setAttribute('aria-label','Descubierto '+l.items[i]);b.disabled=true;exGood(b,false);exTone(620);prog80(s);if(seen.size===l.patches){if(!l.find){delay80(s,()=>qaFinish(s),650);return}phase=true;model.p.hidden=false;qaInstruction(s,'Busca el dibujo que indica el modelo.');if(prefs.voice)guideSay('Busca el dibujo que indica el modelo.',()=>exSpeak('audio/qa/find.wav'));bs.forEach((x,j)=>{x.disabled=false;exGood(x,l.items[j]===l.targets[found])})}return}
 if(l.items[i]!==l.targets[found]){b.classList.remove('qa-reveal-wrong');void b.offsetWidth;b.classList.add('qa-reveal-wrong');return}b.classList.remove('qa-reveal-wrong');b.disabled=true;b.classList.add('r80-right');found++;prog80(s);model.update(found);bs.forEach((x,j)=>exGood(x,l.items[j]===l.targets[found]));if(s.count===goal)delay80(s,()=>qaFinish(s),650)}
 for(let i=0;i<l.patches;i++){let [x,y]=pts[i],b=b80(st.p,cover,'Descubrir '+(i+1),()=>click(i),'r80-reveal');b.style.left=x/3.2+'%';b.style.top=y/2.1+'%';bs.push(b)}
 let drag=false;st.p.addEventListener('pointerdown',()=>drag=true);st.p.addEventListener('pointermove',e=>{if(drag&&!phase){let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.r80-reveal'),i=bs.indexOf(b);if(i>=0)click(i)}});['pointerup','pointercancel','pointerleave'].forEach(e=>st.p.addEventListener(e,()=>drag=false));
}
R80.G013=R80.G014=R80.G015=s=>qaSequencePlay(s);
R80.G016=R80.G018=s=>qaArtPlay(s);
R80.G020=qaRevealPlay;
Object.assign(P80,QA_PROMPTS);
const qaInstructionOld=exInstruction;
exInstruction=function(force=false){if(exState&&QA6.includes(exState.g.id)){if(!prefs.voice&&!force)return;exStopAudio();let s=exState,key=s.qaFree?'free':['G020','G021','G082'].includes(s.g.id)&&s.count>=s.l.patches&&s.l.find?'find':s.g.id;guideSay(s.qaFree?'Juega libremente. Vuelve a las actividades cuando quieras.':key==='find'?'Busca el dibujo que indica el modelo.':QA_PROMPTS[key],()=>{if(exState===s)exSpeak('audio/qa/'+key+'.wav',force)})}else qaInstructionOld(force)};

// QA #2: shared progression corrections, batches 2–5.
// Keep original story/relaxation engines intact; no forced score for breathing.
const QA_MORE=['G025','G031','G033','G035','G036','G038','G053','G054','G055','G056','G060','G072','G073','G084','G089','G096','G100'];
Object.assign(QA_PROMPTS,{
 G025:'Mira el modelo y cambia el árbol a cada estación. Puedes explorar libremente.',
 G031:'Cuida al animal siguiendo el modelo de cuidados. También puedes explorar libremente.',
 G033:'Viste a Copito con las prendas del modelo. También puedes crear libremente.',
 G035:'Prepara el helado con los sabores del modelo. También puedes inventar tu helado.',
 G036:'Prepara el plato con los ingredientes del modelo. También puedes cocinar libremente.',
 G038:'Mira el modelo de luces y cambia cada interruptor hasta copiarlo.',
 G053:'Mezcla los dos colores del modelo y observa el resultado.',
 G054:'Prueba los objetos del modelo en el agua, uno a la vez. Observa el resultado.',
 G055:'Prueba los objetos del modelo junto al imán, uno a la vez. Observa el resultado.',
 G056:'Mueve el sol a las posiciones del modelo y observa cómo cambia la sombra.',
 G060:'Mira el modelo y cambia el paisaje a cada momento del día. Puedes explorar libremente.',
 G072:'Sigue el modelo para acompañar a tu amigo. Pregunta antes de dar un abrazo. También puedes jugar libremente.',
 G073:'Decora la tarjeta con los sellos del modelo. También puedes crear libremente.',
 G084:'Decora el castillo con los elementos del modelo. También puedes crear libremente.',
 G089:'Decora el muñeco de nieve con los accesorios del modelo. También puedes crear libremente.',
 G096:'Copia los colores del ala de la mariposa. También puedes crear libremente.',
 G100:'Mira el modelo y toca las campanas en ese orden. También puedes jugar libremente.'
});
const QA_FOODS=[['🍓','🍫','🍌','🫐','🍦','🍋','🍊'],['🍇','🥝','🍒','🍓','🍌','🍋','🍫']];
const QA_PIZZA=['🍅','🧀','🍄','🫑','🌽','🫒','🥦'],QA_SALAD=['🥒','🥬','🌽','🥕','🍅','🥦','🫑'];
const QA_CLOTH=[['👕','🩳','🧢','👟','🎀','👓'],['🧥','🧣','🥾','☂️','🧤','🧢'],['👗','👒','👟','🎀','👓','🧥']];
const QA_SNOW=[['🥕','🧣','🎩','🧤','⭐','🌸'],['🥕','🧢','🎀','🧤','👓','❄️'],['🥕','👒','🧣','🧤','⭐','👓']];
const QA_CASTLE=[['🐚','🚩','⭐','🪣','🪸','🌼','🐠'],['🚩','⭐','🐚','🐬','🌴','🪸','🪣']];
const QA_DAY=['🌅','☀️','🌇','🌙'],QA_SEASON=['🌸','☀️','🍂','❄️'];
const QA_MIX_REC=[['🔴','🟡','#ef984b'],['🔵','🟡','#76b46c'],['🔴','🔵','#a27bbd'],['⚪','🔴','#ea99aa'],['⚪','🔵','#92b7e3'],['⚪','🟡','#f8e59a']];
const qaPatternSeen=new Map();function qaDistinctSequence(n,k,len,salt){let r=qaRand(n,salt),seen=qaPatternSeen.get(salt)||new Set(),max=k**len,offset=Math.floor(r()*max);for(let j=0;j<max;j++){let v=(offset+j)%max,a=Array(len);for(let i=len-1;i>=0;i--){a[i]=v%k;v=Math.floor(v/k)}let key=a.join(',');if(a.some((x,i)=>i>0&&x===a[i-1])||seen.has(key))continue;seen.add(key);qaPatternSeen.set(salt,seen);return a}throw Error('Unique sequence capacity '+salt+' '+n)}
function qaMoreConfig(g,n){let l=g.levels[n-1],id=g.id,b=Math.floor((n-1)/5),r=qaRand(n,Number(id.slice(1))),count=Math.min(6,2+b),k=Math.min(6,3+b);l.qaBand=b+1;l.theme=(n-1)%6;l.variant=Math.floor((n-1)/6);
 if(id==='G025'||id==='G060'){l.states=(id==='G025'?QA_SEASON:QA_DAY).slice(0,n<=2?2:n<=10?3:4);l.items=l.states.slice();l.target=qaDistinctSequence(n,l.states.length,n<=2?2:Math.max(3,2+b),Number(id.slice(1)));l.initialState=l.states[(l.target[0]+1+(n%2&&l.states.length>2?1:0))%l.states.length];l.model=l.target.map(i=>l.states[i]);}
 if(id==='G056'){l.items=['🌅','☀️','🌇'];l.target=qaDistinctSequence(n,3,2+b,56);l.model=l.target.map(i=>l.items[i]);l.shadowObject=n%2?'🌳':'🏠'}
 if(id==='G031'||id==='G072'){let pool=id==='G031'?EX_PETS:EX_HELP,[pet,acts]=pool[(n-1)%pool.length];l.pet=pet;l.items=exShuffle(acts,r);l.model=exShuffle(acts,r).slice(0,Math.min(acts.length,2+Math.floor(b/2)));l.steps=l.model.map(x=>l.items.indexOf(x));}
 if(id==='G035'||id==='G036'){l.base=id==='G035'?'🍦':n%2?'🍕':'🥗';let pool=id==='G035'?QA_FOODS[(n-1)%2]:l.base==='🍕'?QA_PIZZA:QA_SALAD;l.items=exShuffle(pool,r).slice(0,Math.min(7,3+b));l.model=exShuffle(l.items,r).slice(0,Math.min(id==='G035'?4:6,count));l.slots=l.model.length;}
 if(id==='G033'||id==='G089'){let pool=(id==='G033'?QA_CLOTH:QA_SNOW)[(n-1)%3];l.items=exShuffle(pool,r);let distinct=[];for(let x of exShuffle(pool,r)){let cat=qaWearZone(x);if(!distinct.some(y=>qaWearZone(y)===cat))distinct.push(x)}if(id==='G089')distinct=['🥕',...distinct.filter(x=>x!=='🥕')];l.model=exShuffle(distinct.slice(0,Math.min(distinct.length,count)),r);l.slots=l.model.length;}
 if(id==='G073'||id==='G084'){let pool=id==='G073'?QA_STAMPS[l.theme]:QA_CASTLE[(n-1)%2];l.base=id==='G073'?['💌','❤️','🐑','🎁','🌷','⭐'][l.theme]:'🏰';l.items=exShuffle(pool,r).slice(0,Math.min(7,4+b));l.model=exShuffle(l.items,r).slice(0,Math.min(l.items.length,count));l.slots=l.model.length;}
 if(id==='G038'){l.items=['💡','⭐','🌙','🕯️'].slice(0,n<=3?2:n<=15?3:4);let k=l.items.length,seen=qaPatternSeen.get(38)||new Set(),capacity=2**(k-1)*(2**k-1),offset=Math.floor(r()*capacity);for(let j=0;j<capacity;j++){let z=(offset+j)%capacity,tm=Math.floor(z/(2**k-1))*2,flip=1+z%(2**k-1),target=l.items.map((_,i)=>(tm>>i)&1),states=target.map((x,i)=>x^((flip>>i)&1)),key=target.join('')+'/'+states.join('');if(seen.has(key))continue;seen.add(key);qaPatternSeen.set(38,seen);l.target=target;l.states=states;break}if(!l.target||l.target.length!==k||l.states.every((v,i)=>v===l.target[i]))throw Error('Invalid lights model');}
 if(id==='G053'){l.items=['🔴','🟡','🔵','⚪'].slice(0,b<2?3:4);let allowed=QA_MIX_REC.filter(a=>l.items.includes(a[0])&&l.items.includes(a[1]));l.model=exShuffle(allowed,r).slice(0,Math.min(allowed.length,1+b));}
 if(id==='G054'||id==='G055'){let pool=id==='G054'?[['🪵','up'],['🪨','down'],['🍎','up'],['🔩','down'],['🧽','up'],['🛟','up']]:[['🔩','near'],['🪵','stay'],['📎','near'],['🧲','near'],['🍎','stay'],['🧸','stay']];let a=exShuffle(pool,r).slice(0,Math.min(6,3+b));l.items=a.map(x=>x[0]);l.results=a.map(x=>x[1]);l.model=exShuffle(l.items,r);}
 if(id==='G096'||id==='G100'){l.items=QA_COLORS.slice(0,Math.min(id==='G096'?5:7,3+b));l.pattern=qaDistinctSequence(n,l.items.length,Math.min(id==='G096'?6:7,2+b),Number(id.slice(1)));l.goal=l.pattern.length;if(id==='G100')l.notes=QA_NOTES.slice(0,l.items.length);}
 l.prompt=QA_PROMPTS[id]
}
function qaWearZone(x){if(['🧢','🎩','👒','🪖'].includes(x))return 'head';if(['👓','🕶️'].includes(x))return 'eyes';if(x==='🥕')return 'nose';if(['🧣','🎀'].includes(x))return 'neck';if(['👟','🧦','🥾'].includes(x))return 'feet';if(x==='🩳')return 'pants';if(x==='☂️')return 'umbrella';if(x==='🧤')return 'hands';if(['⭐','🌸','❄️'].includes(x))return 'decoration';return 'body'}
for(let g of EX_GAMES)if(QA_MORE.includes(g.id))for(let n=1;n<=30;n++)qaMoreConfig(g,n);
function qaWorldScene(s,x){let tree=s.g.id==='G025',night=x==='🌙',fall=x==='🍂',winter=x==='❄️',spring=x==='🌸',dawn=x==='🌅',sunset=x==='🌇',m=land80(night?'#394675':sunset?'#f3ba8d':dawn?'#f5c3bd':winter?'#dceaf5':'#c1e6f5',night?'#52766c':fall?'#d7bd83':winter?'#e9f2f6':'#a6d39b');m+=t80(dawn?52:sunset?268:266,37,night?'🌙':dawn?'🌅':sunset?'🌇':'☀️',48);if(night)for(let i=0;i<12;i++)m+=t80(15+(i*47)%280,10+(i*23)%85,'✦',12);
 if(tree){m+='<path d="M151 177V70L165 70V177Z" fill="#9a7051"/><path d="M158 104L109 64M158 120L210 66" stroke="#9a7051" stroke-width="8" stroke-linecap="round"/>';for(let i=0;i<12;i++){let xx=85+i%4*42,yy=38+Math.floor(i/4)*32;m+=winter?t80(xx,yy,'❄️',23):fall?t80(xx,yy,'🍂',33):'<circle cx="'+xx+'" cy="'+yy+'" r="27" fill="#80b879"/>'+(spring?t80(xx,yy,'🌸',23):'')}if(fall)m+=t80(220,179,'🍂',30)+t80(95,187,'🍂',30)}
 else{m+='<path d="M88 101L160 46L232 101V179H88Z" fill="#f5dcaf" stroke="#a58c77" stroke-width="3"/><path d="M76 103L160 37L244 103Z" fill="#c98d87"/><rect x="145" y="132" width="30" height="47" rx="3" fill="#a57c63"/><rect x="103" y="116" width="29" height="29" rx="4" fill="'+(night?'#ffdd7b':'#8ac5e8')+'"/><rect x="188" y="116" width="29" height="29" rx="4" fill="'+(night?'#ffdd7b':'#8ac5e8')+'"/>';m+=t80(46,168,night?'😴':'🐑',35)}return m}
function qaShadowScene(s,x){let p=s.l.items.indexOf(x),sunx=[70,160,250][p],suny=[64,22,64][p],shift=(160-sunx)*.85,len=Math.max(20,Math.abs(shift)),m=land80('#c8e5f5','#a8d099')+'<ellipse cx="'+(160+shift*.45)+'" cy="177" rx="'+(len*.58+19)+'" ry="11" fill="#657963" opacity=".42"/>'+t80(sunx,suny,'☀️',50);return m+(s.l.shadowObject==='🌳'?'<path d="M153 171V88H167V171" fill="#a27b54"/><circle cx="160" cy="80" r="49" fill="#79b581"/>':t80(160,125,'🏠',94))}
function qaRecipeScene(s,a){let l=s.l,m=s.g.id==='G036'?'<defs><linearGradient id="v2Table" x2="0" y2="1"><stop stop-color="#fff2d6"/><stop offset="1" stop-color="#dba776"/></linearGradient></defs><rect x="0" y="-45" width="320" height="300" fill="url(#v2Table)"/><path d="M0 -10H320M0 44H320M0 98H320M0 152H320M0 206H320" stroke="#e0b183" stroke-width="1.4" opacity=".65"/>':'<rect width="320" height="210" fill="#fff4dd"/>';if(s.g.id==='G035'){m+='<path d="M117 111L160 201L203 111Z" fill="#dca16c" stroke="#9a693d" stroke-width="3"/><path d="M129 124L179 167M140 150L190 124" stroke="#bc8652" stroke-width="3"/>';let colors={'🍓':'#e98eaa','🍫':'#9f6c4d','🍌':'#f4d984','🫐':'#9294dc','🍦':'#f6e8b1','🍋':'#f7df63','🍊':'#f2a05e','🍇':'#a588cf','🥝':'#93c56d','🍒':'#dc7793'};a.slice(-4).forEach((x,i)=>m+='<circle cx="160" cy="'+(107-i*25)+'" r="34" fill="'+colors[x]+'" stroke="#9c7d6a" stroke-width="2"/>'+t80(160,107-i*25,x,20))}
 else if(l.base==='🍕'){m+='<ellipse cx="160" cy="110" rx="112" ry="87" fill="#dfae6e" stroke="#bc8650" stroke-width="5"/><ellipse cx="160" cy="110" rx="98" ry="72" fill="#f4d274" stroke="#da8155" stroke-width="9"/>';a.slice(-12).forEach((x,i)=>{let v=i*2.4,r=22+12*(i%5);m+=t80(160+Math.cos(v)*r,110+Math.sin(v)*r,x,29)})}
 else{m+='<ellipse cx="160" cy="110" rx="117" ry="79" fill="#d9f0f0" stroke="#86a6ad" stroke-width="6"/><ellipse cx="160" cy="105" rx="100" ry="62" fill="#e8f5d6"/><path d="M44 110Q160 184 276 110L249 161Q160 209 71 161Z" fill="#bfdde2" stroke="#86a6ad" stroke-width="3"/>';a.slice(-12).forEach((x,i)=>{let v=i*2.4,r=19+13*(i%5);m+=t80(160+Math.cos(v)*r,99+Math.sin(v)*r*.6,x,34)})}return m}
function qaDressScene(s,a){let snow=s.g.id==='G089',m=land80(snow?'#d9eaf4':'#cce6f0',snow?'#f1f8fa':'#b7d4a2'),picked={};a.forEach(x=>picked[qaWearZone(x)]=x);
 if(snow)m+='<circle cx="160" cy="58" r="37" fill="#fffdf8" stroke="#abc6ce" stroke-width="2"/><circle cx="160" cy="130" r="48" fill="#fffdf8" stroke="#abc6ce" stroke-width="2"/><circle cx="146" cy="53" r="4" fill="#4c5155"/><circle cx="174" cy="53" r="4" fill="#4c5155"/><path d="M145 71Q160 83 175 71" stroke="#68747b" stroke-width="3" fill="none"/>';
 else m+='<g stroke="#ac9486" stroke-width="2"><ellipse cx="160" cy="129" rx="61" ry="42" fill="#fff8ed"/><rect x="126" y="151" width="18" height="34" rx="8" fill="#b38c70"/><rect x="176" y="151" width="18" height="34" rx="8" fill="#b38c70"/><ellipse cx="111" cy="77" rx="22" ry="13" transform="rotate(-26 111 77)" fill="#ead1ba"/><ellipse cx="209" cy="77" rx="22" ry="13" transform="rotate(26 209 77)" fill="#ead1ba"/><ellipse cx="160" cy="78" rx="42" ry="42" fill="#f4d8ba"/><path d="M120 64Q108 42 130 39Q140 21 158 35Q179 22 191 40Q213 47 200 64Z" fill="#fff8ed"/><circle cx="145" cy="78" r="5" fill="#4d4546" stroke="none"/><circle cx="175" cy="78" r="5" fill="#4d4546" stroke="none"/><path d="M151 91Q160 98 169 91" fill="none" stroke="#82615c" stroke-width="3"/></g>';
 let pos=snow?{head:[160,19,48],eyes:[160,51,43],nose:[160,62,27],neck:[160,91,49],hands:[109,128,36],decoration:[209,126,36]}:{head:[160,38,47],eyes:[160,80,45],neck:[160,104,44],feet:[160,174,36],pants:[160,143,46],umbrella:[259,59,64],hands:[105,133,35],body:[160,124,52],decoration:[230,85,34]};
 for(let [zone,x] of Object.entries(picked)){let p=pos[zone]||[228,145,38];m+=t80(p[0],p[1],x,p[2])}return m}
function qaCareScene(s,a){
 if(s.g.id!=='G031'){let l=s.l,m=land80('#fae5cf','#bad5a1')+t80(160,97,l.pet,82);a.slice(-4).forEach((x,i)=>m+=t80(62+i*65,170,x,40));if(a.length)m+=t80(264,36,'❤️',27);return m}
 let l=s.l,pet=V3_ANIMALS[l.pet],m=v3StoryGarden(),last=a.at(-1);
 m+=pet?v2Pic(l.pet==='🐑'?'copito':pet,163,107,155,112):t80(163,107,l.pet,112);
 if(a.includes('💧')){m+='<ellipse cx="56" cy="170" rx="38" ry="16" fill="#89cae3" stroke="#447d9b" stroke-width="3"/><ellipse cx="56" cy="164" rx="31" ry="10" fill="#d4f5f9"/><path d="M56 137q-13 13 0 20q13-7 0-20Z" fill="#75bfef"/>'}
 let food=a.find(x=>['🍖','🐟','🥬','🌾','🌿'].includes(x));
 if(food)m+='<ellipse cx="263" cy="174" rx="37" ry="13" fill="#fdf2d4" stroke="#ba9868" stroke-width="2"/>'+t80(263,149,food,55);
 if(a.includes('❤️'))m+=t80(266,48,'❤️',49);
 let other=a.filter(x=>!['💧','❤️','🍖','🐟','🥬','🌾','🌿'].includes(x));other.slice(0,2).forEach((x,i)=>m+=t80(51+i*45,67,x,37));
 // Preserve the order as a visible history, even when all visual outcomes remain on stage.
 a.slice(-4).forEach((x,i)=>m+=t80(101+i*39,196,x,22));return m
}
function qaExperimentScene(s,x){let l=s.l,water=s.g.id==='G054',i=l.items.indexOf(x),effect=l.results[i],m=water?'<rect width="320" height="210" fill="#e4f3f9"/><rect y="94" width="320" height="116" fill="#80c6df"/><path d="M0 95Q20 88 40 95T320 95" stroke="#e1faff" stroke-width="4" fill="none"/><rect y="189" width="320" height="21" fill="#c8b68f"/>':'<rect width="320" height="210" fill="#e6edf2"/><path d="M208 49V127Q208 165 246 165T284 127V49" stroke="#d6767b" stroke-width="31" fill="none"/><path d="M208 49V76M284 49V76" stroke="#afbdc7" stroke-width="31"/>';
 if(x)m+=t80(water?160:effect==='near'?168:58,water?(effect==='up'?88:168):106,x,56);return m}
function qaMorePlay(s,free=false){let l=s.l,id=s.g.id,items=[],model=null,bs=[],st=sc80(s,''),row=row80(s),seq=l.model,selected=null,coords=[],persistId=['G073','G084'].includes(id),ready=!free||!persistId;
 exGoal(seq.length);s.progress.hidden=free;
 function render(){let last=items.at(-1),m;if(id==='G025'||id==='G060')m=qaWorldScene(s,last||l.initialState||l.items[0]);else if(id==='G056')m=qaShadowScene(s,last||l.items[0]);else if(['G035','G036'].includes(id))m=qaRecipeScene(s,items);else if(['G033','G089'].includes(id))m=qaDressScene(s,items);else if(['G031','G072'].includes(id))m=qaCareScene(s,items);else if(['G054','G055'].includes(id))m=qaExperimentScene(s,last);else m=qaPost(s,items,coords);st.v.innerHTML=m;}
 function persist(){if(free&&persistId&&ready)artSave({id:exId(s.g,s.n),type:'compose',items:items.slice(),coords:coords.slice(),thumb:artSvgUrl(st.v),updated:Date.now()}).catch(()=>{})}
 if(!free){model=qaModel(s,seq);model.update(0)}
 function refresh(){if(!free){model.update(s.count);bs.forEach((b,i)=>exGood(b,l.items[i]===seq[s.count]))}}
 l.items.forEach(x=>{let b=b80(row,x,'Elegir '+x,()=>{if(!ready||s.r80Busy)return;if(!free&&x!==seq[s.count]){exNudge(b);return}selected=x;items.push(x);coords.push(null);if(items.length>25){items.shift();coords.shift()}render();persist();exTone();if(!free){prog80(s);refresh();if(s.count===s.goal)delay80(s,()=>qaFinish(s),650)}});bs.push(b)});
 if(free&&persistId){st.p.addEventListener('click',e=>{if(!ready||!selected||!exActive())return;let r=st.v.getBoundingClientRect();items.push(selected);coords.push([(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*210]);if(items.length>25){items.shift();coords.shift()}render();persist()});artLoad(exId(s.g,s.n)).then(r=>{if(exState!==s||!s.qaFree)return;if(r?.type==='compose'){items=(r.items||[]).filter(x=>[...QA_STAMPS.flat(),...QA_CASTLE.flat(),'❤️','💌','🏰','🤗','💛','☀️','🏠'].includes(x)).slice(-25);coords=(r.coords||[]).slice(-25);render()}ready=true}).catch(()=>ready=true)}
 if(free){let undo=exBtn(s.body,'↶','Quitar último',()=>{if(!ready)return;items.pop();coords.pop();render();persist()},'r80-help',{sound:false});exGood(undo,false);qaFreeExit(s)}else qaFreeControls(s,()=>qaMorePlay(s,true));render();refresh();
}
function qaMixPlay(s,free=false){let l=s.l,r=0,selected=[],bs=[],st=sc80(s,''),row=row80(s),model=null;exGoal(l.model.length);s.progress.hidden=free;
 function render(){let rec=QA_MIX_REC.find(a=>selected.length===2&&a.slice(0,2).every(x=>selected.includes(x))),palette={'🔴':'#da4257','🟡':'#f6ca41','🔵':'#4182d7','⚪':'#fdfaf0'},c=rec?.[2]||palette[selected[0]]||'#fff8e4';st.v.innerHTML='<rect width="320" height="210" fill="#edf3e9"/><ellipse cx="160" cy="125" rx="108" ry="53" fill="#c0d3c7" stroke="#829a90" stroke-width="4"/><ellipse cx="160" cy="105" rx="96" ry="40" fill="'+c+'" stroke="#829a90" stroke-width="3"/>'+selected.map((x,i)=>t80(111+i*98,36,x,33)).join('')}
 function refresh(){if(!free){if(model)model.p.remove();model=qaModel(s,l.model[r].slice(0,2));model.update(selected.length);bs.forEach((b,i)=>exGood(b,l.model[r].slice(0,2).includes(l.items[i])&&!selected.includes(l.items[i])))}}
 l.items.forEach(x=>{let b=b80(row,x,'Mezclar '+x,()=>{if(s.r80Busy)return;if(free){if(selected.length===2)selected=[];selected.push(x);render();exTone();return}if(!l.model[r].slice(0,2).includes(x)||selected.includes(x)){exNudge(b);return}selected.push(x);render();exTone();if(selected.length===2){model.update(2);prog80(s);delay80(s,()=>{if(s.count===s.goal){qaFinish(s);return}r++;selected=[];render();refresh()},650)}else refresh()});bs.push(b)});
 if(free)qaFreeExit(s);else qaFreeControls(s,()=>qaMixPlay(s,true));render();refresh()
}
function qaLightsPlay(s){let l=s.l,states=l.states.slice(),st=sc80(s,''),row=row80(s),bs=[];exGoal(1);let model=qaModel(s,l.items);model.slots.forEach((e,i)=>{e.classList.toggle('qa-done',!!l.target[i]);e.style.opacity=l.target[i]?'1':'.35'});model.p.querySelector('.qa-model-label').textContent='Copia las luces encendidas y apagadas';
 function render(){let dark=!states[0],m='<rect width="320" height="210" fill="'+(dark?'#4a5074':'#f9e7cd')+'"/><rect x="200" y="30" width="88" height="82" rx="5" fill="'+(dark?'#27375c':'#bee5f5')+'" stroke="#aa947f" stroke-width="5"/><rect x="35" y="125" width="135" height="63" rx="9" fill="#a9a9cc"/>'+t80(95,138,dark?'😴':'🐑',52);let points=[[45,49],[225,54],[264,75],[160,48]];l.items.forEach((x,i)=>{let [px,py]=points[i];if(states[i])m+='<circle cx="'+px+'" cy="'+py+'" r="22" fill="#ffe48a" opacity=".4"/>';m+='<g opacity="'+(states[i]?1:.3)+'">'+t80(px,py,x,36)+'</g>'});st.v.innerHTML=m;bs.forEach((b,i)=>{b.classList.toggle('r80-off',!states[i]);b.setAttribute('aria-pressed',String(!!states[i]));exGood(b,states[i]!==l.target[i])})}
 l.items.forEach((x,i)=>bs.push(b80(row,x,'Interruptor '+(i+1),()=>{if(s.r80Busy)return;states[i]=1-states[i];render();if(states.every((v,j)=>v===l.target[j])){prog80(s);delay80(s,()=>qaFinish(s),650)}})));render();
}
function qaMirrorPlay(s,free=false){let l=s.l,seq=l.pattern,chosen=[],st=sc80(s,''),row=row80(s),bs=[],model=null;exGoal(seq.length);s.progress.hidden=free;if(!free){model=qaModel(s,seq.map(i=>l.items[i]));model.update(0)}
 function render(){let m='<rect width="320" height="210" fill="#f7e4f0"/><path d="M153 105Q34 -16 22 66Q-5 155 153 154Q55 221 153 186M167 105Q286 -16 298 66Q325 155 167 154Q265 221 167 186" fill="#f9ccdf" stroke="#b88cba" stroke-width="4"/><ellipse cx="160" cy="121" rx="10" ry="65" fill="#a68bc7"/>';let n=free?chosen.length:seq.length;for(let i=0;i<n;i++){let x=60+i%2*42,y=50+Math.floor(i/2)*42,src=free?chosen[i]:seq[i];m+=t80(x,y,l.items[src],27)+(i<chosen.length?t80(320-x,y,l.items[chosen[i]],27):'<circle cx="'+(320-x)+'" cy="'+y+'" r="11" fill="#fff" stroke="#b88cba" stroke-dasharray="3 3"/>')}st.v.innerHTML=m}
 function refresh(){if(!free){model.update(s.count);bs.forEach((b,i)=>exGood(b,i===seq[s.count]))}}
 l.items.forEach((x,i)=>{let b=b80(row,x,'Elegir '+x,()=>{if(s.r80Busy)return;if(!free&&i!==seq[s.count]){exNudge(b);return}if(free&&chosen.length>=6)chosen=[];chosen.push(i);render();exTone();if(!free){prog80(s);refresh();if(s.count===s.goal)delay80(s,()=>qaFinish(s),650)}});bs.push(b)});if(free)qaFreeExit(s);else qaFreeControls(s,()=>qaMirrorPlay(s,true));render();refresh()
}
for(let id of QA_MORE)R80[id]=s=>qaMorePlay(s);
R80.G038=qaLightsPlay;R80.G053=s=>qaMixPlay(s);R80.G096=s=>qaMirrorPlay(s);R80.G100=s=>qaSequencePlay(s);
Object.assign(P80,QA_PROMPTS);
QA6.push(...QA_MORE);
// Breathing remains voluntary; display the authored variation instead of a fixed flower.
R80.G079=s=>{s.progress.hidden=true;let l=s.l,sky=QA_SKY[(s.n-1)%QA_SKY.length],st=sc80(s,land80(sky[0],sky[1])+t80(160,117,'🐑',76));let flower=exIcon(st.p,l.items[0]||'🌸','r80-breathe');if(!prefs.reducedMotion)flower.classList.add('r80-breathe-animate');fin80(s)};

// QA #2 — retain each original mechanic while introducing more authored contexts.
const QA_PAIR_POOLS={
 G024:[['🐾','🐕'],['🪶','🐦'],['🥕','🐇'],['🌰','🐿️'],['🐟','🐻'],['🌿','🐑']],
 G037:[['🍽️','🍽️'],['🥄','🥄'],['🥛','🥛'],['🍎','🍎'],['🍞','🍞'],['🍌','🍌']],
 G043:[['🚗','🚗'],['🚕','🚕'],['🚙','🚙'],['🚓','🚓'],['🚚','🚚'],['🚑','🚑']],
 G078:[['🐣','🐔'],['🐮','🐄'],['🐑','🐏'],['🐱','🐈'],['🐶','🐕']],
 G095:[['🔨','🪵'],['🖌️','🎨'],['🪛','🔩'],['✂️','📄'],['🪡','🧵'],['🔧','⚙️']],
 G099:[['🔴','🔴'],['🔵','🔵'],['🟢','🟢'],['🟣','🟣'],['🔺','🔺'],['⭐','⭐']]
};
const QA_CARGO_POOLS={G026:['Pez naranja','Pez rojo','Pez dorado','Pez blanco','Pez oscuro'],G049:['🌷','🌻','🌸','🪴','🌱','🌼']};
for(let g of EX_GAMES)for(let n=1;n<=30;n++){let l=g.levels[n-1],id=g.id,b=Math.floor((n-1)/5),r=qaRand(n,Number(id.slice(1)));
 if(QA_PAIR_POOLS[id]){let pool=QA_PAIR_POOLS[id]; // four large buttons per row; avoid overcrowding
 let count=Math.min(4,2+Math.floor(b/2));l.pairs=exShuffle(pool,r).slice(0,count);l.qaOrder=n%count;}
 if(QA_CARGO_POOLS[id]){let count=Math.min(5,3+Math.floor(b/2));l.items=exShuffle(QA_CARGO_POOLS[id],r).slice(0,count);l.goal=count}
 if(id==='G028'){l.items=['☁️',['🌱','🌷','🌼','🪴','🌿','🌳'][((n-1)%6)]];l.goal=2+Math.floor(b/2);l.seconds=1+Math.min(.4,b*.08)}
 if(id==='G039'){let fruits=['🍎','🍐','🍉','🍊','🍓','🍌','🥝','🍑','🍇','🍍'];l.items=exShuffle(fruits,r).slice(0,Math.min(6,2+b));l.goal=l.items.length}
 if(id==='G021'||id==='G082'){let pools=id==='G021'?[['🐣','🐥','🐤','🐔','🦆','🐧'],['🐢','🐊','🦎','🐍','🐣','🐥'],['🐦','🦜','🦉','🐧','🦆','🐣']]:[['🦕','🦖','🥚','🦴','🐾','🪨'],['🦖','🦕','🦴','🥚','🌿','🐾'],['🦴','🦕','🦖','🥚','🐾','🪨']];let count=Math.min(6,3+Math.floor(b/1.5));l.items=exShuffle(pools[(n-1)%3],r).slice(0,count);l.patches=count;l.qaDiscover=true;l.theme=(n-1)%6;l.variant=Math.floor((n-1)/6);l.find=b>=4?2:b>=2?1:0;l.targets=exShuffle(l.items,r).slice(0,l.find);l.goal=count+l.find;l.prompt=id==='G021'?'Descubre los huevos. Si aparece un modelo, busca su dibujo.':'Explora el mundo de los dinosaurios. Si aparece un modelo, busca su dibujo.'}
}
// Reuse the tested two-stage reveal mechanism, with theme-specific background and covers.
const qaRevealBase=qaRevealPlay;
for(let id of ['G021','G082']){QA6.push(id);QA_PROMPTS[id]=id==='G021'?'Descubre los huevos. Si aparece un modelo, busca su dibujo.':'Explora el mundo de los dinosaurios. Si aparece un modelo, busca su dibujo.';P80[id]=QA_PROMPTS[id];R80[id]=qaRevealBase}

// Visual V2 pilot: original image assets, live scene and existing game state remain separate.
const V2_GAMES=new Set(['G017','G019','G020','G026','G030','G031','G032','G036','G040','G041','G082','G086']);
const V3_ANIMALS={'🐦':'animal-bird','🐄':'animal-cow','🐮':'animal-cow','🐱':'animal-cat','🐈':'animal-cat','🐶':'animal-dog','🐕':'animal-dog','🐑':'animal-lamb','🐔':'animal-hen','🐸':'animal-frog','🐇':'animal-rabbit','🐰':'animal-rabbit','🦆':'animal-duck','🐢':'animal-turtle','🦋':'animal-butterfly','🐝':'animal-bee','🐟':'animal-goldfish','🐠':'animal-goldfish','🐿️':'animal-squirrel','🐴':'animal-horse','🐎':'animal-horse','🐷':'animal-pig','🐖':'animal-pig'};
const V2_SPRITES={'🦖':'trex','🦕':'sauropod','🪨':'rock','💎':'gem','🐘':'elephant','🦒':'giraffe','🦓':'zebra','🦁':'lion','🧼':'soap','🟤':'mud','🫧':'foam','📷':'camera','🍄':'mushroom','🐑':'copito'};
const V2_TRAIN={'🚃':'wagon-green','🚋':'wagon-orange','🚄':'wagon-blue','🚞':'wagon-yellow','🚂':'engine'};
const V2_FISH=Object.fromEntries((document.documentElement.lang.startsWith('en')?['Orange fish','Red fish','Golden fish','White fish','Dark fish']:['Pez naranja','Pez rojo','Pez dorado','Pez blanco','Pez oscuro']).map((x,i)=>[x,['fish-orange','fish-red','fish-gold','fish-white','fish-dark'][i]]));
const V2_BINS={'🧺':'toy-box','📦':'toy-box','📚':'shelf'};
function v2Asset(value,id=exState?.g?.id){
 if(['G017','G019','G020'].includes(id)&&V3_ANIMALS[value])return id==='G017'&&value==='🐑'?'copito':V3_ANIMALS[value];
 const allowed={G026:Object.keys(V2_FISH),G040:['🧺','📦','📚'],G041:['🚃','🚋','🚄','🚞','🚂'],G030:['🐘','🦒','🦓','🦁','📷'],G032:['🧼','🟤','🫧'],G036:['🍄'],G082:['🦖','🦕','🪨'],G086:['💎']};
 return allowed[id]?.includes(value)?(id==='G026'?V2_FISH[value]:id==='G041'?V2_TRAIN[value]:id==='G040'?V2_BINS[value]:V2_SPRITES[value]):null
}
function v2Pic(name,x,y,w,h=w){return '<image href="art/visual-v2/'+name+'.png" x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/>'}
function v2Landscape(kind){
 const dino=kind==='dino';
 let m='<defs><linearGradient id="v2Sky" x2="0" y2="1"><stop stop-color="#63c3ed"/><stop offset="1" stop-color="#e3f5ef"/></linearGradient><linearGradient id="v2Grass" x2="0" y2="1"><stop stop-color="#a7df78"/><stop offset="1" stop-color="#52a96a"/></linearGradient><linearGradient id="v2Hill" x2="0" y2="1"><stop stop-color="#85b2b7"/><stop offset="1" stop-color="#b9d7bf"/></linearGradient></defs><rect width="320" height="210" fill="url(#v2Sky)"/><circle cx="265" cy="31" r="24" fill="#ffe398"/><g fill="#fffdf4" opacity=".92"><ellipse cx="45" cy="28" rx="30" ry="9"/><circle cx="40" cy="20" r="13"/><ellipse cx="185" cy="18" rx="25" ry="7"/></g><path d="M0 113L67 53 126 116 192 58 267 113 320 66V154H0Z" fill="url(#v2Hill)"/><path d="M0 145Q85 104 160 135T320 128V210H0Z" fill="'+(dino?'url(#v2Grass)':'#dfc280')+'"/><path d="M0 174Q71 154 156 174T320 166V210H0Z" fill="'+(dino?'#68b875':'#e5cd91')+'"/>';
 if(dino)m+='<path d="M101 91L151 31 176 31 226 91Z" fill="#8499a4"/><path d="M145 38L151 31 176 31 183 42 167 39 157 44Z" fill="#ebac76"/>';
 for(let x of [4,305])m+='<g transform="translate('+x+' 166)"><path d="M0 42Q-15 0 -13-19Q11-13 12 20Q18-20 40-29Q50-5 16 32L18 42Z" fill="#3b945d" stroke="#377f56" stroke-width="2"/><path d="M8 38L2-7M12 31L32-14" stroke="#95d184" fill="none" stroke-width="2"/></g>';
 if(!dino)m+='<g fill="#6ca55e"><path d="M10 112Q-5 83 42 80Q72 54 106 83Q130 102 93 112Z"/><path d="M236 97Q230 72 273 69Q297 54 320 82V100Z"/></g><g stroke="#ad8158" stroke-width="7"><path d="M57 109V156M276 98V143"/></g>';
 for(let i=0;i<13;i++){let x=8+i*25,y=198+(i%3)*4;m+='<path d="M'+x+' '+y+'q-6 -11-8 -12m8 12q3-14 9-15" fill="none" stroke="'+(dino?'#378d58':'#ac9b62')+'" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>'}
 return m
}
function v2Cave(){return '<defs><linearGradient id="v2CaveDark" x2="0" y2="1"><stop stop-color="#182848"/><stop offset="1" stop-color="#4b5578"/></linearGradient><linearGradient id="v2Stone" x2="0" y2="1"><stop stop-color="#8b91c2"/><stop offset="1" stop-color="#4f527c"/></linearGradient></defs><rect width="320" height="210" fill="url(#v2CaveDark)"/><path d="M0 0H320V48L280 12 242 73 210 16 176 49 131 9 98 56 57 20 0 72Z" fill="url(#v2Stone)"/><path d="M0 210V157L39 141 83 179 129 138 169 172 220 140 263 176 320 137V210Z" fill="#363f61"/><path d="M0 72L27 52 50 101 23 151 0 171Z M320 49L293 74 278 124 320 150Z" fill="#67719b"/><g fill="#9f9fe1" stroke="#7c7eba" stroke-width="1"><path d="M17 186l9-25 9 25-9 12zM297 183l10-31 9 31-9 13z"/></g><path d="M0 208Q93 193 159 208T320 201" stroke="#9b8eab" opacity=".5" fill="none" stroke-width="3"/>'}
function v2Wash(){
 let hand='<path d="M-33 71Q-46 47-50 17L-59-3Q-64-16-54-18Q-46-18-36-1L-26 12-28-44Q-28-55-18-55Q-8-54-8-43L-6-12-1-64Q1-75 11-74Q22-71 20-60L19-11 28-51Q31-61 40-58Q49-56 46-46L40-6 49-31Q53-40 61-36Q69-33 65-22L54 20Q50 48 31 71Z" fill="url(#v2Skin)" stroke="#c48b70" stroke-width="1.5"/><path d="M-23 26Q-10 13 9 26M-18 45Q0 31 20 43M22 6Q29 12 31 22" fill="none" stroke="#d99578" stroke-width="1.4" stroke-linecap="round"/><g fill="#ffe5cd" opacity=".8"><ellipse cx="-18" cy="-47" rx="4" ry="3"/><ellipse cx="11" cy="-65" rx="4" ry="3"/><ellipse cx="38" cy="-51" rx="3" ry="3"/></g>';
 return '<defs><linearGradient id="v2Tiles" x2="0" y2="1"><stop stop-color="#c9f1f5"/><stop offset="1" stop-color="#8bd3df"/></linearGradient><linearGradient id="v2Skin" x2=".3" y2="1"><stop stop-color="#ffdfbf"/><stop offset="1" stop-color="#efb393"/></linearGradient><linearGradient id="v2Sink" x2="0" y2="1"><stop stop-color="#fafdff"/><stop offset="1" stop-color="#a8d5e0"/></linearGradient></defs><rect width="320" height="210" fill="url(#v2Tiles)"/><path d="M0 45H320M0 90H320M0 135H320M53 0V135M106 0V135M159 0V135M212 0V135M265 0V135" stroke="#dff8f6" stroke-width="1.5" opacity=".65"/><path d="M147 48V20Q147 8 161 8H188Q199 8 199 19V32" fill="none" stroke="#789fb5" stroke-width="10" stroke-linecap="round"/><path d="M195 36V58M201 36V57" stroke="#5fbfdc" stroke-width="2" opacity=".8"/><ellipse cx="160" cy="155" rx="154" ry="49" fill="url(#v2Sink)" stroke="#87becd" stroke-width="2"/><ellipse cx="160" cy="156" rx="139" ry="39" fill="#b8e3ea"/><g transform="translate(101 111) scale(.86 .98)">'+hand+'</g><g transform="translate(219 111) scale(-.86 .98)">'+hand+'</g><g fill="#f3fdff" stroke="#a6d8e6" opacity=".9"><circle cx="37" cy="177" r="7"/><circle cx="48" cy="165" r="5"/><circle cx="275" cy="182" r="9"/><circle cx="291" cy="164" r="5"/><circle cx="27" cy="159" r="3"/></g>'
}
function v2Decorate(s){
 const root=s.root,id=s.g.id;
 function refresh(){
   root.querySelectorAll('.ex-icon,.ex-prompt-icon,.r80-mini,.r80-photo,.r80-tool').forEach(el=>{
     if(el.dataset.v2Bin||id==='G040')return;const asset=v2Asset(el.textContent,id);
     if(asset){if(el.dataset.v2Sprite!==asset){el.dataset.v2Sprite=asset;el.style.backgroundImage='url("art/visual-v2/'+asset+'.png")'}}
     else if(el.dataset.v2Sprite){delete el.dataset.v2Sprite;el.style.removeProperty('background-image');el.style.removeProperty('--v2-img')}
   })
 }
 refresh();const obs=new MutationObserver(refresh);obs.observe(s.body,{subtree:true,childList:true,characterData:true});s.cleanups.push(()=>obs.disconnect());
 if(id==='G082'||id==='G086'){
   let last=Date.now();const select=()=>id==='G086'?s.body.querySelector('.r80-discover-spot:not(.r80-found)'):s.body.querySelector('.r80-reveal:not(.r80-uncovered)');
   function hint(){if(!exActive()||exState!==s)return;let target=select();if(target){s.body.querySelectorAll('.v2-hint').forEach(e=>e.classList.remove('v2-hint'));target.classList.add('v2-hint')}}
   const button=exBtn(s.body,'💡',document.documentElement.lang.startsWith('en')?'Show a hint':'Muéstrame una pista',hint,'r80-help v2-help',{sound:false});exGood(button,false);
   const onPointer=()=>{last=Date.now();s.body.querySelectorAll('.v2-hint').forEach(e=>e.classList.remove('v2-hint'))};
   s.body.addEventListener('pointerdown',onPointer,true);
   let timer=setInterval(()=>{if(exState===s&&exActive()&&Date.now()-last>=5000)hint()},600);
   s.cleanups.push(()=>{clearInterval(timer);s.body.removeEventListener('pointerdown',onPointer,true)});
 }
 if(['G017','G019','G031'].includes(id))return;const mascot=exEl('v2-mascot',s.body);let img=document.createElement('img');img.src='art/visual-v2/copito.png';img.alt='Copito';mascot.append(img);let text=document.createElement('span');text.textContent=document.documentElement.lang.startsWith('en')?'You can do it!':'¡Tú puedes!';mascot.append(text);
}
function v2Pond(){return '<defs><linearGradient id="v2Water" x2="0" y2="1"><stop stop-color="#84e1ee"/><stop offset="1" stop-color="#3398c2"/></linearGradient></defs><rect width="320" height="210" fill="url(#v2Water)"/><path d="M0 24Q40 13 80 24T160 24T240 24T320 24" fill="none" stroke="#dffcff" stroke-width="4" opacity=".9"/><g fill="#d5bc87"><path d="M0 191Q75 170 142 190T320 181V210H0Z"/></g><g fill="#4caa80" stroke="#338e6d" stroke-width="1.2"><path d="M22 207Q-2 143 8 126Q29 141 30 184Q41 135 57 128Q63 153 34 207Z"/><path d="M290 207Q270 149 278 133Q294 143 298 184Q314 142 320 147Q326 166 306 207Z"/></g><g fill="#efffff" opacity=".5"><circle cx="51" cy="52" r="5"/><circle cx="58" cy="38" r="3"/><circle cx="277" cy="85" r="6"/><circle cx="284" cy="70" r="3"/><circle cx="109" cy="150" r="3"/></g><g fill="#b5a180"><ellipse cx="65" cy="194" rx="18" ry="8"/><ellipse cx="245" cy="197" rx="23" ry="8"/></g>'}
R80.G040=s=>{
 let l=s.l,p=s.body,en=document.documentElement.lang.startsWith('en');exGoal(l.items.length);
 let row=exEl('ex-matching-targets ex-bins v2-bin-row',p);
 row.style.gridTemplateColumns='repeat('+l.bins.length+',minmax(0,1fr))';
 let targets=l.bins.map((x,i)=>{
  let book=x==='📚',clothes=l.bins.length===3&&x==='🧺';
  let name=book?(en?'Bookshelf':'Estante de libros'):clothes?(en?'Laundry basket':'Cesta de ropa'):(en?'Toy box':'Caja de juguetes');
  let b=exBtn(row,x,name,()=>{},'ex-drop v2-storage',{label:false});
  let icon=b.querySelector('.ex-icon');icon.classList.add('v2-bin-art');icon.style.backgroundImage='url("art/visual-v2/'+(book?'shelf':clothes?'clothes-basket':'toy-box')+'.png")';icon.dataset.v2Bin='true';
  exEl('v2-bin-title',b,name);exEl('ex-bin-sample',b);return b
 });
 let tray=exEl('ex-matching-sources v2-bin-sources',p),sources=l.items.map((x,i)=>exBtn(tray,x,(en?'Put away item ':'Guardar objeto ')+(i+1),()=>{},'ex-source',{label:false}));
 exDropSources(s,sources,targets,(i,j)=>l.targets[i]===j,(i,j,src,b)=>{exIcon(b.querySelector('.ex-bin-sample'),l.items[i],'ex-history-icon');exStep()},{auto:false,reuse:true})
};
for(const id of V2_GAMES){const old=R80[id];R80[id]=s=>{s.root.dataset.v2=id;old(s);v2Decorate(s)}}

// Preschool V3: large readable models, explicit demonstration, and real musical timing.
function v3StoryGarden(){return '<defs><linearGradient id="v3GardenSky" x2="0" y2="1"><stop stop-color="#85d0ee"/><stop offset="1" stop-color="#e4f5ee"/></linearGradient></defs><rect width="320" height="210" fill="url(#v3GardenSky)"/><circle cx="271" cy="32" r="24" fill="#ffe19b"/><g fill="#fffdf0"><ellipse cx="61" cy="35" rx="30" ry="9"/><circle cx="53" cy="25" r="12"/><ellipse cx="195" cy="21" rx="26" ry="7"/></g><path d="M0 135Q63 78 138 131T320 115V210H0Z" fill="#a9d692"/><path d="M0 167Q88 130 162 160T320 149V210H0Z" fill="#7fc183"/><g fill="#f1d377"><circle cx="18" cy="174" r="4"/><circle cx="28" cy="185" r="4"/><circle cx="302" cy="179" r="4"/><circle cx="289" cy="190" r="4"/></g>'}
const V3_EN=document.documentElement.lang.startsWith('en');
const V3_MUSIC=new Set(['G013','G014','G100']);
const V3_NOTE_ES=['Do','Re','Mi','Fa','Sol','La','Si'],V3_NOTE_EN=['C','D','E','F','G','A','B'];
const v3ModelOriginal=qaModel;
qaModel=function(s,values){
 const m=v3ModelOriginal(s,values);
 s.root.dataset.v3Model='true';s.root.dataset.v3Reduced=String(!!prefs.reducedMotion);m.p.dataset.length=values.length<=4?'short':'long';m.p.classList.add('v3-model');m.p.querySelector('.qa-model-label').textContent=V3_EN?'Look, then copy':'Mira y repite';
 m.slots.forEach((el,i)=>{let n=exEl('v3-step-number',el,String(i+1));n.setAttribute('aria-hidden','true')});
 // Keep reference above the action row; no hidden second reference.
 let row=s.body.querySelector('.r80-row,.r80-keys');
 if(!V3_MUSIC.has(s.g.id)&&!['G020','G021','G082'].includes(s.g.id)){let scene=s.body.querySelector('.r80-scene');if(scene)s.body.insertBefore(m.p,scene);else if(row&&row.parentNode===s.body)s.body.insertBefore(m.p,row)}else if(row&&row!==m.p&&row.parentNode===s.body)s.body.insertBefore(m.p,row);
 if(!V3_MUSIC.has(s.g.id)){
  let hint=exBtn(m.p,'💡',V3_EN?'Show me':'Muéstrame',()=>v3ModelHint(s,m.p),'v3-model-help',{sound:false});exGood(hint,false);
  s.v3Model=m.p;
  if(!s.v3ModelTimer){let last=Date.now(),on=()=>{last=Date.now();s.root.querySelectorAll('.v3-choice-cue').forEach(x=>x.classList.remove('v3-choice-cue'))};
   s.body.addEventListener('pointerdown',on,true);
   s.v3ModelTimer=setInterval(()=>{if(exState===s&&exActive()&&!s.qaFree&&Date.now()-last>=5000)v3ModelHint(s,s.v3Model)},700);
   s.cleanups.push(()=>{clearInterval(s.v3ModelTimer);s.body.removeEventListener('pointerdown',on,true)})
  }
 }
 return m
};
function v3ModelHint(s,p){
 if(exState!==s||!exActive()||s.qaFree||s.r80Busy||!p?.isConnected||p.hidden||!p.querySelector('.qa-current'))return;
 let bs=[...s.body.querySelectorAll('button.r80-choice[data-correct="yes"],button.r80-key[data-correct="yes"],button.r80-reveal[data-correct="yes"]')].filter(b=>!b.disabled&&b.getClientRects().length);
 if(bs.length!==1)return;
 s.body.querySelectorAll('.v3-choice-cue').forEach(b=>b.classList.remove('v3-choice-cue'));bs[0].classList.add('v3-choice-cue')
}
function v3InstrumentArt(id){
 return '<defs><linearGradient id="v3Wall" x2="0" y2="1"><stop stop-color="#e3d6ff"/><stop offset="1" stop-color="#b8dff0"/></linearGradient></defs><rect width="320" height="210" fill="url(#v3Wall)"/><g fill="#fff6cf" opacity=".86"><path d="M40 33l4 9 10 2-7 7 1 10-8-5-9 5 2-10-7-7 10-2Z"/><path d="M282 35l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/></g>'+v2Pic('copito',42,47,60,60)+'<g fill="#826aaf"><path d="M260 24v21q-18-6-18 7q0 9 9 8q12-2 12-12V30l15-5V16Z"/><path d="M301 71v15q-12-3-12 6q0 8 8 6q7-1 7-9V77l9-4v-6Z"/></g>'
}
function v3KeyArt(id,i,color){
 const x=id==='G014'?[
 '<ellipse cx="50" cy="31" rx="32" ry="15" fill="#ffe3b4" stroke="#aa7457" stroke-width="3"/><path d="M18 31L24 66Q50 82 76 66L82 31" fill="#e18d7d" stroke="#99574f" stroke-width="3"/><ellipse cx="50" cy="31" rx="32" ry="15" fill="#fff0c7" stroke="#aa7457" stroke-width="3"/><path d="M31 47L36 68M62 47L59 68M11 9L45 35M87 9L55 35" stroke="#aa7457" stroke-width="5" stroke-linecap="round"/>',
 '<g fill="#7dc6ec" stroke="#397eab" stroke-width="2"><path d="M29 11Q9 33 29 42Q49 33 29 11Z"/><path d="M67 7Q46 30 67 40Q88 30 67 7Z"/><path d="M49 44Q28 68 49 78Q70 68 49 44Z"/></g><path d="M25 24q-7 8-1 12M45 60q-7 7-1 11" fill="none" stroke="#e9f8ff" stroke-width="4" stroke-linecap="round"/>',
 '<g transform="rotate(-28 50 45)"><rect x="43" y="48" width="14" height="42" rx="7" fill="#b38259" stroke="#8e644b" stroke-width="2"/><ellipse cx="50" cy="30" rx="26" ry="28" fill="#f4cb64" stroke="#c18d42" stroke-width="3"/><path d="M25 27H75M28 38H72" stroke="#d87f7d" stroke-width="8"/><ellipse cx="40" cy="13" rx="10" ry="6" fill="#fff0be"/></g>'
 ][i]:'<path d="M17 66Q31 47 31 30Q31 11 50 11Q69 11 69 30Q69 47 83 66Q50 78 17 66Z" fill="'+color+'" stroke="#937655" stroke-width="3"/><ellipse cx="50" cy="66" rx="33" ry="8" fill="#c28f55"/><circle cx="50" cy="78" r="7" fill="#b88850"/><path d="M39 23Q34 33 36 43" fill="none" stroke="#fff3ce" stroke-width="5" stroke-linecap="round"/>';
 return '<svg viewBox="0 0 100 96" aria-hidden="true">'+x+'</svg>'
}
function v3Sound(s,i,when,duration=.55){
 if(!prefs.sfx)return;let ctx=ac;if(!ctx||ctx.state!=='running')return;
 let id=s.g.id,master=ctx.createGain();master.connect(ctx.destination);master.gain.setValueAtTime(.001,when);
 master.gain.exponentialRampToValueAtTime(id==='G014'?.19:.12,when+.012);
 master.gain.exponentialRampToValueAtTime(.001,when+duration);
 let pending=0;const track=n=>{pending++;s.v3Nodes.add(n);n.onended=()=>{s.v3Nodes.delete(n);try{n.disconnect()}catch(_){}if(--pending===0)try{master.disconnect()}catch(_){}}};
 if(id==='G014'&&i!==0){
  let len=Math.floor(ctx.sampleRate*duration),buf=ctx.createBuffer(1,len,ctx.sampleRate),arr=buf.getChannelData(0);for(let k=0;k<len;k++)arr[k]=(Math.random()*2-1)*(i===1?Math.sin(k/ctx.sampleRate*37)**2:.8);
  let src=ctx.createBufferSource(),f=ctx.createBiquadFilter();src.buffer=buf;f.type=i===1?'lowpass':'highpass';f.frequency.value=i===1?1450:3800;src.connect(f);f.connect(master);track(src);src.start(when);src.stop(when+duration);return
 }
 let hz=id==='G014'?150:s.l.notes[i],harm=id==='G014'?[1]:id==='G100'?[1,2.01,3.96]:[1,2,3];
 harm.forEach((h,j)=>{let o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(hz*h,when);if(id==='G014')o.frequency.exponentialRampToValueAtTime(48,when+.19);g.gain.setValueAtTime([1,.24,.09][j],when);o.connect(g);g.connect(master);track(o);o.start(when);o.stop(when+duration+.02)})
}
async function v3AudioReady(){if(!prefs.sfx)return false;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')await ac.resume();return ac.state==='running'}catch(_){return false}}
function v3Music(s,free=false){
 const id=s.g.id,l=s.l,seq=l.pattern,noteNames=id==='G014'?(V3_EN?['Drum','Rain','Shaker']:['Tambor','Lluvia','Sonajero']):(V3_EN?V3_NOTE_EN:V3_NOTE_ES),names=l.items.map((x,i)=>noteNames[i]);
 let played=[],bs=[],ready=free,preview=false,listen=null,model=null,timers=[],generation=0;s.qaFree=free;s.v3Nodes=new Set();s.r80Busy=false;exGoal(seq.length);s.progress.hidden=free;s.root.dataset.v3Music=id;
 const st=sc80(s,v3InstrumentArt(id),'v3-music-scene');
 const result=exEl('v3-music-result',s.body);result.setAttribute('aria-live','polite');
 const row=exEl('r80-keys v3-music-keys',st.p);
 if(!free){model=qaModel(s,seq.map(i=>names[i]));model.p.classList.add('v3-note-model');s.body.insertBefore(model.p,st.p);model.update(0)}
 const colors=['#f6a3ae','#ffdc83','#a9dca6','#a5d9f5','#cbb6ec','#f6b4d8','#f5bb80'];
 function showResult(){result.replaceChildren();if(!played.length){exEl('v3-result-label',result,V3_EN?'Your music goes here':'Aquí va tu música');return}played.slice(-9).forEach(i=>{let a=exEl('v3-played-note',result,names[i]);a.style.background=colors[i%colors.length]})}
 function refresh(){if(model)model.update(s.count);bs.forEach((b,i)=>{b.disabled=preview||!ready||s.finished;exGood(b,!free&&ready&&i===seq[s.count]);b.classList.toggle('v3-key-next',!free&&ready&&!preview&&i===seq[s.count])});if(listen)listen.disabled=preview||s.finished}
 function glow(i,on){bs[i]?.classList.toggle('v3-key-playing',on)}
 function stop(resetReady=false){generation++;timers.forEach(clearTimeout);timers=[];s.v3Nodes.forEach(o=>{try{o.stop()}catch(_){}});s.v3Nodes.clear();bs.forEach((_,i)=>glow(i,false));model?.slots.forEach(x=>x.classList.remove('qa-preview'));preview=false;s.r80Busy=false;if(resetReady&&!free)ready=false;refresh()}
 s.v3StopMusic=()=>stop(preview);s.cleanups.push(()=>stop(false));
 const beat=id==='G014'?780:540,hold=id==='G014'?.60:.43;const lengthFor=j=>l.v3Tune&&j===seq.length-1?1.00:hold;
 l.items.forEach((x,i)=>{let b=b80(row,id==='G014'?x:'♪',names[i],async()=>{if(preview||!ready||!exActive())return;let gen=generation;let yes=await v3AudioReady();if(exState!==s||generation!==gen||!exActive()||preview)return;
  let duration=free?hold:lengthFor(s.count);if(yes)v3Sound(s,i,ac.currentTime+.015,duration);glow(i,true);let tm=setTimeout(()=>glow(i,false),Math.round(duration*1000));timers.push(tm);
  if(!free&&i!==seq[s.count]){exNudge(b);return}played.push(i);if(free&&played.length>64)played.shift();showResult();if(!free){prog80(s);refresh();if(s.count===s.goal)qaFinish(s)}
 },'r80-key v3-note-key');b.style.background=colors[i];if(id!=='G013'){b.querySelector('.ex-icon').hidden=true;let a=exEl('v3-key-art',b);a.innerHTML=v3KeyArt(id,i,colors[i])}exEl('v3-key-name',b,names[i]);bs.push(b)});
 if(!free){listen=exBtn(s.body,'🔊',V3_EN?'Listen to the melody':'Escuchar modelo',async()=>{
  if(preview||!exActive())return;preview=true;s.r80Busy=true;ready=false;refresh();let gen=++generation;let yes=await v3AudioReady();
  if(exState!==s||generation!==gen||!exActive())return;let start=yes?ac.currentTime+.10:0;
  seq.forEach((i,j)=>{let ms=100+j*beat,duration=lengthFor(j);if(yes)v3Sound(s,i,start+j*beat/1000,duration);
   timers.push(setTimeout(()=>{if(exState!==s||generation!==gen||!exActive())return;glow(i,true);model.slots[j].classList.add('qa-preview')},ms));
   timers.push(setTimeout(()=>{if(exState!==s||generation!==gen)return;glow(i,false);model.slots[j].classList.remove('qa-preview')},ms+duration*1000))
  });timers.push(setTimeout(()=>{if(exState!==s||generation!==gen||!exActive())return;preview=false;s.r80Busy=false;ready=true;refresh()},100+(seq.length+(l.v3Tune?1:0))*beat));
 },'ex-large v3-listen-model',{sound:false});listen.dataset.exAction='music-preview';exGood(listen,false);
 let freeBtn=exBtn(s.body,'🎨',V3_EN?'Free play':'Juego libre',()=>{stop();s.body.replaceChildren();s.count=0;exProgressView();qaInstruction(s,V3_EN?'Play any notes. Tap Done when you finish.':'Toca las notas que quieras. Pulsa Terminé al acabar.');v3Music(s,true)},'r80-help qa-free',{sound:false});exGood(freeBtn,false);
 qaInstruction(s,V3_EN?'Listen to the model, then play the lit keys.':'Escucha el modelo y después toca las teclas iluminadas.');
 }else{let undo=exBtn(s.body,'↶',V3_EN?'Undo':'Quitar último',()=>{played.pop();showResult()},'r80-help',{sound:false});exGood(undo,false);
 let finish=exBtn(s.body,'✓',V3_EN?'Done':'Terminé',()=>{if(!played.length){exNudge(finish);return}end80(s)},'ex-large v3-done',{sound:false});finish.dataset.exAction='finish';exGood(finish,false)}
 showResult();refresh()
}
for(let g of EX_GAMES)if(g.id==='G013'||g.id==='G100'){for(let x of g.levels)x.notes=[261.626,293.665,329.628,349.228,391.995,440,493.883].slice(0,x.items.length);
 // Traditional public-domain tune: Mary Had a Little Lamb, opening phrase E D C D E E E.
 let l=g.levels[0];l.pattern=[2,1,0,1,2,2,2];l.goal=l.pattern.length;l.v3Tune='Mary Had a Little Lamb (traditional, opening phrase)';
}
for(const id of V3_MUSIC)R80[id]=s=>v3Music(s);
const v3Pause=exPause;exPause=function(){if(exState?.v3StopMusic)exState.v3StopMusic();v3Pause()};


const v3OldFreeExit=qaFreeExit;
qaFreeExit=function(s){let b=fin80(s,V3_EN?'Done':'Terminé');b.classList.add('v3-done');v3OldFreeExit(s)};
