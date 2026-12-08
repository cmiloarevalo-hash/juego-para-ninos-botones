# Control integral de jugabilidad — Copito

**Issue #2 · Rama qa-jugabilidad-100-v01 · 08-12-2026**

Baseline español 274ea055e8178c6eaae042ebe4cbe040de0becd5; inglés daeef46cb31ea7eb45b403ee342b73ab5733c216 (pendiente portar correcciones comunes). Revisión sobre copia local de la edición completa comercial revisada, ejecutada en Brave/Chromium real del ASUS, viewport móvil 390×844; entradas mediante puntero del navegador, sin invocar directamente manejadores de juego. Se usa navegación directa a nivel para probar variantes, no se concede victoria artificial.

## Ciclo anidado

| Fase | Alcance | Estado |
|---|---|---|
| 01 | G001–G020 | EN CURSO — 600 capturas iniciales; 6 correcciones de progresión, 180 retests completos. Restan observaciones, escucha y regresión. |
| 02 | G021–G040 | PENDIENTE |
| 03 | G041–G060 | PENDIENTE |
| 04 | REWORK G001–G060 | PENDIENTE |
| 05 | G061–G080 | PENDIENTE |
| 06 | G081–G100 | PENDIENTE |
| 07 | REWORK G061–G100 | PENDIENTE |
| 08 | REWORK/regresión G001–G100 | PENDIENTE |

## Estado consolidado

20/100 juegos con acciones reales registradas; 0 con comprobaciones negativas vigentes; 0 aprobaciones integrales; 2 defectos corregidos con retest técnico; 589 acciones de puntero de auditoría inicial. REWORK de progresión: 180/180 niveles funcionalmente conformes, 1066 acciones adicionales. No equivale a aprobación integral.

**Criterio:** APROBADO exige comprobación de mecánica, entradas válidas e inválidas cuando apliquen, resultado visual/sonoro correcto, finalización, navegación y variantes representativas. DESAPROBADO exige fallo reproducido y pendiente. OBSERVACIÓN incluye prueba parcial, corrección retesteada sin revisión integral, o duda del método. PENDIENTE = aún sin interacción. Probar interacción y finalización en niveles representativos; revisar y capturar consecutivamente los 30 niveles de cada juego. Comparar orden, contenido, reglas, variedad de estímulos y dificultad efectiva; más puntos o acciones no bastan. No confundir cambio de color/posición con reto nuevo. En cuadernos y creación libre no imponer dificultad artificial: exigir contenido distinto y preservar libertad creativa. Un reto guiado no debe acreditarse sin realizarlo. No confundir evento playing ni mapeo WAV con escucha perceptiva; las voces y efectos deben revisarse también por significado.

| ID | Juego | Tanda | Estado | Niveles con acciones | Observación / hallazgo | Corrección | Evidencia más reciente | Progresión de niveles | Capturas |
|---|---|---:|---|---|---|---|---|---|---|
| G001 | Lluvia de corazones | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Recogida por toque en modo tranquilo; falta recorrido completo y canasta en modo normal. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G001/comparativa.jpg) |
| G002 | Globos de alegría | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Explosión de globo y aumento de contador. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G002/comparativa.jpg) |
| G003 | Ovejitas escondidas | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Oveja encontrada; escondite vacío no suma cuando está disponible. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G003/comparativa.jpg) |
| G004 | Rompecabezas del amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Selección, destino erróneo, reselección y colocación correcta; el primer ensayo usaba modo tranquilo, que coloca automáticamente. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G004/comparativa.jpg) |
| G005 | Sigue la luz | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Primera estrella de ruta; falta recorrido completo. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G005/comparativa.jpg) |
| G006 | El jardín del amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Riego de planta y avance. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G006/comparativa.jpg) |
| G007 | Regala amor | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Regalo y destinatario; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G007/comparativa.jpg) |
| G008 | Parejas del arca | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Pareja correspondiente; falta secuencia completa y prueba de pareja incorrecta. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G008/comparativa.jpg) |
| G009 | Arcoíris de colores | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Clasificación correcta; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G009/comparativa.jpg) |
| G010 | Construye sobre la roca | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Bloque y posición correspondiente; destino erróneo no suma. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G010/comparativa.jpg) |
| G011 | Pintar con el dedito | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Trazo real sobre lienzo y finalización. | — | [tanda01-retest-base](evidence/tanda01-retest-base/run.json), [tanda01-base-variantes](evidence/tanda01-base-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G011/comparativa.jpg) |
| G012 | Colorear con un toque | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Selección de color distinto al existente, región SVG y finalización. La persistencia de dibujos produjo un falso fallo del ensayo; no requiere cambio de juego. | — | [tanda01-fill-retest](evidence/tanda01-fill-retest/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G012/comparativa.jpg) |
| G013 | Piano de colores | 1 | OBSERVACIÓN | 1–30 | Cada tecla reproduce su frecuencia prevista; finalización. | Melodías de colores distintas, 3–7 teclas y secuencias de 2–7 notas; reproducción del modelo y juego libre independiente. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G013/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G013/comparativa.jpg) |
| G014 | Tambor de lluvia | 1 | OBSERVACIÓN | 1–30 | Tambor correcto; lluvia y maraca reproducían tonos de 370/520 Hz. Se asignaron WAV específicos por símbolo; retest L1,2,11,21,30 con evento playing. | Sí — efectos rain.wav / shaker.wav y asociación por pictograma. Retest técnico conforme; falta escucha perceptiva. Ritmos de 2–7 pasos; incorpora tercer instrumento desde L6, valida orden y conserva WAV específicos. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G014/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G014/comparativa.jpg) |
| G015 | Collar de cuentas | 1 | OBSERVACIÓN | 1–30 | Cuenta incorrecta no suma, secuencia completa y celebración. Espera de 850 ms respetada en retest. | Patrones de 3–8 cuentas, 3–5 colores, meta no decreciente; juego libre independiente. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G015/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G015/comparativa.jpg) |
| G016 | Sellos mágicos | 1 | OBSERVACIÓN | 1–30 | Sellos seleccionados responden, composición finaliza; falta precisión de colocación libre y persistencia. | Seis familias temáticas de postales, cinco variantes de distribución; modelos de 2–5 sellos, creación libre conserva almacenamiento. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G016/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G016/comparativa.jpg) |
| G017 | Títeres del cuento | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Reproducción de archivo de escena y avance de narración; falta revisar relatos completos. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G017/comparativa.jpg) |
| G018 | Caritas de arcilla | 1 | OBSERVACIÓN | 1–30 | Nariz se dibujaba a y=35 (cabeza). Corregida a x=160,y=109; sombrero y adornos tienen posición propia. Capturas antes/después; retest L1,2,11,21,30. | Sí — zona anatómica independiente, sombrero centrado y adornos laterales. Retest visual conforme. Seis tonos y cinco formas de cara, modelos de 2–6 elementos; nariz siempre incluida y situada x160/y109, ojos, boca, gafas y adornos diferenciados. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G018/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G018/comparativa.jpg) |
| G019 | Orquesta de animales | 1 | OBSERVACIÓN | 1, 2, 11, 21, 30 | Siete iconos asociados a WAV de animal y reproducción playing; selección errónea no suma y correcta suma. Primer ensayo registraba currentSrc anterior, retest usa src real. Falta audición semántica. | — | [tanda01-retest](evidence/tanda01-retest/run.json), [tanda01-variantes](evidence/tanda01-variantes/run.json) | OBSERVACIÓN | [30/30](evidence/progresion/tanda01/G019/comparativa.jpg) |
| G020 | Pincel de luz | 1 | OBSERVACIÓN | 1–30 | Nube tocada descubre elemento y suma; falta gesto de barrido y completar tablero. | Seis escenarios y cinco distribuciones, 3–6 elementos; desde L11 incorpora búsqueda de dibujos revelados, dos objetivos desde L21. Retroalimentación sin desplazar blanco táctil. REWORK funcional 30/30 conforme; pendiente aprobación integral. | [REWORK](evidence/progresion/rework01/G020/retest.json) | CORREGIDO — retest 30/30 | [30/30](evidence/progresion/tanda01/G020/comparativa.jpg) |
| G021 | Huevos sorpresa | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G022 | Comedero de pajaritos | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G023 | Mariposa y flores | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G024 | Pistas del bosque | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G025 | El árbol de estaciones | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G026 | Rescata peces | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G027 | Detective de hojas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G028 | Nubes y lluvia | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G029 | La casa del caracol | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G030 | Fotos de safari | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G031 | Cuida tu mascota | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G032 | Baño de burbujas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G033 | Viste a Copito | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G034 | Cepilla los dientes | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G035 | Mi heladería | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G036 | Pequeño cocinero | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G037 | Mesa para amigos | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G038 | Luz de buenas noches | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G039 | Mi pequeña huerta de frutas | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G040 | Ordena los juguetes | 2 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G041 | Tren de colores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G042 | Semáforo del peatón | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G043 | Estacionamiento de juguetes | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G044 | Avión de papel | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G045 | Botes en el lago | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G046 | Excavadora de arena | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G047 | Ruedas de bicicleta | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G048 | Ascensor del edificio | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G049 | Carretilla de flores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G050 | Túneles del metro | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G051 | Grande y pequeño | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G052 | Balanza de frutas | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G053 | Mezcla de colores | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G054 | Flota o se hunde | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G055 | Imanes curiosos | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G056 | Sombras del sol | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G057 | Lupa de tesoros | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G058 | Llenar vasos | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G059 | Burbujas de jabón | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G060 | Día y noche | 3 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G061 | Sonidos de la casa | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G062 | ¿Qué falta? | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G063 | Mitades divertidas | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G064 | Caja de palabras | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G065 | Uno diferente | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G066 | Antes y después | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G067 | Cuenta con los dedos | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G068 | Encuentra la silueta | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G069 | La pareja que rima | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G070 | Busca en la habitación | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G071 | Las emociones | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G072 | Ayuda a un amigo | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G073 | Un abrazo para ti | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G074 | Turnos en el parque | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G075 | Compartimos la merienda | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G076 | Gracias por el día | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G077 | La caja de donaciones | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G078 | Familia de la granja | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G079 | Respira con Copito | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G080 | El camino de la amistad | 4 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G081 | Planetas brillantes | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G082 | Dinosaurios escondidos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G083 | Buzo de tesoros | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G084 | Castillo de arena | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G085 | Mapa del tesoro | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G086 | Linterna en la cueva | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G087 | Cohete de papel | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G088 | Río de piedras | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G089 | Nieve y muñecos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G090 | Paseo por las nubes | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G091 | Tubos de agua | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G092 | Robot de pasos | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G093 | Engranajes de colores | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G094 | Luces del robot | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G095 | Caja de herramientas | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G096 | Sello simétrico | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G097 | El tubo de pelotas | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G098 | Pequeño arquitecto | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G099 | Puertas y llaves | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |
| G100 | Invento musical | 5 | PENDIENTE | — | Sin prueba de jugabilidad. | — | — | PENDIENTE | — |

## Defectos confirmados y retest

- G018: [antes](evidence/tanda01-antes/G018-L2-nariz.png) y [después](evidence/tanda01-retest/G018-L2-nariz.png). Posición de nariz verificada en captura real y coordenadas SVG; variantes de nivel par conservan posición.
- G014: lluvia y maraca ahora tienen efectos acústicos originales sintetizados, sin muestras externas. Reproducción verificada por evento playing; timbre perceptivo todavía pendiente.
- Diagnóstico de las primeras pasadas: las pruebas iniciales de destinos se hicieron en modo tranquilo (colocación automática); en modo normal algunos juegos deseleccionan tras error y requieren volver a seleccionar. El método de observación de audio currentSrc podía registrar el archivo anterior; corregido a src y evento playing. En G012 el color persistido podía ser igual al seleccionado, corregido escogiendo uno distinto. Las primeras evidencias se conservan, pero no son defectos vigentes por sí mismas.

## Continuidad

No desplegar la rama QA ni mezclarla con Paddle o traducciones. Portar cambios comunes al inglés cuando se cierre el rework pertinente. Mantener esta tabla como registro único, actualizar con resultados y evidencias de cada fase. El runner reproducible es browser-check.cjs; requiere Node con WebSocket y navegador CDP local. Generación de efectos: synthesize-effects.py.

## Progresión entre niveles — requisito adicional del titular

600/3000 capturas iniciales, 6 juegos desaprobados inicialmente por progresión (histórico). Se revisaron los 20 mosaicos comparativos (niveles 1–10,15,16,21,30); los 30 niveles por juego tienen captura individual y configuración observada. Las capturas muestran el estado de entrada, no todas las fases. Se usó movimiento reducido para comparar escenas fijas; no mide velocidad real. Las páginas creativas muestran algunos dibujos guardados de pruebas QA anteriores. Las firmas de controles no miden identidad visual: un lienzo diferente puede tener los mismos controles.

| ID | Estado de progresión | Diferencia observada y orden | Corrección propuesta en auditoría inicial | Evidencia |
|---|---|---|---|---|
| G001 | OBSERVACIÓN | L1–3: mismo escenario, 5/8/10 corazones; L4–30: hasta 3 carriles visibles inicialmente. Velocidad configurada 70→128 y frecuencia de aparición sí intervienen; no es solo contador. Cambios visuales mínimos. | Variar recorridos, distribución y consignas suaves desde L2; comprobar movimiento normal sin movimiento reducido. | [Comparativa](evidence/progresion/tanda01/G001/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G001/levels.json) |
| G002 | OBSERVACIÓN | L1–3: cuatro globos con mismo arreglo inicial; después cinco o seis, colores y posiciones variables. La velocidad de deriva se usa con límite y el diámetro configurado no modifica la escala fija en el motor posterior. | Introducir distribuciones, alturas y consignas de colores/formas, sin presión temporal. | [Comparativa](evidence/progresion/tanda01/G002/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G002/levels.json) |
| G003 | OBSERVACIÓN | L1–3: 3/5/6 escondites; aparecen distractores vacíos. Desde L4 las pantallas conservan seis arbustos, cambian escondites y rondas. | Variar ambientes y pistas desde niveles iniciales; mantener pistas accesibles. | [Comparativa](evidence/progresion/tanda01/G003/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G003/levels.json) |
| G004 | OBSERVACIÓN | L1–3: cuatro, seis y ocho piezas, ilustraciones distintas. L4+ divide la tarea en tableros de hasta seis piezas; cambia ilustración y opacidad de guía desde L11. | Conservar diferencias reales; revisar secuencia completa y transición L3→4, donde baja el tamaño del tablero. | [Comparativa](evidence/progresion/tanda01/G004/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G004/levels.json) |
| G005 | OBSERVACIÓN | L1–3: recorridos de 5/7/9 estrellas; L4+ tramos de hasta cinco estrellas con rutas diferentes. Ancho de camino baja de 84 a 72 en L11, pero el radio de toque es constante. | Variar formas y orientación del recorrido; evitar aumentar solo cantidad de tramos. | [Comparativa](evidence/progresion/tanda01/G005/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G005/levels.json) |
| G006 | OBSERVACIÓN | L1–2: una acción por planta; L3–30: dos acciones por planta. Desde L4 máximo cuatro macetas simultáneas y escena repetida; sube la cantidad total. | Crear diversidad real de plantas, necesidades y fases de crecimiento sin complicar el gesto. | [Comparativa](evidence/progresion/tanda01/G006/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G006/levels.json) |
| G007 | OBSERVACIÓN | L1–3 comparten animales/objetos; L4+ cambia destinatarios y objetos de un repertorio creciente. Tres destinatarios por tablero; más rondas. | Mantener variedad de combinaciones y reforzar cambios de contexto y correspondencia. | [Comparativa](evidence/progresion/tanda01/G007/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G007/levels.json) |
| G008 | OBSERVACIÓN | L1–3: 2/3/4 pares; desde L4 tablero limitado a 4 pares aunque configuración llega a 6. Vista previa baja de 3000 a 1800 ms; cambian animales y distribución. | Validar memoria tras ocultamiento; ampliar variedad sin reducir blancos táctiles. | [Comparativa](evidence/progresion/tanda01/G008/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G008/levels.json) |
| G009 | OBSERVACIÓN | L1–3: 2/3/4 categorías; desde L6 alterna clasificación por forma y por color. Motor limita a cuatro destinos aunque catálogo declara hasta seis. | Mantener dos reglas diferenciadas y verificar consignas, distribución y dificultad creciente. | [Comparativa](evidence/progresion/tanda01/G009/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G009/levels.json) |
| G010 | OBSERVACIÓN | L1–30 comienza con dos bloques y cambia color; después aparecen techo, puerta y ventanas según tamaño de etapa. Mayor meta genera más construcciones, no necesariamente más complejas. | Revisar construcciones completas; diversificar modelos de casas y composición real. | [Comparativa](evidence/progresion/tanda01/G010/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G010/levels.json) |
| G011 | OBSERVACIÓN | 30 páginas distintas: hoja, pradera y 28 plantillas. Mismo gesto y herramientas por diseño de cuaderno; no es repetición de actividad idéntica. | Preservar dibujo libre, ordenar plantillas por complejidad sin imponer score. | [Comparativa](evidence/progresion/tanda01/G011/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G011/levels.json) |
| G012 | OBSERVACIÓN | 30 ilustraciones diferentes. Número de regiones no sube de forma monotónica: 10,11,10,6,4 en primeros cinco; algunas páginas avanzadas menos regiones. | Ordenar por complejidad visual y zonas, mantener libertad creativa. | [Comparativa](evidence/progresion/tanda01/G012/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G012/levels.json) |
| G013 | DESAPROBADO | 5→7→5 teclas L1–3; L3–10 cinco teclas con frecuencias diferentes, sin desafío observable. L11–20 seis, L21–30 siete. Clic Terminé con 0 notas concede meta y celebración en L1,2,3,10,15,30. | Añadir secuencias musicales breves diferenciadas por nivel; separar modo libre de reto, preservar piano y audio. | [Comparativa](evidence/progresion/tanda01/G013/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G013/levels.json) |
| G014 | DESAPROBADO | Solo alterna dos y tres instrumentos durante 30 niveles. Patrones existen en datos, no se muestran ni se exigen; tocar primer instrumento distinto al patrón suma igualmente en 6 niveles probados. Terminé con cero acciones concede nivel. | Implementar reto rítmico visible/sonoro progresivo desde L1; conservar exploración libre aparte y los WAV ya corregidos. | [Comparativa](evidence/progresion/tanda01/G014/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G014/levels.json) |
| G015 | DESAPROBADO | Secuencias y colores sí cambian; patrón de 6 elementos en L2 baja a 4 en L3–10. El error no suma, pero Terminé sin cuentas permite completar el desafío en los 6 niveles probados. | Ordenar patrones por complejidad y distinguir finalizar creación libre de acreditar reto guiado. | [Comparativa](evidence/progresion/tanda01/G015/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G015/levels.json) |
| G016 | DESAPROBADO | Dos grupos de sellos alternan; misma postal, permutación de opciones, metas 4→6→3. Terminé con cero acciones completa incluso niveles nuevos. | Crear postales temáticas distintas y objetivos creativos opcionales diferenciados, sin penalizar modo libre. | [Comparativa](evidence/progresion/tanda01/G016/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G016/levels.json) |
| G017 | OBSERVACIÓN | 16 relatos iniciales visibles distintos, L17–30 repiten relatos del ciclo; todos los niveles muestran meta de tres escenas aunque variantes de datos agregan elementos. El renderer usa STORY80 independiente. | Revisar relatos completos y narración; introducir continuidad o variedad real de relatos en niveles altos. | [Comparativa](evidence/progresion/tanda01/G017/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G017/levels.json) |
| G018 | DESAPROBADO | Dos conjuntos de accesorios alternan con orden diferente sobre misma cara. Meta 3→4→3; Terminé con 0 accesorios completa nivel. La posición de nariz corregida no soluciona la repetición. | Crear caras/modelos y consignas anatómicas graduales; mantener modo libre, distinguir reto y finalización. | [Comparativa](evidence/progresion/tanda01/G018/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G018/levels.json) |
| G019 | OBSERVACIÓN | Dos grupos fijos de animales (3 y 4), cambian secuencias de respuestas y número de rondas de 3/4 a 6. Hay diferencia auditiva real, pero repertorio visual limitado. | Variar combinaciones de los siete audios ya validados, aumentar distractores gradualmente y revisar semántica. | [Comparativa](evidence/progresion/tanda01/G019/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G019/levels.json) |
| G020 | DESAPROBADO | L2 seis nubes, L3–10 cuatro; L11–20 cinco, L21–30 seis. Misma escena y posiciones, solo permutación de símbolos ocultos y número de nubes. | Diversificar escenas/posiciones y tareas de descubrimiento; progresión gradual sin retroceso L2→3. | [Comparativa](evidence/progresion/tanda01/G020/comparativa.jpg) · [Datos de los 30 niveles](evidence/progresion/tanda01/G020/levels.json) |

Pruebas dirigidas adicionales: [registro de interacciones](evidence/progresion/interacciones/run.json). G013/G014/G015/G016/G018: en L1,2,3,10,15,30 se pulsó Terminé con contador cero y se obtuvo celebración; en L3,10,15 la finalización previa era falsa y pasó a verdadera. G014: en seis niveles se tocó un instrumento distinto del primero del patrón y el contador subió; G015 sí rechaza la cuenta incorrecta. Estos resultados son incompatibles con un reto guiado diferenciado; la finalización voluntaria en creación libre por sí misma no es un defecto. Este párrafo documenta el diagnóstico anterior al REWORK; no representa el estado actual.

## REWORK de progresión — primera tanda, seis juegos

180/180 desafíos completos conformes y 1066 acciones de puntero en la pasada final. Capturas L01–L30 y seis capturas resueltas por juego. Se comprueba rechazo de entrada errónea (cuando aplica), contador paso a paso, ausencia de botón de acreditación inmediata, celebración, persistencia de finalización y navegación Siguiente en L1,10,15,29. En cinco juegos se comprueba salida del modo libre sin acreditar nivel en L1,15,30. No se contabiliza como APROBADO integral hasta percepción auditiva, accesibilidad y regresión global.

| ID | Corrección aplicada | Retest | Evidencias |
|---|---|---|---|
| G013 | Melodías de colores distintas, 3–7 teclas y secuencias de 2–7 notas; reproducción del modelo y juego libre independiente. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G013/comparativa.jpg) · [Registro](evidence/progresion/rework01/G013/retest.json) |
| G014 | Ritmos de 2–7 pasos; incorpora tercer instrumento desde L6, valida orden y conserva WAV específicos. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G014/comparativa.jpg) · [Registro](evidence/progresion/rework01/G014/retest.json) |
| G015 | Patrones de 3–8 cuentas, 3–5 colores, meta no decreciente; juego libre independiente. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G015/comparativa.jpg) · [Registro](evidence/progresion/rework01/G015/retest.json) |
| G016 | Seis familias temáticas de postales, cinco variantes de distribución; modelos de 2–5 sellos, creación libre conserva almacenamiento. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G016/comparativa.jpg) · [Registro](evidence/progresion/rework01/G016/retest.json) |
| G018 | Seis tonos y cinco formas de cara, modelos de 2–6 elementos; nariz siempre incluida y situada x160/y109, ojos, boca, gafas y adornos diferenciados. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G018/comparativa.jpg) · [Registro](evidence/progresion/rework01/G018/retest.json) |
| G020 | Seis escenarios y cinco distribuciones, 3–6 elementos; desde L11 incorpora búsqueda de dibujos revelados, dos objetivos desde L21. Retroalimentación sin desplazar blanco táctil. | 30/30 CONFORME | [Comparativa](evidence/progresion/rework01/G020/comparativa.jpg) · [Registro](evidence/progresion/rework01/G020/retest.json) |

- Ocho nuevas guías WAV de Piper Sharvard F, misma voz autorizada y atribuciones; [texto, duración y hash](progression-voice-report.json). Mapeo de notas/WAV validado por instrumentación; no equivale a escucha humana.
- Fallos del método: la primera instrumentación sobrescribía el nombre global qaAudio; se corrigió el nombre del registro de prueba, sin atribuirlo a un fallo de producción. El retest de Pincel de luz encontró tres clics fallidos tras respuesta incorrecta, por transformación del botón durante animación; se reemplazó por feedback cromático sin desplazamiento y 30/30 conformes. Se corrigió también representación de ojo individual como par y se preservó nariz en el modelo de todos los niveles; G018 volvió a pasar 30/30.
- Decisión de diseño: conservar exploración libre (sin acreditación del reto) y crear modelos visibles sin tiempo límite. No se exige aumento continuo de score a cuadernos libres. Quedan las 14 observaciones de la primera tanda y las tandas 2–5; falta portar a inglés (incluidas guías EN), integración APK y revisión final. No desplegar ni alterar pagos.
