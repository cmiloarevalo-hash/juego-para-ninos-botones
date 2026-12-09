const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process');
const root=path.resolve(__dirname,'../../..'),en=path.join(root,'idiomas/en'),here=__dirname,out=path.resolve(process.argv[2]);
if(fs.existsSync(out))throw Error('Use a new output directory');fs.mkdirSync(out,{recursive:true});
const freeIds=['G011','G012','G013','G019','G021','G031','G034','G054','G061','G091'];
const edit=(p,f)=>fs.writeFileSync(p,f(fs.readFileSync(p,'utf8')));
for(const kind of ['free','full']){
 const dest=path.join(out,kind);
 cp.execFileSync(process.execPath,[path.join(en,'build.cjs'),dest],{stdio:'inherit'});
 edit(path.join(dest,'credits.html'),s=>s.replaceAll('Dominio público','Public domain'));
 edit(path.join(dest,'expansion/commercial-ui.js'),s=>s.replace("el('p','Private English preview. No real payments.');","el('p','English edition. Commercial sales are not yet enabled.');").replace("el('p','English language preview. Payments are not available here.');","let shop=el('a','Visit Copito website');shop.href='/';let privacy=el('a','Privacy');privacy.href='/privacy.html';").replace('proposed single payment','planned one-time payment'));
 edit(path.join(dest,'core/app.js'),s=>s.replaceAll('copitoEnglishBase-v01','copitoEnglishBase-'+kind+'-v01'));
 edit(path.join(dest,'expansion/core.js'),s=>s.replaceAll('copitoEnglishExtra-v01','copitoEnglishExtra-'+kind+'-v01'));
 edit(path.join(dest,'expansion/paint.js'),s=>s.replaceAll('copito-english-art-v01','copito-english-art-'+kind+'-v01'));
 const mf=path.join(dest,'manifest.webmanifest'),m=JSON.parse(fs.readFileSync(mf,'utf8'));m.name=kind==='free'?'Copito Free – Jesus Loves Me':'Copito Full – Jesus Loves Me';m.description=kind==='free'?'20 games and 600 activities.':'100 games and 3,000 activities.';fs.writeFileSync(mf,JSON.stringify(m));
 if(kind==='free'){
  const cat=path.join(dest,'expansion/catalog90.js'),box=vm.createContext({});vm.runInContext(fs.readFileSync(cat,'utf8'),box);
  const data=JSON.parse(vm.runInContext('JSON.stringify({stages:EX_STAGES,games:EX_GAMES})',box));const games=data.games.filter(g=>freeIds.includes(g.id));if(games.length!==10)throw Error('Free catalogue mismatch');
  fs.writeFileSync(cat,"'use strict';\nconst EX_STAGES="+JSON.stringify(data.stages)+";\nconst EX_GAMES="+JSON.stringify(games)+";\n");
  fs.writeFileSync(path.join(dest,'expansion/commercial-edition.js'),'const COMMERCIAL_FULL=false;\n');
  for(const dir of ['extra','guide','qa'])for(const f of fs.readdirSync(path.join(dest,'audio',dir))){const id=f.match(/G\d{3}/)?.[0];if(id&&!freeIds.includes(id))fs.unlinkSync(path.join(dest,'audio',dir,f));}
  const vi=path.join(dest,'expansion/voice-index.json');if(fs.existsSync(vi))fs.unlinkSync(vi);
 }
}
fs.mkdirSync(path.join(out,'presentacion'));
fs.copyFileSync(path.join(root,'comercial/lanzamiento/site.css'),path.join(out,'presentacion/site.css'));
fs.appendFileSync(path.join(out,'presentacion/site.css'),'\n.portal .paddle-button{width:100%;margin:8px 0 0;background:#275b49}.portal #portal-pay-note{font-size:12px;margin-top:4px}.primary:disabled{opacity:.55;cursor:not-allowed}\n');
fs.cpSync(path.join(here,'gallery'),path.join(out,'presentacion'),{recursive:true});
fs.copyFileSync(path.join(here,'landing.html'),path.join(out,'index.html'));fs.copyFileSync(path.join(here,'comprar.html'),path.join(out,'comprar.html'));
for(const f of ['portal.js','paddle-checkout.js'])fs.copyFileSync(path.join(here,f),path.join(out,'presentacion',f));
for(const f of ['privacy','terms','refunds','institutions']){
 const body=fs.readFileSync(path.join(here,f+'.html'),'utf8');
 fs.writeFileSync(path.join(out,f+'.html'),'<!doctype html><html lang="en-US"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copito · '+f+'</title><link rel="stylesheet" href="/presentacion/site.css"><body><main><a href="/">← Back to Copito</a>'+body+'</main><footer><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/refunds.html">Refunds</a><a href="/credits.html">Credits</a></footer></body></html>');
}
fs.writeFileSync(path.join(out,'credits.html'),fs.readFileSync(path.join(out,'free','credits.html'),'utf8').replaceAll('href="audio/','href="/free/audio/').replace('href="index.html"','href="/"'));
cp.execFileSync(process.execPath,[path.join(root,'comercial/lanzamiento/seo.cjs'),out,'en'],{stdio:'inherit'});
console.log('English public site built: free 20/600; full 100/3000; Paddle Live only, no real sales enabled.');
