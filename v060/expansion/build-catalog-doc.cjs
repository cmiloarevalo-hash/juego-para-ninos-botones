const fs=require('fs'),path=require('path'),root=process.argv[2];
const src=fs.readFileSync(path.join(root,'expansion','catalog90.js'),'utf8');
const {games,stages}=eval(src+';({games:EX_GAMES,stages:EX_STAGES})');
const md=['# Catálogo de ampliación — 90 minijuegos, 180 actividades','','**Versión 0.6.0.** El catálogo ejecutable se encuentra en `expansion/catalog90.js`. Las 90 incorporaciones están distribuidas en nueve etapas temáticas de diez juegos. No sustituyen los 10 juegos originales. Cada juego tiene dos actividades accesibles; no hay penalizaciones por equivocarse.',''];
for(let i=0;i<stages.length;i++){
 let st=stages[i];md.push('## Etapa '+(i+1)+' — '+st[0]+' '+st[1],'','Paleta de colección: '+st[2]+' (fondo) y '+st[3]+' (acento).','');
 for(let g of games.filter(g=>g.stage===i)){
 md.push('### '+g.id+' — '+g.icon+' '+g.name,'','**Interacción:** '+g.mode+' · **Escenario:** '+g.theme+' · **Familia sonora:** '+g.sound,'');
 for(let j=0;j<2;j++){let l=g.levels[j];md.push('- **Actividad '+(j+1)+' — '+l.title+':** '+l.prompt)}
 md.push('');
 }
}
md.push('## Implementación y límites','','Los títulos comparten 50 familias de interacción y componentes de interfaz. Los fondos y paletas se adaptan por tema; los objetos usan pictogramas/emoji del dispositivo y arte SVG/canvas original en los cuadernos. No son 90 motores ni 90 colecciones de ilustraciones hechas a medida. Los sonidos son tonos generados por Web Audio y narración sintetizada en español. La intención es validar variedad, interacción y facilidad antes de ampliar cada juego a 30 niveles.','');
fs.writeFileSync(path.join(root,'CATALOGO_90.md'),md.join('\n'),'utf8');
fs.writeFileSync(path.join(root,'expansion','catalog90.json'),JSON.stringify({version:'0.6.0',stages,games},null,2),'utf8');