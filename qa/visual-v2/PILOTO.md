# Copito Visual V2 — piloto implementado 0.9.3 QA

Estado: **IMPLEMENTADO Y PROBADO en navegador móvil, pendiente de revisión física del titular**. Autorización: titular solicita pasar de las referencias a modificar código APK. Issue #2 abierto. Referencia congelada: [propuesta 6fa4888](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/6fa4888c3b5313aa96eb55d554cf2e44c7c9d87f/qa/visual-v2/README.md). Base ES 04869a78; EN 267e540c. Implementación en ramas privadas de trabajo visual-v2-piloto-es y visual-v2-piloto-en; EN fdb5bb9599376eae35b8b35a5ea55cb6d20e3648.

## Arte y código

- [SPR-01 — lámina de objetos individuales](https://drive.google.com/file/d/1_oPRrPyYy9u6_IUm4AGrjMGwyAouT5NF/view?usp=drivesdk), generada específicamente para Copito. [Manifiesto de 16 PNG](SPR01.json), con SHA-256 de origen y cada objeto. Recortes independientes de 288 × 288 con fondo blanco conectado al borde eliminado. 1.298.825 bytes total; 14 recursos utilizados durante las pruebas (dos peces reservados para otro juego). No se utiliza ninguna imagen de pantalla de referencia como fondo de la APK.
- Código ES: v080/expansion/scenes080.js, expansion.css, art/visual-v2/. EN: idiomas/en/overlay/expansion/scenes080.js, idiomas/en/overlay/art/visual-v2/, v080/expansion/expansion.css. El estilo y fondos nuevos se aplican a cinco juegos exclusivamente.
- Conservadas las reglas y catálogo; se incorporan recursos PNG, capas SVG dibujadas, estilos adaptados y pistas que no otorgan puntuación. La apariencia de los fondos y manos continúa siendo una primera iteración vectorial y no iguala íntegramente el acabado de ART-01/02/03.
- Se conservan los 608 WAV por idioma byte a byte de la APK QA 0.9.2; no se modifica el audio ni se declara resuelta AV-EN-01. Se conserva clases.dex; no se cambian permisos ni pagos.

| Requisito | Estado de la primera iteración | Evidencia |
|---|---|---|
| V2-01 G032 | Lavamanos, manos redibujadas, mancha irregular, jabón y espuma independientes; zona de juego ampliada. | [ES espuma L1](piloto-evidencias/es-G032-L1-foam.jpg) |
| V2-03 G082 | Paisaje, rocas, dinosaurios de mayor escala; pistas manual y temporizada, sin revelar ni puntuar. | [ES L30](piloto-evidencias/es-G082-L30-initial.jpg) |
| V2-04 G086 | Cueva ilustrada en SVG, zonas con interrogación, halo y tesoro independiente; pistas manual y temporizada. | [ES L1 pista](piloto-evidencias/es-G086-L1-hint.jpg) |
| V2-05 G030 | Safari con animales ilustrados, visor, cámara más visible, referencia y álbum existentes. | [ES L1](piloto-evidencias/es-G030-L1-initial.jpg) |
| V2-07 G036 | Champiñón comestible en lugar de emoji de seta roja, superficie de mesa y plato adaptado; aún quedan otros ingredientes emoji. | [EN L5](piloto-evidencias/en-G036-L5-initial.jpg) |
| V2-02 G010, V2-06 G041, V2-08 G026, V2-09 G040 | Pendientes, no implementados en 0.9.3. | Referencias en README.md |
| V2-10/11 y AV-EN-01 | Pendientes. | Revisión física del titular. |

## Pruebas
[Galería real del piloto](piloto-evidencias/GALERIA-PILOTO.jpg) · [Resultados y hashes](piloto-evidencias/results.json) · [Script](retest-piloto.cjs). Brave CDP local, 390 × 844 CSS px, 11 resoluciones dirigidas por idioma: niveles 1 y 30 en los cinco juegos, más G036 L5. Pulsaciones reales por CDP, demora de animación reducida en prueba. 22/22 completas, sin excepciones JS ni errores HTTP de imágenes; en G082/G086 se verificó que la pista manual no suma progreso; cámara incorrecta probada cuando correspondía. La pista automática está implementada, pero no se ensayó su temporización real ni la pausa. Escenas G032/G082/G086 368 × 447 px; G030/G036 368 × 363 px. No se ejecutó regresión completa 6000 niveles, escucha perceptiva, prueba multitáctil o Android físico de esta versión. No hay aceptación estética definitiva.

## APK privada para evaluación física
Se empaquetaron las nuevas escenas, CSS y arte de los builds locales sobre la base QA 0.9.2 privada ya firmada (mismos paquetes cl.copito.qa.es/en y misma clave debug; versiónCode 93). Los 100 juegos siguen incluidos. Firmas v1/v2/v3 verificadas, ZIP íntegro, inventario de audios y DEX idénticos a la base, escenas y arte coinciden con fuentes locales. No distribuir como versión comercial.

- [ES v0.9.3 QA](https://drive.google.com/file/d/1i__X9QZEjx788V3kxcKCc88ai9-K7Bak/view?usp=drivesdk) — 72.551.812 bytes; SHA-256 27b8814867fc38454e317a85fd541848ed51e26970dd511289f53c14f73122ef.
- [EN v0.9.3 QA](https://drive.google.com/file/d/1zvnDsNYMNIDUFtvcfXc2_Qju0mEO7Gn-/view?usp=drivesdk) — 74.709.923 bytes; SHA-256 cebbcfddf2e4d0ba6ffd479c2f5a4cc9d2c8f39aaf2f2facb504024a2e3312c8.
- [Inventario](piloto-evidencias/apk-inventory.json). Hashes cotejados con metadatos Drive. Incremento ~1,31 MB por edición. No se modificaron permisos de Drive.

La propuesta sirve como objetivo; las capturas reales del piloto como comparación. No confundir imágenes de alta calidad con implementación terminada. Siguiente: evaluación visual en A36, fondos con más detalle, G010/G041/G026/G040 y audio EN. Dictamen: REWORK abierto.
