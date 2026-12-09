# Copito EN — English localization

Activity [#1](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/1). Branch `idioma-ingles-copito-v01`, based on `3f6a441`. This activity is separate from the Spanish commercial release. No changes to main, Paddle, Flow, or the installed Spanish APK.

## Deliverable

Private playable English web preview, **Copito – Jesus Loves Me**. Preserves 100 games, 3,000 activities (300 base + 2,700 expansion), two sketchbooks, art, mechanics, original IDs and Christian content. English US text and local voice preference; separate progress/storage keys. A local OPUS-MT Spanish-English draft was processed at string/sentence level, with manually curated child-friendly titles, common controls, theological phrases, and functional adaptations. All 565 recorded voice references have English text and regenerated WAV files using Piper en_US-ljspeech-medium; the dataset is public domain according to the included model card. Original nonverbal sound effects and attribution are retained.

Rhyme game G069 preserves the same image positions and answer logic; English spoken prompts: hat/cat, power/flower, dish/fish, house/mouse, chair/bear, sleep/sheep. Full translated catalogue and local audio were built and checked: 100 games, 3000 activities and 565 WAV hashes. Verified Brave displayed the English catalogue. No commercial payments or publication.

## Build and view

From the repository root:

```sh
node idiomas/en/build.cjs /path/to/new-output
```

Use a local HTTP server bound to loopback and open the output in a browser. On the ASUS, the private preview was opened in the regular Brave window. The full preview is for the owner; do not publish it as an unrestricted paid catalogue.

## Scope and remaining limits

This is a complete-coverage initial localization of game resources, not a certified human linguistic review of every phrase. The machine-generated translations can still need stylistic adjustments. The native Android interface, commercial landing and purchase flow, packaging of English Android release, and release integration are not translated or delivered by this activity yet. No additional experiments on the Spanish commercial line. No public paid release or live checkout. The Spanish launch remains waiting for Paddle as previously agreed.

Sources for tooling: https://huggingface.co/Helsinki-NLP/opus-mt-es-en (Apache-2.0); https://huggingface.co/Xenova/opus-mt-es-en (local ONNX conversion); https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/ljspeech/medium/MODEL_CARD . Model weights are not included.

## Vista previa HTTPS privada — 8 diciembre 2026
Worker independiente copito-english-private-v01, acceso mediante invitación de alta entropía en el fragmento de URL; intercambio por cookie Secure HttpOnly, sin token en el repositorio, fecha de expiración 22 diciembre 2026. Cloudflare Assets run_worker_first protege todos los archivos, sin pagos, sin D1, sin modificar los entornos españoles. Verificación HTTP: login 200, catálogo inglés 200 y WAV 200 con sesión; HTML directo, catálogo y audio anónimos 403. La invitación se entrega al titular por chat y no se registra aquí. Quien posea la invitación puede acceder durante su vigencia. No se verificó todavía el navegador físico del titular desde su celular. No es una publicación comercial.

## Commercial English release and final price — 8 December 2026
Public website: https://copito-en.asesoresdeingenieria-cl.workers.dev/ . Free edition 20 games/600 activities; full edition 100/3000 remains protected. Localized home, Google sign-in interface, Paddle checkout, privacy, terms, refunds and institutions pages; actual English screenshots. Owner-authorized price USD 5.00 one-time, tax-inclusive Paddle price, quantity 1. Existing Paddle product pro_01m9b21htdqf8en0t0m19py6c3; USD price pri_01m9bd5t7mnggvtkxfzr68yyzr confirmed created in Live dashboard. Existing CLP price remains unchanged pending Spanish migration; the Spanish README and commercial plan document the decision (commits 0d664ae and 007919c). Live D1 copito-paddle-live is intended as shared license store for both languages; Spanish has not been migrated. Worker uses USD minor units 500 and refuses other currency/amount on English origin. No real payment, no new Sandbox or Flow development. Google origin, API credentials, webhook, domain approval and seller verification remain pending; Android commercial EN build and license delivery remain pending. Public endpoint verified free, checkout and policies HTTP 200 and full assets 403; checkout disabled. No paid service plan contracted. Tax-inclusive price is configured in Paddle, cross-border currency/tax handling must match server verification before activation. No repeat of previously established game tests.


### Aprobación de Paddle — 8 diciembre 2026
Se presentó correctamente la solicitud del dominio inglés copito-en.asesoresdeingenieria-cl.workers.dev. El panel Paddle Live muestra ambos dominios (inglés y español) In review y confirma Domain review request submitted. La revisión de dominios comienza una vez completado account setup. Gmail: únicamente acuse automático, plazo habitual 1–2 días hábiles, sin respuesta sustantiva de soporte sobre registro de persona natural chilena. No duplicar consultas. El titular autoriza continuar al recibir aprobación Paddle; no añadir exigencias tributarias ajenas a los requisitos comerciales de Paddle. Las obligaciones personales del titular son independientes. No seleccionar una entidad jurídica que no corresponda. No activar cobros antes de aprobación y conexión efectiva. Precio definitivo US$5, pago único.

## Incorporación QA bilingüe — 8 diciembre 2026
Se portaron los 44 juegos mejorados de QA; 36 archivos de origen ES y adaptaciones del overlay EN conservando las 39 narraciones corregidas. 27 nuevas guías QA inglesas con voz Piper original, 592 WAV verificados por hash. Regresión de 1.320/1.320 niveles de los 44 juegos y 8.365 interacciones, equivalencia de parámetros mecánicos de 3.000 niveles en los catálogos cargados en Brave (se excluyen campos textuales localizados). Pruebas y registro en rama qa-jugabilidad-100-v01. G072 explicita pedir permiso antes de un abrazo en ambos idiomas. No es certificación audiovisual integral. Sin cambios en versiones públicas, pagos o APK.
