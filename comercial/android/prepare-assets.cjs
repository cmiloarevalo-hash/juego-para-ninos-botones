const fs=require('fs'),path=require('path');
const [source,dest]=process.argv.slice(2);
if(!source||!dest||!fs.existsSync(path.join(source,'credits.html')))throw Error('Use reviewed edition');
fs.mkdirSync(dest,{recursive:true});
const exclude=new Set(['sw.js','offline.js','offline-pack.json','install.html','manifest.webmanifest']);
for(const f of fs.readdirSync(source))if(!exclude.has(f))fs.cpSync(path.join(source,f),path.join(dest,f),{recursive:true});
function edit(f,fn){const p=path.join(dest,f),s=fs.readFileSync(p,'utf8');fs.writeFileSync(p,fn(s))}
edit('index.html',s=>s.replace(/<script src="offline.js"><\/script>/g,'').replace(/<link rel="manifest"[^>]+>/g,''));
edit('expansion/commercial-ui.js',s=>{
 s=s.replace(/let privacy=el\('a','Privacidad del piloto'\);privacy.href='\/privacidad.html';let home=el\('a','Información para padres'\);home.href='\/';(?:let offline=el\('a','Instalar o descargar juegos sin conexión'\);offline.href='install.html';)?/,'');
 const old="let trial=el('button','Abrir prueba de pago para adultos');trial.onclick=()=>location.href='/adult.html';";
 if(!s.includes(old))throw Error('Missing parent panel marker');
 return s.replace(old,"let trial=el('button',COMMERCIAL_FULL?'Administrar licencia':'Comprar o recuperar Copito Completo');trial.onclick=()=>window.CopitoNative.openCommercial();").replace("el('p','La edición completa requiere un sistema de licencias verificado. Esta pantalla no desbloquea juegos.');","el('p','La compra se asocia a la cuenta Google del adulto. Los juegos descargados funcionan sin conexión. Piloto: no hay cobros reales.');")
});
edit('expansion/paint.js',s=>{const m='async function artExport(canvas,name){';if(!s.includes(m))throw Error('Missing export hook');return s.replace(m,m+" if(window.CopitoNative){window.CopitoNative.exportPng(canvas.toDataURL('image/png'),name);return;}")});
console.log(JSON.stringify({source,dest}));