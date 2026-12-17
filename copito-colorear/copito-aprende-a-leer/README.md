\n> **Terminado y aprobado por el titular el 17-12-2026.** Forma parte de los tres libros con los que se cierra la [actividad #3](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/3). La aprobación editorial no acredita una prueba física de impresión ni publicación comercial.\n\n# Copito aprende a leer

Volumen 3 de la colección. Una exposición escolar enlaza 40 láminas para compartir con niños de 3 a 5 años. Copito y sus amigos escuchan nombres, encuentran vocales y ordenan los carteles. El adulto acompaña el juego. El libro no promete lectura autónoma.

## Ediciones

- [Copito aprende a leer, español](pdf/Copito-aprende-a-leer-es.pdf)
- [Copito Learns to Read, English](pdf/Copito-Learns-to-Read-en.pdf)
- Los PDF con portada tienen 41 páginas. Los archivos `*-interior.pdf` contienen 40 láminas en formato carta.

| Páginas | Experiencia |
|---|---|
| 1–2 | Preparar la exposición y abrir la caja |
| 3–8 | A, árbol / apple |
| 9–15 | E, espejo / egg |
| 16–22 | I, isla / insect |
| 23–29 | O, ola / octopus |
| 30–36 | U, uvas / umbrella |
| 37–40 | Abrir la exposición y jugar a recordar |

## Acompañamiento

Diga primero el nombre del dibujo de forma natural y luego destaque el sonido inicial. Invite a señalar o colorear si el niño quiere. Para los más pequeños basta mirar y escuchar. En inglés se usan ejemplos propios de sonidos vocálicos cortos en la pronunciación estadounidense habitual. Las palabras secundarias son ant, alligator, elephant, envelope, ink, igloo, otter, ostrich, up y under. En español se usan anillo, abeja, elefante, escoba, imán, iglú, ojo, oso, uno y uña. La uña se muestra en una mano humana dibujada.

## Vocales y colores

Cada lámina ofrece un modelo de color y una letra en contorno para practicar. A es roja, E azul, I amarilla, O verde y U morada. En las páginas de presentación, los modelos aparecen en los carteles de la escena. En el repaso se muestran las cinco parejas. Solo las letras modelo llevan color en el interior. El resto del dibujo y las letras de práctica quedan listos para colorear. La portada conserva su ilustración a color y muestra A, E, I, O, U coloreadas sobre los cinco carteles. Las letras se incorporan al montar la cubierta.

El adulto puede nombrar la vocal y el color antes de invitar al niño a colorear la letra del recuadro. Esta asociación de colores es una ayuda visual y se puede variar al practicar.

## Producción

Se siguió el [plan editorial](PLAN-EDITORIAL-Y-GUION.md). Primero se prepararon los folios piloto 4, 10, 17, 24, 32 y 38 de cada idioma. Se revisaron y ajustaron estímulos y personajes. Luego se generaron las demás láminas en el chat a partir de las [referencias del elenco](../rework-jardin/referencias-elenco-8/README.md). Los ejemplos ingleses tienen arte propio para conservar la relación entre palabra y sonido.

- `arte/es/` y `arte/en/` guardan 40 originales PNG por idioma.
- `portada-arte.png` conserva la ilustración de cubierta.
- `escenas.txt` contiene escenas, textos y juegos de cada página en ambos idiomas.
- `rotulos.py` ubica las letras editoriales en los carteles. La tipografía de las vocales es IBM Plex Sans Bold, con licencia en `fuentes/`.
- `maquetar.py` reúne arte, texto y letras en PDF. Las letras se trazan como contornos para colorear.
- `pdf/piloto-es.pdf` y `pdf/piloto-en.pdf` contienen los seis folios piloto.

La generación de imágenes se hizo individualmente en el chat, con referencias de los personajes y descripciones de acción, objetos y fondo. Después se guardaron los PNG y se revisaron en hojas de contacto. Se corrigieron escenas de isla, elección de objetos, estanque, uvas, paraguas y uña. La maqueta convierte la línea a blanco y negro y añade las letras editoriales, sus modelos de color y los recuadros de práctica.

## Reconstrucción y revisión

Ejecutar `python3 maquetar.py --piloto` o `python3 maquetar.py` desde esta carpeta. Se requieren Pillow, ReportLab, PyMuPDF y DejaVu Sans en la ruta indicada en el script. El programa verifica formato carta, conteos y presencia de texto.

La resolución efectiva de las láminas colocadas es aproximadamente 190–193 ppp. Queda por debajo del objetivo editorial de 300 ppp. Para una tirada comercial conviene obtener originales de mayor detalle y revisar una prueba física. La portada es de lectura y no incluye lomo ni contraportada comercial. Quedan pendientes la observación voluntaria con familias y la aprobación editorial final. No se ha publicado el libro ni modificado el juego.
