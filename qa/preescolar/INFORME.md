# QA #2 — Adecuación preescolar ES/EN
Fecha: 08-12-2026. Requisito del titular: evaluar contenido, dobles sentidos y contexto por juego y nivel, en ambos idiomas y web. No publicar ni activar pagos.

## Resultado documentado
- 100 juegos × 30 niveles: 3.000 registros ES extraídos de las evidencias iniciales conservadas (JSON, texto/etiquetas/símbolos disponibles, archivo de captura y SHA-256 registrado). Es cribado documental, no nueva observación de los JPEG ni revisión audiovisual del runtime corregido.
- 3.000 registros EN derivados del catálogo base, las 90 plantillas de expansión y sus reglas de variantes; se incluyen guías específicas identificadas en el manifiesto. No son capturas ejecutadas; exContextVariant y los cambios de escena deben contrastarse en el navegador. El símbolo de una plantilla no significa que aparezca en todos los niveles.
- 1.417 entradas de traducción, 565 guiones del manifiesto inglés y 27 guías QA españolas examinados en fase textual. No se escucharon los WAV.
- 11 etiquetas/títulos aclarados en código: 3 ES y 8 EN. 39 grabaciones EN identificadas para reformulación y regrabación conjunta; los WAV y su manifiesto vigente no se alteraron. No se detectó lenguaje sexual explícito en las cadenas examinadas; esto no certifica ausencia en todas las escenas o audios.
- 12 plantillas web comerciales (6 por idioma), generador SEO y lógica de acceso adulto revisados documentalmente. Se añadió una explicación explícita para padres y cuidadores en ambas páginas de compra y en el generador SEO; los cambios están en ramas comerciales, no desplegados. No se revisaron páginas renderizadas ni se certifica cumplimiento legal o de privacidad.

## Evidencia y cambios
| Elemento | Estado | Evidencia |
|---|---|---|
| ES G001–G100, niveles 1–30 | Cribado documental | [Registros ES por decenas](./) |
| EN G001–G100, niveles 1–30 | Cribado de fuente | [CSV EN](EN-niveles-estaticos.csv) |
| Tabla de los 100 juegos | OBSERVACIÓN audiovisual | [Tabla maestra](../JUGABILIDAD.md), [estado](ESTADO.json) |
| Narración inglesa | 39 regrabaciones pendientes | [Cola exacta por archivo](REGRABACION_EN.json) |
| ES G035, G059, G078 | Código modificado | Helado de dos sabores; Soplar burbujas; Cría de animal |
| EN G011, G013, G035, G059, G078, G090, G097 | Código y diccionario modificados | Blank page; Colorful Melodies; Two-scoop ice cream; Blow bubbles; Baby animal; Animal parents and babies; Colorful Kite; Ball maze |
| Web compra ES/EN | Código modificado | Información exclusiva para responsables adultos, juego gratuito sin compra o cuenta infantil |

## Evaluación contextual
El término adulto en una instrucción de cruce seguro o supervisión es protector, no impropio. Crías de animales, pelotas deportivas, frutas (incluido el durazno), higiene, ropa, abrazos simbólicos y afecto familiar son adecuados cuando su escena y narración lo confirman. No eliminar vocabulario inocuo por coincidencia léxica. La traducción Breeding para Cría no corresponde a una etiqueta de animal bebé; Two-ball ice cream es una traducción literal evitable; Bang bang se refiere a un tambor, y se propone Drum beat en el guion. Expresiones imprecisas sobre frotar, tocar o querer a alguien se reformulan indicando el objeto ilustrado y la finalidad del juego. No se ha alterado el mensaje cristiano Jesús me ama.

## Criterio de cierre por nivel
Registrar ES y EN por separado, versión/commit, captura inicial y escenas posteriores, texto visible (incluidos nombres y accesibilidad), combinaciones variables de símbolos/palabras, premio, ayuda, error, narración realmente reproducida y correspondencia sonido/imagen. Verificar ausencia de contenido sexual o insinuante, violencia gráfica, insultos, sustancias, apuestas, mensajes que promuevan secretos con adultos, contacto físico impuesto o solicitud de datos del menor. No confundir términos neutros con contenido adulto. Revisar además comprensión preescolar, extensión de instrucciones, ausencia de presión y supervisión en acciones de seguridad. Las páginas de compra y configuración de adulto no son actividades infantiles; no presentar enlaces de compra como objetivos del juego.
Estados: APROBADO solamente tras verificación del nivel final audiovisual en su idioma; OBSERVACIÓN para revisión parcial; DESAPROBADO para hallazgo reproducido pendiente; CORREGIDO sujeto a retest.

## Bloqueos y trabajo pendiente
El MCP del ASUS devolvió Tunnel-client did not poll; Desktop Commander mostró dispositivos desconectados; el MCP Lenovo no había visto su cliente en 300 segundos. No se pudo ejecutar ni escuchar la versión actual. El acceso web externo también falló; la revisión de sitio se hizo en las fuentes GitHub. Se trabajó con archivos reales del repositorio, sin fingir pruebas nuevas en el computador.
Reabrir la conexión del ASUS, sincronizar commits de QA y EN, portar las mejoras comunes aún pendientes, aplicar las 39 reformulaciones al texto y generar los WAV con la voz inglesa ya aprobada; actualizar hashes y verificar offline. Revisar de nuevo las dos versiones en navegador, escenas completas, controles de adulto y páginas efectivamente publicadas. No cerrar QA #2 ni emitir una certificación de adecuación integral. Se conserva la evaluación funcional anterior, independiente de esta auditoría.

## Reanudación con ASUS conectado — 08-12-2026

Se recuperó MCP-CAD, se sincronizaron las tres ramas y se regeneraron las 39 narraciones inglesas con el modelo original Piper LJ Speech (hash y configuración comprobados). Se cambiaron las instrucciones de estaciones y acompañamiento para describir los controles reales y el respeto de límites personales. Textos, manifiesto, hashes y WAV sincronizados en commit e3186f8. Se construyó una edición local inglesa de 100 juegos; 565 hashes de audio verificados. Las 39 grabaciones fueron decodificadas en Brave, con señal no silenciosa e inicio de reproducción. En 13 rutas reales (6 guías y 7 escenas de relatos), se verificaron controles de escucha, archivo seleccionado, coincidencia textual y capturas revisadas. [Evidencia de audio](../evidence/preescolar/en-voice/audio-browser.json) · [Rutas](../evidence/preescolar/en-voice/game-routes.json) · [Comparativa](../evidence/preescolar/en-voice/comparativa-voz.jpg). Los otros 26 WAV no tienen todavía prueba de ruta específica (algunas consignas de catálogo son sustituidas por guías del motor); no se afirma escucha perceptiva humana. En G078 se observa que la versión inglesa aún muestra iconos de animales adultos en la fila de crías: falta portar el REWORK español. Se mantienen OBSERVACIÓN integral por nivel y la revisión audiovisual pendiente de ambas versiones finales. No se desplegó ninguna modificación comercial.
