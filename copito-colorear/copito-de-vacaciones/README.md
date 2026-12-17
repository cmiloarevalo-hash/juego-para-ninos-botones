\n> **Terminado y aprobado por el titular el 17-12-2026.** Forma parte de los tres libros con los que se cierra la [actividad #3](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/3). La aprobación editorial no acredita una prueba física de impresión ni publicación comercial.\n\n# Copito de vacaciones

Primer libro de la colección, según la indicación del titular del 17-12-2026. Para niños de 3 a 5 años. Contiene 40 láminas interiores con un párrafo breve por página y seis microcuentos relacionados por las vacaciones. La portada se cuenta aparte.

## Microcuentos

| Páginas | Historia |
|---|---|
| 1–7 | La playa y la laguna |
| 8–13 | El cerro de las sorpresas |
| 14–20 | La pelota viajera |
| 21–27 | Pinturas del verano |
| 28–34 | La fiesta de los sonidos |
| 35–40 | Historias bajo las estrellas |

Los amigos juegan, recorren la playa y el cerro, pintan, cantan, bailan y conversan. No hay salidas de compras. Pez participa desde el agua de la laguna. El relato enlaza las experiencias mediante los lugares y los recuerdos.

## Archivos

- [Guion bilingüe](guion-40.json) contiene acción, personajes, composición y texto por página.
- `arte/P01.png` a `arte/P40.png` conservan las ilustraciones originales generadas en blanco y negro.
- `portada-arte.png` es el arte de cubierta sin letras.
- [Libro español con portada](pdf/Copito-de-vacaciones-es.pdf) y [English book with cover](pdf/Copito-on-vacation-en.pdf).
- Los archivos `*-interior.pdf` contienen únicamente las 40 láminas interiores. Los libros con portada tienen 41 páginas PDF.

## Dirección visual

Respetar las [ocho referencias del elenco](../rework-jardin/referencias-elenco-8/README.md). La historia de vacaciones permite que los personajes compartan escenas. Cada figura conserva su silueta y rasgos. Variar pose, encuadre, acción y fondo. Los dibujos son originales raster generados para esta maqueta y se conservan por separado de los PDF.

## Maquetación

Carta vertical, 8,5 × 11 pulgadas. El PDF deja margen de impresión, texto editable y línea binaria para colorear. La portada es de lectura y no incluye contraportada ni lomo comercial.

Ejecutar `python3 maquetar.py` con Pillow, ReportLab, PyMuPDF y las fuentes DejaVu Sans en la ruta indicada en el script. El programa comprueba número de páginas y tamaño carta.

Se revisaron las ilustraciones digitalmente y se corrigieron escenas con figuras adicionales. Quedan pendientes la prueba física con crayones, la revisión con lectores y la aprobación editorial final antes de publicar. No se han cambiado los otros libros ni el juego.

## Códigos del guion

C = Copito, R = Conejo, B = Pájaro, E = Elefante, G = Jirafa, H = Gallina, D = Pato, F = Pez.

## Cómo se dibujó el libro

Se diseñó cada escena mediante generación de imágenes en el chat. Las referencias del elenco guiaron la forma de los personajes y las indicaciones de cada página definieron acción, lugar y fondo. Se revisaron las láminas en conjunto y se regeneraron escenas con figuras adicionales. Los PNG resultantes y la cubierta se guardaron en el repositorio. `maquetar.py` reunió las imágenes con los textos del guion en los PDF de ambos idiomas.

