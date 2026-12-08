# Copito — estado actual del proyecto

**Actualizado: 8 de diciembre de 2026. Estado: desarrollo funcional cerrado; pendiente de habilitación comercial.**

Paddle Live es el único motor de pago autorizado. Flow y todos los entornos Sandbox quedan suspendidos como líneas de trabajo comercial; sus respaldos históricos se conservan. El alcance está congelado: Copito Gratis (20 juegos y 600 actividades), Copito Completo (100 juegos y 3.000 actividades), dos cuadernos, acceso web y Android, identificación Google, pago único de $4.990 CLP con impuestos incluidos, sin suscripción ni anuncios.



### Cambio de precio autorizado — 8 diciembre 2026
El titular fija el precio comercial futuro de Copito en **US$5 (USD 5.00, pago único)**, tanto para la edición inglesa como para la española. La edición inglesa debe prepararse directamente con USD 5. La edición española mantiene por ahora el importe publicado de $4.990 CLP; su migración a USD 5 queda pendiente dentro de la actividad existente de conectar el pago real Paddle Live. No habilitar cobros ni modificar el precio CLP actual hasta implementar ese cambio de forma coordinada. No se agrega una cuarta actividad de cierre. Paddle Live sigue siendo el único motor de pago autorizado.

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

## QA de jugabilidad (actividad #2)
Control de los 100 juegos en la rama qa-jugabilidad-100-v01. Registro y evidencias: [qa/JUGABILIDAD.md](qa/JUGABILIDAD.md). No modifica despliegues ni pagos.

### Resultado consolidado QA #2
100 juegos y 3.000 niveles con resolución funcional conforme. 25 rediseños, 19 mejoras específicas adicionales, 21.429 acciones de retest. [Informe de ejecución](qa/INFORME_REWORK.md) y [tabla maestra](qa/JUGABILIDAD.md). Cobertura funcional completa; coherencia pedagógica y percepción auditiva integral aún en observación. Rama aislada, sin publicación comercial.
