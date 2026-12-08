const fs=require('fs'),path=require('path');const base=__dirname,e=path.join(base,'evidence');
const catalogue=JSON.parse(fs.readFileSync(path.join(e,'tanda01-antes','catalog.json'),'utf8'));
if(catalogue.length!==100||new Set(catalogue.map(x=>x.id)).size!==100)throw Error('Inventario inválido');
const order=['tanda01-antes','tanda01-despues','tanda01-retest','tanda01-retest-base','tanda01-variantes','tanda01-fill-retest','tanda01-base-variantes'];
const runs=order.flatMap(d=>fs.existsSync(path.join(e,d,'run.json'))?JSON.parse(fs.readFileSync(path.join(e,d,'run.json'),'utf8')).map(x=>({...x,evidence:d})):[]);
const esc=s=>String(s||'—').replaceAll('|','\\|').replace(/\n/g,' ');
const notes={
 G001:'Recogida por toque en modo tranquilo; falta recorrido completo y canasta en modo normal.',
 G002:'Explosión de globo y aumento de contador.',
 G003:'Oveja encontrada; escondite vacío no suma cuando está disponible.',
 G004:'Selección, destino erróneo, reselección y colocación correcta; el primer ensayo usaba modo tranquilo, que coloca automáticamente.',
 G005:'Primera estrella de ruta; falta recorrido completo.',
 G006:'Riego de planta y avance.',
 G007:'Regalo y destinatario; destino erróneo no suma.',
 G008:'Pareja correspondiente; falta secuencia completa y prueba de pareja incorrecta.',
 G009:'Clasificación correcta; destino erróneo no suma.',
 G010:'Bloque y posición correspondiente; destino erróneo no suma.',
 G011:'Trazo real sobre lienzo y finalización.',
 G012:'Selección de color distinto al existente, región SVG y finalización. La persistencia de dibujos produjo un falso fallo del ensayo; no requiere cambio de juego.',
 G013:'Cada tecla reproduce su frecuencia prevista; finalización.',
 G014:'Tambor correcto; lluvia y maraca reproducían tonos de 370/520 Hz. Se asignaron WAV específicos por símbolo; retest L1,2,11,21,30 con evento playing.',
 G015:'Cuenta incorrecta no suma, secuencia completa y celebración. Espera de 850 ms respetada en retest.',
 G016:'Sellos seleccionados responden, composición finaliza; falta precisión de colocación libre y persistencia.',
 G017:'Reproducción de archivo de escena y avance de narración; falta revisar relatos completos.',
 G018:'Nariz se dibujaba a y=35 (cabeza). Corregida a x=160,y=109; sombrero y adornos tienen posición propia. Capturas antes/después; retest L1,2,11,21,30.',
 G019:'Siete iconos asociados a WAV de animal y reproducción playing; selección errónea no suma y correcta suma. Primer ensayo registraba currentSrc anterior, retest usa src real. Falta audición semántica.',
 G020:'Nube tocada descubre elemento y suma; falta gesto de barrido y completar tablero.'
};
const fixes={G014:'Sí — efectos rain.wav / shaker.wav y asociación por pictograma. Retest técnico conforme; falta escucha perceptiva.',G018:'Sí — zona anatómica independiente, sombrero centrado y adornos laterales. Retest visual conforme.'};
const state={};
for(const g of catalogue){
 let rows=runs.filter(r=>r.id===g.id),last=new Map();for(const r of rows)last.set(r.level,r);
 let latest=[...last.values()].sort((a,b)=>a.level-b.level),bad=latest.some(r=>r.status==='DESAPROBADO'),err=latest.some(r=>r.errors?.length);
 state[g.id]={g,rows,latest,status:!latest.length?'PENDIENTE':bad?'DESAPROBADO':err?'OBSERVACIÓN':'OBSERVACIÓN',fix:fixes[g.id]||'—',notes:notes[g.id]||'Sin prueba de jugabilidad.'};
}
let tested=Object.values(state).filter(x=>x.latest.length).length,fail=Object.values(state).filter(x=>x.status==='DESAPROBADO').length,actions=runs.reduce((n,x)=>n+x.steps.length,0);
let md='# Control integral de jugabilidad — Copito\n\n**Issue #2 · Rama qa-jugabilidad-100-v01 · 08-12-2026**\n\nBaseline español 274ea055e8178c6eaae042ebe4cbe040de0becd5; inglés daeef46cb31ea7eb45b403ee342b73ab5733c216 (pendiente portar correcciones comunes). Revisión sobre copia local de la edición completa comercial revisada, ejecutada en Brave/Chromium real del ASUS, viewport móvil 390×844; entradas mediante puntero del navegador, sin invocar directamente manejadores de juego. Se usa navegación directa a nivel para probar variantes, no se concede victoria artificial.\n\n';
md+='## Ciclo anidado\n\n| Fase | Alcance | Estado |\n|---|---|---|\n';
for(const [label,range,status] of [['01','G001–G020','EN CURSO — primera pasada y retests; faltan comprobaciones completas'],['02','G021–G040','PENDIENTE'],['03','G041–G060','PENDIENTE'],['04','REWORK G001–G060','PENDIENTE'],['05','G061–G080','PENDIENTE'],['06','G081–G100','PENDIENTE'],['07','REWORK G061–G100','PENDIENTE'],['08','REWORK/regresión G001–G100','PENDIENTE']])md+='| '+label+' | '+range+' | '+status+' |\n';
md+='\n## Estado consolidado\n\n'+tested+'/100 juegos con acciones reales registradas; '+fail+' con comprobaciones negativas vigentes; 0 aprobaciones integrales; '+Object.keys(fixes).length+' defectos corregidos con retest técnico; '+actions+' acciones de puntero registradas (incluye repeticiones, no equivale a juegos completos).\n\n**Criterio:** APROBADO exige comprobación de mecánica, entradas válidas e inválidas cuando apliquen, resultado visual/sonoro correcto, finalización, navegación y variantes representativas. DESAPROBADO exige fallo reproducido y pendiente. OBSERVACIÓN incluye prueba parcial, corrección retesteada sin revisión integral, o duda del método. PENDIENTE = aún sin interacción. Probar niveles 1,2,11,21,30, ampliando a variantes que cambien la interacción. No confundir evento playing ni mapeo WAV con escucha perceptiva; las voces y efectos deben revisarse también por significado.\n\n';
md+='| ID | Juego | Tanda | Estado | Niveles con acciones | Observación / hallazgo | Corrección | Evidencia más reciente |\n|---|---|---:|---|---|---|---|---|\n';
for(const x of Object.values(state)){let {g,latest,status,notes,fix}=x;let ns=latest.map(r=>r.level).join(', '),d=[...new Set(latest.map(r=>r.evidence))];md+='| '+g.id+' | '+esc(g.name)+' | '+Math.ceil(Number(g.id.slice(1))/20)+' | '+status+' | '+(ns||'—')+' | '+esc(notes)+' | '+esc(fix)+' | '+(d.map(y=>'['+y+'](evidence/'+y+'/run.json)').join(', ')||'—')+' |\n'}
md+='\n## Defectos confirmados y retest\n\n- G018: [antes](evidence/tanda01-antes/G018-L2-nariz.png) y [después](evidence/tanda01-retest/G018-L2-nariz.png). Posición de nariz verificada en captura real y coordenadas SVG; variantes de nivel par conservan posición.\n- G014: lluvia y maraca ahora tienen efectos acústicos originales sintetizados, sin muestras externas. Reproducción verificada por evento playing; timbre perceptivo todavía pendiente.\n- Diagnóstico de las primeras pasadas: las pruebas iniciales de destinos se hicieron en modo tranquilo (colocación automática); en modo normal algunos juegos deseleccionan tras error y requieren volver a seleccionar. El método de observación de audio currentSrc podía registrar el archivo anterior; corregido a src y evento playing. En G012 el color persistido podía ser igual al seleccionado, corregido escogiendo uno distinto. Las primeras evidencias se conservan, pero no son defectos vigentes por sí mismas.\n\n## Continuidad\n\nNo desplegar la rama QA ni mezclarla con Paddle o traducciones. Portar cambios comunes al inglés cuando se cierre el rework pertinente. Mantener esta tabla como registro único, actualizar con resultados y evidencias de cada fase. El runner reproducible es browser-check.cjs; requiere Node con WebSocket y navegador CDP local. Generación de efectos: synthesize-effects.py.\n';
fs.writeFileSync(path.join(base,'JUGABILIDAD.md'),md);
console.log(JSON.stringify({games:catalogue.length,tested,fail,actions,runs:runs.length}));
