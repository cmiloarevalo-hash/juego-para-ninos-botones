# Plan comercial — Copito / Juego para niños
Fecha: 7 de diciembre de 2026. Aprobación humana: «Perfecto. Registrá la información y luego comienza con la ejecución del plan».
Baseline: v080, main 6f57f346e3ab674f0faae353e3e043343670003f. Rama comercial/ piloto: comercial-copito-v01. La v080 pública permanece intacta.

## Modelo aprobado
- Copito Gratis: 20 juegos × 30 actividades = 600; ambos cuadernos, sin publicidad ni límite de tiempo.
- Copito Completo: 100 juegos / 3000 actividades, pago único de referencia $4.990 CLP; acceso permanente al contenido adquirido, sin publicidad. Precio inicial experimental, no cobro habilitado.
- Solo adultos ven ofertas, pagos, enlaces externos y licencias. Sin anuncios, compras durante partidas, rachas, perfiles de niños, ni presión de compra.
- Licencias institucionales anuales de referencia: iglesia pequeña $29.990; mediana $59.990; jardín $79.990; colegio cristiano $149.990; personalizada desde $249.990. Definir cupos, condiciones y soporte antes de vender.
- Complementos: imprimibles, cuentos, material educativo, adhesivos; patrocinios y aportes voluntarios en canales para adultos. Suscripciones postergadas.
- Escenario ilustrativo: 10.000 usuarios nuevos × 3% compra × $4.990 = $1.497.000 brutos; con comisión hipotética 4% = $1.437.120 antes de impuestos y otros gastos. No previsión.

## Etapas y criterios de aceptación
1. Validación de calidad v080: mantener pendiente prueba familiar/móviles físicos, escucha real, revisión de contenido, derechos y licencias. No afirmar aprobación pedagógica ni comercial.
2. Ediciones: prototipo local compilable, lista explícita de 20 gratuitos, catálogo sin candados ni ventas para el niño, dos cuadernos completos, sección Para padres con barrera de lectura/cálculo. Edición completa de revisión separada; sin checkout ni desbloqueo por localStorage. Aislar datos de prueba de los originales. Verificar en ASUS.
3. Web comercial: elegir alojamiento compatible con actividad comercial, dominio opcional, backend de licencias y pagos. GitHub Pages NO es alojamiento de tienda (https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Mantener v080 pública como versión experimental, reconocer que no se puede proteger mediante un bloqueo JS contenido ya publicado; vender comodidad, actualización, soporte y edición distribuida. No prometer exclusividad de código público. Proveedor candidato Flow para CLP: https://developers.flow.cl/api . Mercado Pago alternativa. Comparar condiciones, comisiones, identidad tributaria. Crear pedido en servidor, comprobar confirmación con getStatus firmado, verificar importe, moneda, ID, pago aprobado, idempotencia, reembolsos y recuperación de licencia. Claves solo servidor; sandbox antes de producción. No cobrar, contratar ni registrar cuentas sin datos y autorización correspondientes.
4. Preparar promoción a padres e iglesias: materiales y pruebas de interés; no captar datos de niños. Política de privacidad real, términos de compra, devolución y soporte; revisar obligaciones Chile y destinos antes de publicar.
5. Google Play: cuenta desarrollador, compilación nueva, compra digital conforme políticas de facturación, familias, clasificación y pruebas físicas. https://support.google.com/googleplay/android-developer/answer/9893335
6. iOS: PWA comercial primero; App Store posteriormente, Kids Category, parental gate y facturación permitida. https://developer.apple.com/kids/ y https://developer.apple.com/app-store/review/guidelines/ .
7. Piloto institucional e imprimibles tras aceptación familiar. Medir conversión adulta y satisfacción, no tiempo retenido del niño.

## Estado y límites
Prototipo no es seguridad de licencias: recursos de v080 ya públicos. No abrir checkout real, recopilar correos ni habilitar claves. El prototipo comercial se construye en directorio de salida local, no se publica en Pages. Se mantienen versiones previas y no se modifican otros repositorios. No hay ruta Delfín verificada en este repo (sin Issues previos); preparación técnica directa según autorización de inicio y alcance previo, sin afirmar revisión independiente. La selección de gratuitos es una decisión técnica propuesta y reversible.

## Avance v0.2 — backend y alojamiento
Desarrollado backend de órdenes/licencias, interfaz de prueba y adaptador Flow sandbox; documentación y procedimiento en backend/README.md. 12 pruebas de HTTP/criptografía, prueba Chrome y Worker/D1 local superadas. Empaquetado Cloudflare válido en dry-run (1260 archivos). No existe modo producción; Flow auténtico aún no probado. Sesión de Cloudflare vencida; falta reautenticación del titular y credenciales sandbox propias. Se preserva v080. Prohibido activar cobros hasta revisión de requisitos, derechos y pruebas reales.