# Copito — English edition activity

**Separate English localization activity — 8 December 2026.**

- Activity: [#1 — Copito EN](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/issues/1)
- Branch: `idioma-ingles-copito-v01`
- [English playable preview instructions and status](idiomas/en/README.md)
- 100 games, 3,000 activities, 565 regenerated English voice files.
- Private web preview prepared; machine-assisted language review remains limited. No English commercial release or APK yet.
- The original Spanish commercial launch and Paddle decision remain unchanged.

---

# Copito — estado actual del proyecto

**Actualizado: 8 de diciembre de 2026. Estado: desarrollo funcional cerrado; pendiente de habilitación comercial.**

Paddle Live es el único motor de pago autorizado. Flow y todos los entornos Sandbox quedan suspendidos como líneas de trabajo comercial; sus respaldos históricos se conservan. El alcance está congelado: Copito Gratis (20 juegos y 600 actividades), Copito Completo (100 juegos y 3.000 actividades), dos cuadernos, acceso web y Android, identificación Google, pago único de $4.990 CLP con impuestos incluidos, sin suscripción ni anuncios.

## Únicas tres actividades pendientes de cierre

1. [ ] **Recibir la respuesta y aprobación de Paddle.** Confirmar el registro del vendedor como persona natural chilena y completar la aprobación comercial y del dominio. La consulta ya fue enviada a soporte; el producto y precio están registrados en Paddle Live.
2. [ ] **Conectar el pago real.** Integrar las credenciales y notificaciones de Paddle Live con las licencias existentes de web y Android, sin trasladar compras de prueba a producción.
3. [ ] **Publicar la versión comercial definitiva.** Habilitar el acceso de pago y distribuir la APK comercial una vez completados los dos puntos anteriores y comprobado el circuito indispensable de cobro y entrega.

No ampliar el alcance, rediseñar el producto, reabrir Flow/Sandbox ni repetir ensayos ya acreditados. No hay cobros reales habilitados todavía. La prioridad inmediata es la respuesta de Paddle.

- [Página actual de Copito (evaluación)](https://copito-commercial-test.asesoresdeingenieria-cl.workers.dev/)
- [Rama de cierre comercial](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/tree/comercial-copito-v01)
- [Plan comercial y decisión definitiva del titular](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones/blob/comercial-copito-v01/comercial/PLAN_COMERCIAL.md)
- [Versión estable ampliada v0.8.0](https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v080/)

---

## Antecedentes históricos del desarrollo

### Juego para niños — botones v0.5.0 (experimental)
Base de juego: v0.4.0, commit f880bb1e62a95fd6c3cda2e347b83a7515933d78 del sitio original. Los 300 niveles se conservan.
Hipótesis de usabilidad: representar la acción y el destino con dibujos concretos, colores diferenciados, posición estable y rótulos breves. Color no es el único indicador ni se presume que un niño de tres años comprenda todos los símbolos. Revisión de Icon Design Principles for Preschoolers (2012), Hidden symbols (2016), Hiniker et al. Touchscreen prompts for preschoolers (2015), Google Designing engaging apps y NN/g Design for Kids Based on Their Stage of Physical Development. Las asociaciones de colores elegidas son hipótesis de diseño, no resultados de ensayo psicológico.
Se conserva el sitio original. PWA y caché con identificadores independientes. Los logros del sitio anterior se toman como base si son accesibles en el mismo origen y se guardan por separado desde entonces. No se sincronizan entre sitios.
Prueba local en Chromium: 300/300 en modo preescolar con eventos sintéticos, hit-test y tiempo acelerado; no prueba con niños ni Safari físico.

## Repositorios, versiones y rutas
Este repositorio es parte de un proyecto con tres repositorios vinculados.
Consultar el [registro común del proyecto](REGISTRO_PROYECTO.md) antes de desarrollar o publicar.
- [Desarrollo Android (privado)](https://github.com/cmiloarevalo-hash/juego-de-jesus)
- [Web estable — repositorio](https://github.com/cmiloarevalo-hash/juego-para-ninos-web) | [Jugar v0.4.0](https://cmiloarevalo-hash.github.io/juego-para-ninos-web/)
- [Web experimental — repositorio](https://github.com/cmiloarevalo-hash/juego-para-ninos-botones) | [Jugar v0.5.0](https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/)

- [Web ampliada v0.6.0 — 100 minijuegos y 480 actividades](https://cmiloarevalo-hash.github.io/juego-para-ninos-botones/v060/)

## English commercial price update
English: US$5.00 one-time, new Paddle Live price configured. Public website: https://copito-en.asesoresdeingenieria-cl.workers.dev/ . Spanish migration to USD 5 remains pending in comercial-copito-v01. No real payments yet.
## SEO y marketing internacional — 08-12-2026
Precio único comercial definitivo US$5 (USD 500 centavos) para español e inglés. Sin activación de pagos. [Estrategia SEO y marketing](comercial/lanzamiento/SEO_MARKETING.md). La rama de jugabilidad QA permanece independiente.
