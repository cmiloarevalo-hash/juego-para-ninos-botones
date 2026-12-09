'use strict';
const fs=require('fs'),path=require('path');
module.exports=function preschool(md){
 const file=path.join(__dirname,'preescolar','ESTADO.json');if(!fs.existsSync(file))return md;
 const a=JSON.parse(fs.readFileSync(file,'utf8')),m=new Map(a.games.map(g=>[g.id,g]));
 const esc=s=>String(s||'—').replaceAll('|','\\|').replace(/\r?\n/g,' ');
 let inTable=false;
 md=md.split('\n').map(line=>{
  if(line.startsWith('| ID | Juego | Tanda | Resolución |')){inTable=true;return line+' Preescolar ES / EN | Hallazgo / corrección | Evidencia por nivel |'}
  if(inTable&&line.startsWith('|---'))return line+'---|---|---|';
  const id=inTable&&line.match(/^\| (G\d{3}) \|/)?.[1];
  if(id){const g=m.get(id);if(!g)throw Error('Preschool missing '+id);return line+' '+esc(g.overall)+' | '+esc([g.finding,g.correction,g.voice.length?'Guías EN regrabadas, validación final pendiente: '+g.voice.length+' guiones asociados.':''].filter(Boolean).join(' '))+' | [ES 30 niveles]('+g.evidenceES+') · [EN 30 niveles]('+g.evidenceEN+') |'}
  if(inTable&&!line.startsWith('|'))inTable=false;return line;
 }).join('\n');
 return md+'\n## Adecuación preescolar (ES/EN) — revisión adicional\n\n'+a.counts.es_initial_level_records+' registros ES de evidencias iniciales y '+a.counts.en_static_level_records+' registros EN de fuente estática. No equivalen a 6.000 pruebas audiovisuales. '+a.counts.english_voice_items_regenerated+' guiones EN regrabados y sincronizados; '+a.counts.english_voice_game_route_pass+' rutas comprobadas en navegador. Escucha perceptiva y revisión final pendientes. Criterios y alcance: [informe](preescolar/INFORME.md); [estado por juego](preescolar/ESTADO.json); [regrabación](preescolar/REGRABACION_EN.json). Mantener OBSERVACIÓN hasta revisión visual y auditiva final por nivel en ambas versiones.\n';
};
