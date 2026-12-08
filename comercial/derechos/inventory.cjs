
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const v=path.resolve(process.argv[2]);let entries=[];
function walk(dir){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  let p=path.join(dir,f.name),rel=path.relative(v,p).split(path.sep).join('/');
  if(f.isDirectory()){if(!['evidence','tests'].includes(f.name))walk(p);continue}
  let ext=path.extname(f.name),cat;
  if(rel.startsWith('audio/')&&ext==='.wav')cat=rel.startsWith('audio/effects/')?'effect':'legacy-narration-replaced';
  else if(['.js','.css','.html','.webmanifest','.json','.png'].includes(ext))cat='project-source-or-icon';
  else continue;
  let b=fs.readFileSync(p);entries.push({file:rel,bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex'),category:cat});
 }
}
walk(v);entries.sort((a,b)=>a.file.localeCompare(b.file));if(entries.filter(x=>x.category==='legacy-narration-replaced').length!==565||entries.filter(x=>x.category==='effect').length!==14)throw Error('Inventory count mismatch');
fs.writeFileSync(process.argv[3],JSON.stringify(entries,null,1));console.log(JSON.stringify({total:entries.length,voices:565,effects:14,other:entries.length-579}));
