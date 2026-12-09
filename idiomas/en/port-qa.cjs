const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require(path.join(process.env.TEMP,'copito-en-tools/node_modules/acorn'));
const root=process.cwd(),en=path.join(root,'idiomas/en'),overlay=path.join(en,'overlay'),qa=path.join(process.env.TEMP,'copito-qa-v01'),source=path.join(qa,'v080'),marker='// QA #2 — level differentiation.';
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),replace=(s,a,b)=>{let n=s.split(a).length-1;if(n!==1)throw Error('Expected one: '+a+' got '+n);return s.replace(a,b)};
const tr={
"Mira la melodía de colores y toca las teclas en ese orden. También puedes jugar libremente.":"Look at the color pattern. Tap the keys in that order. You can also play freely.",
"Mira el modelo y toca los sonidos en ese orden. También puedes jugar libremente.":"Look at the sound pattern. Play the sounds in that order. You can also play freely.",
"Copia el collar del modelo, una cuenta a la vez. También puedes crear tu propio collar.":"Copy the necklace, one bead at a time. You can also make your own.",
"Decora la postal con los sellos del modelo. También puedes crear libremente.":"Copy the stamps on the postcard. You can also make your own.",
"Coloca los accesorios del modelo en la cara. También puedes crear libremente.":"Copy the accessories on the picture of the face. You can also create freely.",
"Descubre los dibujos escondidos. Si aparece un modelo, busca sus dibujos.":"Find the hidden pictures. If a model appears, find the matching pictures.",
"Mira el modelo":"Look at the model","Juego libre":"Free play","Juega libremente. Vuelve a las actividades cuando quieras.":"Play freely. Return to the challenges whenever you like.","Volver a los retos":"Back to challenges","Tocar ":"Play ","Quitar último":"Remove last","Escuchar modelo":"Listen to pattern","Añadir ":"Add ","Descubierto ":"Found ","Busca el dibujo que indica el modelo.":"Find the picture that matches the model.","Descubrir ":"Reveal ",
"Mira el modelo y cambia el árbol a cada estación. Puedes explorar libremente.":"Copy the model to change the tree with each season. You can also explore freely.",
"Cuida al animal siguiendo el modelo de cuidados. También puedes explorar libremente.":"Follow the pictures to care for the animal. You can also explore freely.",
"Viste a Copito con las prendas del modelo. También puedes crear libremente.":"Dress Copito with the clothes in the model. You can also create freely.",
"Prepara el helado con los sabores del modelo. También puedes inventar tu helado.":"Make the ice cream with the flavors in the model. You can also make your own.",
"Prepara el plato con los ingredientes del modelo. También puedes cocinar libremente.":"Make the dish with the ingredients in the model. You can also create your own.",
"Mira el modelo de luces y cambia cada interruptor hasta copiarlo.":"Look at the lights in the model. Tap the switches to match them.",
"Mezcla los dos colores del modelo y observa el resultado.":"Mix the two colors in the model. See what color you make.",
"Prueba los objetos del modelo en el agua, uno a la vez. Observa el resultado.":"Try the objects in the model, one at a time, in the water. See what happens.",
"Prueba los objetos del modelo junto al imán, uno a la vez. Observa el resultado.":"Try the objects in the model, one at a time, near the magnet. See what happens.",
"Mueve el sol a las posiciones del modelo y observa cómo cambia la sombra.":"Move the sun to match the model. Watch the shadow change.",
"Mira el modelo y cambia el paisaje a cada momento del día. Puedes explorar libremente.":"Match the model to change the time of day. You can also explore freely.",
"Sigue el modelo para acompañar a tu amigo. Pregunta antes de dar un abrazo. También puedes jugar libremente.":"Follow the pictures to help your friend. Ask before giving a hug. You can also play freely.",
"Decora la tarjeta con los sellos del modelo. También puedes crear libremente.":"Copy the stamps on the card. You can also make your own.",
"Decora el castillo con los elementos del modelo. También puedes crear libremente.":"Copy the decorations in the castle model. You can also create freely.",
"Decora el muñeco de nieve con los accesorios del modelo. También puedes crear libremente.":"Copy the snowman's accessories in the model. You can also create freely.",
"Copia los colores del ala de la mariposa. También puedes crear libremente.":"Copy the colors on the butterfly's wing. You can also create freely.",
"Mira el modelo y toca las campanas en ese orden. También puedes jugar libremente.":"Look at the model. Play the bells in that order. You can also play freely.",
"Elegir ":"Choose ","Mezclar ":"Mix ","Copia las luces encendidas y apagadas":"Match the lights that are on and off","Interruptor ":"Switch ",
"Descubre los huevos. Si aparece un modelo, busca su dibujo.":"Reveal the eggs. If a model appears, find its matching picture.",
"Explora el mundo de los dinosaurios. Si aparece un modelo, busca su dibujo.":"Explore the dinosaur world. If a model appears, find its matching picture."
};
let p=path.join(overlay,'expansion/scenes080.js'),s=read(p),src=read(path.join(source,'expansion/scenes080.js'));
if(s.includes(marker))throw Error('Already ported');
const face=src.split('\n').find(x=>x.trimStart().startsWith("else if(id==='G018'){m+="));
const oldFace=s.split('\n').find(x=>x.trimStart().startsWith("else if(id==='G018'){m+="));
s=replace(s,oldFace,face);
for(const [a,b] of [
["order=exRandomOrder(n,1),used=new Set(),picked=-1","order=exRandomOrder(n,l.qaOrder??1),used=new Set(),picked=-1"],
["order=exRandomOrder(n,1),selected=-1","order=exRandomOrder(n,l.qaOrder??1),selected=-1"],
["if(s.g.id==='G014'&&i===0)exSpeak('audio/effects/drum.wav',true);else exTone(hz)","if(s.g.id==='G014'){const effect={'🥁':'drum','🌧️':'rain','🪇':'shaker'}[l.items[i]];if(effect&&prefs.sfx)exSpeak('audio/effects/'+effect+'.wav',true)}else exTone(hz)"],
["t80(160,166,r>0?'🌻':l.items[1],60)","t80(160,166,l.items[1]==='🌧️'?'🌱':l.items[1],45+Math.min(3,r)*8)"],
["phase=0;render();b.querySelector('.ex-icon').textContent='👀'","phase=0;render();b.querySelector('.ex-icon').textContent='👀';b.setAttribute('aria-label','Look with a grown-up')"],
["t80(115+i*18,127,'🌻',18)","t80(115+i*18,127,l.items[0],18)"],
['render();b80(row,\'🌻\',"Add seed"','render();b80(row,l.items[0],"Add seed"'],
["let a=exIcon(album,l.items[i],'r80-photo');exNudge(a);photos.push(l.items[i]);if(i!==l.targets[r])return;","if(i!==l.targets[r]){exNudge(camera);return}let a=exIcon(album,l.items[i],'r80-photo');exNudge(a);photos.push(l.items[i]);"],
["let icon=id==='G078'?(animals[p[1]]||p[0]):p[0];","let icon=p[0];"],
["if(Math.hypot(dx,dy)>18)act(Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':'up')","if(Math.hypot(dx,dy)>18&&(Math.abs(dx)>Math.abs(dy)||dy<0))act(Math.abs(dx)>Math.abs(dy)?dx<0?'left':'right':dy<0?'up':null)"]
])s=replace(s,a,b);
let add=src.slice(src.indexOf(marker)),ast=acorn.parse(add,{ecmaVersion:'latest'}),edits=[],used=new Set();function walk(n){if(!n||typeof n!=='object')return;if(n.type==='Literal'&&typeof n.value==='string'&&Object.hasOwn(tr,n.value)){edits.push([n.start,n.end,JSON.stringify(tr[n.value])]);used.add(n.value)}for(let v of Object.values(n)){if(Array.isArray(v))v.forEach(walk);else if(v?.type)walk(v)}}walk(ast);if(used.size!==Object.keys(tr).length)throw Error('Unused translation '+Object.keys(tr).filter(x=>!used.has(x)));
for(let [a,b,t] of edits.sort((a,b)=>b[0]-a[0]))add=add.slice(0,a)+t+add.slice(b);s=s.trimEnd()+'\n'+add;acorn.parse(s,{ecmaVersion:'latest'});
let files=new Map([[p,s]]);
p=path.join(overlay,'expansion/modes-b.js');s=replace(read(p),"avatar.style.top=coords[i][1]+'%';exNudge(b)","avatar.style.top=(coords[i][1]+(coords[i][1]<50?18:-18))+'%';exNudge(b)");files.set(p,s);
p=path.join(overlay,'games/engines.js');s=read(p);for(let f of ['ring','piece']){let a=s.split('\n').find(x=>x.startsWith('function '+f+'(')),b=read(path.join(source,'games/engines.js')).split('\n').find(x=>x.startsWith('function '+f+'('));s=replace(s,a,b)}files.set(p,s);
for(let [f,s] of files){acorn.parse(s,{ecmaVersion:'latest'});write(f,s)}
// Copy the exact Spanish QA source changes (base of the English overlay), not the QA evidence or commercial branches.
const changes=cp.execFileSync('git',['diff','--name-only','3f6a441d89cfc47b3cf35ac93923761beba27581','origin/qa-jugabilidad-100-v01','--','v080'],{encoding:'utf8'}).trim().split(/\r?\n/);
for(let f of changes){let a=path.join(qa,f),b=path.join(root,f);fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(a,b)}
// Add locale-specific guided audio and preserve corrected legacy English recordings.
const prompts=JSON.parse(read(path.join(qa,'qa/progression-voice-text.json'))),voices={};for(let [k,v] of Object.entries(prompts)){if(!tr[v])throw Error('Missing voice translation: '+k+' '+v);voices[k]={source:v,text:tr[v]}}
write(path.join(en,'preschool-qa-voice-text.json'),JSON.stringify(voices,null,2)+'\n');
let dict=JSON.parse(read(path.join(en,'translations.json')));Object.assign(dict,tr);write(path.join(en,'translations.json'),JSON.stringify(dict,null,2)+'\n');
let build=path.join(en,'build.cjs');s=read(build).replace('if(report.length!==565)','if(report.length!==592)').replace('voices:565','voices:592');write(build,s);
let site=path.join(en,'site/build.cjs');s=replace(read(site),"for(const dir of ['extra','guide'])","for(const dir of ['extra','guide','qa'])");write(site,s);
let credits=path.join(root,'comercial/derechos/CREDITS.md');fs.appendFileSync(credits,'\nQA progression additions: rain.wav and shaker.wav are original procedural synthesis; English guided QA narration uses the same public-domain LJ Speech voice model as the existing English narration.\n');
console.log(JSON.stringify({portedSourceFiles:changes.length,overlayFiles:files.size,translatedLiterals:edits.length,guideScripts:Object.keys(voices).length}));
