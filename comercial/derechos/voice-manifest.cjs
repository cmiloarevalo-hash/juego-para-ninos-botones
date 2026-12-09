
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
const v=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);
const read=f=>fs.readFileSync(path.join(v,f),'utf8'),load=f=>JSON.parse(read(f));
const dict={};
function add(p,t){if(typeof t!=='string'||!t.trim())throw Error('missing text '+p);dict[p]=t;}
let base=vm.runInNewContext(read('expansion/voice.js').split('function localVoices')[0]+';baseVoiceText');
for(let f of fs.readdirSync(path.join(v,'audio/es')).filter(f=>f.endsWith('.wav'))){let k=f.slice(0,-4);add('es/'+f,k.endsWith('_win')?'¡Muy bien!':base[k]);}
for(let i of load('expansion/voice-index.json'))add('extra/'+i.file,i.text);
let generic=vm.runInNewContext(read('expansion/prompts.js')+';EX_GENERIC');
for(let [k,t] of Object.entries(generic))add('guide/'+k+'.wav',t);
const extras={draw072:'Pinta con tu dedo. Cuando quieras terminar, toca la estrella.',fill072:'Elige un color y toca el dibujo. Cuando quieras terminar, toca la estrella.',joy071:'¡Muy bien!',joy073:'¡Muy bien!',motto071:'Jesús me ama por siempre.',sample:'Hola, soy tu guía. Elige un dibujo y vamos a jugar.', 'r80-rhyme-1-0':'Zapato','r80-rhyme-1-1':'Color','r80-rhyme-1-2':'Diez','r80-rhyme-2-0':'Camión','r80-rhyme-2-1':'Hermoso','r80-rhyme-2-2':'Abeja','r80-rhyme-options-1':'Gato, flor, pez.','r80-rhyme-options-2':'Ratón, oso, oveja.','r80-astro-earth':'La Tierra es nuestro planeta.','r80-astro-saturn':'Saturno es un planeta con anillos.','r80-astro-moon':'La Luna acompaña a la Tierra.','r80-astro-sun':'El Sol es una estrella.'};
for(let [k,t] of Object.entries(extras))add('guide/'+k+'.wav',t);
let c=load('expansion/content080.json');
for(let [id,t] of Object.entries(c.P80))add('guide/r80-'+id+'.wav',t);
for(let [id,stories] of Object.entries(c.STORY80))stories.forEach((story,i)=>story.forEach((f,j)=>add('guide/r80-story-'+id+'-'+i+'-'+j+'.wav',f[2]+(j===0?' Toca la estrella para seguir.':''))));
let actual=['es','extra','guide'].flatMap(d=>fs.readdirSync(path.join(v,'audio',d)).filter(f=>f.endsWith('.wav')).map(f=>d+'/'+f)).sort();
let missing=actual.filter(f=>!dict[f]);if(missing.length)throw Error('Missing transcripts: '+missing.join(','));
let list=actual.map(f=>({file:f,text:dict[f],previousSha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(v,'audio',f))).digest('hex')}));
fs.mkdirSync(out,{recursive:true});
for(let d of ['es','extra','guide'])fs.mkdirSync(path.join(out,d),{recursive:true});
fs.writeFileSync(path.join(out,'voice-manifest.json'),JSON.stringify(list,null,2));
fs.writeFileSync(path.join(out,'piper-input.jsonl'),list.map(r=>JSON.stringify({text:r.text,speaker_id:1,output_file:path.join(out,r.file)})).join('\n')+'\n');
console.log('Transcripts='+list.length+' extra map entries='+Object.keys(dict).filter(f=>!actual.includes(f)));
