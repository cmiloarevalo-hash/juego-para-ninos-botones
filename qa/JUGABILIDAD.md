# Control integral de jugabilidad — Copito

**Issue #2 · Rama qa-jugabilidad-100-v01 · 08-12-2026**

Baseline español 274ea055e8178c6eaae042ebe4cbe040de0becd5; inglés daeef46cb31ea7eb45b403ee342b73ab5733c216 (pendiente portar correcciones comunes). Revisión sobre copia local de la edición completa comercial revisada, ejecutada en Brave/Chromium real del ASUS, viewport móvil 390×844; entradas mediante puntero del navegador, sin invocar directamente manejadores de juego. Se usa navegación directa a nivel para probar variantes, no se concede victoria artificial.

## Ciclo anidado

| Fase | Alcance | Estado |
|---|---|---|
| 01 | G001–G020 | EN CURSO — primera pasada y retests; faltan comprobaciones completas |
| 02 | G021–G040 | PENDIENTE |
| 03 | G041–G060 | PENDIENTE |
| 04 | REWORK G001–G060 | PENDIENTE |
| 05 | G061–G080 | PENDIENTE |
| 06 | G081–G100 | PENDIENTE |
| 07 | REWORK G061–G100 | PENDIENTE |
| 08 | REWORK/regresión G001–G100 | PENDIENTE |

## Estado consolidado

20/100 juegos con acciones reales registradas; 0 con comprobaciones negativas vigentes; 0 aprobaciones integrales; 2 defectos corregidos con retest técnico; 589 acciones de puntero registradas (incluye repeticiones, no equivale a juegos completos).

**Criterio:** APROBADO exige comprobación de mecánica, entradas válidas e inválidas cuando apliquen, resultado visual/sonoro correcto, finalización, navegación y variantes representativas. DESAPROBADO exige fallo reproducido y pendiente. OBSERVACIÓN incluye prueba parcial, corrección retesteada sin revisión integral, o duda del método. PENDIENTE = aún sin interacción. Probar niveles 1,2,11,21,30, ampliando a variantes que cambien la interacción. No confundir evento playing ni mapeo WAV con escucha perceptiva; las voces y efectos deben revisarse también por significado.

| ID | Juego | Tanda | Estado | Niveles con acciones | Observación / hallazgo | Corrección | Evidencia más reciente |
|---|---|---:|---|---|---|---|---|
| G001 | Lluvia de corazones | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Recogida por toque en modo tranquilo; falta recorrido completo y canasta en modo normal. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G002 | Globos de alegría | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Explosión de globo y aumento de contador. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G003 | Ovejitas escondidas | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Oveja encontrada; escondite vacío no suma cuando está disponible. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G004 | Rompecabezas del amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Selección, destino erróneo, reselección y colocación correcta; el primer ensayo usaba modo tranquilo, que coloca automáticamente. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G005 | Sigue la luz | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Primera estrella de ruta; falta recorrido completo. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G006 | El jardín del amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Riego de planta y avance. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G007 | Regala amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Regalo y destinatario; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G008 | Parejas del arca | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Pareja correspondiente; falta secuencia completa y prueba de pareja incorrecta. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G009 | Arcoíris de colores | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Clasificación correcta; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G010 | Construye sobre la roca | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Bloque y posición correspondiente; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G011 | Pintar con el dedito | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Trazo real sobre lienzo y finalización. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) |
| G012 | Colorear con un toque | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Selección de color distinto al existente, región SVG y finalización. La persistencia de dibujos produjo un falso fallo del ensayo; no requiere cambio de juego. | — | [tanda01-fill-retest](evidence/tanda01-fill-retest/run.json) |
| G013 | Piano de colores | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Cada tecla reproduce su frecuencia prevista; finalización. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G014 | Tambor de lluvia | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Tambor correcto; lluvia y maraca reproducían tonos de 370/520 Hz. Se asignaron WAV específicos por símbolo; retest L1,2,11,21,30 con evento playing. | Sí — efectos rain.wav / shaker.wav y asociación por pictograma. Retest técnico conforme; falta escucha perceptiva. | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G015 | Collar de cuentas | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Cuenta incorrecta no suma, secuencia completa y celebración. Espera de 850 ms respetada en retest. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G016 | Sellos mágicos | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Sellos seleccionados responden, composición finaliza; falta precisión de colocación libre y persistencia. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G017 | Títeres del cuento | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Reproducción de archivo de escena y avance de narración; falta revisar relatos completos. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G018 | Caritas de arcilla | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Nariz se dibujaba a y=35 (cabeza). Corregida a x=160,y=109; sombrero y adornos tienen posición propia. Capturas antes/después; retest L1,2,11,21,30. | Sí — zona anatómica independiente, sombrero centrado y adornos laterales. Retest visual conforme. | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G019 | Orquesta de animales | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Siete iconos asociados a WAV de animal y reproducción playing; selección errónea no suma y correcta suma. Primer ensayo registraba currentSrc anterior, retest usa src real. Falta audición semántica. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G020 | Pincel de luz | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Nube tocada descubre elemento y suma; falta gesto de barrido y completar tablero. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) |
| G021 | Huevos sorpresa | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G022 | Comedero de pajaritos | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G023 | Mariposa y flores | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G024 | Pistas del bosque | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G025 | El árbol de estaciones | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G026 | Rescata peces | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G027 | Detective de hojas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G028 | Nubes y lluvia | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G029 | La casa del caracol | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G030 | Fotos de safari | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G031 | Cuida tu mascota | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G032 | Baño de burbujas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G033 | Viste a Copito | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G034 | Cepilla los dientes | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G035 | Mi heladería | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G036 | Pequeño cocinero | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G037 | Mesa para amigos | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G038 | Luz de buenas noches | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G039 | Mi pequeña huerta de frutas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G040 | Ordena los juguetes | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G041 | Tren de colores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G042 | Semáforo del peatón | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G043 | Estacionamiento de juguetes | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G044 | Avión de papel | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G045 | Botes en el lago | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G046 | Excavadora de arena | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G047 | Ruedas de bicicleta | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G048 | Ascensor del edificio | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G049 | Carretilla de flores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G050 | Túneles del metro | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G051 | Grande y pequeño | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G052 | Balanza de frutas | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G053 | Mezcla de colores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G054 | Flota o se hunde | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G055 | Imanes curiosos | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G056 | Sombras del sol | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G057 | Lupa de tesoros | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G058 | Llenar vasos | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G059 | Burbujas de jabón | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G060 | Día y noche | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G061 | Sonidos de la casa | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G062 | ¿Qué falta? | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G063 | Mitades divertidas | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G064 | Caja de palabras | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G065 | Uno diferente | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G066 | Antes y después | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G067 | Cuenta con los dedos | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G068 | Encuentra la silueta | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G069 | La pareja que rima | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G070 | Busca en la habitación | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G071 | Las emociones | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G072 | Ayuda a un amigo | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G073 | Un abrazo para ti | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G074 | Turnos en el parque | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G075 | Compartimos la merienda | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G076 | Gracias por el día | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G077 | La caja de donaciones | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G078 | Familia de la granja | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G079 | Respira con Copito | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G080 | El camino de la amistad | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G081 | Planetas brillantes | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G082 | Dinosaurios escondidos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G083 | Buzo de tesoros | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G084 | Castillo de arena | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G085 | Mapa del tesoro | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G086 | Linterna en la cueva | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G087 | Cohete de papel | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G088 | Río de piedras | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G089 | Nieve y muñecos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G090 | Paseo por las nubes | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G091 | Tubos de agua | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G092 | Robot de pasos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G093 | Engranajes de colores | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G094 | Luces del robot | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G095 | Caja de herramientas | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G096 | Sello simétrico | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G097 | El tubo de pelotas | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G098 | Pequeño arquitecto | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G099 | Puertas y llaves | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |
| G100 | Invento musical | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — |

## Defectos confirmados y retest

- G018: [antes](evidence/tanda01-antes/G018-L2-nariz.png) y [después](evidence/tanda01-retest/G018-L2-nariz.png). Posición de nariz verificada en captura real y coordenadas SVG; variantes de nivel par conservan posición.
- G014: lluvia y maraca ahora tienen efectos acústicos originales sintetizados, sin muestras externas. Reproducción verificada por evento playing; timbre perceptivo todavía pendiente.
- Diagnóstico de las primeras pasadas: las pruebas iniciales de destinos se hicieron en modo tranquilo (colocación automática); en modo normal algunos juegos deseleccionan tras error y requieren volver a seleccionar. El método de observación de audio currentSrc podía registrar el archivo anterior; corregido a src y evento playing. En G012 el color persistido podía ser igual al seleccionado, corregido escogiendo uno distinto. Las primeras evidencias se conservan, pero no son defectos vigentes por sí mismas.

## Continuidad

No desplegar la rama QA ni mezclarla con Paddle o traducciones. Portar cambios comunes al inglés cuando se cierre el rework pertinente. Mantener esta tabla como registro único, actualizar con resultados y evidencias de cada fase. El runner reproducible es browser-check.cjs; requiere Node con WebSocket y navegador CDP local. Generación de efectos: synthesize-effects.py.
