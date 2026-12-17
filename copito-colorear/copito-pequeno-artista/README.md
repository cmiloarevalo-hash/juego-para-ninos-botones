\n> **Terminado y aprobado por el titular el 17-12-2026.** Forma parte de los tres libros con los que se cierra la [actividad #3](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/3). La aprobación editorial no acredita una prueba física de impresión ni publicación comercial.\n\n# Copito, pequeño artista

Segundo libro de la colección para niños de 3 a 5 años. Contiene 40 láminas interiores y seis microcuentos de 6 a 7 páginas. La portada se cuenta aparte. Los textos en español e inglés siguen la misma secuencia de ilustraciones.

## Historias

| Páginas | Microcuento | Tema |
|---|---|---|
| 1–7 | El color sorpresa | Pintura y mezcla de colores |
| 8–13 | El pajarito de arcilla | Escultura |
| 14–20 | Los pasos de Elefante | Baile y equilibrio |
| 21–26 | La ronda de los pañuelos | Baile en grupo |
| 27–33 | El tambor que respondía | Ritmo musical |
| 34–40 | La canción del estanque | Canto compartido |

Cada historia tiene una pequeña pregunta o dificultad, acciones enlazadas y una resolución compartida. Los personajes crean, juegan y aprenden juntos.

## Cómo se dibujó y armó

1. Se escribió un guion de 40 escenas con acción, elenco, entorno y texto en ambos idiomas.
2. Se diseñó cada ilustración mediante generación de imágenes en el chat, usando las [ocho referencias del elenco](../rework-jardin/referencias-elenco-8/README.md). Se indicó el fondo y la acción de cada escena para variar las composiciones.
3. Se revisaron las láminas y se ajustaron las escenas de baile y tambor que requerían mayor claridad. Se generó la cubierta a color por separado.
4. Se guardaron los PNG originales en el repositorio. La maqueta convierte las láminas a blanco y negro y añade título, texto y numeración. El guion y el script permiten reconstruir los PDF.

## Archivos

- [Guion bilingüe](guion-40.json) y `arte/P01.png` a `arte/P40.png`.
- [Arte de portada](portada-arte.png).
- [Copito, pequeño artista en español](pdf/Copito-pequeno-artista-es.pdf).
- [Copito the Little Artist in English](pdf/Copito-the-Little-Artist-en.pdf).
- Los archivos `*-interior.pdf` contienen 40 páginas sin portada. Los libros completos tienen 41 páginas.

## Maquetación y revisión

Ejecutar `python3 maquetar.py` con Pillow, ReportLab, PyMuPDF y las fuentes DejaVu Sans en la ruta indicada en el script. El programa verifica el tamaño carta y el número de páginas. La cubierta es de lectura, sin contraportada ni lomo comercial. Quedan pendientes la prueba física y la revisión editorial con lectores antes de publicar.

