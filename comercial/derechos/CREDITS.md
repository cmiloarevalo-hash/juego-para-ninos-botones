# Créditos de recursos sonoros — edición comercial revisada

Cada grabación de animal se conserva como obra separada. No se restringen los derechos de redistribución concedidos por sus licencias. Adaptaciones: conversión PCM mono 22050 Hz, normalización, recorte, fundidos y repetición en llamadas breves cuando corresponde.

| WAV | Autor y obra original | Licencia de la grabación adaptada |
|---|---|---|
| bird.wav | Akum20 — [Birds chirping in a garden](https://commons.wikimedia.org/wiki/File:Birds_chirping_in_a_garden.ogg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| cow.wav | Secretlondon — [Mudchute cow 1](https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| cat.wav | Dan Crosby (Dcrosby) — [Meow](https://commons.wikimedia.org/wiki/File:Meow.ogg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| dog.wav | Broadbeer — [George vuf 1996](https://commons.wikimedia.org/wiki/File:George_vuf_1996.ogg) | Dominio público |
| sheep.wav | Eviatar Bach (InverseHypercube) — [Sheep bleat](https://commons.wikimedia.org/wiki/File:Sheep_bleat.ogg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| hen.wav | alys — [Hen announcing she's lain an egg](https://commons.wikimedia.org/wiki/File:Hen_announcing_shes_lain_an_egg.ogg) | Dominio público |
| frog.wav | Captainstork — [Oophaga pumilio call](https://commons.wikimedia.org/wiki/File:Oophaga_pumilio_call.ogg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

Los siete efectos bell, door, phone, clock, car, train y drum fueron sintetizados para Copito mediante funciones acústicas; no se tomaron grabaciones comerciales.

## Narración sintetizada (solo compilación revisada)
Textos del proyecto Copito, sintetizados localmente con Piper 1.9.0 y el modelo `es_ES-sharvard-medium`, hablante F (1), versión reentrenada desde `en_US-hifi_tts_92-medium` (no Lessac).
- Vincent Aubanel, Maria Luisa García Lecumberri y Martin Cooke (2014), **Sharvard_IJA**, consorcio LISTA. [Dataset y cita](https://doi.org/10.7488/ds/75). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- E. Bakhturina, V. Lavrukhin, B. Ginsburg y Y. Zhang (2021), **Hi-Fi Multi-Speaker English TTS Dataset**, NVIDIA Corporation; voz base de la lectora Cori Samuel (92), LibriVox. [Dataset](https://www.openslr.org/109/). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Modelo y ficha](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_ES/sharvard/medium), [Piper: guía de voces con datos de entrenamiento compatibles con uso comercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md). No se distribuyen el motor ni el modelo con el juego, solo los WAV producidos. La narración no representa a una persona real ni implica respaldo de los autores.

Los pictogramas Unicode se renderizan con las fuentes disponibles del dispositivo; no se distribuyen archivos de fuentes de Apple, Microsoft o Google. El código, los textos y el arte vectorial propios del proyecto se distinguen de los recursos de terceros. 

rain.wav y shaker.wav: efectos originales sintetizados mediante ruido filtrado y transitorios (qa/synthesize-effects.py); no contienen muestras externas.

Las ocho instrucciones de audio/qa se sintetizan con el mismo modelo Piper Sharvard, hablante F, y las mismas atribuciones. Generación reproducible en qa/generate-progression-voice.py.
