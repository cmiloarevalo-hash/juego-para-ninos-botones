# Reproducción de la compilación comercial revisada (Lenovo)
La compilación candidata ya generada está en C:\MCP-Lenovo\workspace\Copito-comercial-v03\dist; WAV y manifiestos en voices. No se distribuyen binarios de Piper ni pesos ONNX. Los archivos generados se conservan localmente y el repositorio conserva scripts y manifiestos; las voces nuevas no están todavía en Cloudflare.

Para regenerar en un directorio nuevo:
1. Instalar Piper TTS 1.9.0 con Python 3.12 (motor solo de construcción): python -m pip install piper-tts==1.9.0 onnxruntime==1.32.0.
2. Descargar es_ES-sharvard-medium.onnx, es_ES-sharvard-medium.onnx.json y MODEL_CARD desde https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/sharvard/medium . Verificar hashes del informe AUDITORIA_RECURSOS.md; no usar una variante anterior con base Lessac.
3. Desde la raíz: node comercial/derechos/voice-manifest.cjs v080 C:/ruta-nueva/voices
4. python comercial/derechos/generate-voices.py C:/ruta/es_ES-sharvard-medium.onnx C:/ruta-nueva/voices
5. node comercial/derechos/build-reviewed.cjs C:/ruta-nueva/dist C:/ruta-nueva/voices
6. Abrir dist/free/index.html o dist/full/index.html para evaluación local. Para pruebas automatizadas, definir COPITO_BROWSER a Brave/Chrome y ejecutar node comercial/derechos/reviewed-browser.cjs C:/ruta/evidence file:///C:/ruta-nueva/dist/free/index.html free (o full). En producción, usar directorio dist del constructor revisado, no backend/prepare.cjs aislado que conserva voces antiguas.
7. Antes de desplegar: comprobar escucha y autorización del titular; mantener cobros desactivados hasta resolver los requisitos comerciales y probar proveedor real.

Los manifiestos de evidencia registran el lote generado en Lenovo. Si se regenera, el audio puede no ser bit a bit idéntico por síntesis estocástica: generar el manifiesto nuevo con el mismo modelo identificado y verificarlo. Nunca sustituir créditos de terceros por licencia propietaria. No atribuir los WAV nuevos a Microsoft ni distribuir el motor GPL junto al juego. No se ha autorizado el uso exclusivo de la marca.
