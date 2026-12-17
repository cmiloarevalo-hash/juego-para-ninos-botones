"""Acciones sucesivas dentro de cada episodio. Español, inglés y objeto visible."""
MOMENTS=[
"""
miran la puerta del prado~look at the meadow gate~puerta|encuentran el sendero~find the path~mapa|llevan una cesta vacía~carry an empty basket~cesta|llegan al árbol grande~reach the big tree~manzana
observan las ramas del árbol~look at the tree branches~manzana|ven las manzanas maduras~spot the ripe apples~manzana|eligen un sitio a la sombra~choose a shady spot~cojin|dejan la cesta en el suelo~set the basket on the ground~cesta
sacan el mantel de la mochila~take the blanket from the backpack~mochila|sostienen una esquina del mantel~hold a corner of the blanket~mantel|estiran el mantel sobre la hierba~spread the blanket on the grass~mantel|al alisar el mantel preparan el picnic~smooth the blanket for the picnic~mantel
miran una manzana en la rama baja~look at an apple on a low branch~manzana|encuentran otra manzana en el suelo~find another apple on the ground~manzana|ponen la manzana en la cesta~place the apple in the basket~cesta|revisan la fruta recogida~check the fruit they gathered~manzana
colocan las primeras manzanas~arrange the first apples~manzana|llenan la cesta con fruta~fill the basket with fruit~cesta|acercan la cesta al mantel~bring the basket to the blanket~cesta|sacan la fruta para la merienda~take out the fruit for the snack~manzana
sacan las tazas de la cesta~take the cups from the basket~taza|ponen una taza sobre la mesa~set a cup on the table~taza|acomodan los platos~arrange the plates~plato|dejan la fruta junto a las tazas~set the fruit beside the cups~manzana
miran los bocadillos del plato~look at the sandwiches on the plate~sandwich|reparten los bocadillos~share out the sandwiches~sandwich|disfrutan de la fruta del picnic~enjoy the picnic fruit~manzana|dejan las tazas juntas~put the cups together~taza
doblan el mantel del picnic~fold the picnic blanket~mantel|guardan las tazas en la cesta~pack the cups in the basket~cesta|cierran la mochila~close the backpack~mochila|se despiden del árbol del prado~say goodbye to the meadow tree~manzana
""",
"""
miran la puerta del jardín~look at the garden gate~puerta|llevan la regadera al jardín~bring the watering can to the garden~regadera|descubren los bancales vacíos~discover the empty garden beds~maceta|dejan la maceta junto a la puerta~set the pot beside the gate~maceta
observan la tierra del bancal~look at the soil in the garden bed~pala|aflojan la tierra con la pala~loosen the soil with the spade~pala|hacen pequeños huecos en la tierra~make little holes in the soil~pala|preparan la maceta para sembrar~prepare the pot for planting~maceta
miran las semillas en su mano~look at the seeds in their hands~semilla|ponen una semilla en cada hueco~place a seed in each hole~semilla|acercan tierra a las semillas~bring soil over the seeds~pala|dejan las semillas cubiertas de tierra~leave the seeds covered with soil~semilla
llenan la regadera de agua~fill the watering can with water~regadera|inclinan la regadera sobre el bancal~tilt the can over the garden bed~regadera|dejan caer gotas sobre la tierra~let drops fall onto the soil~regadera|riegan también la maceta~water the pot too~maceta
observan un brote pequeño~notice a little sprout~brote|encuentran hojas nuevas en el brote~find new leaves on the sprout~brote|acercan la maceta a la luz~move the pot into the light~maceta|riegan con cuidado el brote~gently water the sprout~regadera
miran una flor recién abierta~look at a newly opened flower~flor|observan los pétalos del jardín~notice the garden flower petals~flor|descubren una mariposa entre las flores~spot a butterfly among the flowers~mariposa|siguen con la mirada a la mariposa~watch the butterfly flutter by~mariposa
miran las hojas de las zanahorias~look at the carrot leaves~zanahoria|sacan una zanahoria de la tierra~pull a carrot from the soil~zanahoria|ponen las zanahorias en la cesta~put the carrots in the basket~cesta|acomodan la cosecha en la cesta~arrange the harvest in the basket~cesta
llevan la cesta por el sendero~carry the basket along the path~cesta|ven la casa del jardín~see the garden house~cesta|dejan las verduras junto a la puerta~set the vegetables beside the door~zanahoria|comparten la fruta de la cosecha~share the harvested fruit~manzana
""",
"""
miran las montañas del camino~look at the mountains along the trail~mapa|abren el mapa del sendero~open the trail map~mapa|guardan el mapa en la mochila~put the map in the backpack~mochila|siguen las piedras del camino~follow the stones along the trail~piedra
ven el puente sobre el río~see the bridge over the river~mapa|se acercan al puente de madera~approach the wooden bridge~mochila|cruzan por el centro del puente~cross the middle of the bridge~mapa|llegan al otro lado del puente~reach the other side of the bridge~mochila
observan el agua desde la orilla~watch the water from the bank~mapa|encuentran una piedra lisa~find a smooth stone~piedra|miran las ondas del río~watch the ripples in the river~piedra|revisan el camino en el mapa~check the route on the map~mapa
sacan el barco pequeño de la mochila~take the little boat from the backpack~barco|acercan el barco a la orilla~bring the boat to the bank~barco|dejan el barco sobre el agua~set the boat on the water~barco|observan cómo navega el barco~watch the boat sail along~barco
ven la tienda entre los árboles~see the tent among the trees~mochila|dejan la mochila junto a la tienda~set the backpack beside the tent~mochila|preparan una taza para descansar~set out a cup for the rest stop~taza|guardan sus cosas antes de seguir~pack their things before leaving~mochila
miran las cumbres desde el mirador~look at the peaks from the lookout~mapa|encuentran el sendero en el mapa~find the trail on the map~mapa|descubren piedras en el mirador~notice stones at the lookout~piedra|guardan el mapa de la excursión~put away the hiking map~mochila
ven pasar la última nube de lluvia~watch the last rain cloud pass~mochila|descubren el arcoíris sobre la montaña~spot the rainbow above the mountain~mochila|miran los colores del arcoíris~look at the rainbow colors~mochila|se preparan para volver a casa~get ready to head home~mochila
reconocen la casa al final del camino~recognize the house at the end of the path~mapa|miran la última parte del mapa~look at the last part of the map~mapa|guardan sus cosas al llegar~put their things away on arrival~mochila|dejan la mochila junto a la puerta~set the backpack beside the door~mochila
""",
"""
miran los banderines del patio~look at the play yard flags~mochila|sacan la pelota de la mochila~take the ball out of the backpack~pelota|hacen rodar la pelota por el patio~roll the ball across the yard~pelota|dejan la pelota junto al banco~set the ball beside the bench~pelota
sacan los bloques de la caja~take the blocks out of the box~caja|ponen dos bloques como base~set two blocks as the base~bloques|añaden otro bloque a la torre~add another block to the tower~torre|colocan el techo de la torre~put the roof on the tower~torre
preparan el pincel para pintar~get the paintbrush ready~pincel|eligen un color de la paleta~choose a color from the palette~paleta|dibujan el tronco del árbol~paint the tree trunk~pincel|pintan la copa del árbol~paint the top of the tree~pincel
colocan el tambor frente a ellos~set the drum in front of them~tambor|preparan las baquetas del tambor~get the drumsticks ready~baquetas|tocan el tambor dos veces~tap the drum twice~tambor|repiten el ritmo del tambor~repeat the drum rhythm~tambor
sacan la cometa de la mochila~take the kite out of the backpack~cometa|sujetan el carrete de la cometa~hold the kite spool~carrete|dejan subir la cometa al cielo~let the kite rise into the sky~carrete|recogen el hilo de la cometa~wind up the kite string~carrete
colocan el arco en el patio~set up the play arch~arco|ponen la pelota en el suelo~place the ball on the ground~pelota|hacen rodar la pelota hacia el arco~roll the ball toward the arch~pelota|recogen la pelota del otro lado~pick up the ball on the other side~pelota
abren la caja del rompecabezas~open the puzzle box~caja|separan las piezas del rompecabezas~spread out the puzzle pieces~puzzle|juntan dos piezas del rompecabezas~join two puzzle pieces~puzzle|guardan las piezas en la caja~put the pieces back in the box~caja
preparan los instrumentos de la fiesta~get the party instruments ready~tamborin|tocan el tamborín juntos~play the tambourine together~tamborin|escuchan el sonido de la campana~listen to the bell~campana|marcan el último ritmo de la fiesta~play the last party rhythm~tambor
""",
"""
miran las gotas en la ventana~watch the raindrops on the window~libro|escuchan la lluvia desde casa~listen to the rain indoors~cojin|buscan un cuento para leer~look for a story to read~libro|acercan el libro a la ventana~bring the book to the window~libro
buscan un cojín para sentarse~look for a cushion to sit on~cojin|ponen el cojín en la alfombra~place the cushion on the rug~cojin|acomodan otro cojín para su amigo~set out another cushion for their friend~cojin|dejan el cuento junto al cojín~set the story beside the cushion~libro
abren el libro del cuento~open the storybook~libro|miran el dibujo de la primera página~look at the first page illustration~libro|pasan la página con cuidado~turn the page carefully~libro|dejan el libro junto a la taza~set the book beside the cup~taza
preparan el pincel y la paleta~prepare the brush and palette~pincel|eligen un color para su dibujo~choose a color for their drawing~paleta|dibujan una cara alegre~draw a happy face~pincel|miran juntos el dibujo terminado~look at the finished drawing together~paleta
se sientan junto a las flores~sit beside the flowers~cojin|observan una flor de cerca~look closely at a flower~flor|respiran despacio mientras miran la flor~breathe slowly while looking at the flower~flor|descansan un momento en el cojín~rest for a moment on the cushion~cojin
miran la lámpara al anochecer~look at the lamp at dusk~lampara|acercan el libro a la luz~bring the book closer to the light~libro|encienden la lámpara suave~switch on the gentle lamp~lampara|leen con la luz de la lámpara~read by the lamp light~libro
ven un sobre sobre la mesa~spot an envelope on the table~sobre|abren el sobre con cuidado~carefully open the envelope~sobre|sacan una carta del sobre~take a letter out of the envelope~carta|leen la carta de su amigo~read their friend's letter~carta
se reúnen sobre la alfombra~gather on the rug~cojin|comparten el cuento favorito~share their favorite story~libro|acercan las tazas a la mesa~set the cups on the table~taza|guardan el libro después de leer~put the book away after reading~libro
"""
]
def steps(book,beat):
    rows=MOMENTS[book].strip().splitlines()
    result=[tuple(part.split('~')) for part in rows[beat].split('|')]
    assert len(result)==4 and all(len(x)==3 for x in result)
    return result
