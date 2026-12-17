# Producción y revisión del piloto

## Formato

- Carta vertical sin sangrado: 8,5 × 11 pulgadas (612 × 792 pt / 215,9 × 279,4 mm). El PDF piloto tiene **ocho páginas físicas** por idioma y conserva los números 03, 08, 13, 18, 23, 28, 32 y 39 del cuento de 40.
- Área reservada al dibujo: x 42–570 pt, y 92–661 pt, medida desde la esquina superior izquierda. El SVG conserva su proporción 720:800 centrada (sin recorte). Encabezado superior 18 pt DejaVu Sans Bold; texto del cuento 17 pt centrado, caja x 60–552 pt e y 682–740 pt; folio 10 pt abajo. Dibujo y texto no se pisan y el arte funciona sin leerlo.
- Trazo editorial de referencia para pulido: contorno principal visible, interior más ligero y una jerarquía diferente para cada plano. Las fuentes usan trazos nominales de 2,3 a 6 unidades SVG; por proporción y escalas internas, en el PDF se midieron trazos vectoriales efectivos de **0,97 a 7,18 pt** en las ocho muestras. Es un rango medido, no una especificación ya aprobada: revisar sobre todo trazos gruesos en primeros planos y los detalles pequeños del cierre. Zonas principales amplias, con cierres naturales y sin depender de rayitas o texturas. La prioridad es poder mover un crayón grueso sin que un estrechamiento vuelva imposible completar la forma principal.
- 40 ilustraciones a doble cara son 40 páginas de contenido (20 hojas físicas), sin contar extras. Si se deja un reverso en blanco para cada dibujo, son **80 páginas interiores (40 hojas)**, antes de portada, créditos, guía u otros elementos que cambien la paginación. La cubierta y el lomo actuales no se reutilizan al cambiar el interior; no están dentro de este piloto.

## Prueba visual y familiar

| Criterio | Evidencia requerida y forma de comprobarlo | Estado de este paquete |
|---|---|---|
| Identidad y proporción | Revisar ficha y original; tapar rótulos, indicar qué especie es. No confundir pájaro con gallina/pato. Comparar al elefante, la jirafa y el conejo en el mismo plano; no penalizar un primer plano intencional. | Comparación digital y referencias; lectores pendientes. |
| Acción sin texto | Mostrar cada lámina sin frase, en orden mezclado. Preguntar «¿qué está pasando?», sin dar opciones ni corregir. Meta de revisión interna: acción clara en al menos 7/8 y especie de cada protagonista reconocible; una confusión material no se da por superada por el promedio. P03: empuja el portón. P32: mueven la maceta juntos, no solo se reúnen a su alrededor. | Revisión digital hecha; verificación independiente pendiente. |
| Cinta y secuencia | Leer miniaturas en orden sin frases: cinta ya visible, se suelta, se busca/recupera, se vuelve a atar y aparece en la fiesta. Revisar dirección, puntos de sujeción y ancho reconocible de cinta. P28 suelta; P32/P39 ya atada. | P28/P32/P39 visibles en el piloto; validar los puentes del storyboard antes de producir las 40. |
| Variedad | Hoja de contacto: comparar 03/08/13/18/23/28/32/39 y seguidas del storyboard. Debe variar plano, foco y gesto, no solo utilería. Señalar repeticiones y fondos que no ayuden. | Inspección digital de ambas muestras. Antes de cierre, ajustar aire superior cuando compita con el foco y validar el encuadre de grupo P39. |
| Anatomía e interacción | Seguir apoyos, contacto con pelota/maceta, dirección de mirada y sentido del movimiento. Revisar el ave con modelo previo. Verificar que el pez se lea dentro del agua. | Inspección digital hecha; el Supervisor debe validar proporciones, apoyos y gestos antes de aprobar. |
| Lectura e impresión | Imprimir a 100% / tamaño real en carta, sin «ajustar». Comprobar página completa, encabezado, acentos, contraste y borde interior; medir físicamente una zona principal. Pintar dos zonas grandes y una pequeña con crayón grueso, en particular P13, P23 y P39. Anotar roturas de línea, agujeros, encierros estrechos, cruce de trazos y transparencias. | Se comprobaron en PDF ambos idiomas, tamaño carta, texto extraíble, vector y escala de grises; **sin prueba en papel ni con crayones**. |
| Uso familiar opcional | Con permiso y privacidad, mostrar pocas páginas, observar si el niño las hojea, señala, relata, baila o elige qué pintar. Vale que no quiera. Nada de nombres, capturas ni grabaciones. | No realizado. No se afirma entusiasmo de niños comprobado. |

No confundir una comprobación computacional con verificación comercial, resultado pedagógico ni autorización de publicar. Si hay discrepancia, el Supervisor devuelve P0/P1, ejemplo exacto y corrección, y repite la prueba en las páginas afectadas.

## Reproducir

Desde esta carpeta, con Python 3, PyMuPDF, Inkscape y DejaVu Sans instalados:

```sh
python exportar_piloto.py
pdfinfo pdf/jardin-piloto-es.pdf
pdfinfo pdf/jardin-piloto-en.pdf
pdftoppm -r 144 -png pdf/jardin-piloto-es.pdf /tmp/jardin-es
pdftoppm -r 144 -png pdf/jardin-piloto-en.pdf /tmp/jardin-en
```

El exportador comprueba XML de SVG, referencias internas, 8 páginas carta por versión, folios, frases, vector sin imágenes raster incrustadas y neutralidad cromática. El PDF de cada idioma utiliza el mismo arte. Los PDF guardados son las pruebas de impresión digital; los SVG son los maestros editables. El texto del piloto está extraído del guion de 40, no de la edición antigua.
