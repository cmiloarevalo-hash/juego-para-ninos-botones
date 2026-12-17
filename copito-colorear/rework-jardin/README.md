# El jardín de Copito · paquete de ejecución REWORK-01

> **Prioridad vigente · 17-12-2026.** El titular indicó respetar las ocho figuras de [referencias-elenco-8](referencias-elenco-8/README.md). La [biblia de Copito](BIBLIA-DE-COPITO.md) describe el libro de presentación, con un personaje por lámina. El piloto de Jardín permanece como exploración.

**Work Item:** [#3](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/3) · rama `coleccion-colorear-copito-v01` · [mandato y alcance](../REWORK-01-JARDIN.md). **Base editorial revisada:** `586f59d12065b69e7966a6328256177e52fb38d7`. Paquete preparado para revisión del Supervisor; **no** es aprobación, publicación ni un libro final de 40 láminas.

| Entregable | Dónde está |
|---|---|
| Diagnóstico por página, evidencia de especie en juego/diseño previo, anatomía, proporciones y decisiones abiertas | [Diagnóstico e inventario](elenco/DIAGNOSTICO-E-INVENTARIO.md) |
| Vistas de frente, perfil y ¾; expresión, movimiento y escala | [Fichas SVG](elenco/FICHAS-DE-CONSTRUCCION.svg). Son propuestas editoriales trazables a los modelos que las inspiran, no imágenes del juego ni aceptación oficial. |
| Cuento completo; 40 páginas con acción, composición, fondo, zonas coloreables, textos ES/EN y enlace narrativo | [Guion estructurado](story/guion-40.json) y [convenciones de lectura](story/README.md) |
| 40 miniaturas visuales anotadas con continuidad y planos | [Storyboard visual SVG](story/storyboard-40.svg). Abrir a tamaño completo o editar en Inkscape. |
| Fuentes editables de 8 páginas, descripción de composición y comparación con la edición preliminar | [SVG P03, P08, P13, P18, P23, P28, P32 y P39](arte/) · [evidencia comparativa](arte/EVIDENCIA.md) |
| PDF de muestra listo para imprimir a tamaño real | [Español](pdf/jardin-piloto-es.pdf) · [English](pdf/jardin-piloto-en.pdf) |
| Producción, aceptación y protocolo de revisión | [Producción y QA](produccion/PRODUCCION-Y-QA.md) · [exportador Python](exportar_piloto.py) · [textos del piloto](produccion/textos-piloto.json) |

## Decisiones para el Supervisor

1. Usar las ocho referencias indicadas por el titular, incluidas Gallina y Pato. Mantener distinguibles Pájaro, Gallina y Pato. Consultar el índice del elenco para las figuras exactas.
2. Preparar fichas de construcción y proporciones de los ocho personajes, tomando las láminas seleccionadas como referencia. Mantener los estudios de varias vistas fuera de las páginas infantiles.
3. Planificar 40 dibujos relacionados para el libro de presentación. Un personaje por lámina, con variedad de poses, acciones, planos y fondos del mismo colegio. Verificar silueta y áreas coloreables a tamaño real.
4. Conservar el piloto de Jardín como exploración. Sus revisiones de cinta, composición y colaboración quedan pendientes hasta completar la base del elenco. No regenerar los demás libros ni modificar el juego por esta actualización documental.

## Reproducir o comparar

Desde esta carpeta, ejecutar `python exportar_piloto.py` con Python 3, PyMuPDF, Inkscape y DejaVu Sans instalados. Use [Producción y QA](produccion/PRODUCCION-Y-QA.md) para comandos de render y criterios de aceptación. Compare con las páginas del [interior preliminar en la base exacta](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/586f59d12065b69e7966a6328256177e52fb38d7/copito-colorear/pdf/02-jardin-es-interior.pdf).

Verificado: 40 páginas en guion, 40 paneles renderizados, 8 ilustraciones vectoriales editables, y 8 páginas carta por PDF con el mismo arte, texto extraíble, folios y composición inspeccionada digitalmente. El piloto no sustituye verificación de reconocimiento por terceros, prueba de uso familiar ni revisión técnica del Supervisor.
