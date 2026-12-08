'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const out=path.resolve(process.argv[2]),here=__dirname,root=path.resolve(here,'../..');
if(!fs.existsSync(path.join(out,'free','index.html'))||!fs.existsSync(path.join(out,'credits.html')))throw Error('Use build-reviewed.cjs first');
const put=(f,s)=>fs.writeFileSync(path.join(out,f),s);
const edit=(f,fn)=>put(f,fn(fs.readFileSync(path.join(out,f),'utf8')));
const ids=new Set(['G011','G012','G013','G019','G021','G031','G034','G054','G061','G091']);
fs.mkdirSync(path.join(out,'presentacion'),{recursive:true});
for(const f of ['privacidad.html','condiciones.html','instituciones.html','reembolsos.html'])fs.copyFileSync(path.join(here,f),path.join(out,f));
fs.copyFileSync(path.join(here,'landing.html'),path.join(out,'index.html'));
fs.copyFileSync(path.join(here,'site.css'),path.join(out,'presentacion','site.css'));
fs.copyFileSync(path.join(here,'portal.js'),path.join(out,'presentacion','portal.js'));
for(const [a,b] of [['G019.png','animales.png'],['pipes-flow.png','tuberias.png'],['G034.png','dientes.png']])fs.copyFileSync(path.join(root,'v080/evidence',a),path.join(out,'presentacion',b));
const free=path.join(out,'free');
for(const f of fs.readdirSync(path.join(free,'audio/extra'))){if(f.endsWith('.wav')&&!ids.has(f.split('-')[0]))fs.unlinkSync(path.join(free,'audio/extra',f))}
for(const f of fs.readdirSync(path.join(free,'audio/guide'))){let m=/^r80-(G\d{3})\.wav$/.exec(f);if((m&&!ids.has(m[1]))||/^r80-(story|astro|rhyme)-/.test(f))fs.unlinkSync(path.join(free,'audio/guide',f))}
for(const edition of ['free','full']){
 for(const f of ['expansion/build080.cjs','expansion/content080.json','expansion/voice-index.json']){const p=path.join(out,edition,f);if(fs.existsSync(p)&&f.endsWith('.cjs'))fs.unlinkSync(p)}
 edit(edition+'/expansion/commercial-ui.js',s=>{
  let mark="credits.href='credits.html';";
  if(!s.includes(mark))throw Error('Missing credits');
  return s.replace(mark,mark+"let privacy=el('a','Privacidad del piloto');privacy.href='/privacidad.html';let home=el('a','Información para padres');home.href='/';"+(edition==='free'?"let offline=el('a','Instalar o descargar juegos sin conexión');offline.href='install.html';":""));
 });
}
edit('adult.html',s=>s.replace('</main>','<a href="/">Presentación de Copito</a><a href="/privacidad.html">Privacidad del piloto</a></main>'));
fs.copyFileSync(path.join(here,'install.html'),path.join(free,'install.html'));
fs.copyFileSync(path.join(here,'offline.js'),path.join(free,'offline.js'));
edit('free/index.html',s=>s.replace('</body>','<script src="offline.js"></script></body>'));
edit('free/manifest.webmanifest',s=>{let m=JSON.parse(s);m.start_url='/free/';m.scope='/free/';m.id='/free/';return JSON.stringify(m)});
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const all=walk(free).filter(f=>/\.(html|js|css|png|wav|webmanifest)$/i.test(f)&&!f.endsWith('sw.js'));
const paths=all.map(f=>path.relative(free,f).split(path.sep).join('/')).sort();
const hash=crypto.createHash('sha256');
for(const f of all.sort()){hash.update(fs.readFileSync(f))}hash.update(fs.readFileSync(path.join(here,'sw-template.js')));
const cacheName='copito-free-'+hash.digest('hex').slice(0,16),bytes=all.reduce((a,f)=>a+fs.statSync(f).size,0);
const sw=fs.readFileSync(path.join(here,'sw-template.js'),'utf8').replace('/*CACHE_NAME*/',JSON.stringify(cacheName)).replace('/*ASSETS*/',JSON.stringify(paths)).replace('/*BYTES*/',String(bytes));
put('free/sw.js',sw);put('free/offline-pack.json',JSON.stringify({cacheName,files:paths.length,bytes}));
console.log(JSON.stringify({files:paths.length,bytes,cacheName,free:true,fullOffline:false,landing:true}));
