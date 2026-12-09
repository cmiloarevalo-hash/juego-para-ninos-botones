# Estándar integral preescolar — Visual V2, tanda 03 (0.9.5 QA)

**Dictamen REWORK abierto.** Orden directa del titular (09-12-2026 Chile): generalizar los patrones detectados en su prueba, elevar los 100 juegos al mismo estándar artístico y pedagógico, trabajar por tandas de 10–20 y probar en el computador. Issue #2. Baseline ES 8a3ebf8f51daa2369ebd5a52e6723a1cc0dd471d; EN 37fee23ecc496837bbf9becb267a0eb6706eeda9. HEAD EN a54b154348377715de5850e47a41bfe9950a0cb3. Referencias ART-01/02/03 y maquetas en [README.md](README.md), sin cambiar la dirección visual.

## Criterios obligatorios (aplican a los 100)
- VP-01 Arte: personajes/objetos independientes, expresivos, reconocibles, proporciones y contexto correctos; misma familia gráfica de Copito de los prototipos Drive. No copiar pantallas planas ni usar caricaturas equivocadas. Eliminar emojis genéricos gradualmente con recursos consistentes, sin confundir alimento con animal, animal con especie, ni objeto con botón.
- VP-02 Escala: 390 × 844 CSS px y A36 real, controles táctiles mínimo 48 × 48 cuando sea viable, objetivo 64–88; modelos cortos 40–48 px de símbolo o más, largos 32 px o más, modelo antes de la zona de acción cuando no altera mecánica. Evitar scroll en juegos simples, zonas muertas y superposiciones; verificar niveles de mayor densidad.
- VP-03 Comprensión: antes de puntuar, mostrar referencia, acción o demostración inequívoca; secuencia numerada, paso actual distinguible por contorno y color, pictogramas congruentes. Ayuda localizada manual y tras 5–6 s de inactividad cuando existe respuesta única y modelo visible; nunca suma progreso ni resuelve por sí sola. Respetar pausa y movimiento reducido.
- VP-04 Respuesta: comprobar acierto, error, gesto y retroalimentación sin castigo; mantener resultados acumulados visibles (por ejemplo, cuenco, alimento y afecto en cuidados). No perder resultados al último toque. Guardar evidencia del estado final antes de celebrar.
- VP-05 Cierre: tiempo común de observación de 2,4 s desde finalización; bloquear doble puntuación durante ese intervalo, cancelar celebración al abandonar pantalla. En actividades libres no terminar por cantidad de acciones. Terminé completa explícitamente y habilita Siguiente; no saltar automáticamente a otro nivel. No alterar reglas de retos ni cuadernos persistentes salvo por el mandato de cierre libre.
- VP-06 Música: modelo audible e iluminado en los blancos reales, sin teclado falso; notas afinadas, nombre de tecla localizado, timbres distintos, pulsos estables, repetición del modelo sin puntuación, impedir entradas durante reproducción guiada; libre con Terminé. Piano/campanas L1 contienen la frase tradicional de dominio público Mi-Re-Do-Re-Mi-Mi-Mi, último Mi sostenido. Se modifica deliberadamente esa meta a 7 notas para una frase reconocible. Los otros niveles mantienen sus secuencias/objetivos. No se confunde síntesis con instrumento acústico grabado.
- VP-07 Audiovisual: correspondencia símbolo, acción, nombre, voz, pronunciación y evento acústico. ES/EN y sin conexión. Revisar muestras reales de audio, volumen, ataques/colas, pausas y reanudación. No declarar un sonido reconocible solo por WAV existente o por frecuencia medida; validar escucha física. Para narraciones y guía conservar recursos grabados previos hasta verificar nuevas instrucciones y reproducción. AV-EN-01 permanece abierto.
- VP-08 Evidencia y aceptación: por juego registrar niveles 1,2,11,21,30 y cualquier variante mecánica; captura inicial, intermedia, resultado antes de celebración y recompensa; resolución por pulsaciones reales, error, ayuda, pausa, regreso y libre/guardado si aplica. Contrastar con prototipo; dejar REWORK si faltan calidad, accesibilidad, prueba física, escucha o cobertura. El éxito funcional no certifica comprensión infantil.

## Cambios implementados 0.9.5
- Cierre compartido para 10 base y 90 expansión, 2.4s; demora adicional preexistente en algunos retos. Cierre manual en colorear G012, instrumentos y modos que usan qaFreeExit. Mantiene opción volver a retos. Se prueban muestras; no se afirma validación completa de cada juego.
- Modelos compartidos qaModel con mayor escala, posición, números, ayuda localizada; se aplica al grupo que utiliza ese motor, no a los 100 visuales por igual. Otras mecánicas requieren su propia adaptación.
- G013/G014/G100: instrumentos interactivos, sin teclado decorativo duplicado; notas y percusión sintetizadas con WebAudio, reproducción temporal programada (540 ms notas, 780 ms percusión), luces, pausa y replay, Terminé. Sonidos sintéticos distintos; no se han escuchado en A36.
- G015/G016/G018: modelos, pistas, libre y final visible; aún hay símbolos genéricos. G011/G012: cierre deliberado, preservado guardado; falta elevar todas las páginas de arte. G017/G019/G020: ilustraciones nuevas en las especies disponibles, mejor escala y contexto; en G019 tarjetas 2×2, elección correcta visible. G031: protagonista grande, cuencos y efectos de cuidado acumulados; quedan especies sin sprite y objetos de cuidado por pulir. G100 se incluye por prioridad de instrumentos.
- [SPR03 original en Drive](https://drive.google.com/file/d/1gZ-kGZfGC2xlTfnv6pqp-Z2uMV5WceMN/view?usp=drivesdk), [inventario de 16 animales](SPR03.json), 1.473.908 bytes. 44 PNG acumulados en APK; 16 nuevos. No se reemplazan especies por otras; los sprites no cubren aún todo el catálogo. La ilustración de escenarios continúa siendo mixta y parte de los juegos conserva emojis.
- Se mantienen los 608 WAV por idioma byte a byte de 0.9.4. [Inventario de 16 efectos](tanda03-evidencias/audio-effects-inventory.json): hashes distintos, duración/RMS, no valoración perceptiva. La voz grabada anterior no se regrabó para el nuevo texto de música y Terminé, pendiente de coherencia fina ES/EN.

## Pruebas ejecutadas en ASUS
[Galería real](tanda03-evidencias/GALERIA-TANDA03.jpg) · [Script](copito-v3-tanda03-test.cjs) · [Pruebas extra](copito-v3-extra-test.cjs) · [Regresión](copito-v3-regression.cjs).
- G011–G020 y G031/G100: 120 configuraciones iniciales (12×5×2), 24 resoluciones completas de L1, capturas L1/L30, más repeticiones específicas y pruebas libres. En ambos idiomas 12/12 regiones de colorear L1 pulsadas sin cierre automático; pruebas de nota incorrecta, pista no puntúa, salida y Terminé. L1 de instrumentos ejecutado con AudioContext en running, tiempos de arranque programados 540/780 ms comprobados, visual de tecla iluminada y resultado antes de recompensa. En modo libre se superó la meta sin cierre; Done habilita siguiente.
- [ES música](tanda03-evidencias/es-music-results.json) · [EN música](tanda03-evidencias/en-music-results.json) · [ES otros](tanda03-evidencias/es-nonmusic-results.json) · [EN otros](tanda03-evidencias/en-nonmusic-results.json). Los últimos retoques de G031 y G015 fueron verificados de nuevo en [ES cuidados](tanda03-evidencias/es-care-results.json), [EN cuidados](tanda03-evidencias/en-care-results.json), [ES collar](tanda03-evidencias/es-necklace-results.json), [EN collar](tanda03-evidencias/en-necklace-results.json).
- [ES extra](tanda03-evidencias/es-extra-results.json) · [EN extra](tanda03-evidencias/en-extra-results.json): pista tras inactividad no suma, pausa cancela notas y replay vuelve a empezar, navegación cancela recompensa, G010 base muestra resultado antes de celebrar. La primera medición fija de 5.4 s no alcanzó el ciclo de 700ms; se amplió ventana a 6.3 s y pasó.
- Regresión G010/G026/G040/G041: 240 configuraciones iniciales y 42 resoluciones de niveles representativos en ambos idiomas, 484 acciones contabilizadas; [ES](tanda03-regresion/es-results.json), [EN](tanda03-regresion/en-results.json). 0 excepciones JS y 0 errores HTTP de arte en ejecuciones exitosas. No hubo regresión de los 100 ni prueba física/escucha ni evaluación independiente. Se usó Brave CDP móvil 390×844; pulsaciones por CDP, voz general desactivada para evitar contaminación en pruebas funcionales; música WebAudio activada para comprobar programación.
- APK privada 0.9.5, versionCode 95, firma de depuración anterior, v1/v2/v3, ZIP verificado; mismos identificadores y DEX. [Inventario](tanda03-evidencias/apk-inventory.json). Tamaño ES 74.417.781 bytes, EN 76.575.892 bytes, +1.48 MB por edición. Código y arte coinciden con fuentes; CSS nuevo cotejado normalizando LF/CRLF. No publicar ni modificar pagos/licencias.

## Organización de tandas y estado
Prioridad inicial por mandato: G011–G020 (arte y música); G031/G100 anticipados. Después G001–G010, G021–G030, G031–G040, G041–G050, G051–G060, G061–G070, G071–G080, G081–G090, G091–G100. Los juegos anticipados deben ser revisados otra vez al pasar su tanda. En todos aplicar VP-01 a VP-08. Ninguno se declara aprobado estéticamente. El registro siguiente usa la lista canónica de 100 juegos de qa/JUGABILIDAD.md, no inventa nombres ni cierra observaciones.

| Juego | Tanda de 10 | Estado específico 0.9.5 |
|---|---:|---|
| G001 Lluvia de corazones | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G002 Globos de alegría | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G003 Ovejitas escondidas | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G004 Rompecabezas del amor | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G005 Sigue la luz | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G006 El jardín del amor | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G007 Regala amor | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G008 Parejas del arca | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G009 Arcoíris de colores | 02 | PENDIENTE revisión específica; cierre común aplicado |
| G010 Construye sobre la roca | 02 | REWORK previo; regresión 0.9.5 ES/EN, revisión estética integral pendiente |
| G011 Pintar con el dedito | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G012 Colorear con un toque | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G013 Piano de colores | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G014 Tambor de lluvia | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G015 Collar de cuentas | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G016 Sellos mágicos | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G017 Títeres del cuento | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G018 Caritas de arcilla | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G019 Orquesta de animales | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G020 Pincel de luz | 01 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G021 Huevos sorpresa | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G022 Comedero de pajaritos | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G023 Mariposa y flores | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G024 Pistas del bosque | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G025 El árbol de estaciones | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G026 Rescata peces | 03 | REWORK previo; regresión 0.9.5 ES/EN, revisión estética integral pendiente |
| G027 Detective de hojas | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G028 Nubes y lluvia | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G029 La casa del caracol | 03 | PENDIENTE revisión específica; cierre común aplicado |
| G030 Fotos de safari | 03 | Piloto anterior; retest integral pendiente |
| G031 Cuida tu mascota | 04 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
| G032 Baño de burbujas | 04 | Piloto anterior; retest integral pendiente |
| G033 Viste a Copito | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G034 Cepilla los dientes | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G035 Mi heladería | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G036 Pequeño cocinero | 04 | Piloto anterior; retest integral pendiente |
| G037 Mesa para amigos | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G038 Luz de buenas noches | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G039 Mi pequeña huerta de frutas | 04 | PENDIENTE revisión específica; cierre común aplicado |
| G040 Ordena los juguetes | 04 | REWORK previo; regresión 0.9.5 ES/EN, revisión estética integral pendiente |
| G041 Tren de colores | 05 | REWORK previo; regresión 0.9.5 ES/EN, revisión estética integral pendiente |
| G042 Semáforo del peatón | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G043 Estacionamiento de juguetes | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G044 Avión de papel | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G045 Botes en el lago | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G046 Excavadora de arena | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G047 Ruedas de bicicleta | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G048 Ascensor del edificio | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G049 Carretilla de flores | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G050 Túneles del metro | 05 | PENDIENTE revisión específica; cierre común aplicado |
| G051 Grande y pequeño | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G052 Balanza de frutas | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G053 Mezcla de colores | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G054 Flota o se hunde | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G055 Imanes curiosos | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G056 Sombras del sol | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G057 Lupa de tesoros | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G058 Llenar vasos | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G059 Burbujas de jabón | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G060 Día y noche | 06 | PENDIENTE revisión específica; cierre común aplicado |
| G061 Sonidos de la casa | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G062 ¿Qué falta? | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G063 Mitades divertidas | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G064 Caja de palabras | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G065 Uno diferente | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G066 Antes y después | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G067 Cuenta con los dedos | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G068 Encuentra la silueta | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G069 La pareja que rima | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G070 Busca en la habitación | 07 | PENDIENTE revisión específica; cierre común aplicado |
| G071 Las emociones | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G072 Ayuda a un amigo | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G073 Un abrazo para ti | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G074 Turnos en el parque | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G075 Compartimos la merienda | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G076 Gracias por el día | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G077 La caja de donaciones | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G078 Familia de la granja | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G079 Respira con Copito | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G080 El camino de la amistad | 08 | PENDIENTE revisión específica; cierre común aplicado |
| G081 Planetas brillantes | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G082 Dinosaurios escondidos | 09 | Piloto anterior; retest integral pendiente |
| G083 Buzo de tesoros | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G084 Castillo de arena | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G085 Mapa del tesoro | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G086 Linterna en la cueva | 09 | Piloto anterior; retest integral pendiente |
| G087 Cohete de papel | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G088 Río de piedras | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G089 Nieve y muñecos | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G090 Paseo por las nubes | 09 | PENDIENTE revisión específica; cierre común aplicado |
| G091 Tubos de agua | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G092 Robot de pasos | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G093 Engranajes de colores | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G094 Luces del robot | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G095 Caja de herramientas | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G096 Sello simétrico | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G097 El tubo de pelotas | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G098 Pequeño arquitecto | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G099 Puertas y llaves | 10 | PENDIENTE revisión específica; cierre común aplicado |
| G100 Invento musical | 10 | INTERVENIDO; muestra ES/EN, arte y dispositivo pendientes |
