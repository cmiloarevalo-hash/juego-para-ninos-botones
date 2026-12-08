# Registro común del proyecto — Juego para niños / Copito

**Actualizado: 7 de diciembre de 2026.** Los tres repositorios pertenecen al mismo proyecto. No son tres juegos independientes.

## Mapa de repositorios y versiones vigentes

| Repositorio | Función | Visibilidad | Rama | Versión de juego |
|---|---|---|---|---|
| [juego-de-jesus](https://github.com/cmiloarevalo-hash/juego-de-jesus) | Fuente de desarrollo Android, arquitectura, catálogo y evidencia | Privado | copito-v04-300-levels | 0.4.0, 300 niveles |
| [juego-para-ninos-web](https://github.com/cmiloarevalo-hash/juego-para-ninos-web) | Publicación web estable | Público | main | 0.4.0, 300 niveles |
| [juego-para-ninos-botones](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones) | Variante experimental de interfaz, colores y botones | Público | main | 0.5.0, 300 niveles |

El repositorio privado requiere autorización de acceso. Su rama main conserva la base histórica; no confundirla con la rama de desarrollo Android más reciente. Las dos publicaciones web son independientes y no deben sustituirse entre sí sin aprobación del propietario.

## Rutas para jugar y obtener la aplicación

- **Web estable 0.4.0:** https://cmiloarevalo-hash.github.io/juego-para-ninos-web/
- **Web experimental 0.5.0:** https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/
- **Android 0.4.0:** archivo Juego_para_ninos_v0.4.0.apk. Compilado en ASUS, firma de prueba Android verificada. Descarga privada gestionada por el propietario desde ChatGPT o Google Drive. No se publica el APK en GitHub Pages.
- No existe APK 0.5.0 ni aplicación iOS nativa a la fecha. Para iPhone se utiliza Safari o añadir la web a pantalla de inicio.

Ambas webs se publican mediante GitHub Pages, rama main, carpeta raíz /, HTTPS. La versión experimental tiene almacenamiento de progreso independiente, con posibilidad de tomar como base el progreso estable si el navegador permite acceder al mismo origen. No hay sincronización continua de avances.

## Rutas de código y documentación

| Componente | Android (juego-de-jesus, rama copito-v04-300-levels) | Ambas webs (main) |
|---|---|---|
| Entrada | prototype/android-visual/assets/index.html | index.html |
| Catálogo de 300 niveles | prototype/android-visual/assets/data/catalog.js | data/catalog.js |
| Arquitectura y catálogo canónico | docs/arquitectura/ARQUITECTURA_300_NIVELES.md y docs/arquitectura/CATALOGO_300_NIVELES.json | Referencia: repositorio privado |
| Motor base | prototype/android-visual/assets/core/app.js | core/app.js |
| Interfaz preescolar | prototype/android-visual/assets/core/preschool.js | core/preschool.js |
| Progresión completa | prototype/android-visual/assets/core/progression300.js | core/progression300.js |
| Mecánicas | prototype/android-visual/assets/games/engines.js y games/levels300.js dentro de assets | games/engines.js y games/levels300.js |
| Arte | prototype/android-visual/assets/art/scenes.js | art/scenes.js |
| Estilos | prototype/android-visual/assets/core/ui.css | core/ui.css |
| Voz | prototype/android-visual/assets/audio/es/ | audio/es/ |
| PWA | No aplica | manifest.webmanifest, sw.js, core/web.js |
| Botones experimentales | No integrados | core/buttons.js solo en juego-para-ninos-botones |
| Compilación Android | prototype/android-visual/build.ps1 y AndroidManifest.xml | No aplica |
| Pruebas | prototype/android-visual/tests/ y evidence/ | Pruebas en navegador de las publicaciones |

Los diez minijuegos comparten los mismos identificadores G01 a G10 y 30 niveles L01 a L30. Tres capítulos: Amor (1–10), Bondad (11–20), Alegría (21–30). El catálogo canónico se modifica primero en la fuente privada y se replica a las publicaciones aprobadas.

## Historial de versiones

| Versión | Alcance | Rama o publicación |
|---|---|---|
| 0.1 visual | Prototipo de tres juegos | Base histórica de juego-de-jesus |
| 0.2 | 10 juegos y 30 niveles iniciales | copito-v02-visual |
| 0.2.1 | Nombre Juego para niños | copito-v02-visual |
| 0.3 | Interfaz preescolar y 27 audios offline | copito-v03-preschool; primera publicación web |
| 0.3.1 | Casa y volver atrás durante el juego | copito-v031-navigation y web estable |
| 0.3.2 | Catálogo único con 10 tarjetas y scroll vertical | copito-v032-catalog y web estable |
| 0.3.3 | Inicio directo al catálogo y corrección de caché | Solo web estable |
| 0.4.0 | 300 niveles: 30 por cada juego | copito-v04-300-levels y web estable |
| 0.5.0 experimental | Pictogramas, colores y navegación contextual; 300 niveles | Solo web experimental independiente |

## Referencias de código verificadas (antes de esta actualización documental)

- Android 0.4.0: f02b57d9f3ad1a04c06c632f6a68f66c174f1eec, rama copito-v04-300-levels.
- Base histórica Android main: 556e0dbddea6135c14a4d04ebc87bb9541de7abc.
- Web estable 0.4.0: f880bb1e62a95fd6c3cda2e347b83a7515933d78.
- Web experimental 0.5.0: de792483d4c0ab5b0ae19f1215dbd68f5e0db31d, revisión de recursos 051, derivada de web estable 0.4.0.
- Seguimiento privado: Issue #1 y PR #2 (abiertos; sin integración de la rama Android a main).

Estos SHA identifican el código de juego, no los commits posteriores de documentación.

## Reglas de mantenimiento

1. Mantener este registro idéntico en los tres repositorios, en REGISTRO_PROYECTO.md, y enlazarlo desde cada README.
2. Registrar cada versión con fecha, cambios, rama, SHA del código, ruta de publicación, pruebas y limitaciones. Identificar siempre versión estable y experimental.
3. No crear un cuarto repositorio sin decisión explícita del propietario. Si se necesita otra URL, evaluar una carpeta de versión en el repositorio web existente.
4. No reemplazar la URL estable ni promover cambios experimentales sin autorización humana. Mantener separados los estados de aceptación y las pruebas técnicas.
5. No publicar credenciales, enlaces privados de descarga, ni documentación interna sensible en los repositorios públicos.
6. Verificar publicación real, compatibilidad y conservación de progreso. Las pruebas actuales son automatizadas en Chromium; faltan validación física específica de iPhone/Android y evaluación de usabilidad con niños de tres años.

Estado: 0.4.0 completa a nivel de implementación y pruebas automatizadas (300 niveles en cada modo); 0.5.0 experimental con 300 niveles y navegación probada en navegador. Aceptación visual y pedagógica definitiva pendiente.


## Ampliación v0.6.0 — 7 de diciembre de 2026

Publicación experimental adicional, en la carpeta v060 del repositorio existente juego-para-ninos-botones, rama main. No se crea otro repositorio ni se cambia la raíz v0.5.0.
- Jugar: https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v060/
- Código de juego: ac36d173b4630ab5fbaee469eb32f41889237f2a.
- Catálogo: https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/main/v060/CATALOGO_90.md
- Documentación: https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/main/v060/README.md
- 100 juegos = 10 originales con 30 niveles + 90 nuevos con dos actividades. Total: 480 niveles/actividades. Nueve colecciones de 10 nuevos juegos, 50 familias de interacción, 207 audios nuevos, cuadernos de trazo y relleno con guardado local y exportación.
- Evidencia: 180/180 nuevas y 300/300 originales (modo preescolar) en pruebas locales de Chromium; publicación web verificada por HTTPS. Pruebas físicas y aceptación pedagógica pendientes; APK 0.6.0 no generada.
- Entrada v060/index.html; nuevos datos y motores v060/expansion/; audios v060/audio/extra/; caché independiente v060/sw.js.
- Las versiones v0.4.0 y v0.5.0 conservan sus URLs, código de juego y datos. La expansión copia el progreso base previo cuando está disponible y mantiene el progreso nuevo por separado.

## Corrección v0.6.1 — Pantalla completa (7 de diciembre de 2026)
Actualiza solo la expansión de 100 juegos en v060/; misma URL https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v060/
- Código e9ec62ac38cbfbda3da996317d7fd4b3426f9fe7, rama main, archivo v060/expansion/fullscreen.js.
- Solicita Fullscreen API al comenzar los juegos desde un toque real. Volver a la galería solicita salir; pausa y cambio de nivel conservan el modo. Sin forzar reentrada tras la salida nativa durante una partida.
- El navegador decide el aviso y permiso. Safari iPhone puede no admitir fullscreen de elementos; modo web app desde inicio como alternativa. Ante denegación o ausencia de API se juega normalmente.
- Prueba local: solicitud nativa emitida correctamente, Chromium headless la denegó; se validó flujo de aprobación mediante API simulada y ambas rutas de fallback. Pendiente validación nativa en móvil físico.
- No cambia las 480 actividades ni los datos de guardado. No altera las otras versiones ni crea repositorios.

### Verificación en navegadores reales de escritorio — 7 de diciembre de 2026
ASUS Windows, URL pública v060/ de la corrección 0.6.1. Ventanas visibles, perfiles temporales y acciones automatizadas de usuario.
- Chrome 158.0.8127.90 y Brave 158.1.100.59: pantalla completa nativa concedida en G011 (nuevo) y G01 (original), pausa/continuar, salida al catálogo y fallback por permiso denegado o API ausente correctos; cero excepciones.
- Firefox 161.0.1 (Gecko): instalado mediante WinGet con hash del instalador verificado. Navegación, inicio de ambos tipos de juego, pausa y retorno correctos; la solicitud nativa fue denegada mientras document.hasFocus() era false pese a intentos de activar la ventana. Fallback funcional, cero excepciones del juego; fullscreen nativo en Firefox queda pendiente. No se cambió el código de juego para forzar permisos.
- Evidencia y scripts: v060/evidence/BROWSER_FULLSCREEN_061.md, v060/tests/fullscreen-headed.cjs y v060/tests/firefox061.cjs. Pruebas representativas, no 480 actividades en cada navegador. Safari/iPhone y Android físicos siguen pendientes.

## Corrección v0.6.2 — Pantalla completa desde el catálogo (7 de diciembre de 2026)
Misma publicación v060/ y almacenamiento de la expansión de 100 juegos y 480 actividades. Código 83757b618d3cbcc8795ef4df200773c45871d816, archivo v060/expansion/fullscreen.js.
- Solicitud de fullscreen nativa al primer toque del catálogo o del juego. Se conserva durante navegación y retorno al catálogo. Control manual en el catálogo para entrar y salir; la salida voluntaria se respeta. Sin bienvenida obligatoria.
- Una pestaña normal necesita interacción del usuario; una web app instalada puede abrir sin barra del navegador. Fallback si la API no está disponible o se deniega.
- Pruebas locales representativas en ventanas reales de Chrome y Brave: fullscreen nativo al primer toque, navegación entre juegos originales y nuevos, pausa, retorno sin salir de fullscreen, salida manual y reentrada voluntaria, fallback; cero excepciones. Firefox y móvil físico pendientes para esta corrección. No se afirma que se hayan repetido los 480 niveles.
- No cambia las versiones anteriores ni crea repositorios. Prueba: v060/tests/fullscreen062.cjs.

## Ampliación v0.7.0 — 7 de diciembre de 2026
- URL experimental independiente: https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v070/
- Código de juego 30dde53cc2071706d38aa78b46cf79d0a74e15a6, rama main, carpeta v070. No se crea otro repositorio ni se altera v060/.
- 100 juegos por 30 niveles/actividades = 3000. Conserva 480 previos; añade 2520 variantes reproducibles de los 90 juegos con temas, patrones, situaciones de cuidado, cuentos y 28 nuevas plantillas SVG compartidas por ambos cuadernos. Los niveles de práctica pueden repetir objetivos; no son 2520 mecánicas independientes.
- Tres capítulos de diez, selector de 30 y acceso a primera actividad pendiente; 30 páginas por juego de pintura. Conserva fullscreen de v0.6.2. Progreso v070 independiente, importa v060 cuando disponible; conserva IDs de dibujos y base IndexedDB.
- Voz local seleccionable en ajustes, con preferencia automática por español de Chile/Latinoamérica cuando esté instalada. Respaldo Helena WAV, 50 nuevos clips genéricos más muestra. Sin integración de Catalina Neural como servicio ni garantía de que esté instalada. Investigación recomienda probarla por acento; comparación auditiva real pendiente.
- Catálogo v070/CATALOGO_2700.md; código v070/expansion/{contexts,levels30,art28,voice}.js; evidencias v070/evidence/. Pruebas locales: 2700/2700 ampliación y 300/300 originales (preescolar), guardado por grupos tras recarga, cero excepciones y advertencias hit-test. Temporizadores acelerados y voz silenciada en pruebas de niveles. Móviles físicos, validación pedagógica, evaluación de naturalidad y APK 0.7.0 pendientes.

## Revisión v0.7.1 — Celebración y enfoque preescolar (7 de diciembre de 2026)
- URL independiente: https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v071/ . Código eb5aa0481425f17447862ae8720c8f2f7d3bd782, carpeta v071. No se altera v070 ni se crea otro repositorio.
- Aprobado por el propietario: «Jesús me ama por siempre»; corneta y confeti, Copito con corazón; estrella para continuar; botones Juegos, Niveles, Otra vez y Escucha. Copito con saludo para acompañar en catálogo y lupa para descubrir en selector de ampliación. Audio local con respaldo WAV actualizado.
- Se conserva el catálogo de 3000 actividades, sus motores y los datos existentes; v071 utiliza las claves de progreso v070 y el mismo cuaderno IndexedDB.
- Evaluación formativa centrada en disfrute, juego libre, curiosidad, autonomía, aprendizaje espontáneo y convivencia: v071/EVALUACION_PREESCOLAR.md. No es validación observacional con niños. Propuestas pedagógicas pendientes de aprobación, sin cambios adicionales de mecánicas.
- Prueba local representativa v071/tests/reward071.cjs: cierre de Sellos mágicos, siguiente/repetir/niveles/juegos, cierre final y G01 original, apertura del cierre común de los 90 juegos nuevos. Objetivos táctiles comprobados 360x800 y 320x568; cero excepciones. No se repitieron los 3000 niveles ni se probó en niños o móviles físicos. Evidencia visual v071/evidence/reward071.png.

## Revisión v0.7.2 — Cuadernos de pintura (7 de diciembre de 2026)
- URL independiente: https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v072/ . Código 2f6334a37357066c386ee905ab80eaebea742d15, carpeta v072. Sin repositorio adicional.
- Corrección aprobada: guardar marcaba progreso sin celebrar. Ahora ambos cuadernos tienen estrella Terminé visible, guardado previo al cierre y opción Seguir pintando; relleno celebra automáticamente cuando las áreas principales accesibles están pintadas. Pista suave, blanco permitido, fondo y sol opcionales en mariposa. Selección geométrica de áreas grandes en otras páginas y salida manual siempre disponible. Se mantienen dibujo libre, deshacer, exportación, celebración y mensaje Jesús me ama por siempre.
- Paleta y acciones permanecen fuera del área desplazable del papel. Se conserva almacenamiento v070 y base de dibujos anterior; no modifica 3000 actividades ni las versiones anteriores.
- Prueba local Chrome CDP: 30/30 relleno con hit-test y final automático, 30/30 dibujo libre con trazo y final voluntario, seguir pintando, siguiente, guardado tras recarga y control visible a 360x800/320x568, cero excepciones. Evidencia v072/evidence/paint072-results.json y capturas. Pruebas sintéticas; faltan móviles físicos y observación infantil. APK no generada.

## Corrección v0.7.3 — Felicitaciones sin lema (7 de diciembre de 2026)
- Código 636e3e13eec5131e395c16c50c03091a91e8c16b, misma URL https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v072/ . A petición del propietario, elimina el lema de los cierres de nivel en texto y voz; conserva «¡Muy bien!», celebración y navegación. El lema permanece en catálogo/bienvenida. WAV nuevo joy073.wav y 11 respaldos antiguos actualizados; revisión de caché 073.
- Prueba local representativa: 100/100 cierres, 200 comprobaciones de mensajes de voz, audio de respaldo cargado, cero excepciones. No se repitieron los 3000 niveles ni se hizo prueba física. No cambia los cuadernos ni el almacenamiento ni crea repositorios.

## Revisión v0.8.0 — Coherencia de juegos preescolares (7 de diciembre de 2026)
- Autorización del propietario: corregir la auditoría individual de v0.7.3, preservar la sencillez y mejorar correspondencia entre actividad y situación real.
- URL independiente: https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v080/ ; código f52c23920f5729b21aa874a329b0da9cc72012e6, rama main del repositorio experimental existente. Versiones previas intactas.
- 100 juegos y 3000 actividades; 77 intervenidos (71 adicionales, 6 originales). Tuberías con unión visible y flujo, siete grabaciones de animales y siete efectos acústicos de objetos, escenas de cuidado, construcción, experimentación y creación; relatos narrados, guardado de postales/tarjetas/castillos. Conserva claves de progreso y cuadernos, celebración «¡Muy bien!» sin lema.
- Pruebas ASUS: 284 niveles representativos de los 71 juegos intervenidos, 300 niveles originales, 60 niveles de pintura; interacción de navegador con 14 efectos reproducidos, tuberías, construcción libre y recuperación de composiciones. Cero excepciones en las pruebas registradas. Evidencias: v080/evidence/ ; créditos: v080/audio/effects/CREDITS.md.
- Candidata a revisión familiar, no validación pedagógica definitiva. Algunas recomendaciones de profundidad quedan parciales (relatos lineales reutilizados, simulaciones y movimiento simplificados). No se han vuelto a ejecutar los 3000 niveles ni probado dispositivos físicos o realizado escucha física/observación infantil. No hay auditoría independiente de Delfín ni APK nueva.

## Plan comercial — inicio 7 de diciembre de 2026
- Aprobación humana de modelo gratuito/completo, pago único propuesto $4.990 CLP, licencias institucionales y estrategia de lanzamiento. Plan detallado: comercial/PLAN_COMERCIAL.md, rama comercial-copito-v01.
- Preparación: compilaciones locales 20/600 y 100/3000; acceso adulto con barrera simple, oferta únicamente detrás de la barrera, sin cobros; almacenamiento de prueba separado. Evidencias en comercial/evidence/.
- No se publica tienda en GitHub Pages, no se cambia main ni otros repositorios. La versión pública v080 continúa intacta. No se ha desplegado un sistema de licencias ni de pagos real. Selección de gratuitos y precios son revisables. Pendientes validación física, derechos, privacidad, condiciones de venta, alojamiento y proveedor. Sin ruta Delfín verificada; no se declara revisión independiente.
## Comercial v0.2 — backend de prueba (7 de diciembre de 2026)
- Rama comercial-copito-v01. Backend de órdenes y licencias, SQLite local y Cloudflare Worker/D1, Flow sandbox preparado. Modo producción inexistente. Precio de servidor 4990 CLP, recuperación de licencia, sesión y revocación. Sin dinero real.
- Evidencia: 12 pruebas HTTP/criptografía, recorrido Chrome 20/100 y G091, Worker/D1 local y deploy --dry-run (1260 archivos). Sin despliegue remoto: sesión Wrangler vencida; Flow sandbox necesita cuenta/credenciales. Ver comercial/backend/README.md. No modifica juego v080. No revisión independiente ni física.
## Despliegue remoto de prueba — 7 de diciembre de 2026
Autorización OAuth confirmada por el propietario. Worker nuevo copito-commercial-test y D1 exclusiva copito-test; no se reutilizó ni modificó asesores_pilot. Publicación: https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/free/ . Version ID 0c8994c8-8fac-4b1a-85f4-0ce72d5b3aee. MODE disabled, PUBLIC_ORIGIN placeholder intencional hasta sandbox real. No contratación ni cambio de plan ejecutado. Base D1 inicializada (orders, sessions); 1260 archivos procesados. HTTP: free 200, api/config disabled 200, POST order 503, full y sus recursos 403, variante codificada 400. Chrome ASUS sobre URL pública: 20 juegos/600 actividades, G091 completado mediante pulsaciones, barrera adultos, checkout desactivado, cero excepciones. Evidencia comercial/evidence/public-v02.json y backend/public-test.cjs. No se probaron todos los niveles en remoto. Edición de revisión, no tienda activa ni garantía de DRM: recursos comunes y v080 original siguen públicos. No validación familiar/tributaria/privacidad/derechos final. Sin revisión independiente Delfín.
Flow Sandbox: titular comunica rechazo persistente de correo; formulario observado anteriormente con mensaje Correo inválido, dirección Gmail con sintaxis válida, sin espacios ni caracteres no ASCII. Causa no confirmada; contactar soporte@flow.cl y pedir diagnóstico de registro. No guardar correos personales o claves en el repo, no simular cuenta ni intentar producción. El pago sigue deshabilitado.
## Validación comercial en Lenovo — 7 diciembre 2026
Autorización humana para usar Lenovo en lugar del ASUS. Baseline c63de958, rama comercial-copito-v01. Pauta y evidencias en comercial/validacion/. 30 casos de nivel representativos en Brave, cubriendo 20/20 juegos, 14 clips sonoros reproducidos y tuberías; cero excepciones. BLOCK para aprobación comercial: falta piloto con familias, derechos, privacidad y Flow. No se cambia la aplicación.
## Comercial v0.3 — aceptación familiar declarada y auditoría de recursos (7 diciembre 2026)
El propietario confirma padres y niños conformes. Lenovo: auditados 579 WAV, créditos de animales y licencias corregidos, regeneradas 565 voces con modelo Sharvard actual, dos compilaciones revisadas y pruebas Brave. Inventario, scripts, fuentes y pruebas: comercial/derechos/AUDITORIA_RECURSOS.md. No hay validación legal definitiva, escucha física de voz nueva ni revisión independiente. Pendientes privacidad, titularidad/marca, Flow y desplegar candidata. No se cambió v080 ni Cloudflare.

## Integración Flow Sandbox v0.3 — 7 de diciembre de 2026
Autorización del titular para continuar. Acceso al Dashboard Sandbox y a Integraciones / Integración por API confirmado. No se registraron valores de credenciales. La transferencia automatizada de claves fue bloqueada por control de seguridad; comprobada lista de secretos vacía. El titular debe introducir los secretos directamente en Cloudflare.
Actualización: FLOW_TEST_ACCESS (clave aleatoria propia del operador, mínimo 24 caracteres), FLOW_API_KEY, FLOW_SECRET_KEY y FLOW_TEST_EMAIL como variables secretas; orden/estado/activación de Sandbox exigen cabecera de operador; sin estos secretos la API informa modo disabled y rechaza compras. Callbacks consultan el proveedor, no aceptan un estado suministrado por el navegador. El código de recuperación se mantiene en sessionStorage durante retorno de checkout; operador debe reintroducir su clave. Se restringe a Flow sandbox, sin modo producción. No hay cobros.
12 pruebas de regresión HTTP/criptografía y pruebas de acceso Sandbox sin credenciales superadas. No se llamó a la API real de Flow. Despliegue Worker 46e0a1fd-508b-497e-81a7-2899855c373b; MODE flow-sandbox, PUBLIC_ORIGIN URL HTTPS efectiva, secrets aún no configurados. API config disabled, creación de orden 503, free 200 y full 403 verificados. Sin revisión independiente. Siguiente: titular configura 4 secretos, ejecutar checkout con medios ficticios oficiales de Flow (https://developers.flow.cl/docs/credentials), verificar callback, estado y licencia; impedir producción hasta revisión completa.

## Lanzamiento piloto v0.4 — 7 de diciembre de 2026
Autorización general del propietario para avanzar sin nuevas confirmaciones intermedias. Presentación y propuesta institucional publicadas en https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/ ; privacidad y condiciones de evaluación, créditos, kit de promoción y matriz de requisitos en comercial/lanzamiento/. Cloudflare Worker b211c1d8-e29b-4b87-b0b2-a4c1ed5e800e, 836 archivos. 565 narraciones regeneradas en ASUS con Piper/modelo ya auditado, hashes comprobados, efectos reales conservados. Pruebas de reproducción de ambas ediciones y regresión de pago simulado, corrección de adult.js; no se prueba proveedor real. PWA gratuita 173 archivos (12.4 MiB), descarga desde Para padres; prueba pública sin conexión animal/tuberías/pintura correcta. APK piloto cl.copito.gratis v0.8.4, 12.625.206 bytes, debug firmada, Android15 emulado con conexión deshabilitada: catálogo, globos, pintura, guardado y PNG; descarga verificada: https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/descargas/Copito_Gratis_v0.8.4_piloto.apk. Original main sin modificar. Evidencia y proceso reproducible: comercial/lanzamiento/README.md. Cupos institucionales son propuestas; no licencias institucionales emitidas, campañas pagadas, tienda ni ventas. API config disabled por secretos ausentes; se respeta bloqueo de transferencia, titular debe introducir claves directamente en Cloudflare. Faltan prueba Flow, identidad tributaria, condiciones finales, revisión de derechos/voz, producción y firma/tiendas. No revisión independiente ni validación física de nueva APK. 
## Flow Sandbox — conexión v0.5, 7 diciembre 2026
Titular introdujo FLOW_API_KEY, FLOW_SECRET_KEY y FLOW_TEST_EMAIL mediante dashboard. Se generó FLOW_TEST_ACCESS aleatoria propia del operador y se guardó como secreto Cloudflare y copia local protegida DPAPI en ASUS, sin mostrar su valor. Los cuatro nombres existen como secret_text; API config flow-sandbox. Esto confirma configuración, no validez de credenciales frente al proveedor. Primera petición autorizada /api/order devolvió 500; D1 registra una orden pending sin provider_token. No se confirmó que el proveedor haya recibido o aceptado la orden; no hay pago confirmado. Se añadió diagnóstico sanitizado de rechazo Flow exclusivamente para operador autorizado (HTTP, código numérico, categoría, o banderas de respuesta checkout; no se devuelve mensaje bruto, token ni clave). Worker 74ad534c-dd46-461b-b3e0-a19c6924388e publicado. Segundo intento mediante herramienta bloqueado por control de seguridad; no se reintentó ni eludió. 12 pruebas locales regresión correctas, puerta sandbox correcta; remoto free 200, full 403, orden sin acceso 403, modo sandbox activo. No cobros reales. Titular informó APK física funcional salvo compras aún deshabilitadas; crédito/licencias accesible. No repetir prueba familiar general sin motivo. Siguiente: titular puede sustituir FLOW_TEST_ACCESS por clave propia privada en Cloudflare y ejecutar prueba interactiva desde /adult.html, consultar error sanitizado; no compartir claves. Completar confirmación proveedor y licencia, luego producción separada. Dictamen BLOCK para venta real; no revisión independiente.
## Flow Sandbox v0.6 — diagnóstico y adaptación
Documentación oficial contrastada: https://developers.flow.cl/docs/quick-start y https://developers.flow.cl/docs/tutorial-basics/create-order . Panel Flow / Tus ventas / Pendientes consultado: No hay datos que mostrar. Esto no prueba ausencia de órdenes fuera de la vista/filtros. Adaptador: elimina espacios marginales de credenciales/correo, valida formato del email, serializa explícitamente formulario URL-encoded y mantiene firma HMAC ordenada; distingue timeout, fallo de red, respuesta no JSON, error HTTP/categoría/código y respuesta checkout inválida. Se mantiene destino HTTPS sandbox.flow.cl estricto (no permitir producción ni dominios no confirmados); orden expira 1800 s. La interfaz adulta muestra diagnóstico sanitizado sin credenciales. Pruebas de adaptador con fetch simulado, 12 regresiones y puerta de operador superadas. Worker f676ee5f-b064-4ec6-8677-10541399e95e, API config flow-sandbox. No nueva orden real ejecutada porque el intento anterior fue bloqueado por control de seguridad; no se ha determinado causal raíz ni comprobado corrección ante proveedor. Para prueba interactiva, titular puede reemplazar únicamente FLOW_TEST_ACCESS por clave privada propia aleatoria de al menos 24 caracteres, conservando las otras 3 variables, y abrir /adult.html; compartir solo diagnóstico, nunca claves/tokens. No ventas reales, no revisión independiente.
## 7 diciembre 2026 — Continuidad del checkout v0.8
Se confirma el resultado de la transacción de prueba de la etapa anterior: una orden pagada por 4990 CLP, con identificador de proveedor, y dos órdenes pendientes sin identificador. No hubo cobros reales. La corrección de conectividad usa redireccionamiento manual y rechaza explícitamente las respuestas 3xx. Se añade sesión temporal firmada de dos horas, vinculada exclusivamente a la orden iniciada con autorización válida; no habilita crear otra orden, ni aprobar un pago, ni recuperar una orden ajena. Cookie HttpOnly, Secure, SameSite Strict. La clave del operador no se guarda en almacenamiento web. La página conserva la pestaña original y muestra instrucciones de regreso. Nueve pruebas de sesión con proveedor de prueba local, doce regresiones, adaptador y puerta de acceso superados. Despliegue 312e2b62-285d-422b-9bd6-6e909f1d50cb; modo sandbox activo, free y adult 200, full y creación no autorizada 403. No se ejecutó una segunda compra con el proveedor. La orden anterior es anterior a esta mejora y requiere autenticar al operador para activar el juego; esta sesión antigua no se migra automáticamente. Sin validación independiente ni ventas reales; APK comercial pendiente.
## 7 diciembre 2026 — Validación de licencia web mediante Flow Sandbox
El titular introdujo el acceso de operador. Se constató una orden pendiente válida en la interfaz; se abrió el checkout oficial de Sandbox y se completó el simulador de pago. D1 registra dos órdenes pagadas con identificador de proveedor y dos pendientes históricas sin identificador. Se activó la licencia desde la interfaz normal, sin modificar registros de pago ni emitir licencia manual. Mensaje observado: Licencia de prueba activada. Puede jugar. Se abrió /full/ desde el enlace autorizado; catálogo muestra 100 juegos y 3000 actividades. Se abrió Viste a Copito y se observaron sus treinta niveles. D1 confirma una sesión vigente asociada a orden pagada. El recorrido web de compra y desbloqueo queda validado en Sandbox; no se han recorrido los 3000 niveles ni validado de manera aislada la continuidad de cookie tras recarga en el proveedor. No hay cobro real, ni APK comercial habilitada ni revisión independiente.
## Identificación de adultos con Google — v0.1 (7 diciembre 2026)
Autorización humana en conversación para usar Google como identificación de compradores, sin cuenta infantil. Se añadió Google Identity Services solo en la página adulta y solo cuando el adulto inicia el proceso, verificación JWT RS256 mediante jose 6.1.3 y JWKS oficiales, emisor/audiencia/expiración/nonce y correo verificado. Desafío único consumido atómicamente, sesión adulta segura de 30 días, identificación derivada de sub, asociación de orden autenticada a cuenta y recuperación automática de catálogo web pagado al iniciar sesión en otro navegador. No se solicitan Gmail, contactos ni Drive; no se guarda email ni token Google. Se mantiene autorización de operador para iniciar nuevas órdenes Sandbox. El identificador OAuth web GOOGLE_CLIENT_ID es configuración pendiente: no está presente. No asociar automáticamente órdenes históricas sin identidad; si se habilita Google en el piloto, las sesiones anteriores sin cuenta no equivaldrán a compras de esa cuenta. Pruebas: 8 casos de identidad y cuentas con JWT firmados y proveedor simulado, 12 regresiones y 9 casos de continuidad, adaptador y puerta correctos. Sin login real Google ni APK comercial. Migración D1 aditiva aplicada; Worker cc4c0e7d-6af2-4f61-8ef0-455935723750; modo sandbox, googleSignIn false, free/adult 200, full 403 y auth 503 sin cliente. Consola Google Cloud disponible en otro proyecto; se abrió formulario de proyecto separado Copito Identidad, botón Crear no disponible al intentar introducir el nombre. No se confirmó creación ni cliente OAuth. Pendiente registrar proyecto/cliente web, origen autorizado https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev, usuarios de prueba y prueba real de dos sesiones. No habilitar producción ni facturación. No se implementó límite de dispositivos, recuperación offline Android ni migración de licencias previas. Sin revisión independiente.
## 7 diciembre 2026 — Registro del cliente Google web
Se confirmó la creación del proyecto por el titular; el nombre original era My Project 22971, ID canvas-setup-517101-d2; se renombró Copito Identidad. El titular aceptó la política de Google y creó la configuración OAuth externa. Cliente web Copito Web Sandbox creado con origen JavaScript autorizado https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev, sin URI de retorno (GIS popup). Se añadió la cuenta administradora como usuario de prueba; estado de publicación Prueba, sin facturación ni permisos adicionales. Solo se configuró el identificador público GOOGLE_CLIENT_ID; no se utilizó el secreto OAuth. Worker 18bfb3b7-a772-43da-adb3-fdc81c7d8745, configuración flow-sandbox y googleSignIn true. En Brave se abrió la página adulta, se inició GIS, se mostró el botón oficial y se seleccionó la cuenta de prueba. Se alcanzó la pantalla de consentimiento personal de Google, pendiente de confirmación por titular. Aún no hay sesión Google real confirmada ni compra asociada a cuenta real. Las órdenes históricas de Sandbox siguen sin asociación y no se migran automáticamente. No hay ventas reales ni APK comercial. Sin revisión independiente.
## 7 diciembre 2026 — Google y Flow: validación web real en Sandbox
El titular confirmó el consentimiento personal de Google. Se verificó la sesión adulta real en Brave y D1, se creó una orden Sandbox con la cuenta autenticada y autorización de operador, se completó el simulador oficial Flow por 4990 CLP y se confirmó una orden vinculada en estado paid. La interfaz mostró Compra recuperada. Copito Completo disponible. Se cerró únicamente la sesión Copito y se inició nuevamente con la misma cuenta Google. La compra se recuperó sin introducir código de recuperación, sin introducir nuevamente acceso de operador y sin nueva orden. Se abrió /full/ con 100 juegos y 3000 actividades. D1 confirma una sesión adulta licenciada y una orden pagada vinculada. Validación real de identidad y recuperación en nueva sesión del mismo navegador, no en otro teléfono físico. Google continúa en modo Prueba; pago ficticio, no dinero real. APK comercial, licencia offline, límite de dispositivos y producción siguen pendientes. No se han migrado órdenes históricas ni probado identidad diferente real; aislamiento probado mediante fixtures. Sin revisión independiente.