const fs=require('fs'),path=require('path'),p=process.argv[2],r=path.join(p,'expansion');
const games=eval(['catalog90.js','prompts.js','contexts.js','levels30.js'].map(f=>fs.readFileSync(path.join(r,f),'utf8')).join(';')+';EX_GAMES');
const keys=new Set(),audit=[];
for(let g of games){if(g.levels.length!==30)throw Error(g.id);let variants=new Set();for(let i=0;i<30;i++){let l=g.levels[i];let id=g.id+'-L'+String(i+1).padStart(2,'0');if(keys.has(id))throw Error(id);keys.add(id);let a={...l};for(let k of ['title','prompt','number','variant','chapter','voiceBase'])delete a[k];variants.add(JSON.stringify(a))}audit.push({id:g.id,name:g.name,mode:g.mode,levels:30,distinctParameterSets:variants.size})}
fs.writeFileSync(path.join(r,'catalog90.json'),JSON.stringify(games,null,2));
let md='# Catálogo completo v0.7.0\n\n90 juegos de ampliación, 30 niveles por juego (2700). Los 10 originales conservan sus 300 niveles.\n\n';
for(let g of games){md+='## '+g.id+' — '+g.name+'\n\n';md+='Interacción: '+g.mode+' · Etapa '+(g.stage+1)+'\n\n';g.levels.forEach((l,i)=>md+='- '+String(i+1).padStart(2,'0')+' — '+l.title+': '+l.prompt+'\n');md+='\n'}
fs.writeFileSync(path.join(p,'CATALOGO_2700.md'),md);
fs.writeFileSync(path.join(p,'evidence','catalog-audit.json'),JSON.stringify({games:games.length,levels:keys.size,variantAudit:audit},null,2));console.log('Catalogue '+games.length+' / '+keys.size)