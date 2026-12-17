# El jardín de Copito · paquete de ejecución REWORK-01

> **Prioridad vigente (17-12-2026, 13:46 Chile):** [Libro base de personajes y REWORK de presentación](BIBLIA-DE-COPITO.md). El piloto de Jardín de esta carpeta es una muestra de exploración, no arte definitivo. No completar ni rehacer las láminas de Jardín antes de aprobar los modelos y la presentación individual del elenco. Los personajes asisten al mismo colegio.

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

1. Confirmar la identidad y el tamaño relativo de Copito, conejo, pájaro, elefante, pez y jirafa; no incorporar gallina o pato por parecido o disponibilidad de sprite. Resolver si el elenco oficial contiene otro amigo necesario y, en ese caso, dónde introducirlo antes de la reunión final. El pajarito y la gallina no son variantes del mismo personaje.
2. Revisar sin texto que se lean el portón (03) y la colaboración (32), que se entienda la pérdida/recuperación de la cinta y que no queden apretados los detalles del grupo (39). En el piloto: cinta atada junto al portón (03), suelta cerca de la rama (28) y atada al poste del claro (32/39). La cinta cambia de soporte **tras** recuperarla, no por error de continuidad.
3. Hacer el ensayo físico y la revisión sin frases, siguiendo el protocolo. No hay prueba con lectores, impresión ni crayones todavía. La portada, los reversos y la maquetación comercial se deciden después.
4. Si el piloto supera la revisión, aplicar las correcciones acordadas primero en los capítulos de encuentro (pp. 1–25), después en la secuencia causal de la cinta (26–32) y finalmente en el cierre (33–40). Revisar las 40 páginas como conjunto y volver a verificar papel, bilingüismo y correspondencia imagen/texto. No regenerar otros cuatro libros ni modificar el juego.

## Reproducir o comparar

Desde esta carpeta, ejecutar `python exportar_piloto.py` con Python 3, PyMuPDF, Inkscape y DejaVu Sans instalados. Use [Producción y QA](produccion/PRODUCCION-Y-QA.md) para comandos de render y criterios de aceptación. Compare con las páginas del [interior preliminar en la base exacta](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/586f59d12065b69e7966a6328256177e52fb38d7/copito-colorear/pdf/02-jardin-es-interior.pdf).

Verificado: 40 páginas en guion, 40 paneles renderizados, 8 ilustraciones vectoriales editables, y 8 páginas carta por PDF con el mismo arte, texto extraíble, folios y composición inspeccionada digitalmente. El piloto no sustituye verificación de reconocimiento por terceros, prueba de uso familiar ni revisión técnica del Supervisor.
