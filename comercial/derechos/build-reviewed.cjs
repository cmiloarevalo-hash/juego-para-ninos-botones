
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFileSync}=require('child_process');
const here=__dirname,commercial=path.resolve(here,'..'),source=path.resolve(commercial,'../v080');
const [destArg,voiceArg]=process.argv.slice(2);if(!destArg||!voiceArg)throw Error('Usage: node build-reviewed.cjs NEW_OUTPUT VERIFIED_VOICE_DIR');
const out=path.resolve(destArg),voices=path.resolve(voiceArg),hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const expected=JSON.parse(fs.readFileSync(path.join(voices,'voice-manifest.json'),'utf8')),actual=JSON.parse(fs.readFileSync(path.join(voices,'generated-manifest.json'),'utf8'));
const original=['es','extra','guide'].flatMap(d=>fs.readdirSync(path.join(source,'audio',d)).filter(f=>f.endsWith('.wav')).map(f=>d+'/'+f)).sort();
if(expected.length!==565||actual.length!==565||JSON.stringify(expected.map(x=>x.file).sort())!==JSON.stringify(original)||JSON.stringify(actual.map(x=>x.file).sort())!==JSON.stringify(original))throw Error('Voice inventory incomplete');
const old=new Map(expected.map(r=>[r.file,r.previousSha256]));
for(let r of actual){let f=path.join(voices,r.file);if(r.seconds<.12||hash(f)!==r.sha256||r.sha256===old.get(r.file)||hash(path.join(source,'audio',r.file))!==old.get(r.file))throw Error('Voice verification failed '+r.file)}
const preschoolDir=path.join(here,'preschool-es'),preschool=JSON.parse(fs.readFileSync(path.join(preschoolDir,'manifest.json'),'utf8'));for(let r of preschool){if(!original.includes(r.file)||r.seconds<.12||hash(path.join(preschoolDir,r.file))!==r.sha256)throw Error('Preschool ES voice verification failed '+r.file)}
const effects=JSON.parse(fs.readFileSync(path.join(here,'animal-sources.json'),'utf8'));
const verifiedCredits=fs.readFileSync(path.join(here,'CREDITS.md'),'utf8');
execFileSync(process.execPath,[path.join(commercial,'backend','prepare.cjs'),out],{stdio:'inherit'});
let esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function page(back,base){let links=effects.map(x=>'<li><a href="'+base+'audio/effects/'+x.file+'">'+esc(x.file)+'</a> — '+esc(x.author)+' · <a href="'+esc(x.source)+'">'+esc(x.title)+'</a> · '+(x.licenseUrl?'<a href="'+esc(x.licenseUrl)+'">'+esc(x.license)+'</a>':esc(x.license))+'</li>').join('');return '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copito — Créditos</title><style>body{font:16px system-ui;color:#334b64;background:#fff9e9;max-width:720px;margin:auto;padding:24px;line-height:1.6}a{color:#265675}li{margin:12px 0}</style><h1>Créditos y licencias</h1><p>Grabaciones adaptadas por conversión, recorte, normalización y fundidos. Las licencias de terceros se respetan por archivo.</p><ul>'+links+'</ul><p>Los demás efectos acústicos: síntesis original del proyecto.</p><h2>Voz sintetizada</h2><p>Piper, Sharvard, hablante F. Aubanel, García Lecumberri y Cooke (2014), <a href="https://doi.org/10.7488/ds/75">Sharvard_IJA</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>; Bakhturina, Lavrukhin, Ginsburg y Zhang (2021), <a href="https://www.openslr.org/109/">Hi-Fi Multi-Speaker English TTS Dataset</a>, NVIDIA, voz base Cori Samuel (92), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. <a href="https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/sharvard/medium">Ficha del modelo</a>. Se distribuyen únicamente los WAV generados, no el motor o modelo. Sin respaldo de los autores.</p><p>Emojis: fuentes del dispositivo, no se incluyen fuentes de terceros en el paquete.</p><a href="'+back+'">Volver</a></html>'}
for(let edition of ['free','full']){
 let dir=path.join(out,edition);
 for(let x of actual)fs.copyFileSync(path.join(voices,x.file),path.join(dir,'audio',x.file));
 fs.writeFileSync(path.join(dir,'audio/effects/CREDITS.md'),verifiedCredits);
 fs.writeFileSync(path.join(dir,'credits.html'),page('index.html',''));
 let p=path.join(dir,'expansion/voice.js'),s=fs.readFileSync(p,'utf8').replace('Helena: voz grabada','Copito: voz grabada (Piper)');
 fs.writeFileSync(p,s);
 p=path.join(dir,'expansion/commercial-ui.js');s=fs.readFileSync(p,'utf8');
 let marker="card.replaceChildren(close);el('h2','Copito · Para padres');";
 if(!s.includes(marker))throw Error('Parent credits insertion failed');
 s=s.replace(marker,marker+"let credits=el('a','Créditos y licencias');credits.href='credits.html';");
 fs.writeFileSync(p,s);
 // Correct store metadata without changing storage keys.
 p=path.join(dir,'manifest.webmanifest');let m=JSON.parse(fs.readFileSync(p,'utf8'));m.name=edition==='free'?'Copito Gratis — 20 juegos':'Copito Completo — 100 juegos';m.short_name=edition==='free'?'Copito Gratis':'Copito Completo';fs.writeFileSync(p,JSON.stringify(m));
 for(let r of actual)if(hash(path.join(dir,'audio',r.file))!==r.sha256)throw Error('Voice copy failed '+r.file);
 for(let r of preschool){fs.copyFileSync(path.join(preschoolDir,r.file),path.join(dir,'audio',r.file));if(hash(path.join(dir,'audio',r.file))!==r.sha256)throw Error('Preschool ES voice copy failed '+r.file)}
}
fs.writeFileSync(path.join(out,'credits.html'),page('/adult.html','/free/'));
let p=path.join(out,'adult.html'),s=fs.readFileSync(p,'utf8').replace('</main>','<a href="/credits.html">Créditos y licencias</a></main>');fs.writeFileSync(p,s);
console.log(JSON.stringify({out,voices:actual.length,animalRecordings:effects.length,editions:2,credits:true,production:false}));
