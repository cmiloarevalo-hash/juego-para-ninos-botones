# Lanzamiento piloto v0.4 / motor 0.8.0
URL pública: https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/
Versión Worker b211c1d8-e29b-4b87-b0b2-a4c1ed5e800e, MODE flow-sandbox sin secretos => API mode disabled. Fecha 7 diciembre 2026. No ventas.
## Reproducción
1. Regenerar voz conforme comercial/derechos/README.md y ejecutar build-reviewed.cjs sobre salida nueva.
2. node comercial/lanzamiento/package.cjs RUTA_DIST
3. powershell -File comercial/android/build.ps1 -Dist RUTA_DIST -Output RUTA_APK_NUEVA (SDK 35, JDK17, debug keystore local). Revisar firma y probar. No guardar claves de firma en repo.
4. node comercial/lanzamiento/attach-android.cjs RUTA_DIST RUTA_APK
5. Configurar Wrangler existente con assets.directory apuntando a dist; mantener Sandbox sin dinero real y protección de recursos completos. No crear servicios ni bases nuevos. En ASUS se usó configuración local no versionada, con cuenta autorizada existente.
6. Repetir backend/test.mjs, backend/sandbox-gate-test.mjs, backend/public-test.cjs, lanzamiento/offline-test.cjs, derechos/reviewed-browser.cjs y pruebas Android.
No volver a usar prepare.cjs aislado para publicar audios viejos. El pack offline solo incluye /free, 173 archivos y 12.4 MiB aprox.; requiere descarga explícita desde Para padres. El service worker no cachea /full ni /api. El pack se puede perder si el navegador borra almacenamiento. El test de descarga activa el botón por JavaScript tras fallo del clic CDP inicial; después prueba partidas con pulsaciones y red cortada. No es prueba táctil física. Se corrigió respuesta HTTP redirigida en caché durante la prueba pública.
## Evidencia
ASUS regeneró 565 WAV con hashes del modelo y configuración comprobados; voz nueva distinta de Helena. rights-asus-v04-free/full.json: reproducción de narraciones, animales, pintura, celebración y créditos, sin excepciones. Ver voices-asus-v04.json. Sin escucha física completa.
public-v04.json: 20/600, tuberías completadas, barrera adultos, orden deshabilitada, completo 403, cero excepciones.
offline-public-v04.json: 174 entradas caché (173 archivos + marcador), solo /free, animal reproducido, tuberías y pintura sin red. La prueba local de compra simulada después de corregir adult.js volvió a pasar.
Android v0.8.4-piloto: 12.625.206 bytes, SHA-256 016b0efd3a035d2f4201d8f429a8311fb123b262765bf474fdd31d8491dd486c. Descarga pública verificada contra hash. Paquete cl.copito.gratis, min23 target35, firma debug verificada, sin INTERNET. Emulador dedicado Android15 (Wi-Fi/datos desactivados): catálogo, globos, pintura, recuperación y exportación PNG 720x880. Capturas en evidence/android-v084. No pruebas físicas, no AAB ni firma comercial. No distribución en tiendas.
Se publicaron presentación, instituciones (cupos propuestos), avisos piloto y créditos. Kit promoción y requisitos de salida guardados; no campañas ni contratación. No certificación legal ni validación independiente. El titular ya declaró conformidad familiar de versión previa (registro derechos); nuevas voces requieren escucha.
Los archivos WAV y APK construidos quedan en ASUS/Cloudflare, no binarios duplicados en GitHub. Los scripts y evidencias permiten reproducir.
Bloqueo: secretos Flow todavía ausentes, pago Sandbox auténtico no probado. Identidad tributaria/condiciones finales, título de derechos de marca/arte, reembolsos/conciliación, producción y tiendas pendientes. No intentar eludir bloqueo de seguridad.