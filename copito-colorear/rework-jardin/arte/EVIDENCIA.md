# Ocho láminas piloto · evidencia visual

**REWORK-01 / WI #3.** Dibujos originales, autónomos y editables en SVG. Área de arte 720 × 800 unidades, sin texto visible. Los textos, idiomas, impresión y valoración narrativa se revisan en el guion y el PDF. Propuesta para supervisión; no es la edición comercial ni la aprobación del elenco.

| Página | Antes: edición preliminar del 17-12 | Ahora: acción, encuadre y zonas amplias |
|---|---|---|
| 03 | Personajes del mismo tamaño junto a un mapa y cercado, en la composición recurrente. | Cámara desde dentro: portón abierto en perspectiva, Copito lo empuja; sus paneles, la lana, la flor y el camino ofrecen áreas separadas. |
| 08 | Bloque de preparación de tierra (6–10), con las figuras y el cantero casi estáticos. | Visión lateral, pelota ampliada entre Copito y conejo; extremidades orientadas al pase. Balón, dos figuras, arbustos y sendero son zonas diferenciadas. |
| 13 | Episodio de siembra (11–15), acción concentrada en elementos pequeños del cantero. | Gran ave de perfil posada en rama y Copito al pie mirando arriba; ala, cuerpo, rama y tronco son regiones grandes. Pico puntiagudo y cola: no gallina ni pato. |
| 18 | Episodio de riego (16–20) con figuras frontales y objeto cambiado entre ellas. | Plano entero con dos siluetas y apoyos distintos, Copito inclinado y elefante con trompa en alto. Cuerpos, orejas y colinas abiertas para colorear. |
| 23 | Episodio de brote (21–25) con cantero y colocación repetida. | Vista rasante del estanque con corte visual: Copito arriba sobre la roca, pez grande abajo, burbujas y algas. Las curvas del agua separan regiones amplias. |
| 28 | Episodio de flores (26–30); figuras cerca del frente y fondo de jardín reiterado. | Composición alta, rama a la izquierda, jirafa con cuello largo y Copito debajo; cinta suelta arriba y trayectorias del viento. Hay zonas continuas en cuello, cuerpo, tronco y cielo. |
| 32 | Episodio de cosecha (31–35), objetos bajos y figuras en esquema fijo. | Mirada elevada al pasillo de canteros: maceta grande compartida, Copito y elefante actúan sobre ella; la misma cinta aparece recuperada y anudada al poste visible. |
| 39 | Episodio de llevar la cosecha a casa (36–40); alterna figuras con cambio menor de posición. | Plano general con grupos a diferentes alturas: ave cantando, conejo con pelota, Copito y elefante bailando, jirafa detrás y pez dentro de su estanque. Guirnalda y cinta a la derecha dan continuidad. |

Comparación editorial, no copia ni equivalencia uno a uno de las acciones. [Preliminar revisado](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/586f59d12065b69e7966a6328256177e52fb38d7/copito-colorear/pdf/02-jardin-es-interior.pdf). Mantener los originales sin modificaciones.

## Verificado y pendiente
- Las ocho fuentes se parsearon con un lector XML; cada una tiene su identificador, su vista y una descripción accesible; no hay etiquetas SVG de texto o recursos remotos. Se rasterizó cada una en Inkscape para inspección visual conjunta (archivo fuente sigue siendo vectorial). Se releen del repositorio en el commit de arte y coinciden con los ocho originales.
- Los bocetos mantienen el pañuelo y silueta lanuda de Copito, y diferencian conejo, ave, pez, elefante y jirafa con rasgos y escala contextual. Son una interpretación editorial; cualquier similitud con versiones previas debe revisarse por la persona responsable del elenco.
- No se realizaron pruebas con lectores independientes, niños, familias, impresión ni crayones. Verificar si en P03 el gesto se lee como empujar; si en P32 ambas figuras se entienden como colaborando con la maceta y no solo saludando a la planta; y si en P39 los motivos pequeños al fondo son coloreables en carta. Corregir la geometría si la prueba ciega o en papel no lo valida.
- Reproducir la vista de cualquier archivo sin texto: `inkscape P03.svg --export-type=png --export-filename=P03.png --export-width=900`. Ajustar la escala en maquetación; no modificar la relación de aspecto 9:10.
