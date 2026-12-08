const fs=require('fs'),path=require('path'),crypto=require('crypto');
const out=path.resolve(process.argv[2]),apk=path.resolve(process.argv[3]),name='Copito_Gratis_v0.8.4_piloto.apk';
const bytes=fs.readFileSync(apk),sha=crypto.createHash('sha256').update(bytes).digest('hex');
let p=path.join(out,'index.html'),html=fs.readFileSync(p,'utf8');
if(!html.includes('<!-- ANDROID_RELEASE -->'))throw Error('Use fresh packaged landing');
fs.mkdirSync(path.join(out,'descargas'),{recursive:true});fs.writeFileSync(path.join(out,'descargas',name),bytes);
html=html.replace('<!-- ANDROID_RELEASE -->','<section><h2>Android: instalador de evaluación</h2><p>Copito Gratis v0.8.4 piloto, '+(bytes.length/1e6).toFixed(1)+' MB, 20 juegos, 600 actividades. Incluye archivos para jugar sin conexión. Android 6.0 o superior (API 23), prueba en Android 15 emulado. Firma de desarrollo, no publicado en Google Play. La instalación fuera de tienda puede requerir autorización del dispositivo. Solo para evaluación.</p><a class="primary" href="/descargas/'+name+'" download>Descargar APK de prueba</a><p class="muted">SHA-256: <span style="overflow-wrap:anywhere">'+sha+'</span></p></section>');
fs.writeFileSync(p,html);console.log(JSON.stringify({name,bytes:bytes.length,sha256:sha}));