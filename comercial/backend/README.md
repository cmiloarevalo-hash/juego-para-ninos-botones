# Sistema comercial v0.2 — pagos y licencias (7 de diciembre de 2026)
Estado: implementado y probado localmente en ASUS; sin ventas reales. Basado en comercial-copito-v01 y v080. No se modifica el juego público.

## Entorno
Cloudflare Workers + D1 + Assets, candidato sin costo fijo inicial dentro de las cuotas. Flow, candidato para CLP. Referencias:
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.flow.cl/docs/quick-start
- https://developers.flow.cl/docs/tutorial-basics/status
- https://web.flow.cl/es-cl/tarifas/
- https://web.flow.cl/es-cl/api-de-integracion/

La integración Flow está restringida a https://sandbox.flow.cl/api. El modo productivo no existe todavía. Flow exige cuenta y credenciales propias; para ventas en Chile exige acreditar inicio de actividades y cumplimiento tributario según su documentación. No se han aceptado contratos ni contratado servicios. No guardar credenciales en GitHub.

## Prueba local reproducible
Desde comercial/backend:
1. node prepare.cjs C:/ruta-nueva/dist (debe ser nueva y fuera del repo).
2. node local.mjs C:/ruta-nueva/dist C:/ruta-local/copito-test.sqlite 8787
3. Abrir http://127.0.0.1:8787/free/ en el ASUS. Para padres, resolver operación, abrir prueba de pago, crear orden, guardar código, simular aprobación, activar y abrir edición completa.
4. node test.mjs C:/ruta-nueva/dist C:/ruta-local/test-nuevo.sqlite C:/ruta-local/resultados.json (sin otro servicio en puerto 8787).
Servidor local enlazado solo a loopback. El simulador no funciona en un host público. No introducir información real de pago.

## Despliegue de prueba en Cloudflare
Bloqueo observado: wrangler whoami -> token vencido, no autenticado. El propietario debe renovar sesión con npx --yes wrangler@4.171.1 login en ASUS y confirmar en navegador. Verificar whoami. No compartir tokens en chat.
- Crear D1 de prueba: npx --yes wrangler@4.171.1 d1 create copito-test (no repetir si existe).
- Generar dist fuera del repo mediante prepare.cjs; copiar wrangler.example.jsonc a un archivo de configuración local no versionado y poner rutas absolutas de worker.mjs y dist, id D1 real, nombre de Worker y MODE disabled. No usar base de pruebas mock para producción.
- Ejecutar npx --yes wrangler@4.171.1 d1 execute copito-test --remote --config RUTA_CONFIG --file RUTA_SCHEMA.
- Ejecutar npx --yes wrangler@4.171.1 deploy --dry-run --config RUTA_CONFIG; luego deploy --config RUTA_CONFIG solo cuando el dueño haya autorizado el despliegue y completado la revisión de derechos. Mantener MODE disabled. Confirmar URL real, HTTPS y acceso denegado al catálogo completo.
- Para probar Flow auténtico: cuenta sandbox propia, correo de prueba no personal FLOW_TEST_EMAIL, FLOW_API_KEY, FLOW_SECRET_KEY como secretos de Worker; PUBLIC_ORIGIN igual a URL HTTPS exacta; MODE flow-sandbox. Probar pago de sandbox, callback y rechazo con API real. No producción.
- Para vender: revisión legal/tributaria, políticas privacidad y devolución, soporte, licencias de contenidos, conciliación, reembolsos y contracargos, control de abuso, recuperación de pedidos ante caída del proveedor, migración de dibujos/progreso y pruebas físicas. Implementar y auditar modo producción separado; aprobación expresa antes de cobros.

## Diseño y alcance
Precio 4990 CLP fijado en servidor. Identificador de orden aleatorio, código portador de recuperación de 192 bits, almacenamiento hash, cookies de sesión HttpOnly SameSite Strict (Secure en HTTPS), sesión 30 días renovable con el código, consulta de estado desde servidor, comprobación de importe/moneda/orden/estado, operaciones repetidas no duplican la orden, revocación de prueba bloquea sesiones existentes. D1 persistente. No datos de niños. No tarjeta ni credenciales en el sitio. Los códigos se deben guardar en lugar seguro; no hay recuperación por correo si se pierden. La pantalla adulta no verifica identidad ni edad legal. El adaptador Flow sandbox está escrito y su firma/comprobación se probaron con datos ficticios, no contra Flow.
Los recursos de /full/ requieren sesión; esto protege la ruta, no el contenido ya publicado ni los recursos comunes incluidos en la edición gratuita. No es DRM. Falta construir distribución comercial diferenciada y revisar almacenamiento común para migrar dibujos. La v080 seguirá pública. No se implementó funcionamiento offline de esta edición ni producción. No afirmar seguridad auditada.
Pruebas: 12 casos HTTP/criptografía con SQLite, recorrido de compra ficticia en Chrome (20 -> 100, abrir G091), prueba local Wrangler/D1 y dry-run con 1260 archivos; todos superados. No se ejecutaron 3000 niveles ni se realizó auditoría independiente. No se almacenan credenciales ni bases de prueba en repositorio.

## Despliegue remoto de prueba — 7 de diciembre de 2026
Autorización OAuth confirmada por el propietario. Worker nuevo copito-commercial-test y D1 exclusiva copito-test; no se reutilizó ni modificó asesores_pilot. Publicación: https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/free/ . Version ID 0c8994c8-8fac-4b1a-85f4-0ce72d5b3aee. MODE disabled, PUBLIC_ORIGIN placeholder intencional hasta sandbox real. No contratación ni cambio de plan ejecutado. Base D1 inicializada (orders, sessions); 1260 archivos procesados. HTTP: free 200, api/config disabled 200, POST order 503, full y sus recursos 403, variante codificada 400. Chrome ASUS sobre URL pública: 20 juegos/600 actividades, G091 completado mediante pulsaciones, barrera adultos, checkout desactivado, cero excepciones. Evidencia comercial/evidence/public-v02.json y backend/public-test.cjs. No se probaron todos los niveles en remoto. Edición de revisión, no tienda activa ni garantía de DRM: recursos comunes y v080 original siguen públicos. No validación familiar/tributaria/privacidad/derechos final. Sin revisión independiente Delfín.
Flow Sandbox: titular comunica rechazo persistente de correo; formulario observado anteriormente con mensaje Correo inválido, dirección Gmail con sintaxis válida, sin espacios ni caracteres no ASCII. Causa no confirmada; contactar soporte@flow.cl y pedir diagnóstico de registro. No guardar correos personales o claves en el repo, no simular cuenta ni intentar producción. El pago sigue deshabilitado.
## Integración Flow Sandbox v0.3 — 7 de diciembre de 2026
Autorización del titular para continuar. Acceso al Dashboard Sandbox y a Integraciones / Integración por API confirmado. No se registraron valores de credenciales. La transferencia automatizada de claves fue bloqueada por control de seguridad; comprobada lista de secretos vacía. El titular debe introducir los secretos directamente en Cloudflare.
Actualización: FLOW_TEST_ACCESS (clave aleatoria propia del operador, mínimo 24 caracteres), FLOW_API_KEY, FLOW_SECRET_KEY y FLOW_TEST_EMAIL como variables secretas; orden/estado/activación de Sandbox exigen cabecera de operador; sin estos secretos la API informa modo disabled y rechaza compras. Callbacks consultan el proveedor, no aceptan un estado suministrado por el navegador. El código de recuperación se mantiene en sessionStorage durante retorno de checkout; operador debe reintroducir su clave. Se restringe a Flow sandbox, sin modo producción. No hay cobros.
12 pruebas de regresión HTTP/criptografía y pruebas de acceso Sandbox sin credenciales superadas. No se llamó a la API real de Flow. Despliegue Worker 46e0a1fd-508b-497e-81a7-2899855c373b; MODE flow-sandbox, PUBLIC_ORIGIN URL HTTPS efectiva, secrets aún no configurados. API config disabled, creación de orden 503, free 200 y full 403 verificados. Sin revisión independiente. Siguiente: titular configura 4 secretos, ejecutar checkout con medios ficticios oficiales de Flow (https://developers.flow.cl/docs/credentials), verificar callback, estado y licencia; impedir producción hasta revisión completa.