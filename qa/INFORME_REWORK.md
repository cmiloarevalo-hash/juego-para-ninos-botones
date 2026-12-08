# Informe de ejecución QA — Copito

## Resultado

3000 de 3.000 niveles conformes en resolución funcional, 100 juegos, 21429 interacciones en las pasadas finales, 3.000 capturas de entrada inicial y 3.000 capturas iniciales de retest verificadas por hash. 25 juegos rediseñados, 19 con mejoras específicas adicionales.

| Tanda | Juegos | Niveles funcionales | Juegos con cambios específicos |
|---|---:|---:|---:|
| 1 | 20 | 600/600 | 7 |
| 2 | 20 | 600/600 | 15 |
| 3 | 20 | 600/600 | 10 |
| 4 | 20 | 600/600 | 4 |
| 5 | 20 | 600/600 | 8 |

## Mejoras principales

- Correspondencia visual y anatómica de nariz, ropa, ojos y accesorios.
- Sonidos de lluvia/maraca correctos por asociación; secuencias musicales verificadas por frecuencias y archivos.
- Retos guiados de patrones, cuidado, cocina, estaciones, simetría, iluminación, experimentación y descubrimiento; exploración libre separada.
- Estabilidad de zonas táctiles y corrección de bloqueos de navegación de mariposa/bote y rompecabezas.
- Correspondencias de semillas, plantas, crías, fotos, frutas, herramientas, vehículos y llaves.

## Alcance de la entrega

El código está modificado en la rama QA; esta entrega no publica ni modifica Paddle. La resolución funcional está completa; quedan pendientes de cierre la semántica auditiva perceptiva, variedad de niveles no rediseñados, pruebas de gesto/orientación y regresión final integral, y portado a inglés/Android. La tabla maestra es la fuente única de seguimiento: [JUGABILIDAD.md](JUGABILIDAD.md). El archivo [QA_RESULTADOS.json](QA_RESULTADOS.json) registra cada juego y sus evidencias. Los cinco métodos reproducibles se encuentran en qa/*.cjs.
