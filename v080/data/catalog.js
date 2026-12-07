const CATALOG={
    "schemaVersion":  1,
    "release":  "0.2-visual",
    "status":  "specification_not_implemented",
    "games":  [
                  {
                      "id":  "G01",
                      "key":  "catch",
                      "name":  "Lluvia de corazones",
                      "visual":  "Pradera luminosa, arcoíris, flores, canasta de mimbre y corazones con volumen",
                      "palette":  [
                                      "#BCE8FA",
                                      "#8AC86B",
                                      "#E65375"
                                  ],
                      "gesture":  "Arrastrar canasta horizontalmente; toque alternativo en modo tranquilo",
                      "unit":  "corazones",
                      "message":  "Jesús me ama por siempre",
                      "goals":  [
                                    5,
                                    8,
                                    10
                                ],
                      "special":  "Velocidad, intervalo de aparición y cantidad simultánea; sin penalización por objetos perdidos.",
                      "assets":  [
                                     "bg_meadow",
                                     "basket",
                                     "heart_pink",
                                     "heart_gold",
                                     "flower",
                                     "butterfly"
                                 ]
                  },
                  {
                      "id":  "G02",
                      "key":  "pop",
                      "name":  "Globos de alegría",
                      "visual":  "Fiesta en las nubes, banderines, globos pastel brillantes y confeti breve",
                      "palette":  [
                                      "#C8D9FF",
                                      "#F5A9B9",
                                      "#FFD166"
                                  ],
                      "gesture":  "Tocar globos grandes que flotan lentamente",
                      "unit":  "globos",
                      "message":  "Jesús es bueno",
                      "goals":  [
                                    8,
                                    10,
                                    12
                                ],
                      "special":  "Aumentar cantidad y movimiento; repartir en oleadas sin solapamiento.",
                      "assets":  [
                                     "bg_cloud_party",
                                     "balloon_pink",
                                     "balloon_blue",
                                     "balloon_gold",
                                     "balloon_lilac",
                                     "bunting"
                                 ]
                  },
                  {
                      "id":  "G03",
                      "key":  "find",
                      "name":  "Ovejitas escondidas",
                      "visual":  "Bosque cálido con arbustos, troncos, flores y ovejitas con orejas visibles",
                      "palette":  [
                                      "#D4F0EA",
                                      "#72AD83",
                                      "#E9C8A7"
                                  ],
                      "gesture":  "Tocar escondites para descubrir ovejitas",
                      "unit":  "ovejas",
                      "message":  "Jesús me cuida",
                      "goals":  [
                                    3,
                                    4,
                                    5
                                ],
                      "special":  "Agregar escondites vacíos y pistas; mostrar escenas por páginas de máximo 6 blancos.",
                      "assets":  [
                                     "bg_forest",
                                     "bush",
                                     "tree_trunk",
                                     "rock",
                                     "sheep",
                                     "leaf_hint"
                                 ]
                  },
                  {
                      "id":  "G04",
                      "key":  "puzzle",
                      "name":  "Rompecabezas del amor",
                      "visual":  "Mesa de cuento crema, marco de madera redondeado e ilustraciones bíblicas originales",
                      "palette":  [
                                      "#FFF8E8",
                                      "#D8C9F5",
                                      "#A87D55"
                                  ],
                      "gesture":  "Arrastrar pieza a silueta o tocar pieza y destino",
                      "unit":  "piezas",
                      "message":  "Jesús está conmigo",
                      "goals":  [
                                    4,
                                    6,
                                    8
                                ],
                      "special":  "Progresar en piezas y escenas; imagen guía siempre visible, páginas de piezas si hace falta.",
                      "assets":  [
                                     "bg_story_table",
                                     "puzzle_frame",
                                     "picture_lamb",
                                     "picture_pastor",
                                     "picture_family",
                                     "picture_garden"
                                 ]
                  },
                  {
                      "id":  "G05",
                      "key":  "trace",
                      "name":  "Sigue la luz",
                      "visual":  "Sendero mágico entre colinas, puentes seguros, huellas luminosas, estrellas y luciérnagas",
                      "palette":  [
                                      "#D8C9F5",
                                      "#B8E6D4",
                                      "#FFD166"
                                  ],
                      "gesture":  "Arrastrar a Copito por camino ancho o tocar el siguiente hito",
                      "unit":  "estrellas",
                      "message":  "Jesús me acompaña",
                      "goals":  [
                                    5,
                                    7,
                                    9
                                ],
                      "special":  "Curvas y tramos nuevos sin caída ni pérdida de progreso.",
                      "assets":  [
                                     "bg_light_trail",
                                     "path_tiles",
                                     "footprint",
                                     "star",
                                     "bridge",
                                     "firefly"
                                 ]
                  },
                  {
                      "id":  "G06",
                      "key":  "grow",
                      "name":  "El jardín del amor",
                      "visual":  "Huerto florido, macetas de terracota, regadera menta, semillas y mariposas",
                      "palette":  [
                                      "#B8E6D4",
                                      "#F5A9B9",
                                      "#F4D7A1"
                                  ],
                      "gesture":  "Tocar planta o arrastrar regadera hasta la maceta",
                      "unit":  "plantas",
                      "message":  "Jesús me enseña a cuidar",
                      "goals":  [
                                    3,
                                    4,
                                    5
                                ],
                      "special":  "Más plantas y etapas de crecimiento; sin marchitar por inactividad.",
                      "assets":  [
                                     "bg_garden",
                                     "pot",
                                     "seed",
                                     "sprout",
                                     "flower",
                                     "watering_can",
                                     "water_drop"
                                 ]
                  },
                  {
                      "id":  "G07",
                      "key":  "deliver",
                      "name":  "Regala amor",
                      "visual":  "Picnic y pequeña aldea, animales amigos, frutas, regalos y cestas",
                      "palette":  [
                                      "#F4D7A1",
                                      "#8AC86B",
                                      "#E65375"
                                  ],
                      "gesture":  "Arrastrar o tocar objeto y destinatario con pictograma",
                      "unit":  "entregas",
                      "message":  "Jesús me enseña a compartir",
                      "goals":  [
                                    3,
                                    4,
                                    6
                                ],
                      "special":  "Aumentar destinatarios y tipos de objetos; fruta, regalos y ayuda como variantes.",
                      "assets":  [
                                     "bg_picnic_village",
                                     "rabbit",
                                     "bird",
                                     "sheep",
                                     "apple",
                                     "carrot",
                                     "gift",
                                     "basket"
                                 ]
                  },
                  {
                      "id":  "G08",
                      "key":  "memory",
                      "name":  "Parejas del arca",
                      "visual":  "Arca de madera junto a río tranquilo, cartas crema y animales originales",
                      "palette":  [
                                      "#7FCAD8",
                                      "#A87D55",
                                      "#FFF8E8"
                                  ],
                      "gesture":  "Tocar dos cartas para encontrar parejas",
                      "unit":  "parejas",
                      "message":  "Jesús nos enseña a cuidar",
                      "goals":  [
                                    2,
                                    3,
                                    4
                                ],
                      "special":  "Más parejas y variaciones por tablero; no límite de intentos.",
                      "assets":  [
                                     "bg_ark_river",
                                     "card_back",
                                     "card_lamb",
                                     "card_rabbit",
                                     "card_bird",
                                     "card_fish",
                                     "card_elephant",
                                     "card_giraffe"
                                 ]
                  },
                  {
                      "id":  "G09",
                      "key":  "sort",
                      "name":  "Arcoíris de colores",
                      "visual":  "Taller de arcoíris con nubes, franjas de colores, estrellas y ranuras con símbolos",
                      "palette":  [
                                      "#D8C9F5",
                                      "#BCE8FA",
                                      "#FFD166"
                                  ],
                      "gesture":  "Arrastrar o tocar objeto y ranura correspondiente",
                      "unit":  "objetos",
                      "message":  "Jesús cumple sus promesas",
                      "goals":  [
                                    4,
                                    5,
                                    7
                                ],
                      "special":  "Ordenar por forma y color combinados; no usar color como única clave.",
                      "assets":  [
                                     "bg_rainbow_workshop",
                                     "rainbow_band",
                                     "shape_circle",
                                     "shape_star",
                                     "shape_heart",
                                     "slot",
                                     "cloud"
                                 ]
                  },
                  {
                      "id":  "G10",
                      "key":  "stack",
                      "name":  "Construye sobre la roca",
                      "visual":  "Taller exterior de construcción, roca estable, bloques de madera y tejados pastel",
                      "palette":  [
                                      "#E9C8A7",
                                      "#8AC86B",
                                      "#347BAA"
                                  ],
                      "gesture":  "Arrastrar o tocar bloque y silueta de colocación",
                      "unit":  "bloques",
                      "message":  "Jesús me ama por siempre",
                      "goals":  [
                                    4,
                                    6,
                                    8
                                ],
                      "special":  "Construcciones más elaboradas por etapas, sin derrumbes ni física punitiva.",
                      "assets":  [
                                     "bg_building_yard",
                                     "rock_base",
                                     "block_square",
                                     "block_rect",
                                     "roof",
                                     "window",
                                     "door",
                                     "tree_decoration"
                                 ]
                  }
              ],
    "levels":  [
                   {
                       "id":  "G01-L01",
                       "gameId":  "G01",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  5,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  5,
                                      "fallSpeed":  70,
                                      "spawnMs":  1600,
                                      "maxActive":  2,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L02"
                   },
                   {
                       "id":  "G01-L02",
                       "gameId":  "G01",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  8,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  8,
                                      "fallSpeed":  72,
                                      "spawnMs":  1585,
                                      "maxActive":  2,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L03"
                   },
                   {
                       "id":  "G01-L03",
                       "gameId":  "G01",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  10,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  10,
                                      "fallSpeed":  74,
                                      "spawnMs":  1570,
                                      "maxActive":  2,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L04"
                   },
                   {
                       "id":  "G01-L04",
                       "gameId":  "G01",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  10,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  10,
                                      "fallSpeed":  76,
                                      "spawnMs":  1555,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L05"
                   },
                   {
                       "id":  "G01-L05",
                       "gameId":  "G01",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  10,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  10,
                                      "fallSpeed":  78,
                                      "spawnMs":  1540,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L06"
                   },
                   {
                       "id":  "G01-L06",
                       "gameId":  "G01",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  11,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  11,
                                      "fallSpeed":  80,
                                      "spawnMs":  1525,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L07"
                   },
                   {
                       "id":  "G01-L07",
                       "gameId":  "G01",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  12,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  12,
                                      "fallSpeed":  82,
                                      "spawnMs":  1510,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L08"
                   },
                   {
                       "id":  "G01-L08",
                       "gameId":  "G01",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  12,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  12,
                                      "fallSpeed":  84,
                                      "spawnMs":  1495,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L09"
                   },
                   {
                       "id":  "G01-L09",
                       "gameId":  "G01",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  13,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  13,
                                      "fallSpeed":  86,
                                      "spawnMs":  1480,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L10"
                   },
                   {
                       "id":  "G01-L10",
                       "gameId":  "G01",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g01_amor",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  13,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  13,
                                      "fallSpeed":  88,
                                      "spawnMs":  1465,
                                      "maxActive":  3,
                                      "objectSize":  54,
                                      "basketWidth":  100
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L11"
                   },
                   {
                       "id":  "G01-L11",
                       "gameId":  "G01",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  14,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  14,
                                      "fallSpeed":  90,
                                      "spawnMs":  1450,
                                      "maxActive":  3,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L12"
                   },
                   {
                       "id":  "G01-L12",
                       "gameId":  "G01",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  15,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  15,
                                      "fallSpeed":  92,
                                      "spawnMs":  1435,
                                      "maxActive":  3,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L13"
                   },
                   {
                       "id":  "G01-L13",
                       "gameId":  "G01",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  15,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  15,
                                      "fallSpeed":  94,
                                      "spawnMs":  1420,
                                      "maxActive":  3,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L14"
                   },
                   {
                       "id":  "G01-L14",
                       "gameId":  "G01",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  15,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  15,
                                      "fallSpeed":  96,
                                      "spawnMs":  1405,
                                      "maxActive":  3,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L15"
                   },
                   {
                       "id":  "G01-L15",
                       "gameId":  "G01",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  17,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  17,
                                      "fallSpeed":  98,
                                      "spawnMs":  1390,
                                      "maxActive":  3,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L16"
                   },
                   {
                       "id":  "G01-L16",
                       "gameId":  "G01",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  17,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  17,
                                      "fallSpeed":  100,
                                      "spawnMs":  1375,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L17"
                   },
                   {
                       "id":  "G01-L17",
                       "gameId":  "G01",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  17,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  17,
                                      "fallSpeed":  102,
                                      "spawnMs":  1360,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L18"
                   },
                   {
                       "id":  "G01-L18",
                       "gameId":  "G01",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  18,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  18,
                                      "fallSpeed":  104,
                                      "spawnMs":  1345,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L19"
                   },
                   {
                       "id":  "G01-L19",
                       "gameId":  "G01",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  19,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  19,
                                      "fallSpeed":  106,
                                      "spawnMs":  1330,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L20"
                   },
                   {
                       "id":  "G01-L20",
                       "gameId":  "G01",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g01_bondad",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  19,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  19,
                                      "fallSpeed":  108,
                                      "spawnMs":  1315,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L21"
                   },
                   {
                       "id":  "G01-L21",
                       "gameId":  "G01",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  20,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  20,
                                      "fallSpeed":  110,
                                      "spawnMs":  1300,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L22"
                   },
                   {
                       "id":  "G01-L22",
                       "gameId":  "G01",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  20,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  20,
                                      "fallSpeed":  112,
                                      "spawnMs":  1285,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L23"
                   },
                   {
                       "id":  "G01-L23",
                       "gameId":  "G01",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  21,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  21,
                                      "fallSpeed":  114,
                                      "spawnMs":  1270,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L24"
                   },
                   {
                       "id":  "G01-L24",
                       "gameId":  "G01",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  22,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  22,
                                      "fallSpeed":  116,
                                      "spawnMs":  1255,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L25"
                   },
                   {
                       "id":  "G01-L25",
                       "gameId":  "G01",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  22,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  22,
                                      "fallSpeed":  118,
                                      "spawnMs":  1240,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L26"
                   },
                   {
                       "id":  "G01-L26",
                       "gameId":  "G01",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  22,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  22,
                                      "fallSpeed":  120,
                                      "spawnMs":  1225,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L27"
                   },
                   {
                       "id":  "G01-L27",
                       "gameId":  "G01",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  24,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  24,
                                      "fallSpeed":  122,
                                      "spawnMs":  1210,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L28"
                   },
                   {
                       "id":  "G01-L28",
                       "gameId":  "G01",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  24,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  24,
                                      "fallSpeed":  124,
                                      "spawnMs":  1195,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L29"
                   },
                   {
                       "id":  "G01-L29",
                       "gameId":  "G01",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  24,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  24,
                                      "fallSpeed":  126,
                                      "spawnMs":  1180,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G01-L30"
                   },
                   {
                       "id":  "G01-L30",
                       "gameId":  "G01",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g01_alegria",
                       "status":  "playable",
                       "mechanic":  "catch",
                       "goal":  25,
                       "unit":  "corazones",
                       "params":  {
                                      "goal":  25,
                                      "fallSpeed":  128,
                                      "spawnMs":  1165,
                                      "maxActive":  4,
                                      "objectSize":  50,
                                      "basketWidth":  96
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  null
                   },
                   {
                       "id":  "G02-L01",
                       "gameId":  "G02",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  8,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  8,
                                      "maxActive":  4,
                                      "driftSpeed":  11,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L02"
                   },
                   {
                       "id":  "G02-L02",
                       "gameId":  "G02",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  10,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  10,
                                      "maxActive":  4,
                                      "driftSpeed":  12,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L03"
                   },
                   {
                       "id":  "G02-L03",
                       "gameId":  "G02",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  12,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  12,
                                      "maxActive":  4,
                                      "driftSpeed":  13,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L04"
                   },
                   {
                       "id":  "G02-L04",
                       "gameId":  "G02",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  12,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  12,
                                      "maxActive":  5,
                                      "driftSpeed":  14,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L05"
                   },
                   {
                       "id":  "G02-L05",
                       "gameId":  "G02",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  12,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  12,
                                      "maxActive":  5,
                                      "driftSpeed":  15,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L06"
                   },
                   {
                       "id":  "G02-L06",
                       "gameId":  "G02",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  13,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  13,
                                      "maxActive":  5,
                                      "driftSpeed":  16,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L07"
                   },
                   {
                       "id":  "G02-L07",
                       "gameId":  "G02",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  14,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  14,
                                      "maxActive":  5,
                                      "driftSpeed":  17,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L08"
                   },
                   {
                       "id":  "G02-L08",
                       "gameId":  "G02",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  14,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  14,
                                      "maxActive":  5,
                                      "driftSpeed":  18,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L09"
                   },
                   {
                       "id":  "G02-L09",
                       "gameId":  "G02",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  15,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  15,
                                      "maxActive":  5,
                                      "driftSpeed":  19,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L10"
                   },
                   {
                       "id":  "G02-L10",
                       "gameId":  "G02",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g02_amor",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  15,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  15,
                                      "maxActive":  5,
                                      "driftSpeed":  20,
                                      "diameter":  68
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L11"
                   },
                   {
                       "id":  "G02-L11",
                       "gameId":  "G02",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  16,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  16,
                                      "maxActive":  5,
                                      "driftSpeed":  21,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L12"
                   },
                   {
                       "id":  "G02-L12",
                       "gameId":  "G02",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  17,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  17,
                                      "maxActive":  5,
                                      "driftSpeed":  22,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L13"
                   },
                   {
                       "id":  "G02-L13",
                       "gameId":  "G02",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  17,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  17,
                                      "maxActive":  5,
                                      "driftSpeed":  23,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L14"
                   },
                   {
                       "id":  "G02-L14",
                       "gameId":  "G02",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  17,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  17,
                                      "maxActive":  5,
                                      "driftSpeed":  24,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L15"
                   },
                   {
                       "id":  "G02-L15",
                       "gameId":  "G02",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  19,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  19,
                                      "maxActive":  5,
                                      "driftSpeed":  25,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L16"
                   },
                   {
                       "id":  "G02-L16",
                       "gameId":  "G02",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  19,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  19,
                                      "maxActive":  6,
                                      "driftSpeed":  26,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L17"
                   },
                   {
                       "id":  "G02-L17",
                       "gameId":  "G02",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  19,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  19,
                                      "maxActive":  6,
                                      "driftSpeed":  27,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L18"
                   },
                   {
                       "id":  "G02-L18",
                       "gameId":  "G02",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  20,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  20,
                                      "maxActive":  6,
                                      "driftSpeed":  28,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L19"
                   },
                   {
                       "id":  "G02-L19",
                       "gameId":  "G02",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  21,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  21,
                                      "maxActive":  6,
                                      "driftSpeed":  29,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L20"
                   },
                   {
                       "id":  "G02-L20",
                       "gameId":  "G02",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g02_bondad",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  21,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  21,
                                      "maxActive":  6,
                                      "driftSpeed":  30,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L21"
                   },
                   {
                       "id":  "G02-L21",
                       "gameId":  "G02",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  22,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  22,
                                      "maxActive":  6,
                                      "driftSpeed":  31,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L22"
                   },
                   {
                       "id":  "G02-L22",
                       "gameId":  "G02",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  22,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  22,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L23"
                   },
                   {
                       "id":  "G02-L23",
                       "gameId":  "G02",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  23,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  23,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L24"
                   },
                   {
                       "id":  "G02-L24",
                       "gameId":  "G02",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  24,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  24,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L25"
                   },
                   {
                       "id":  "G02-L25",
                       "gameId":  "G02",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  24,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  24,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L26"
                   },
                   {
                       "id":  "G02-L26",
                       "gameId":  "G02",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  24,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  24,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L27"
                   },
                   {
                       "id":  "G02-L27",
                       "gameId":  "G02",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  26,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  26,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L28"
                   },
                   {
                       "id":  "G02-L28",
                       "gameId":  "G02",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  26,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  26,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L29"
                   },
                   {
                       "id":  "G02-L29",
                       "gameId":  "G02",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  26,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  26,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  "G02-L30"
                   },
                   {
                       "id":  "G02-L30",
                       "gameId":  "G02",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g02_alegria",
                       "status":  "playable",
                       "mechanic":  "pop",
                       "goal":  27,
                       "unit":  "globos",
                       "params":  {
                                      "goal":  27,
                                      "maxActive":  6,
                                      "driftSpeed":  32,
                                      "diameter":  62
                                  },
                       "message":  "Jesús es bueno",
                       "next":  null
                   },
                   {
                       "id":  "G03-L01",
                       "gameId":  "G03",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  3,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  3,
                                      "emptySpots":  0,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L02"
                   },
                   {
                       "id":  "G03-L02",
                       "gameId":  "G03",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  4,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  4,
                                      "emptySpots":  1,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L03"
                   },
                   {
                       "id":  "G03-L03",
                       "gameId":  "G03",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  5,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  5,
                                      "emptySpots":  2,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L04"
                   },
                   {
                       "id":  "G03-L04",
                       "gameId":  "G03",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  5,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  5,
                                      "emptySpots":  2,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L05"
                   },
                   {
                       "id":  "G03-L05",
                       "gameId":  "G03",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  5,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  5,
                                      "emptySpots":  2,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L06"
                   },
                   {
                       "id":  "G03-L06",
                       "gameId":  "G03",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  6,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  6,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L07"
                   },
                   {
                       "id":  "G03-L07",
                       "gameId":  "G03",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  6,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  6,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L08"
                   },
                   {
                       "id":  "G03-L08",
                       "gameId":  "G03",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  6,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  6,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L09"
                   },
                   {
                       "id":  "G03-L09",
                       "gameId":  "G03",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  7,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  7,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L10"
                   },
                   {
                       "id":  "G03-L10",
                       "gameId":  "G03",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g03_amor",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  7,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  7,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  4000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L11"
                   },
                   {
                       "id":  "G03-L11",
                       "gameId":  "G03",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  7,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  7,
                                      "emptySpots":  3,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L12"
                   },
                   {
                       "id":  "G03-L12",
                       "gameId":  "G03",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  8,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  8,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L13"
                   },
                   {
                       "id":  "G03-L13",
                       "gameId":  "G03",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  8,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  8,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L14"
                   },
                   {
                       "id":  "G03-L14",
                       "gameId":  "G03",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  8,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  8,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L15"
                   },
                   {
                       "id":  "G03-L15",
                       "gameId":  "G03",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  9,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  9,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L16"
                   },
                   {
                       "id":  "G03-L16",
                       "gameId":  "G03",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  9,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  9,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L17"
                   },
                   {
                       "id":  "G03-L17",
                       "gameId":  "G03",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  9,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  9,
                                      "emptySpots":  4,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L18"
                   },
                   {
                       "id":  "G03-L18",
                       "gameId":  "G03",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  10,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  10,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L19"
                   },
                   {
                       "id":  "G03-L19",
                       "gameId":  "G03",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  10,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  10,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L20"
                   },
                   {
                       "id":  "G03-L20",
                       "gameId":  "G03",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g03_bondad",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  10,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  10,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L21"
                   },
                   {
                       "id":  "G03-L21",
                       "gameId":  "G03",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  11,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  11,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L22"
                   },
                   {
                       "id":  "G03-L22",
                       "gameId":  "G03",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  11,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  11,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L23"
                   },
                   {
                       "id":  "G03-L23",
                       "gameId":  "G03",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  11,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  11,
                                      "emptySpots":  5,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L24"
                   },
                   {
                       "id":  "G03-L24",
                       "gameId":  "G03",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  12,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  12,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L25"
                   },
                   {
                       "id":  "G03-L25",
                       "gameId":  "G03",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  12,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  12,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L26"
                   },
                   {
                       "id":  "G03-L26",
                       "gameId":  "G03",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  12,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  12,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L27"
                   },
                   {
                       "id":  "G03-L27",
                       "gameId":  "G03",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  13,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  13,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L28"
                   },
                   {
                       "id":  "G03-L28",
                       "gameId":  "G03",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  13,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  13,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L29"
                   },
                   {
                       "id":  "G03-L29",
                       "gameId":  "G03",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  13,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  13,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  "G03-L30"
                   },
                   {
                       "id":  "G03-L30",
                       "gameId":  "G03",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g03_alegria",
                       "status":  "playable",
                       "mechanic":  "find",
                       "goal":  14,
                       "unit":  "ovejas",
                       "params":  {
                                      "goal":  14,
                                      "emptySpots":  6,
                                      "maxSpotsPerScene":  6,
                                      "hintAfterMs":  6000
                                  },
                       "message":  "Jesús me cuida",
                       "next":  null
                   },
                   {
                       "id":  "G04-L01",
                       "gameId":  "G04",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  4,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  4,
                                      "pieceCount":  4,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L02"
                   },
                   {
                       "id":  "G04-L02",
                       "gameId":  "G04",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  6,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  6,
                                      "pieceCount":  6,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L03"
                   },
                   {
                       "id":  "G04-L03",
                       "gameId":  "G04",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  8,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  8,
                                      "pieceCount":  8,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L04"
                   },
                   {
                       "id":  "G04-L04",
                       "gameId":  "G04",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  8,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  8,
                                      "pieceCount":  8,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L05"
                   },
                   {
                       "id":  "G04-L05",
                       "gameId":  "G04",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  8,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  8,
                                      "pieceCount":  8,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L06"
                   },
                   {
                       "id":  "G04-L06",
                       "gameId":  "G04",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  9,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  9,
                                      "pieceCount":  9,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L07"
                   },
                   {
                       "id":  "G04-L07",
                       "gameId":  "G04",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  9,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  9,
                                      "pieceCount":  9,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L08"
                   },
                   {
                       "id":  "G04-L08",
                       "gameId":  "G04",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  9,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  9,
                                      "pieceCount":  9,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L09"
                   },
                   {
                       "id":  "G04-L09",
                       "gameId":  "G04",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  10,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  10,
                                      "pieceCount":  10,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L10"
                   },
                   {
                       "id":  "G04-L10",
                       "gameId":  "G04",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g04_amor",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  10,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  10,
                                      "pieceCount":  10,
                                      "snapRadius":  28,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.55
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L11"
                   },
                   {
                       "id":  "G04-L11",
                       "gameId":  "G04",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  10,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  10,
                                      "pieceCount":  10,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L12"
                   },
                   {
                       "id":  "G04-L12",
                       "gameId":  "G04",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  11,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  11,
                                      "pieceCount":  11,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L13"
                   },
                   {
                       "id":  "G04-L13",
                       "gameId":  "G04",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  11,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  11,
                                      "pieceCount":  11,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L14"
                   },
                   {
                       "id":  "G04-L14",
                       "gameId":  "G04",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  11,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  11,
                                      "pieceCount":  11,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L15"
                   },
                   {
                       "id":  "G04-L15",
                       "gameId":  "G04",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  12,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  12,
                                      "pieceCount":  12,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L16"
                   },
                   {
                       "id":  "G04-L16",
                       "gameId":  "G04",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  12,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  12,
                                      "pieceCount":  12,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L17"
                   },
                   {
                       "id":  "G04-L17",
                       "gameId":  "G04",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  12,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  12,
                                      "pieceCount":  12,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L18"
                   },
                   {
                       "id":  "G04-L18",
                       "gameId":  "G04",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  13,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  13,
                                      "pieceCount":  13,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L19"
                   },
                   {
                       "id":  "G04-L19",
                       "gameId":  "G04",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  13,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  13,
                                      "pieceCount":  13,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L20"
                   },
                   {
                       "id":  "G04-L20",
                       "gameId":  "G04",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g04_bondad",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  13,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  13,
                                      "pieceCount":  13,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L21"
                   },
                   {
                       "id":  "G04-L21",
                       "gameId":  "G04",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  14,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  14,
                                      "pieceCount":  14,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L22"
                   },
                   {
                       "id":  "G04-L22",
                       "gameId":  "G04",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  14,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  14,
                                      "pieceCount":  14,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L23"
                   },
                   {
                       "id":  "G04-L23",
                       "gameId":  "G04",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  14,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  14,
                                      "pieceCount":  14,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L24"
                   },
                   {
                       "id":  "G04-L24",
                       "gameId":  "G04",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  15,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  15,
                                      "pieceCount":  15,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L25"
                   },
                   {
                       "id":  "G04-L25",
                       "gameId":  "G04",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  15,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  15,
                                      "pieceCount":  15,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L26"
                   },
                   {
                       "id":  "G04-L26",
                       "gameId":  "G04",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  15,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  15,
                                      "pieceCount":  15,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L27"
                   },
                   {
                       "id":  "G04-L27",
                       "gameId":  "G04",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  16,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  16,
                                      "pieceCount":  16,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L28"
                   },
                   {
                       "id":  "G04-L28",
                       "gameId":  "G04",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  16,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  16,
                                      "pieceCount":  16,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L29"
                   },
                   {
                       "id":  "G04-L29",
                       "gameId":  "G04",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  16,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  16,
                                      "pieceCount":  16,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  "G04-L30"
                   },
                   {
                       "id":  "G04-L30",
                       "gameId":  "G04",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g04_alegria",
                       "status":  "playable",
                       "mechanic":  "puzzle",
                       "goal":  17,
                       "unit":  "piezas",
                       "params":  {
                                      "goal":  17,
                                      "pieceCount":  17,
                                      "snapRadius":  24,
                                      "visibleTrayMax":  6,
                                      "guideOpacity":  0.35
                                  },
                       "message":  "Jesús está conmigo",
                       "next":  null
                   },
                   {
                       "id":  "G05-L01",
                       "gameId":  "G05",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  5,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  5,
                                      "waypoints":  5,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L02"
                   },
                   {
                       "id":  "G05-L02",
                       "gameId":  "G05",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  7,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  7,
                                      "waypoints":  7,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L03"
                   },
                   {
                       "id":  "G05-L03",
                       "gameId":  "G05",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  9,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  9,
                                      "waypoints":  9,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L04"
                   },
                   {
                       "id":  "G05-L04",
                       "gameId":  "G05",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  9,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  9,
                                      "waypoints":  9,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L05"
                   },
                   {
                       "id":  "G05-L05",
                       "gameId":  "G05",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  9,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  9,
                                      "waypoints":  9,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L06"
                   },
                   {
                       "id":  "G05-L06",
                       "gameId":  "G05",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  10,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  10,
                                      "waypoints":  10,
                                      "pathWidth":  84,
                                      "segments":  1,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L07"
                   },
                   {
                       "id":  "G05-L07",
                       "gameId":  "G05",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  10,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  10,
                                      "waypoints":  10,
                                      "pathWidth":  84,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L08"
                   },
                   {
                       "id":  "G05-L08",
                       "gameId":  "G05",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  10,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  10,
                                      "waypoints":  10,
                                      "pathWidth":  84,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L09"
                   },
                   {
                       "id":  "G05-L09",
                       "gameId":  "G05",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  11,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  11,
                                      "waypoints":  11,
                                      "pathWidth":  84,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L10"
                   },
                   {
                       "id":  "G05-L10",
                       "gameId":  "G05",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g05_amor",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  11,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  11,
                                      "waypoints":  11,
                                      "pathWidth":  84,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L11"
                   },
                   {
                       "id":  "G05-L11",
                       "gameId":  "G05",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  11,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  11,
                                      "waypoints":  11,
                                      "pathWidth":  72,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L12"
                   },
                   {
                       "id":  "G05-L12",
                       "gameId":  "G05",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  12,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  12,
                                      "waypoints":  12,
                                      "pathWidth":  72,
                                      "segments":  2,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L13"
                   },
                   {
                       "id":  "G05-L13",
                       "gameId":  "G05",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  12,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  12,
                                      "waypoints":  12,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L14"
                   },
                   {
                       "id":  "G05-L14",
                       "gameId":  "G05",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  12,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  12,
                                      "waypoints":  12,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L15"
                   },
                   {
                       "id":  "G05-L15",
                       "gameId":  "G05",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  13,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  13,
                                      "waypoints":  13,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L16"
                   },
                   {
                       "id":  "G05-L16",
                       "gameId":  "G05",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  13,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  13,
                                      "waypoints":  13,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L17"
                   },
                   {
                       "id":  "G05-L17",
                       "gameId":  "G05",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  13,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  13,
                                      "waypoints":  13,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L18"
                   },
                   {
                       "id":  "G05-L18",
                       "gameId":  "G05",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  14,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  14,
                                      "waypoints":  14,
                                      "pathWidth":  72,
                                      "segments":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L19"
                   },
                   {
                       "id":  "G05-L19",
                       "gameId":  "G05",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  14,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  14,
                                      "waypoints":  14,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L20"
                   },
                   {
                       "id":  "G05-L20",
                       "gameId":  "G05",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g05_bondad",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  14,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  14,
                                      "waypoints":  14,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L21"
                   },
                   {
                       "id":  "G05-L21",
                       "gameId":  "G05",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  15,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  15,
                                      "waypoints":  15,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L22"
                   },
                   {
                       "id":  "G05-L22",
                       "gameId":  "G05",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  15,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  15,
                                      "waypoints":  15,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L23"
                   },
                   {
                       "id":  "G05-L23",
                       "gameId":  "G05",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  15,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  15,
                                      "waypoints":  15,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L24"
                   },
                   {
                       "id":  "G05-L24",
                       "gameId":  "G05",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  16,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  16,
                                      "waypoints":  16,
                                      "pathWidth":  72,
                                      "segments":  4,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L25"
                   },
                   {
                       "id":  "G05-L25",
                       "gameId":  "G05",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  16,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  16,
                                      "waypoints":  16,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L26"
                   },
                   {
                       "id":  "G05-L26",
                       "gameId":  "G05",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  16,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  16,
                                      "waypoints":  16,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L27"
                   },
                   {
                       "id":  "G05-L27",
                       "gameId":  "G05",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  17,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  17,
                                      "waypoints":  17,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L28"
                   },
                   {
                       "id":  "G05-L28",
                       "gameId":  "G05",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  17,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  17,
                                      "waypoints":  17,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L29"
                   },
                   {
                       "id":  "G05-L29",
                       "gameId":  "G05",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  17,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  17,
                                      "waypoints":  17,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  "G05-L30"
                   },
                   {
                       "id":  "G05-L30",
                       "gameId":  "G05",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g05_alegria",
                       "status":  "playable",
                       "mechanic":  "trace",
                       "goal":  18,
                       "unit":  "estrellas",
                       "params":  {
                                      "goal":  18,
                                      "waypoints":  18,
                                      "pathWidth":  72,
                                      "segments":  5,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me acompaña",
                       "next":  null
                   },
                   {
                       "id":  "G06-L01",
                       "gameId":  "G06",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  3,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  3,
                                      "actionsPerPlant":  1,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L02"
                   },
                   {
                       "id":  "G06-L02",
                       "gameId":  "G06",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  4,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  4,
                                      "actionsPerPlant":  1,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L03"
                   },
                   {
                       "id":  "G06-L03",
                       "gameId":  "G06",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  5,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  5,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L04"
                   },
                   {
                       "id":  "G06-L04",
                       "gameId":  "G06",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  5,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  5,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L05"
                   },
                   {
                       "id":  "G06-L05",
                       "gameId":  "G06",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  5,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  5,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L06"
                   },
                   {
                       "id":  "G06-L06",
                       "gameId":  "G06",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  6,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  6,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L07"
                   },
                   {
                       "id":  "G06-L07",
                       "gameId":  "G06",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  6,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  6,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L08"
                   },
                   {
                       "id":  "G06-L08",
                       "gameId":  "G06",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  6,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  6,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L09"
                   },
                   {
                       "id":  "G06-L09",
                       "gameId":  "G06",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  7,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  7,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L10"
                   },
                   {
                       "id":  "G06-L10",
                       "gameId":  "G06",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g06_amor",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  7,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  7,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L11"
                   },
                   {
                       "id":  "G06-L11",
                       "gameId":  "G06",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  7,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  7,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L12"
                   },
                   {
                       "id":  "G06-L12",
                       "gameId":  "G06",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  8,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  8,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L13"
                   },
                   {
                       "id":  "G06-L13",
                       "gameId":  "G06",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  8,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  8,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L14"
                   },
                   {
                       "id":  "G06-L14",
                       "gameId":  "G06",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  8,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  8,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L15"
                   },
                   {
                       "id":  "G06-L15",
                       "gameId":  "G06",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  9,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  9,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L16"
                   },
                   {
                       "id":  "G06-L16",
                       "gameId":  "G06",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  9,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  9,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L17"
                   },
                   {
                       "id":  "G06-L17",
                       "gameId":  "G06",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  9,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  9,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L18"
                   },
                   {
                       "id":  "G06-L18",
                       "gameId":  "G06",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  10,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  10,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L19"
                   },
                   {
                       "id":  "G06-L19",
                       "gameId":  "G06",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  10,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  10,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L20"
                   },
                   {
                       "id":  "G06-L20",
                       "gameId":  "G06",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g06_bondad",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  10,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  10,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L21"
                   },
                   {
                       "id":  "G06-L21",
                       "gameId":  "G06",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  11,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  11,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L22"
                   },
                   {
                       "id":  "G06-L22",
                       "gameId":  "G06",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  11,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  11,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L23"
                   },
                   {
                       "id":  "G06-L23",
                       "gameId":  "G06",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  11,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  11,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L24"
                   },
                   {
                       "id":  "G06-L24",
                       "gameId":  "G06",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  12,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  12,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L25"
                   },
                   {
                       "id":  "G06-L25",
                       "gameId":  "G06",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  12,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  12,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L26"
                   },
                   {
                       "id":  "G06-L26",
                       "gameId":  "G06",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  12,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  12,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L27"
                   },
                   {
                       "id":  "G06-L27",
                       "gameId":  "G06",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  13,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  13,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L28"
                   },
                   {
                       "id":  "G06-L28",
                       "gameId":  "G06",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  13,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  13,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L29"
                   },
                   {
                       "id":  "G06-L29",
                       "gameId":  "G06",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  13,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  13,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  "G06-L30"
                   },
                   {
                       "id":  "G06-L30",
                       "gameId":  "G06",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g06_alegria",
                       "status":  "playable",
                       "mechanic":  "grow",
                       "goal":  14,
                       "unit":  "plantas",
                       "params":  {
                                      "goal":  14,
                                      "actionsPerPlant":  2,
                                      "maxPlantsPerScene":  5,
                                      "waterAnimationMs":  650
                                  },
                       "message":  "Jesús me enseña a cuidar",
                       "next":  null
                   },
                   {
                       "id":  "G07-L01",
                       "gameId":  "G07",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  3,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  3,
                                      "objectTypes":  2,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L02"
                   },
                   {
                       "id":  "G07-L02",
                       "gameId":  "G07",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  4,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  4,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L03"
                   },
                   {
                       "id":  "G07-L03",
                       "gameId":  "G07",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  6,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  6,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L04"
                   },
                   {
                       "id":  "G07-L04",
                       "gameId":  "G07",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  6,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  6,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L05"
                   },
                   {
                       "id":  "G07-L05",
                       "gameId":  "G07",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  6,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  6,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L06"
                   },
                   {
                       "id":  "G07-L06",
                       "gameId":  "G07",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  7,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  7,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L07"
                   },
                   {
                       "id":  "G07-L07",
                       "gameId":  "G07",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  7,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  7,
                                      "objectTypes":  3,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L08"
                   },
                   {
                       "id":  "G07-L08",
                       "gameId":  "G07",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  7,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  7,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L09"
                   },
                   {
                       "id":  "G07-L09",
                       "gameId":  "G07",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  8,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  8,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L10"
                   },
                   {
                       "id":  "G07-L10",
                       "gameId":  "G07",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g07_amor",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  8,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  8,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L11"
                   },
                   {
                       "id":  "G07-L11",
                       "gameId":  "G07",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  8,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  8,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L12"
                   },
                   {
                       "id":  "G07-L12",
                       "gameId":  "G07",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  9,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  9,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L13"
                   },
                   {
                       "id":  "G07-L13",
                       "gameId":  "G07",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  9,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  9,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L14"
                   },
                   {
                       "id":  "G07-L14",
                       "gameId":  "G07",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  9,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  9,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L15"
                   },
                   {
                       "id":  "G07-L15",
                       "gameId":  "G07",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  10,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  10,
                                      "objectTypes":  4,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L16"
                   },
                   {
                       "id":  "G07-L16",
                       "gameId":  "G07",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  10,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  10,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L17"
                   },
                   {
                       "id":  "G07-L17",
                       "gameId":  "G07",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  10,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  10,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L18"
                   },
                   {
                       "id":  "G07-L18",
                       "gameId":  "G07",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  11,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  11,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L19"
                   },
                   {
                       "id":  "G07-L19",
                       "gameId":  "G07",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  11,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  11,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L20"
                   },
                   {
                       "id":  "G07-L20",
                       "gameId":  "G07",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g07_bondad",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  11,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  11,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L21"
                   },
                   {
                       "id":  "G07-L21",
                       "gameId":  "G07",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  12,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  12,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L22"
                   },
                   {
                       "id":  "G07-L22",
                       "gameId":  "G07",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  12,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  12,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L23"
                   },
                   {
                       "id":  "G07-L23",
                       "gameId":  "G07",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  12,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  12,
                                      "objectTypes":  5,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L24"
                   },
                   {
                       "id":  "G07-L24",
                       "gameId":  "G07",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  13,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  13,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L25"
                   },
                   {
                       "id":  "G07-L25",
                       "gameId":  "G07",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  13,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  13,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L26"
                   },
                   {
                       "id":  "G07-L26",
                       "gameId":  "G07",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  13,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  13,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L27"
                   },
                   {
                       "id":  "G07-L27",
                       "gameId":  "G07",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  14,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  14,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L28"
                   },
                   {
                       "id":  "G07-L28",
                       "gameId":  "G07",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  14,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  14,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L29"
                   },
                   {
                       "id":  "G07-L29",
                       "gameId":  "G07",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  14,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  14,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  "G07-L30"
                   },
                   {
                       "id":  "G07-L30",
                       "gameId":  "G07",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g07_alegria",
                       "status":  "playable",
                       "mechanic":  "deliver",
                       "goal":  15,
                       "unit":  "entregas",
                       "params":  {
                                      "goal":  15,
                                      "objectTypes":  6,
                                      "maxRecipientsPerScene":  3,
                                      "hintAfterMs":  5000
                                  },
                       "message":  "Jesús me enseña a compartir",
                       "next":  null
                   },
                   {
                       "id":  "G08-L01",
                       "gameId":  "G08",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  2,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  2,
                                      "maxPairsPerBoard":  2,
                                      "revealMs":  1250,
                                      "previewMs":  3000
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L02"
                   },
                   {
                       "id":  "G08-L02",
                       "gameId":  "G08",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  3,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  3,
                                      "maxPairsPerBoard":  3,
                                      "revealMs":  1250,
                                      "previewMs":  3000
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L03"
                   },
                   {
                       "id":  "G08-L03",
                       "gameId":  "G08",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  4,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  4,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  3000
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L04"
                   },
                   {
                       "id":  "G08-L04",
                       "gameId":  "G08",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  4,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  4,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L05"
                   },
                   {
                       "id":  "G08-L05",
                       "gameId":  "G08",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  4,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  4,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L06"
                   },
                   {
                       "id":  "G08-L06",
                       "gameId":  "G08",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  5,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  5,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L07"
                   },
                   {
                       "id":  "G08-L07",
                       "gameId":  "G08",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  5,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  5,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L08"
                   },
                   {
                       "id":  "G08-L08",
                       "gameId":  "G08",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  5,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  5,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L09"
                   },
                   {
                       "id":  "G08-L09",
                       "gameId":  "G08",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  6,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  6,
                                      "maxPairsPerBoard":  4,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L10"
                   },
                   {
                       "id":  "G08-L10",
                       "gameId":  "G08",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g08_amor",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  6,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  6,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1250,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L11"
                   },
                   {
                       "id":  "G08-L11",
                       "gameId":  "G08",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  6,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  6,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L12"
                   },
                   {
                       "id":  "G08-L12",
                       "gameId":  "G08",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  7,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  7,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L13"
                   },
                   {
                       "id":  "G08-L13",
                       "gameId":  "G08",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  7,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  7,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L14"
                   },
                   {
                       "id":  "G08-L14",
                       "gameId":  "G08",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  7,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  7,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L15"
                   },
                   {
                       "id":  "G08-L15",
                       "gameId":  "G08",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  8,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  8,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L16"
                   },
                   {
                       "id":  "G08-L16",
                       "gameId":  "G08",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  8,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  8,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L17"
                   },
                   {
                       "id":  "G08-L17",
                       "gameId":  "G08",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  8,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  8,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L18"
                   },
                   {
                       "id":  "G08-L18",
                       "gameId":  "G08",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  9,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  9,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L19"
                   },
                   {
                       "id":  "G08-L19",
                       "gameId":  "G08",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  9,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  9,
                                      "maxPairsPerBoard":  5,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L20"
                   },
                   {
                       "id":  "G08-L20",
                       "gameId":  "G08",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g08_bondad",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  9,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  9,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L21"
                   },
                   {
                       "id":  "G08-L21",
                       "gameId":  "G08",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  10,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  10,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L22"
                   },
                   {
                       "id":  "G08-L22",
                       "gameId":  "G08",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  10,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  10,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L23"
                   },
                   {
                       "id":  "G08-L23",
                       "gameId":  "G08",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  10,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  10,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L24"
                   },
                   {
                       "id":  "G08-L24",
                       "gameId":  "G08",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  11,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  11,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L25"
                   },
                   {
                       "id":  "G08-L25",
                       "gameId":  "G08",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  11,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  11,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L26"
                   },
                   {
                       "id":  "G08-L26",
                       "gameId":  "G08",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  11,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  11,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L27"
                   },
                   {
                       "id":  "G08-L27",
                       "gameId":  "G08",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  12,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  12,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L28"
                   },
                   {
                       "id":  "G08-L28",
                       "gameId":  "G08",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  12,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  12,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L29"
                   },
                   {
                       "id":  "G08-L29",
                       "gameId":  "G08",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  12,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  12,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  "G08-L30"
                   },
                   {
                       "id":  "G08-L30",
                       "gameId":  "G08",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g08_alegria",
                       "status":  "playable",
                       "mechanic":  "memory",
                       "goal":  13,
                       "unit":  "parejas",
                       "params":  {
                                      "goal":  13,
                                      "maxPairsPerBoard":  6,
                                      "revealMs":  1050,
                                      "previewMs":  1800
                                  },
                       "message":  "Jesús nos enseña a cuidar",
                       "next":  null
                   },
                   {
                       "id":  "G09-L01",
                       "gameId":  "G09",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  4,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  4,
                                      "categoryCount":  2,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L02"
                   },
                   {
                       "id":  "G09-L02",
                       "gameId":  "G09",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  5,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  5,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L03"
                   },
                   {
                       "id":  "G09-L03",
                       "gameId":  "G09",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  7,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  7,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L04"
                   },
                   {
                       "id":  "G09-L04",
                       "gameId":  "G09",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  7,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  7,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L05"
                   },
                   {
                       "id":  "G09-L05",
                       "gameId":  "G09",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  7,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  7,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L06"
                   },
                   {
                       "id":  "G09-L06",
                       "gameId":  "G09",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  8,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  8,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L07"
                   },
                   {
                       "id":  "G09-L07",
                       "gameId":  "G09",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  8,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  8,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L08"
                   },
                   {
                       "id":  "G09-L08",
                       "gameId":  "G09",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  8,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  8,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L09"
                   },
                   {
                       "id":  "G09-L09",
                       "gameId":  "G09",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  9,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  9,
                                      "categoryCount":  3,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L10"
                   },
                   {
                       "id":  "G09-L10",
                       "gameId":  "G09",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g09_amor",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  9,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  9,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L11"
                   },
                   {
                       "id":  "G09-L11",
                       "gameId":  "G09",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  9,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  9,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L12"
                   },
                   {
                       "id":  "G09-L12",
                       "gameId":  "G09",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  10,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  10,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L13"
                   },
                   {
                       "id":  "G09-L13",
                       "gameId":  "G09",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  10,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  10,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L14"
                   },
                   {
                       "id":  "G09-L14",
                       "gameId":  "G09",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  10,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  10,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L15"
                   },
                   {
                       "id":  "G09-L15",
                       "gameId":  "G09",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  11,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  11,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L16"
                   },
                   {
                       "id":  "G09-L16",
                       "gameId":  "G09",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  11,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  11,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L17"
                   },
                   {
                       "id":  "G09-L17",
                       "gameId":  "G09",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  11,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  11,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L18"
                   },
                   {
                       "id":  "G09-L18",
                       "gameId":  "G09",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  12,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  12,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L19"
                   },
                   {
                       "id":  "G09-L19",
                       "gameId":  "G09",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  12,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  12,
                                      "categoryCount":  4,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L20"
                   },
                   {
                       "id":  "G09-L20",
                       "gameId":  "G09",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g09_bondad",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  12,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  12,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L21"
                   },
                   {
                       "id":  "G09-L21",
                       "gameId":  "G09",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  13,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  13,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L22"
                   },
                   {
                       "id":  "G09-L22",
                       "gameId":  "G09",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  13,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  13,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L23"
                   },
                   {
                       "id":  "G09-L23",
                       "gameId":  "G09",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  13,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  13,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L24"
                   },
                   {
                       "id":  "G09-L24",
                       "gameId":  "G09",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  14,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  14,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L25"
                   },
                   {
                       "id":  "G09-L25",
                       "gameId":  "G09",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  14,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  14,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L26"
                   },
                   {
                       "id":  "G09-L26",
                       "gameId":  "G09",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  14,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  14,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L27"
                   },
                   {
                       "id":  "G09-L27",
                       "gameId":  "G09",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  15,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  15,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L28"
                   },
                   {
                       "id":  "G09-L28",
                       "gameId":  "G09",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  15,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  15,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L29"
                   },
                   {
                       "id":  "G09-L29",
                       "gameId":  "G09",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  15,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  15,
                                      "categoryCount":  5,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  "G09-L30"
                   },
                   {
                       "id":  "G09-L30",
                       "gameId":  "G09",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g09_alegria",
                       "status":  "playable",
                       "mechanic":  "sort",
                       "goal":  16,
                       "unit":  "objetos",
                       "params":  {
                                      "goal":  16,
                                      "categoryCount":  6,
                                      "maxObjectsPerScene":  6,
                                      "snapRadius":  28
                                  },
                       "message":  "Jesús cumple sus promesas",
                       "next":  null
                   },
                   {
                       "id":  "G10-L01",
                       "gameId":  "G10",
                       "number":  1,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  4,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  4,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L02"
                   },
                   {
                       "id":  "G10-L02",
                       "gameId":  "G10",
                       "number":  2,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  6,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  6,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L03"
                   },
                   {
                       "id":  "G10-L03",
                       "gameId":  "G10",
                       "number":  3,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  8,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  8,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L04"
                   },
                   {
                       "id":  "G10-L04",
                       "gameId":  "G10",
                       "number":  4,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  8,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  8,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L05"
                   },
                   {
                       "id":  "G10-L05",
                       "gameId":  "G10",
                       "number":  5,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  8,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  8,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L06"
                   },
                   {
                       "id":  "G10-L06",
                       "gameId":  "G10",
                       "number":  6,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  9,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  9,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L07"
                   },
                   {
                       "id":  "G10-L07",
                       "gameId":  "G10",
                       "number":  7,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  9,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  9,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L08"
                   },
                   {
                       "id":  "G10-L08",
                       "gameId":  "G10",
                       "number":  8,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  9,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  9,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L09"
                   },
                   {
                       "id":  "G10-L09",
                       "gameId":  "G10",
                       "number":  9,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  10,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  10,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L10"
                   },
                   {
                       "id":  "G10-L10",
                       "gameId":  "G10",
                       "number":  10,
                       "chapter":  "Amor",
                       "scene":  "g10_amor",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  10,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  10,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  28,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L11"
                   },
                   {
                       "id":  "G10-L11",
                       "gameId":  "G10",
                       "number":  11,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  10,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  10,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L12"
                   },
                   {
                       "id":  "G10-L12",
                       "gameId":  "G10",
                       "number":  12,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  11,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  11,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L13"
                   },
                   {
                       "id":  "G10-L13",
                       "gameId":  "G10",
                       "number":  13,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  11,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  11,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L14"
                   },
                   {
                       "id":  "G10-L14",
                       "gameId":  "G10",
                       "number":  14,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  11,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  11,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L15"
                   },
                   {
                       "id":  "G10-L15",
                       "gameId":  "G10",
                       "number":  15,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  12,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  12,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L16"
                   },
                   {
                       "id":  "G10-L16",
                       "gameId":  "G10",
                       "number":  16,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  12,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  12,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L17"
                   },
                   {
                       "id":  "G10-L17",
                       "gameId":  "G10",
                       "number":  17,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  12,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  12,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L18"
                   },
                   {
                       "id":  "G10-L18",
                       "gameId":  "G10",
                       "number":  18,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  13,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  13,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L19"
                   },
                   {
                       "id":  "G10-L19",
                       "gameId":  "G10",
                       "number":  19,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  13,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  13,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L20"
                   },
                   {
                       "id":  "G10-L20",
                       "gameId":  "G10",
                       "number":  20,
                       "chapter":  "Bondad",
                       "scene":  "g10_bondad",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  13,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  13,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L21"
                   },
                   {
                       "id":  "G10-L21",
                       "gameId":  "G10",
                       "number":  21,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  14,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  14,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L22"
                   },
                   {
                       "id":  "G10-L22",
                       "gameId":  "G10",
                       "number":  22,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  14,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  14,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L23"
                   },
                   {
                       "id":  "G10-L23",
                       "gameId":  "G10",
                       "number":  23,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  14,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  14,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L24"
                   },
                   {
                       "id":  "G10-L24",
                       "gameId":  "G10",
                       "number":  24,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  15,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  15,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L25"
                   },
                   {
                       "id":  "G10-L25",
                       "gameId":  "G10",
                       "number":  25,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  15,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  15,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L26"
                   },
                   {
                       "id":  "G10-L26",
                       "gameId":  "G10",
                       "number":  26,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  15,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  15,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L27"
                   },
                   {
                       "id":  "G10-L27",
                       "gameId":  "G10",
                       "number":  27,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  16,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  16,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L28"
                   },
                   {
                       "id":  "G10-L28",
                       "gameId":  "G10",
                       "number":  28,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  16,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  16,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L29"
                   },
                   {
                       "id":  "G10-L29",
                       "gameId":  "G10",
                       "number":  29,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  16,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  16,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  "G10-L30"
                   },
                   {
                       "id":  "G10-L30",
                       "gameId":  "G10",
                       "number":  30,
                       "chapter":  "Alegría",
                       "scene":  "g10_alegria",
                       "status":  "playable",
                       "mechanic":  "stack",
                       "goal":  17,
                       "unit":  "bloques",
                       "params":  {
                                      "goal":  17,
                                      "stageMaxPieces":  6,
                                      "snapRadius":  24,
                                      "guideOpacity":  0.5
                                  },
                       "message":  "Jesús me ama por siempre",
                       "next":  null
                   }
               ]
};