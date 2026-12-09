# Visual V2 — REWORK 02 (QA 0.9.4)

Estado: REWORK implementado y probado localmente, pendiente de validación física/estética del titular. Issue #2. Autorización directa del titular en chat: «Autorizado rework», continuación de 0.9.3. Alcance: G010, G026, G040, G041 en ES/EN y diagnóstico AV-EN-01. Baseline ES 3616d57acd0b7ab7bf9419fb39438d322b98d411; EN fdb5bb9599376eae35b8b35a5ea55cb6d20e3648. HEAD EN 37fee23ecc496837bbf9becb267a0eb6706eeda9. [Propuesta original](README.md); [piloto previo](PILOTO.md). No se alteran producción, pagos, licencias ni publicación.

## Correcciones y trazabilidad

| Requisito | Implementación | Captura real |
|---|---|---|
| V2-02 G010 (ID de catálogo base G10) | Dos fachadas separadas con ventanas, techo propio y puertas a nivel del suelo. Primeros tres niveles utilizan el motor de emparejamiento de etapas; mismos objetivos, piezas redistribuidas, etapas iniciales de 4/6/8 piezas. Retirado fondo de casa central que interfería visualmente. | [ES L3, 7/8](rework02-evidencias/es-G010-L3-assembled.jpg) |
| V2-06 G041 | Cuatro vagones de igual geometría, colores diferentes, locomotora compatible, ruedas y rieles coherentes. Modelo encima, indicador de siguiente vagón, desplazamiento de vista en secuencias largas. | [ES L30](rework02-evidencias/es-G041-L30-assembled.jpg) |
| V2-08 G026 | Cinco variantes de pez de agua dulce estilizado, se eliminan pulpo, delfín y cangrejo del repertorio jugable; conservado conteo original por nivel. Estanque ilustrado, mayor escala de pez y destino. | [ES L1](rework02-evidencias/es-G026-L1-placed.jpg) |
| V2-09 G040 | Caja de juguetes, estantería y cesta de ropa reconocibles, objetos guardados según categoría y contador real. Se conserva motor de arrastre o selección/tacto. No hay ejemplos precargados que falseen el progreso. | [ES L1](rework02-evidencias/es-G040-L1-placed.jpg), [EN L30](rework02-evidencias/en-G040-L30-placed.jpg) |

Recursos: [SPR02.json](SPR02.json), 28 PNG independientes incluyendo 12 nuevos (tren, almacenamiento, peces). Las variantes de pez derivan de SPR01; tren y recipientes dibujados mediante Pillow con sombreado. [Generador](generar-spr02.py). No son pantallas planas de referencia. Escenarios y parte de los objetos conservan tratamiento vectorial/emoji; no equivalen al acabado completo de ART-01/02/03. Los 5 juegos del piloto previo permanecen presentes. G040 aún utiliza pictogramas para objetos guardados.

## Pruebas ejecutadas

[Galería](rework02-evidencias/GALERIA-REWORK02.jpg) · [ES](rework02-evidencias/es-results.json) · [EN](rework02-evidencias/en-results.json) · [Retest](retest-rework02.cjs). Navegador móvil CDP 390×844 CSS px; 240 configuraciones iniciales (4×30×2), 42 resoluciones dirigidas (21/idioma: L1,2,11,21,30 en los cuatro y L3 adicional en casas). 484 acciones de interacción contabilizadas por script, más verificaciones negativas de pez/tren; 42 comprobaciones negativas en total; 0 excepciones JS y 0 HTTP de arte. El test usa pulsaciones reales; en G010 se prueba modo desafío y se habilita el nivel previo en almacenamiento de prueba para navegar. No se simula puntuación. Los tiempos de animación de expansión se reducen solo en retest. No se afirma arrastre físico, prueba infantil, regresión global, modo calmado completo ni aceptación visual definitiva.

AV-EN-01: [auditoría](rework02-evidencias/en-audio-routes.json) y [script](audit-audio-en.cjs). 90 juegos de expansión × L1/2/11/21/30 = 450 configuraciones. Entradas y Escucha: ambas solicitan WAV existente, 139 rutas distintas; cero ausencias. Se interceptó play, no reproducción perceptiva. Se detectó que la WebView QA requiere gesto para audio y exSpeak oculta rechazos de play; son hipótesis técnicas, no causa demostrada en Samsung. No se modifica audio ni configuración WebView sin reproducir el defecto. Se mantiene AV-EN-01 abierto.

## APK

Se empaquetaron los recursos probados sobre QA 0.9.3, mismos identificadores cl.copito.qa.es / cl.copito.qa.en, misma clave de depuración, versionCode 94, versionName 0.9.4-visual-qa. Firmas v1/v2/v3 válidas; ZIP íntegro; DEX y 608 WAV por idioma idénticos a 0.9.3. [Inventario de APK](rework02-evidencias/apk-inventory.json). Aumento aproximado 0,38 MB por edición. No se publica comercialmente. Se requiere validación en dispositivo físico.

**Dictamen:** REWORK sigue abierto. 9 juegos intervenidos en las dos iteraciones; aún falta pulir escenarios e ilustraciones conforme a referencias, extender sistema a los demás juegos, comprobar audio físico y resolver observaciones V2-10/11. El supervisor ejecutó directamente conforme a autorización registrada en Issue #2; no existe revisión independiente.
