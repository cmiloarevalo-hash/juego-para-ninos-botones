const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const root=path.resolve(__dirname,'../..'),overlay=path.join(__dirname,'overlay');
const out=path.resolve(process.argv[2]||path.join(process.env.TEMP||'/tmp','copito-english-preview'));
if(fs.existsSync(out))throw Error('Choose a new output directory');
cp.execFileSync(process.execPath,[path.join(root,'comercial/build.cjs'),out,'full'],{stdio:'inherit'});
fs.cpSync(overlay,out,{recursive:true,force:true});
fs.copyFileSync(path.join(root,'comercial/derechos/CREDITS.md'),path.join(out,'audio/effects/CREDITS.md'));
for(const f of ['expansion/build080.cjs','expansion/build-audio-index.cjs','expansion/build-catalog-doc.cjs','expansion/build-catalog070.cjs','expansion/catalog90.json','expansion/content080.json']){const p=path.join(out,f);if(fs.existsSync(p))fs.unlinkSync(p)}
const report=JSON.parse(fs.readFileSync(path.join(__dirname,'audio-report.json'),'utf8'));if(report.length!==565)throw Error('Incomplete English audio');
for(const r of report){if(crypto.createHash('sha256').update(fs.readFileSync(path.join(out,'audio',r.file))).digest('hex')!==r.sha256)throw Error('Audio mismatch '+r.file)}
console.log(JSON.stringify({preview:out,games:100,activities:3000,voices:565,language:'en-US',payments:false}));
