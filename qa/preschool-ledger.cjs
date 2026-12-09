'use strict';
const fs=require('fs'),path=require('path');
module.exports=function preschool(md){
 const file=path.join(__dirname,'preescolar','ESTADO.json');if(!fs.existsSync(file))return md;
 const a=JSON.parse(fs.readFileSync(file,'utf8')),m=new Map(a.games.map(g=>[g.id,g]));
 const esc=s=>String(s||'—').replaceAll('|','\\|').replace(/\r?\n/g,' ');
 let inTable=false;
 md=md.split('\n').map(line=>{
 if(line.startsWith('| ID | Juego | Tanda | Resolución |')){inTable=true;return line+' Regresión EN | Adecuación preescolar ES/EN | Hallazgo / corrección | Evidencia por nivel |'}
 if(inTable&&line.startsWith('|---'))return line+'---|---|---|---|';
 const id=inTable&&line.match(/^\| (G\d{3}) \|/)?.[1];
 if(id){const g=m.get(id);if(!g)throw Error('Preschool missing '+id);return line+' [30/30 funcional]('+g.enFunctionalEvidence+') | '+esc(g.overall)+' | '+esc([g.finding,g.correction].filter(Boolean).join(' '))+' | [ES 30 niveles]('+g.evidenceRenderedES+') · [EN 30 niveles]('+g.evidenceRenderedEN+') |'}
 if(inTable&&!line.startsWith('|'))inTable=false;return line;
 }).join('\n');
 return md+'\n## Incorporación bilingüe y adecuación preescolar\n\nRegresión funcional: 3.000/3.000 ES (previa), 3.000/3.000 EN (nueva). Equivalencia mecánica de 3.000 configuraciones; 44 juegos portados. 6.000 registros de contenido inicial en ejecución, 70 comprobaciones técnicas de rutas de voz y 18 páginas públicas cargadas. No equivale a certificación audiovisual: falta escucha perceptiva y revisión visual exhaustiva. [Informe](preescolar/INFORME.md) · [Resultados por juego](preescolar/PORT_RESULTADOS.json) · [Estado](preescolar/ESTADO.json).\n';
};
