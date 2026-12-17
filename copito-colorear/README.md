# Colección Copito para colorear

> **Actividad #3 cerrada por decisión del titular el 17-12-2026.** Tres libros terminados y aprobados en español e inglés. La colección se cierra con estos tres volúmenes. Los otros dos títulos de la propuesta inicial quedan fuera del alcance de cierre. No se autorizó publicación comercial ni cambios al juego.


> **Volúmenes aprobados de la actividad #3.** Los libros preparados son [Copito de vacaciones](copito-de-vacaciones/README.md), [Copito, pequeño artista](copito-pequeno-artista/README.md) y [Copito aprende a leer](copito-aprende-a-leer/README.md), cada uno con 40 láminas por idioma. Respetar [las ocho figuras del elenco](rework-jardin/referencias-elenco-8/README.md).


Actividad [#3](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/3). Investigación de mercado y juego en [INVESTIGACION.md](INVESTIGACION.md).

La propuesta inicial comprendía cinco libros para edades de 3 a 5 años. El cierre aprobado comprende tres, en español e inglés. Los archivos de `arte/` y `pdf/` enumerados abajo corresponden a la edición preliminar. Los tres libros actualizados están en `copito-de-vacaciones/`, `copito-pequeno-artista/` y `copito-aprende-a-leer/`. Cada idioma contiene 40 páginas interiores por libro. Las ilustraciones son compartidas entre idiomas, con títulos e indicaciones localizados.

| Libro | Título en inglés | Tema |
|---|---|---|
| Copito de vacaciones | Copito on Vacation | Vacaciones con sus amigos |
| El jardín de Copito | Copito’s Garden | Plantas y flores |
| Aventuras con Copito | Adventures with Copito | Naturaleza |
| Jugamos con Copito | Play with Copito | Juegos y música |
| Copito y sus emociones | Copito’s Feelings | Emociones y calma |

## Libros actualizados

| Libro | Páginas interiores | Historias |
|---|---|---|
| [Copito de vacaciones](copito-de-vacaciones/README.md) | 40 | Seis aventuras de vacaciones |
| [Copito, pequeño artista](copito-pequeno-artista/README.md) | 40 | Dos de arte, dos de baile y dos de música y canto |
| [Copito aprende a leer](copito-aprende-a-leer/README.md) | 40 | Exposición de las vocales, con adaptación por idioma |

Cada libro conserva sus ilustraciones PNG, cubierta, guion bilingüe y PDF. Las escenas se diseñaron individualmente mediante generación de imágenes en el chat, usando las referencias del elenco. Después se guardaron los originales en el repositorio, se revisaron y se reunieron con los textos en PDF. Los detalles de cada proceso están en el README de cada libro.

## Archivos de la edición preliminar

- `arte/` contiene 200 dibujos SVG editables y cinco diseños de portada en dos idiomas. Las cubiertas completas KDP incluyen contraportada, lomo y sangrado.
- `pdf/` contiene diez interiores vectoriales de 40 páginas y diez cubiertas completas. Cada cubierta corresponde a su interior del mismo idioma.
- `catalogo.json` identifica dibujos, objetos, amigos e instrucciones.
- `generar.py` regenera SVG y catálogo. `exportar.py` genera los PDF desde los SVG. `verificar.py` comprueba los conteos y tamaños.

El personaje toma como referencia la silueta, orejas, cara y pañuelo de `v080/index.html`. Los amigos se basan en los animales de `v080/art/scenes.js`. Los dibujos incluyen fondos coloreables delimitados. Los cinco ambientes son pradera con mantel, jardín, montañas con sendero, fiesta de juegos y habitación con ventana y alfombra. El marco cierra las áreas del cielo, suelo y elementos del entorno. Cada libro sigue un relato de ocho episodios con cinco momentos ilustrados por episodio. Los textos de página narran acciones relacionadas. Los personajes tienen tamaños comparables y aparecen grupos en las escenas de reunión.

- Amigos sigue los preparativos, la merienda y el regreso del picnic.
- Jardín sigue la siembra, el riego, el crecimiento y la cosecha.
- Aventuras sigue la caminata, el puente, el río y el regreso.
- Juegos sigue los juegos del patio, la construcción, la pintura y la música.
- Emociones sigue una tarde de lluvia, lectura, dibujo y una carta.

`historias.py` y `momentos.py` contienen los escenarios, acciones y textos. Los personajes y elementos de escenario se reutilizan como piezas vectoriales editables. Revisar la variedad y expresiones con las familias antes de una tirada comercial.

## Regeneración de la edición preliminar

Se requiere Python 3, Inkscape, reportlab, pypdf, PyMuPDF y fuentes DejaVu Sans en las rutas indicadas en `exportar.py`.

```bash
python3 copito-colorear/generar.py
python3 copito-colorear/exportar.py
python3 copito-colorear/verificar.py
```

## Impresión

Interior carta de 8,5 × 11 pulgadas, tinta negra, papel blanco, sin sangrado. Las cubiertas PDF incluyen sangrado de 0,125 pulgadas y lomo para 40 páginas. No colocar texto en el lomo. La zona blanca de contraportada reserva espacio para el código de barras. Comprobar las dimensiones con la calculadora KDP y revisar la prueba impresa antes de publicar. Los PDF tienen dibujo en ambas caras al imprimirse a doble cara. Para rotuladores se recomienda hoja protectora. Una edición con páginas en blanco requiere recalcular el lomo.

No se han publicado libros ni modificado versiones del juego. La revisión pedagógica y la prueba física siguen pendientes.


