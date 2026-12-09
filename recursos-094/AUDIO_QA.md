# Audio, voz y texto — control de calidad ES/EN

[Inventario por WAV](biblioteca/audio/audio_qa_es_en.csv) y [textos por nivel](biblioteca/texto/textos_es_en.csv). El prefijo de carpeta audio/es en EN es histórico, no idioma real inferido. Identificar por APK/idioma y SHA-256. Las rutas se relacionan por solicitudes observadas, reglas de código o nombres; estos últimos son candidatos y no prueba de reproducción. Los textos de manifiestos son guiones esperados, NO transcripciones acústicas.

## Incidencia AV-ES-069 — bloqueante de contenido
G069 La pareja que rima. Titular informa que «cuyo» se escucha como «culo». La consigna vigente ES contiene «Escucha la palabra y busca un dibujo cuyo nombre rime. Puedes pedir ayuda.» La solicitud grabada observada L1/5/30 es audio/guide/r80-G069.wav. También existe voz local en voice.js. No sabemos si el fallo proviene de voz local, grabada o dispositivo; no se inventa una transcripción. Propuesta ES: «Escucha la palabra. Busca el dibujo que rima. Si necesitas ayuda, toca la bombilla.» EN: «Listen to the word. Find the picture that rhymes. Tap the light bulb for help.» Verificar si el control real de ayuda usa bombilla y, si no, adaptar texto. Validar pares de rimas y nombres del dibujo en ambos idiomas; ES de Chile, evitar ambigüedades, usar palabras concretas. Modificar fuente, voz y texto juntos durante lote autorizado; no corregido en runtime en esta fase.

## Incidencias prioritarias
- G013/G100: seleccionar timbre de piano/campanas realista o grabación con licencia; notas afinadas y nivel inicial muy breve, sincronización visual/sonora y repetición. Sonidos sintéticos existentes no aprobados por defecto.
- G014: drum/rain/shaker WAV independientes en 0.9.4; reportes de 0.9.5 no prueban defecto idéntico en 0.9.4. Escuchar golpes, lluvia y sonajero por separado, en secuencia y con repetición. Revisar dinámica, silencio, recorte, latencia y solapamiento.
- G019/G061: verificar especie/objeto vs grabación, nombres, opciones y licencias (v080/audio/effects/CREDITS.md). AV-EN-01 intermitencia: reproducir entrada/Escucha, pausa/reanudar, cambio de nivel y offline en Android; diferenciar ruta disponible de reproducción perceptiva.

## Procedimiento por fila
Registrar dispositivo, idioma, motor de voz, archivo/hash, texto esperado, palabras realmente oídas, claridad, pronunciación, naturalidad, nivel, sincronía, volumen percibido y dictamen. Una prueba técnica de WAV válido, duración, frecuencia o solicitud de reproducción nunca equivale a escucha. Revisar cada WAV y su contexto, además de tonos procedurales y frases TTS dinámicas; los efectos no tienen transcripción. Los registros sin vínculo a juego pueden ser comunes o no utilizados: auditar antes de eliminar.

## Guion de producción
ES natural y breve, verbos concretos, un paso por frase; EN equivalente pedagógico y no traducción literal. Revisar palabras sensibles, polisemia, rimas y adecuación de imágenes. Regenerar solo voz requerida tras aprobación de texto, con procedencia/licencia documentada. No exponer datos ni depender de servicios de pago. Mantener grabaciones offline y controlar alternativa TTS. Escuchar y contrastar la nueva voz en cada idioma y en dispositivo, guardar evidencia y aprobar individualmente. Ningún WAV se declara perceptivamente aprobado en este levantamiento.
