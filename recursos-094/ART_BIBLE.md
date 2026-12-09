# Dirección de arte Copito — reinicio 0.9.4

Estado: criterio de producción propuesto conforme a mandato del titular; ninguna ilustración existente obtiene aprobación automática. Referencia primaria: [ART-01/02/03 verificadas](biblioteca/visual/referencias/ART.json), inspeccionadas visualmente en el ASUS. La calidad objetivo es la de estas láminas, NO la de los SVG de maquetación ni 0.9.5. El titular conserva la decisión estética.

## Lenguaje visual observado en las referencias
- Copito: lana blanca con mechones y volumen, ojos grandes expresivos con brillo, mejillas rosadas, pañuelo azul, actitud activa. Mantener modelo de personaje, proporción, iluminación y expresiones. No sustituir por emoji de oveja ni por personaje sin identidad.
- Escenarios ilustrados con profundidad: primer plano interactivo, plano medio narrativo y fondo contextual con vegetación, paisaje, muebles o ambiente acuático; saturación, contraste y detalle al servicio de la acción. Sombras de contacto, luces suaves, texturas visibles pero no ruidosas.
- Objetos redondeados, reconocibles, con perspectiva común, material distinguible y volumen. Contornos amables; no bloques rectangulares repetidos, íconos planos, bordes dominantes ni largos vacíos. Diferenciar elemento manipulable, modelo, destino y decoración.
- Las láminas muestran fondos ricos, protagonistas grandes, controles compactos, etiquetas y pistas integradas. No copiar sus textos, errores, posiciones exactas o controles decorativos como si fueran funcionales.

## Producción separada del código
Primero ficha + guion de interacción + lista de capas; después referencias específicas del juego y recursos individuales. Ilustraciones finales PNG transparentes (maestro preferentemente 768–1024 px para protagonista; 512 px o superior para objeto; fondo vertical según composición). WebP derivado si se comprueba transparencia y compatibilidad offline. Resolución y peso son criterios técnicos, no garantía estética. No usar SVG geométrico simple como sustituto de ilustración artística; SVG sirve para líneas, encaje, interacción, elementos técnicos y guías, y puede ser válido si tiene calidad demostrada. No incrustar una pantalla generada completa con botones falsos.

## Especificación de cada recurso
ID estable, descripción semántica y rol, juegos asociados, referencia de estilo, familia, orientación/pose, caja útil, capas y estados, escala relativa, transparencia, dimensiones, SHA-256, procedencia y licencia. Para elementos variables (color, tamaño, expresión) mantener silueta, perspectiva y proporción o explicar la variación. Nombres y textos separados del dibujo salvo grafemas que sean contenido pedagógico. Un recurso compartido solo si representa lo mismo; validar especie, cuerpo/cara, herramienta, estado y pose. No convertir un pez genérico en una especie concreta sin criterio.

## Criterios de composición e interacción
- A36 vertical, medir también 390×844 CSS px y pantalla menor; 48×48 CSS px mínimo objetivo de interacción, preferiblemente 64–88; validar pantalla real. Modelo suficientemente grande y acción visible; no depender de saber leer, ni solo del color.
- En tareas simples todos los controles esenciales (incluido Terminé/Juego libre) deben quedar visibles sin scroll. Si una actividad extensa requiere navegación, usar paginación clara o reorganizar, no recortar ni reducir imágenes hasta perder legibilidad.
- Demostración contextual, pista suave sin sumar progreso y opción de repetir. Espera visible del resultado final, objetivo 2–3 s a validar por juego; juego libre termina deliberadamente, no por alcanzar cantidad arbitraria. Mantener pausa, navegación y reducción de movimiento.
- Piano: aspecto de instrumento reconocible con teclas reales, formas redondeadas y volumen; nivel 1 con pocas notas y guía por símbolos/color, no siete notas iniciales ni letras obligatorias. Tambor y otros instrumentos tienen blancos táctiles que corresponden a su forma, sonido reconocible, tempo y modelo repetible. No aceptar síntesis solo porque produce una frecuencia.
- Caritas: ojo doble cuando corresponde, nariz centrada, boca y accesorios en capas anatómicas; muñeco de nieve con manos, nariz y ropa situadas; postal con fondo ilustrado y stickers grandes; río con orillas, corriente, piedras transitables y Copito moviéndose; mascotas con alimento adecuado y efectos acumulados; comparación de tamaños con el mismo objeto.
- Mantener una paleta familiar sin uniformar todas las escenas. Contraste suficiente, sin adornos que parezcan respuestas, sin sombras agresivas ni exceso de estímulos.

## Puerta de aceptación
1. Ficha detallada y lista de recursos aprobables, referencias visuales contextualizadas por juego.
2. Lámina de estilo por familia e ilustraciones individuales revisadas a escala real, en estados y conjunto; comparar con ART originales y validar con titular antes de integración masiva.
3. Prototipo funcional con recursos independientes, prueba de toque, error, pista, pausa, resultado, libre y navegación, niveles 1/2/11/21/30 y variantes; capturas antes, durante y después. Revisar ES/EN y audio real en dispositivo. No confundir resultado técnico con aceptación artística.
4. Solo integrar lotes validados, preservando lógica preescolar y peso/offline. El rechazo de 0.9.5 es antecedente; no se recupera su código.

Estados: REQUERIDO → CANDIDATO → REVISADO → APROBADO → INTEGRADO → VALIDADO_EN_DISPOSITIVO. Rechazado se conserva como historial, no como asset activo.


## Muestras visuales en chat — 09-12-2026

[Índice de diez originales Drive y fichas descriptivas](biblioteca/visual/referencias/chat-20261209/README.md). [Plan conceptual para los 100 juegos](biblioteca/visual/referencias/chat-20261209/PLAN_VISUAL_100.csv). Candidatos no aprobados ni integrados. No sustituir el catálogo o los prototipos originales por etiquetas generadas.
