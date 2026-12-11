# Copito: validación privada de voz Marin (ES, parcial)

Base: reinicio-094-es, 8a3ebf8f51daa2369ebd5a52e6723a1cc0dd471d. Esta rama no es el lote completo, no se fusiona y no cambia las ediciones publicadas, pagos ni licencias. Restantes pistas y efectos quedan originales.

- Bienvenida: v080/audio/es/welcome.wav. Abre Copito y toca **Prueba de voz IA**.
- Rimas G069: v080/audio/guide/r80-G069.wav. Reproduce en el mapa con **Descubre** y en el nivel con **Escucha**. Texto visible y pista utilizan la misma consigna.
- Voz sintética OpenAI.fm / Marin. Descripción aplicada: «Voz de mujer, cálida y alegre. Habla en español, como cuando invitas a jugar: ritmo ágil, palabras claras y pausas breves». Los MP3 originales y el mapa de guiones se conservan en el Drive privado del proyecto.
- La APK de verificación usa el paquete separado cl.copito.qa.marin.es; no reemplaza la aplicación instalada. Sin acceso a la red. Solo para validar dos pistas, no para distribución comercial.
- Compilar en Windows con JDK 17 y SDK 35: powershell -File qa/voz-marin-es/build-qa.ps1 -Output C:\ruta-nueva

## Validación
Android 15 (API 35), emulador ASUS: instalación, apertura local, catálogo de 100 juegos, botón de bienvenida, botón Descubre del mapa G069, entrada al nivel y repetición manual. Se verificó avance de la reproducción en ambos WAV y concordancia del texto visible. No se verificó aún en el teléfono físico.
