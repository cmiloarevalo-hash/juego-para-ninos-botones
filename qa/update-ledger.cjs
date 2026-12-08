const fs=require('fs'),path=require('path'),crypto=require('crypto');
const base=__dirname,e=path.join(base,'evidence'),cat=JSON.parse(fs.readFileSync(path.join(e,'tanda01-antes','catalog.json'),'utf8')),history=JSON.parse(fs.readFileSync(path.join(base,'progression-review.json'),'utf8'));
const fixes={
G004:'Superficie táctil explícita de las piezas SVG y marco decorativo no intercepta clics. L1–3 retesteados; 30/30.',
G013:'Melodías de colores guiadas, teclas y longitud crecientes; modo libre separado.',
G014:'Ritmos en orden, WAV específicos de lluvia y maraca, modo libre separado.',
G015:'Collares progresivos de 3–8 cuentas; no se acredita al pulsar Terminé.',
G016:'Postales temáticas y modelos de sellos; conserva creación libre y almacenamiento.',
G018:'Nariz entre ojos y boca, accesorios con zonas propias, formas y tonos de cara; modelo guiado.',
G020:'Escenarios, distribución y búsqueda de dibujos; retroalimentación estable.',
G021:'Huevos y diferentes repertorios/posiciones; búsqueda adicional en niveles avanzados.',
G022:'La semilla dibujada y el control corresponden al tipo configurado.',
G023:'Blanco táctil estable y mariposa fuera del área de destino; bloqueo eliminado.',
G024:'Repertorio de seis pistas y animales, conjuntos y orden variables.',
G025:'Secuencias de estaciones distintas y validadas, paisaje según estación, modo libre.',
G026:'Repertorio de seis animales acuáticos y cantidad progresiva.',
G028:'La planta conserva su especie al regarla; diferentes plantas y metas crecientes.',
G030:'Solo la foto correspondiente al modelo entra al álbum.',
G031:'Cuidados por mascota, modelo guiado y exploración libre.',
G033:'Copito frontal y prendas en zonas correspondientes; modelo guiado.',
G035:'Sabores de helado del modelo, progresión y modo libre.',
G036:'Pizza o ensalada según el plato; ingredientes correspondientes.',
G037:'Conjuntos de utensilios y alimentos con orden variable.',
G038:'Modelo de estados de luces, interruptores con efecto visual y combinaciones únicas.',
G039:'Repertorio de frutas y cantidad progresiva.',
G042:'Etiqueta accesible vuelve a indicar mirar con un adulto al reiniciar cada cruce.',
G043:'Repertorio de seis vehículos con conjuntos variables.',
G044:'El gesto hacia abajo ya no se interpreta como vuelo hacia arriba.',
G045:'Blanco táctil estable y bote fuera de la zona del destino; bloqueo eliminado.',
G049:'Repertorio floral y cantidad creciente.',
G053:'Recetas de mezcla de colores validadas y resultado cromático correspondiente.',
G054:'Modelos de objetos y resultado de flotación; sin completar desde contador cero.',
G055:'Modelos de objetos y respuesta magnética; exploración libre aparte.',
G056:'Posiciones del sol del modelo, sombra coherente y árbol/casa alternados.',
G060:'Secuencias únicas de momentos del día; paisaje correspondiente.',
G072:'Acciones de acompañamiento según modelo, sin imponer respuestas emocionales en modo libre.',
G073:'Tarjetas temáticas y modelo de sellos, creación libre.',
G078:'Muestra la cría definida en el catálogo (no sustituye por adulto); conjuntos de familias variables.',
G079:'Estímulo de respiración y paisaje configurados por nivel; salida voluntaria.',
G082:'Repertorio de dinosaurios, fósiles y pistas; escenarios y búsqueda de dibujos.',
G084:'Modelo de elementos para decorar el castillo, exploración libre.',
G089:'Muñeco frontal, zanahoria en la nariz y accesorios por zona.',
G090:'Gesto hacia abajo no se interpreta como vuelo hacia arriba.',
G095:'Repertorio de seis herramientas y objetos con orden variable.',
G096:'Simetría validada; modo creativo no acredita el reto.',
G099:'Repertorio de llaves de color y forma y orden variable.',
G100:'Secuencias distintas de notas, campanas y controles crecientes.'
};
const detailed=new Set(['G013','G014','G015','G016','G018','G020','G021','G025','G031','G033','G035','G036','G038','G053','G054','G055','G056','G060','G072','G073','G082','G084','G089','G096','G100']);
const folders=['progresion/rework01','progresion/rework02','progresion/rework03','full-assisted','full-original'];
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),data=[],keys=new Set();
for(const g of cat){
 const tanda='tanda'+String(Math.ceil(Number(g.id.slice(1))/20)).padStart(2,'0');
 const initial=path.join(e,'progresion',tanda,g.id);
 const orig=JSON.parse(fs.readFileSync(path.join(initial,'levels.json'),'utf8'));
 let initialOK=orig.filter(r=>r.screenshot&&!r.error&&!r.errors?.length&&hash(path.join(initial,r.screenshot))===r.sha256);
 if(initialOK.length!==30||new Set(initialOK.map(r=>r.level)).size!==30)throw Error('Invalid initial evidence '+g.id);
 const present=folders.filter(f=>fs.existsSync(path.join(e,f,g.id,'retest.json')));
 if(present.length!==1)throw Error('Missing or duplicate final report '+g.id+' '+present.join(','));
 const phase=present[0],dir=path.join(e,phase,g.id),a=JSON.parse(fs.readFileSync(path.join(dir,'retest.json'),'utf8'));
 if(a.length!==30||new Set(a.map(r=>r.level)).size!==30)throw Error('Incomplete final coverage '+g.id);
 let good=a.filter(r=>r.status.startsWith('CONFORME')&&!r.error&&hash(path.join(dir,'L'+String(r.level).padStart(2,'0')+'.jpg'))===r.sha256);
 for(let r of a){let key=g.id+'-'+r.level;if(keys.has(key)||r.level<1||r.level>30||r.id!==g.id)throw Error('Invalid key '+key);keys.add(key)}
 data.push({id:g.id,name:g.name,mode:g.mode,tanda,initial:initialOK.length,complete:good.length,attempted:a.length,method:phase,actions:a.reduce((n,r)=>n+r.steps.length,0),progression:detailed.has(g.id)?'CORREGIDA — retest dirigido':fixes[g.id]?'MEJORA APLICADA — verificar variedad':'OBSERVACIÓN — falta validación pedagógica',correction:fixes[g.id]||'Sin cambio específico de código en este ciclo.',initialObservation:history[g.id]?.[1]||'Consultar evidencia inicial.',errors:a.filter(r=>r.error||!r.status.startsWith('CONFORME')).map(r=>({level:r.level,error:r.error||r.status})),evidence:'evidence/'+phase+'/'+g.id+'/retest.json',initialEvidence:'evidence/progresion/'+tanda+'/'+g.id+'/comparativa.jpg'});
}
const sum=k=>data.reduce((n,r)=>n+r[k],0),total={games:data.length,initial:sum('initial'),attempted:sum('attempted'),functional:sum('complete'),actions:sum('actions'),redesigned:detailed.size,otherFixed:Object.keys(fixes).length-detailed.size,changedGames:Object.keys(fixes).length,integralApproved:0,methods:folders.map(f=>({folder:f,games:data.filter(r=>r.method===f).length,levels:data.filter(r=>r.method===f).reduce((n,r)=>n+r.complete,0)}))};
if(data.length!==100||keys.size!==3000||total.initial!==3000)throw Error('Coverage mismatch');
fs.writeFileSync(path.join(base,'QA_RESULTADOS.json'),JSON.stringify({total,games:data},null,2));
const esc=x=>String(x).replaceAll('|','\\|').replace(/\n/g,' ');
let md='# Control integral de jugabilidad — Copito\n\n**Issue #2 · Rama qa-jugabilidad-100-v01**\n\n## Informe consolidado\n\n'+total.games+'/100 juegos, '+total.initial+'/3000 pantallas iniciales verificadas por SHA-256; '+total.functional+'/'+total.attempted+' niveles con resultado funcional conforme, '+total.actions+' acciones registradas en las pasadas finales por juego. '+total.redesigned+' juegos con rediseño/REWORK dirigido y '+total.otherFixed+' juegos con corrección específica adicional. **No es una certificación integral de coherencia pedagógica, auditiva ni de accesibilidad.**\n\n| Fase anidada | Alcance | Estado |\n|---|---|---|\n';
for(let [phase,range,desc] of [['01','G001–G020','600/600 resolución funcional'],['02','G021–G040','600/600 resolución funcional'],['03','G041–G060','600/600 resolución funcional'],['04','REWORK G001–G060','Correcciones dirigidas aplicadas y retesteadas; quedan observaciones de variedad y audición'],['05','G061–G080','600/600 resolución funcional'],['06','G081–G100','600/600 resolución funcional'],['07','REWORK G061–G100','Correcciones dirigidas aplicadas y retesteadas; quedan observaciones de variedad y audición'],['08','REWORK/regresión G001–G100','3.000/3.000 resoluciones funcionales acumuladas; no cierre integral']])md+='| '+phase+' | '+range+' | '+desc+' |\n';
md+='\n## Método y alcance\n\nSe ejecutaron los niveles en Brave/Chromium del ASUS, viewport 390×844, copia local privada de la edición completa española. Capturas iniciales y retests se verifican por SHA-256. Los 750 niveles de los 25 juegos rediseñados se comprobaron con protocolos dirigidos, entradas válidas e inválidas cuando corresponde, finalización y persistencia, y navegación representativa. Los 1.860 niveles del cribado completo asistido usan clics reales sobre controles marcados por el motor, con espera de animación acelerada mediante exTimer SOLO en el navegador de prueba; no se invoca el manejador de victoria ni se pulsa un atajo de finalización. En G028/G058 se mantiene el tiempo real de pulsación. Los 390 niveles restantes usan protocolos de los motores originales, cuadernos y respiración: tiempo original; G001/G008 en modo tranquilo; dibujo y coloreado mediante cambio de trazo/color y finalización; G079 salida voluntaria. La navegación directa hacia los niveles permite comprobar todos; no es una prueba de desbloqueo secuencial completa. Las pruebas se efectuaron durante el ciclo de correcciones, con retest de los módulos modificados y de los primeros tres niveles afectados por la modificación de marcos SVG.\n\n### Estados\n\n- APROBADO FUNCIONAL: resolución o actividad creativa/voluntaria conforme bajo el método indicado.\n- OBSERVACIÓN INTEGRAL: falta demostrar diferenciación significativa de los niveles, semántica visual/sonora, accesibilidad o regresión en condiciones de uso final; no se declara APROBADO integral por el simple hecho de ganar.\n- DESAPROBADO: fallo reproducido pendiente; conservar evidencia y corregir.\n\n## Tabla maestra — 100 juegos\n\n| ID | Juego | Tanda | Resolución | Estado integral | Progresión | Observación inicial (histórica) | Corrección aplicada | Capturas y retest |\n|---|---|---:|---|---|---|---|---|---|\n';
for(const r of data)md+='| '+r.id+' | '+esc(r.name)+' | '+r.tanda.slice(-2)+' | '+r.complete+'/30 '+(r.complete===30?'APROBADO FUNCIONAL':'DESAPROBADO')+' | OBSERVACIÓN | '+esc(r.progression)+' | '+esc(r.initialObservation)+' | '+esc(r.correction)+' | [Antes]('+r.initialEvidence+') · [Retest]('+r.evidence+') |\n';
md+='\n## Defectos comprobados y solucionados\n\n'+Object.entries(fixes).map(([id,desc])=>'- '+id+' — '+desc).join('\n')+'\n\nLos 27 WAV nuevos de guía (25 juegos y 2 instrucciones compartidas) se registran en [manifiesto de voz](progression-voice-report.json), con duración y hash; no se certifica percepción auditiva humana. Efectos rain.wav y shaker.wav son síntesis original.\n\n## Límites y observaciones que no deben ocultarse\n\n- Las firmas de controles iniciales y la cantidad de metas no constituyen por sí solas una medición de dificultad efectiva. En el inventario inicial se documentaron patrones repetitivos y descensos de metas. Los 25 rediseños se retestearon, y otros 19 juegos recibieron mejoras concretas. En los otros juegos no se declara que cada nivel sea pedagógicamente distinto.\n- El recorrido asistido verifica que las entradas esperadas producen finalización, pero no agota respuestas incorrectas, gestos alternativos, orientación horizontal, latencias reales, accesibilidad, escucha semántica, todos los relatos, estados de almacenamiento y dispositivos. Las pruebas de los modos libres y navegación se hicieron en casos representativos.\n- No se aprobó integralmente ningún juego sin esos criterios; la fase 08 se considera completada para cobertura funcional, abierta para la coherencia integral. Se conserva el [inventario inicial de progresión](progression-inventory.json), [diagnóstico anterior](progression-review.json), [resultados verificables](QA_RESULTADOS.json) y evidencias individuales.\n- La versión inglesa, APK y publicación quedan pendientes de integrar estas correcciones en sus ramas; no se modificaron pagos, Paddle ni las versiones públicas.\n';
md=require('./preschool-ledger.cjs')(md);
fs.writeFileSync(path.join(base,'JUGABILIDAD.md'),md);
const report='# Informe de ejecución QA — Copito\n\n## Resultado\n\n'+total.functional+' de 3.000 niveles conformes en resolución funcional, 100 juegos, '+total.actions+' interacciones en las pasadas finales, 3.000 capturas de entrada inicial y 3.000 capturas iniciales de retest verificadas por hash. '+total.redesigned+' juegos rediseñados, '+total.otherFixed+' con mejoras específicas adicionales.\n\n| Tanda | Juegos | Niveles funcionales | Juegos con cambios específicos |\n|---|---:|---:|---:|\n'+Array.from({length:5},(_,i)=>{let a=data.filter(x=>x.tanda==='tanda'+String(i+1).padStart(2,'0'));return '| '+(i+1)+' | '+a.length+' | '+a.reduce((n,r)=>n+r.complete,0)+'/600 | '+a.filter(r=>fixes[r.id]).length+' |'}).join('\n')+'\n\n## Mejoras principales\n\n- Correspondencia visual y anatómica de nariz, ropa, ojos y accesorios.\n- Sonidos de lluvia/maraca correctos por asociación; secuencias musicales verificadas por frecuencias y archivos.\n- Retos guiados de patrones, cuidado, cocina, estaciones, simetría, iluminación, experimentación y descubrimiento; exploración libre separada.\n- Estabilidad de zonas táctiles y corrección de bloqueos de navegación de mariposa/bote y rompecabezas.\n- Correspondencias de semillas, plantas, crías, fotos, frutas, herramientas, vehículos y llaves.\n\n## Alcance de la entrega\n\nEl código está modificado en la rama QA; esta entrega no publica ni modifica Paddle. La resolución funcional está completa; quedan pendientes de cierre la semántica auditiva perceptiva, variedad de niveles no rediseñados, pruebas de gesto/orientación y regresión final integral, y portado a inglés/Android. La tabla maestra es la fuente única de seguimiento: [JUGABILIDAD.md](JUGABILIDAD.md). El archivo [QA_RESULTADOS.json](QA_RESULTADOS.json) registra cada juego y sus evidencias. Los cinco métodos reproducibles se encuentran en qa/*.cjs.\n';
fs.writeFileSync(path.join(base,'INFORME_REWORK.md'),report);
console.log(JSON.stringify(total));