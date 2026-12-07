const fs=require('fs'),path=require('path'),root=process.argv[2];
const src=fs.readFileSync(path.join(root,'expansion','catalog90.js'),'utf8');
const data=eval(src+';EX_GAMES');
const out=[];for(const g of data)for(let i=0;i<2;i++){let l=g.levels[i],n=i+1;out.push({file:g.id+'-'+n+'.wav',text:l.prompt,stage:g.stage});if(l.audio)l.audio.forEach((a,j)=>out.push({file:g.id+'-'+n+'-s'+j+'.wav',text:a,stage:g.stage}))}
fs.writeFileSync(path.join(root,'expansion','voice-index.json'),JSON.stringify(out,null,2),'utf8');console.log(out.length)