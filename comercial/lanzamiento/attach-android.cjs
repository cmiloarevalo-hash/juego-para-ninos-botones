const fs=require('fs'),path=require('path'),crypto=require('crypto');
const out=path.resolve(process.argv[2]),apk=path.resolve(process.argv[3]),name='Copito_v0.9.1_comercial_piloto.apk';
const bytes=fs.readFileSync(apk),sha=crypto.createHash('sha256').update(bytes).digest('hex');
if(bytes.length!==16234688||sha!=='5786d94ae21110cc9fdf5ad47450dc87f288efba089a463cd06bb24fa01c801c')throw Error('APK hash mismatch');
let p=path.join(out,'index.html'),html=fs.readFileSync(p,'utf8');
if(!html.includes('<!-- ANDROID_RELEASE -->'))throw Error('Use fresh packaged landing');
fs.mkdirSync(path.join(out,'descargas'),{recursive:true});fs.writeFileSync(path.join(out,'descargas',name),bytes);
html=html.replace('<!-- ANDROID_RELEASE -->','<section><h2>Copito para Android</h2><p>APK piloto v0.9.1, Android 6.0 o superior, firma de evaluación. No publicada en Google Play.</p><a href="#acceso">Iniciar sesión y descargar APK</a><p class="muted">SHA-256: <span style="overflow-wrap:anywhere">'+sha+'</span></p></section>');
fs.writeFileSync(p,html);console.log(JSON.stringify({name,bytes:bytes.length,sha256:sha}));