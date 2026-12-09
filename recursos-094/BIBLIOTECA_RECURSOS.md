# Biblioteca central — Copito 0.9.4

Este directorio documenta, indexa y conserva componentes independientes. No se carga desde la aplicación. Cada juego tiene un [manifiesto](CATALOGO_100_JUEGOS.md) que identifica mecánica, 30 configuraciones por idioma, textos, símbolos por campo/nivel, arte observado, audio asociado y defectos conocidos. Los IDs VIS se asignaron a registros por tipo, rol y literal, no a archivos finales; no son 1.046 imágenes distintas. No se ha deducido que todo símbolo tenga un PNG ni que un mismo emoji cumpla el mismo papel en todos los contextos.

| Directorio / registro | Contenido |
|---|---|
| [biblioteca/visual/existentes](biblioteca/visual/existentes/) | PNG existentes, organizados por familia; copias iguales ES/EN se guardan una vez. No aprobados. |
| [biblioteca/visual/candidatos/animales](biblioteca/visual/candidatos/animales/) | 16 figuras rescatadas SPR03, hash y origen verificados; sin integración. |
| [biblioteca/visual/referencias/ART.json](biblioteca/visual/referencias/ART.json) | Referencias maestras Drive, hash cotejado e inspección visual. |
| [biblioteca/visual/archivos_existentes.csv](biblioteca/visual/archivos_existentes.csv) | Ruta APK, copia biblioteca, dimensiones, hash, juegos donde se observó el archivo. |
| [biblioteca/visual/componentes_requeridos.csv](biblioteca/visual/componentes_requeridos.csv) | Requisitos iniciales por símbolo contextual, recursos declarados, escenas y componentes funcionales; candidato, idiomas y juegos. Pendiente descomposición de capas específicas dibujadas en código y variantes. |
| [biblioteca/audio/audio_qa_es_en.csv](biblioteca/audio/audio_qa_es_en.csv) | 1.216 WAV con ruta exacta, hash, duración, guion disponible, asociaciones y revisión de escucha pendiente. |
| [biblioteca/texto/textos_es_en.csv](biblioteca/texto/textos_es_en.csv) | Textos por juego, nivel y campo; contiene repeticiones reales. |
| [biblioteca/inventario_archivos.csv](biblioteca/inventario_archivos.csv) | Archivos de assets de ambas APK verificados contra ZIP. |
| [juegos](juegos/) | 100 fichas de configuración y asociaciones. |

## Organización futura de componentes aprobados
visual/personajes/copito y amigos; animales/granja, bosque, safari, mar, dinosaurios; objetos/alimentos, ropa, construcción, instrumentos, higiene, vehículos, naturaleza, formas, stickers; ui/botones, iconos, marcos, tarjetas, progreso; fondos y escenas por entorno. Audio/efectos/animales, instrumentos, feedback, ambiente, interacciones; audio/voz/es y en/instrucciones, palabras, feedback; texto/es y en. Crear subdirectorios cuando exista un recurso real, sin carpetas vacías ni inventar ilustraciones aprobadas.

Los WAV no se duplican en Git: permanecen en APK privadas de referencia y se pueden materializar byte a byte por el script de biblioteca desde las dos APK verificadas, en carpetas por idioma y ruta original. Esto evita cientos de megabytes duplicados y preserva procedencia y licencias. Los nuevos assets se guardarán separados con manifiesto y revisión. Los recursos actuales generados en tiempo real (SVG, emojis, tonos) no son archivos de imagen o sonido individuales; se registran como componentes a producir/revisar, no como binarios existentes.


## Muestras visuales en chat — 09-12-2026

[Índice de diez originales Drive y fichas descriptivas](biblioteca/visual/referencias/chat-20261209/README.md). [Plan conceptual para los 100 juegos](biblioteca/visual/referencias/chat-20261209/PLAN_VISUAL_100.csv). Candidatos no aprobados ni integrados. No sustituir el catálogo o los prototipos originales por etiquetas generadas.
