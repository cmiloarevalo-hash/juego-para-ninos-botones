# Pruebas de pantalla completa v0.6.1
### Verificación en navegadores reales de escritorio — 7 de diciembre de 2026
ASUS Windows, URL pública v060/ de la corrección 0.6.1. Ventanas visibles, perfiles temporales y acciones automatizadas de usuario.
- Chrome 158.0.8127.90 y Brave 158.1.100.59: pantalla completa nativa concedida en G011 (nuevo) y G01 (original), pausa/continuar, salida al catálogo y fallback por permiso denegado o API ausente correctos; cero excepciones.
- Firefox 161.0.1 (Gecko): instalado mediante WinGet con hash del instalador verificado. Navegación, inicio de ambos tipos de juego, pausa y retorno correctos; la solicitud nativa fue denegada mientras document.hasFocus() era false pese a intentos de activar la ventana. Fallback funcional, cero excepciones del juego; fullscreen nativo en Firefox queda pendiente. No se cambió el código de juego para forzar permisos.
- Evidencia y scripts: v060/evidence/BROWSER_FULLSCREEN_061.md, v060/tests/fullscreen-headed.cjs y v060/tests/firefox061.cjs. Pruebas representativas, no 480 actividades en cada navegador. Safari/iPhone y Android físicos siguen pendientes.
