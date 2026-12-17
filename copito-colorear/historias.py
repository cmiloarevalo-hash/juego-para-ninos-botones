"""Escenas narrativas de la colección. Cada página pertenece a un relato."""
from generar import path, ell, rect, group, cloud, sun, flower, tree_outline, lamb, motif, extra, star, heart

# Texto y acción, escenario, objeto de trabajo y objeto de apoyo.
# Los personajes se alternan por página dentro de cada episodio.
STORIES=[
[
 ('entran al prado','enter the meadow','entrada','cesta','manzana'),
 ('buscan un lugar junto al árbol','look for a spot by the tree','arbol','mantel','cesta'),
 ('extienden el mantel','spread out the picnic blanket','prado','mantel','cesta'),
 ('recogen manzanas','gather apples','manzanas','manzana','cesta'),
 ('acomodan la fruta en la cesta','place fruit in the basket','prado','cesta','manzana'),
 ('preparan las tazas','set out the cups','mesa','taza','plato'),
 ('comparten la merienda','share their picnic snack','mesa','sandwich','taza'),
 ('guardan el mantel para volver','pack up the blanket to go home','entrada','mochila','mantel')
],
[
 ('abren la puerta del jardín','open the garden gate','jardin','puerta','regadera'),
 ('preparan la tierra','prepare the soil','tierra','pala','maceta'),
 ('ponen semillas en la tierra','plant seeds in the soil','tierra','semilla','pala'),
 ('riegan las semillas','water the seeds','agua','regadera','maceta'),
 ('descubren un brote nuevo','discover a new sprout','brote','brote','regadera'),
 ('observan las flores abiertas','look at the open flowers','flores','flor','mariposa'),
 ('recogen zanahorias maduras','gather ripe carrots','tierra','zanahoria','cesta'),
 ('llevan la cosecha a casa','bring the harvest home','casa','cesta','manzana')
],
[
 ('siguen el sendero de montaña','follow the mountain trail','montanas','mochila','mapa'),
 ('cruzan el puente con cuidado','cross the bridge carefully','puente','mapa','mochila'),
 ('observan el río desde la orilla','watch the river from the bank','rio','mapa','piedra'),
 ('ponen un barco en el agua','launch a little boat','lago','barco','piedra'),
 ('descansan junto a la tienda','rest beside the tent','campamento','mochila','taza'),
 ('miran las montañas a lo lejos','look at the distant mountains','mirador','mapa','piedra'),
 ('descubren un arcoíris después de la lluvia','discover a rainbow after the rain','lluvia','arcoiris','mochila'),
 ('regresan por el camino a casa','follow the path home','casa','mochila','mapa')
],
[
 ('llegan al patio de juegos','arrive at the play yard','patio','pelota','mochila'),
 ('construyen una torre juntos','build a tower together','mesa','torre','bloques'),
 ('pintan un árbol en el caballete','paint a tree on the easel','arte','pincel','paleta'),
 ('marcan el ritmo con el tambor','keep the beat on the drum','patio','tambor','baquetas'),
 ('hacen volar una cometa','fly a kite','prado','cometa','carrete'),
 ('hacen rodar la pelota por el suelo','roll a ball along the ground','patio','pelota','arco'),
 ('arman un rompecabezas','put a puzzle together','mesa','puzzle','caja'),
 ('celebran el juego con música','celebrate with music','fiesta','tamborin','campana')
],
[
 ('observan la lluvia desde la ventana','watch the rain through the window','lluvia_casa','libro','cojin'),
 ('buscan un lugar cómodo para descansar','find a cozy place to rest','sala','cojin','libro'),
 ('leen juntos un cuento tranquilo','read a gentle story together','sala','libro','taza'),
 ('dibujan cómo se sienten','draw how they feel','arte_emocion','pincel','paleta'),
 ('respiran despacio junto a las flores','breathe slowly beside the flowers','flores','flor','cojin'),
 ('encienden una luz suave al anochecer','turn on a soft light at dusk','sala','lampara','libro'),
 ('descubren una carta de un amigo','discover a letter from a friend','mesa','carta','sobre'),
 ('se reúnen para compartir su alegría','gather to share their happiness','fiesta','libro','taza')
]
]
FR=[('conejo','el conejo','the rabbit'),('pajaro','el pájaro','the bird'),('pez','el pez','the fish'),('elefante','el elefante','the elephant'),('jirafa','la jirafa','the giraffe')]
def caption(book,i,lang):
    from momentos import steps
    beat,v=divmod(i,5)
    if v:
        es,en,_=steps(book,beat)[v-1]
    else:
        es,en,*_=STORIES[book][beat]
    f=FR[i%5]
    if (book,beat) in ((0,6),(2,5),(3,7),(4,7)):
        other=FR[(i+1)%5]
        return f"Copito, {f[1]} y {other[1]} {es}." if lang=='es' else f"Copito, {f[2]} and {other[2]} {en}."
    return f"Copito y {f[1]} {es}." if lang=='es' else f"Copito and {f[2]} {en}."

def animal(kind):
    # Cuerpos completos con alturas comparables a Copito.
    if kind=='conejo':
        s=ell(-18,-43,11,31)+ell(18,-43,11,31)+ell(-18,-45,5,21)+ell(18,-45,5,21)
        s+=ell(0,21,38,36)+ell(-26,52,18,10)+ell(26,52,18,10)
        s+=ell(0,-9,40,34)+ell(0,23,20,22,'white',2.5)
    elif kind=='pajaro':
        s=path('M-33 15 L-64 -2 L-56 35 L-26 35Z')+ell(0,15,43,42)
        s+=path('M-34 8 Q-6 -8 10 16 Q3 43 -29 35Z')+ell(-20,55,14,7)+ell(20,55,14,7)
        s+=ell(4,-17,38,34)+path('M35 -20 L57 -9 L35 0Z')+path('M-9 -47 Q-20 -65 -1 -55 Q5 -69 13 -47Z')
    elif kind=='pez':
        s=path('M27 -12 L64 -40 L64 29 L27 12Z')+ell(-5,-3,48,34)
        s+=path('M-14 -34 Q0 -58 20 -31Z M-13 28 Q1 52 21 22Z')
        s+=path('M9 -2 Q32 5 9 20Z')+path('M-34 -24 Q-27 -4 -34 21','none',2.5)
    elif kind=='elefante':
        s=rect(-35,26,23,35,8)+rect(13,26,23,35,8)+ell(0,19,42,34)
        s+=ell(-34,-14,25,34)+ell(34,-14,25,34)+ell(0,-17,36,32)
        s+=path('M-11 -2 Q-19 34 2 41 Q26 45 29 21 L18 18 Q14 32 4 28 Q-1 17 8 -2Z')
        s+=path('M-47 -23 Q-35 -39 -26 -21 M47 -23 Q35 -39 26 -21','none',2.5)
    else:
        s=path('M-22 -32 L-25 -51 L-15 -55 L-9 -34 M10 -34 L16 -55 L26 -51 L23 -31Z')
        s+=ell(-20,-54,8,7)+ell(21,-54,8,7)+ell(-34,-26,15,9)+ell(34,-26,15,9)
        s+=path('M-19 -2 L-26 48 Q0 62 26 48 L19 -2Z')+rect(-25,44,17,18,5)+rect(9,44,17,18,5)
        s+=ell(0,-15,34,32)+ell(0,2,27,17)
        s+=path('M-19 26 l12 -7 9 12 -17 7Z M8 37 l10 -8 5 12 -12 4Z')
    ey=-19 if kind!='pez' else -12
    ex=-19 if kind=='pez' else 0
    s+=ell(ex-11,ey,7,9)+ell(ex+11,ey,7,9)
    s+=ell(ex-11,ey+1,3,5,'#252525',1)+ell(ex+11,ey+1,3,5,'#252525',1)
    s+=path(f'M{ex-7} {ey+15} Q{ex} {ey+22} {ex+7} {ey+15}','none',2.5)
    return s

def hero(direction,mood=0):
    # La pata se extiende hacia la tarea compartida.
    arm=path('M35 16 Q50 19 66 11 L73 20 Q59 34 40 35Z')+path('M64 12 L72 9 L78 18 L71 23Z')
    return lamb(mood)+f'<g transform="scale({direction} 1)">{arm}</g>'
def buddy(kind,direction):
    s=animal(kind)
    if kind=='pez' and direction==1: s='<g transform="scale(-1 1)">'+s+'</g>'
    if kind!='pez':
        arm=path('M32 15 Q46 19 58 10 L64 18 Q54 31 36 33Z')+ell(62,14,8,7)
        s+=f'<g transform="scale({direction} 1)">{arm}</g>'
    return s

def prop(n):
    if n=='cesta': return motif('canasta')
    if n in ('manzana','mochila','mapa_dummy','barco','taza_dummy'): 
        if n=='mapa_dummy': return prop('mapa')
        if n=='taza_dummy': return extra('taza')
        return motif(n)
    if n=='taza': return extra('taza')
    if n=='pelota': return motif('pelota')
    if n=='flor': return flower()
    if n=='mariposa': return motif('mariposa')
    if n in ('regadera','zanahoria','semilla','cometa','tambor','pincel','bloques','arcoiris','libro'):
        return motif(n)
    if n in ('pincel','tamborin','campana','cojin','carta'): return extra(n)
    if n=='tamborin': return extra(n)
    if n=='mantel':
        return path('M-65 15 L-33 -21 H37 L65 15 L55 34 H-55Z')+path('M-58 10 H61 M-48 23 H59 M-27 -19 L-34 33 M-6 -21 L-8 34 M17 -21 L21 34 M35 -17 L43 33','none',2.5)
    if n=='plato': return ell(0,0,48,18)+ell(0,0,33,10,'white',2.5)
    if n=='sandwich':
        return path('M-48 6 L0 -32 L49 6 L0 31Z')+path('M-48 6 V18 L0 42 L49 18 V6 L0 31Z')+path('M-45 15 L-27 17 L-11 29 L4 27 L19 26 L42 13','none',2.5)
    if n=='puerta':
        return rect(-38,-49,76,91,6)+rect(-29,-39,58,81,3)+ell(18,5,5,5)
    if n=='pala':
        return path('M-5 -23 V20 H5 V-23Z')+path('M-15 -47 Q0 -56 15 -47 V-32 Q0 -23 -15 -32Z')+path('M-20 15 H20 L17 38 Q0 52 -17 38Z')
    if n=='maceta':
        return path('M-36 -13 L-25 37 Q0 45 25 37 L36 -13Z')+rect(-42,-22,84,14,5)+ell(0,-22,35,7)
    if n=='brote':
        return prop('maceta')+path('M-4 -21 V-45 Q-38 -36 -42 -60 Q-12 -69 0 -48 Q15 -79 42 -69 Q34 -45 4 -41 V-21Z')
    if n=='mapa':
        return path('M-48 -26 L-18 -37 L15 -25 L48 -38 V29 L15 40 L-18 29 L-48 40Z')+path('M-18 -37 V29 M15 -25 V40 M-38 11 Q-17 -4 0 9 T35 -8','none',2.5)
    if n=='piedra': return path('M-40 18 Q-48 -5 -21 -24 Q4 -40 26 -19 Q50 -6 43 19 Q11 34 -40 18Z')
    if n=='torre':
        return rect(-38,9,35,32,4)+rect(2,9,35,32,4)+rect(-19,-25,38,32,4)+path('M-25 -27 L0 -51 L25 -27Z')
    if n=='paleta':
        return path('M-46 0 Q-42 -42 -3 -39 Q44 -34 46 5 Q47 31 15 35 Q-3 36 -5 20 Q-8 10 -20 16 Q-45 25 -46 0Z')+ell(-24,-10,8,8)+ell(-3,-24,8,8)+ell(20,-14,8,8)+ell(26,9,8,8)
    if n=='baquetas':
        return path('M-36 29 L23 -32 L29 -27 L-29 35Z M-20 -30 L38 25 L32 32 L-26 -24Z')+ell(28,-35,9,9)+ell(-28,-34,9,9)
    if n=='carrete':
        return rect(-22,-23,44,46,8)+rect(-30,-31,60,10,4)+rect(-30,21,60,10,4)+path('M-18 -12 H18 M-18 0 H18 M-18 12 H18','none',2.5)
    if n=='arco':
        return path('M-49 30 V0 Q0 -58 49 0 V30 H37 V4 Q0 -38 -37 4 V30Z')
    if n=='puzzle': return motif('rompecabezas')
    if n=='caja': return extra('caja')
    if n=='lampara':
        return path('M-29 -28 H29 L39 2 H-39Z')+path('M-5 2 V32 H-26 V40 H26 V32 H5 V2Z')
    if n=='sobre': return extra('carta')
    if n in ('carta','cojin'): return extra(n)
    if n=='libro': return motif('libro')
    raise ValueError(n)

def house():
    return (rect(-47,-12,94,65,4)+path('M-60 -12 L0 -63 L60 -12Z')
            +rect(-11,14,22,39,5)+rect(23,0,17,18,2)+rect(-40,0,17,18,2))
def tent():
    return path('M-64 44 L-13 -50 L64 44Z')+path('M-13 -50 L16 44 H64Z')+path('M-32 44 L-13 -5 L5 44Z')
def bed():
    return path('M-55 4 L-39 -25 H39 L55 4 L48 24 H-48Z')+path('M-55 4 H55 M-38 -24 V3 M39 -24 V3','none',2.5)
def window():
    return rect(-53,-55,106,110,9)+rect(-43,-44,86,88,5)+path('M0 -44 V44 M-43 0 H43','none',3)+rect(-60,51,120,11,4)
def stage(stage,v):
    # Escenario a escala, con horizonte, suelo y elementos de contexto.
    indoor=stage in ('mesa','arte','arte_emocion','sala','lluvia_casa')
    s=rect(-38,-70,596,650,0,'white',0)
    if indoor:
        s+=path('M-45 310 H565 V590 H-45Z')
        s+=path('M-45 330 H565 M-45 397 H565 M-45 484 H565 M22 331 L-18 590 M179 331 L160 590 M348 331 L379 590 M497 331 L558 590','none',2.5)
        s+=group(window(),58,48,1.05)
        s+=group(prop('lampara'),465,86,.85)
        s+=ell(260,493,255,71)+ell(260,493,230,53,'white',2.5)
        if stage=='lluvia_casa':
            for x,y in [(28,12),(48,34),(82,9),(103,33),(23,86),(88,86)]:
                s+=path(f'M{x} {y} q-6 8 0 11 q6 -3 0 -11Z')
        if stage in ('arte','arte_emocion'):
            s+=path('M209 175 L237 67 H245 L220 175Z M291 175 L267 67 H275 L303 175Z')+rect(217,52,80,65,4)
            s+=group(heart() if stage=='arte_emocion' else tree_outline(),257,87,.36)
    else:
        h=195+(v%3)*5
        s+=path(f'M-45 {h+20} Q78 {h-40} 188 {h+1} T385 {h-8} Q485 {h-36} 565 {h+8} V590 H-45Z')
        s+=path(f'M-45 {h+78} Q92 {h+26} 224 {h+65} T410 {h+45} Q500 {h+21} 565 {h+51} V590 H-45Z')
        s+=group(sun(),478,-9,.70)+group(cloud(),45,-7,.65)
        if stage in ('entrada','jardin','casa'):
            s+=group(house(),425,107,1.12)+group(tree_outline(),28,150,.93)
            s+=path('M407 166 Q357 196 377 218 Q424 263 342 307 L292 305 Q358 257 340 229 Q311 199 391 166Z')
        elif stage in ('arbol','manzanas'):
            s+=group(tree_outline(),397,136,1.42)+group(tree_outline(),44,177,.88)
            if stage=='manzanas':
                for x,y in [(357,89),(410,83),(451,103)]:
                    s+=group(motif('manzana'),x,y,.31)
        elif stage in ('tierra','agua','brote','flores'):
            s+=group(tree_outline(),35,157,.85)
            s+=path('M-40 474 Q42 432 119 479 L106 590 H-40Z')+path('M398 477 Q479 430 563 463 V590 H413Z')
            for x,y in [(3,490),(64,479),(465,480),(520,471)]:
                s+=group(flower() if stage=='flores' else prop('brote'),x,y,.46)
        elif stage in ('montanas','mirador','lluvia'):
            s+=path('M-45 209 L52 92 L137 176 L226 52 L355 190 L430 85 L565 212 V235 Q431 198 327 233 T-45 237Z')
            s+=path('M21 128 L52 92 L85 129 L65 121 L53 137Z M178 120 L226 52 L278 119 L251 110 L235 127 L214 109 L199 127Z M393 133 L430 85 L467 130 L445 122 L431 139Z')
            if stage=='lluvia':
                s+=group(motif('arcoiris'),255,31,1.55)
            s+=path('M226 270 Q190 309 240 343 T239 417 Q186 463 167 590 H355 Q306 519 332 471 Q383 402 290 342 Q248 308 269 270Z')
        elif stage in ('puente','rio','lago'):
            s+=group(tree_outline(),32,156,.83)+group(tree_outline(),513,161,.78)
            s+=path('M211 246 Q158 282 239 337 Q320 394 220 448 Q157 486 137 590 H374 Q325 516 367 467 Q421 406 305 333 Q225 279 253 246Z')
            s+=path('M225 314 q18 -8 36 0 M269 431 q23 -10 46 0 M222 515 q28 -9 56 0','none',2.5)
            if stage=='puente':
                s+=path('M132 240 Q259 154 388 240 V260 Q259 202 132 260Z')+path('M142 232 Q260 174 377 232 M168 217 V241 M211 197 V226 M261 190 V216 M311 199 V226 M352 219 V241','none',3)
        elif stage=='campamento':
            s+=group(tree_outline(),28,154,.95)+group(tent(),421,162,1.22)
        elif stage in ('patio','fiesta'):
            s+=group(house(),434,120,.97)+group(tree_outline(),25,170,.88)
            s+=path('M-40 12 Q250 70 565 9','none',3)
            for x in (15,90,165,240,315,390,465):
                y=12+23*(1-abs(x-260)/300)
                s+=path(f'M{x} {y:.1f} l36 4 -18 32Z')
        elif stage=='prado':
            s+=group(tree_outline(),22,157,1.0)+group(tree_outline(),518,171,.79)
        if stage in ('entrada','prado','arbol','manzanas'):
            s+=path('M-45 492 Q70 462 191 490 T389 485 Q483 465 565 488 V590 H-45Z')
        if stage=='prado':
            s+=path('M70 505 L130 469 H389 L452 505 L426 554 H91Z')+path('M82 522 H440 M110 484 L115 554 M199 470 L196 554 M287 470 L293 554 M370 470 L384 554','none',2.5)
    return s

def table_top():
    return (path('M186 422 L204 399 H316 L334 422 V436 H186Z')
            +path('M193 436 L190 482 H204 L210 436 M309 436 L315 482 H329 L326 436'))

def soil_bed():
    return (path('M170 428 Q176 403 218 397 Q263 386 311 402 Q344 413 348 436 Q333 460 260 462 Q191 459 170 428Z')
            +path('M193 427 Q217 413 240 420 M274 429 Q302 413 326 430','none',2.5))

def gate():
    s=path('M145 176 H375 V187 H145Z M145 210 H375 V221 H145Z')
    for x in (148,188,230,274,316,358):
        s+=path(f'M{x} 232 V159 l9 -12 9 12 V232Z')
    return s

def tree_with_apples():
    s=group(tree_outline(),260,159,1.65)
    for x,y in [(217,123),(260,105),(304,135),(251,152)]:
        s+=group(motif('manzana'),x,y,.27)
    return s

def water_drops(x,y):
    s=''
    for dx,dy in [(0,0),(13,9),(25,18),(36,27)]:
        s+=path(f'M{x+dx} {y+dy} q-7 9 0 12 q7 -3 0 -12Z')
    return s

def scene_objects(book,beat):
    # Elementos colocados en su lugar de uso. La tercera capa se dibuja delante
    # de los personajes cuando una mesa u otro objeto los oculta parcialmente.
    back=''
    front=''
    held=''
    if book==0:
        if beat==0:
            back+=gate()+group(prop('cesta'),260,390,1.08)
        elif beat==1:
            back+=group(tree_with_apples(),0,0,1)+group(prop('cesta'),260,392,1.05)
        elif beat==2:
            back+=group(prop('mantel'),260,465,3.1)+group(prop('cesta'),260,380,.95)
        elif beat==3:
            back+=tree_with_apples()+group(prop('cesta'),260,403,1.0)
            back+=group(prop('manzana'),245,368,.40)+group(prop('manzana'),275,368,.40)
        elif beat==4:
            back+=group(prop('cesta'),260,403,1.2)
            for x in (235,260,285): back+=group(prop('manzana'),x,370,.42)
        elif beat in (5,6):
            front+=table_top()
            if beat==6: front+=group(prop('sandwich'),260,393,.58)
            front+=group(prop('taza'),225,391,.45)+group(prop('taza'),297,391,.45)
        else:
            back+=gate()+group(prop('mochila'),260,397,1.12)
            back+=group(prop('mantel'),260,449,.68)
    elif book==1:
        if beat==0:
            back+=gate()+group(prop('regadera'),260,397,1.04)
        elif beat in (1,2,3,4,6):
            back+=soil_bed()
            if beat==1: back+=group(prop('pala'),260,391,1.0)
            if beat==2:
                back+=group(prop('pala'),300,396,.65)
                for x in (220,245,270): back+=group(prop('semilla'),x,420,.18)
            if beat==3:
                back+=group(prop('regadera'),244,376,.90)+water_drops(270,397)
                for x in (219,246,276): back+=group(prop('semilla'),x,432,.15)
            if beat==4:
                back+=group(prop('brote'),260,396,1.08)+group(prop('regadera'),310,443,.48)
            if beat==6:
                back+=group(prop('zanahoria'),244,396,.7)+group(prop('zanahoria'),280,397,.7)
                back+=group(prop('cesta'),260,458,.72)
        elif beat==5:
            back+=soil_bed()
            for x,y in [(221,401),(260,382),(301,402)]:
                back+=group(flower(),x,y,.62)
            back+=group(motif('mariposa'),305,322,.37)
        else:
            back+=gate()+group(prop('cesta'),260,408,1.02)
            back+=group(prop('zanahoria'),240,369,.43)+group(prop('manzana'),275,372,.42)
    elif book==2:
        if beat in (0,5,7):
            back+=group(prop('mapa'),260,392,1.02)

        elif beat==1:
            back+=path('M-38 423 Q260 385 558 423 V455 Q260 419 -38 455Z')
            back+=path('M-38 407 Q260 370 558 407 V421 Q260 387 -38 421Z')
            back+=group(prop('mochila'),260,355,.72)
        elif beat==2:
            back+=group(prop('mapa'),260,390,.88)+group(prop('piedra'),260,450,.62)
        elif beat==3:
            back+=ell(260,432,108,30)+group(prop('barco'),260,397,1.08)
        elif beat==4:
            back+=group(tent(),260,168,1.7)+group(prop('taza'),260,410,.72)
            back+=group(prop('mochila'),260,455,.62)
        elif beat==6:
            back+=group(motif('arcoiris'),260,101,2.0)+group(prop('mochila'),260,408,1.02)
    elif book==3:
        if beat==0:
            back+=group(prop('pelota'),260,418,1.02)+group(prop('mochila'),260,488,.65)
        elif beat==1:
            back+=ell(260,457,97,23)+group(prop('torre'),260,398,1.25)
            back+=group(prop('bloques'),260,479,.66)
        elif beat==2:
            back+=group(prop('pincel'),260,381,.90)
            back+=group(prop('paleta'),260,474,.90)
        elif beat==3:
            back+=group(prop('tambor'),260,409,1.08)+group(prop('baquetas'),260,353,.66)
        elif beat==4:
            back+=group(prop('cometa'),260,64,1.05)
            back+=path('M260 120 Q330 222 260 359','none',2.5)+group(prop('carrete'),260,391,.63)
        elif beat==5:
            back+=path('M197 433 Q260 410 323 433','none',3)
            back+=group(prop('pelota'),260,387,.85)+group(prop('arco'),260,479,.80)
        elif beat==6:
            front+=table_top()+group(prop('puzzle'),239,395,.59)+group(prop('caja'),296,396,.52)
        else:
            back+=group(prop('tamborin'),260,407,.93)+group(prop('campana'),260,475,.59)
    else:
        if beat==0:
            back+=group(prop('libro'),260,394,1.04)+group(prop('cojin'),260,466,.83)
        elif beat==1:
            back+=group(prop('cojin'),260,405,1.15)+group(prop('libro'),260,469,.67)
        elif beat==2:
            back+=group(prop('libro'),260,390,1.22)+group(prop('taza'),260,471,.71)
        elif beat==3:
            back+=group(prop('pincel'),260,383,.90)+group(prop('paleta'),260,474,.90)
        elif beat==4:
            back+=soil_bed()+group(flower(),260,377,.83)+group(prop('cojin'),260,470,.65)
        elif beat==5:
            back+=group(prop('lampara'),260,387,1.0)+group(prop('libro'),260,465,.73)
        elif beat==6:
            front+=table_top()+group(prop('carta'),254,395,.76)+group(prop('sobre'),302,398,.39)
        else:
            back+=group(prop('libro'),260,393,1.05)+group(prop('taza'),260,468,.71)
    return back,front

def moment_objects(book,beat,step,obj):
    back=''
    front=''
    if book==0:
        if beat==0: back+=gate()
        if beat in (1,3): back+=tree_with_apples()
        if beat in (2,4,5,6): back+=group(prop('mantel'),260,482,2.5)
        if beat in (5,6): front+=table_top()
    elif book==1:
        if beat==0: back+=gate()
        if beat in (1,2,3,4,5,6): back+=soil_bed()
        if beat==5:
            for x in (223,296): back+=group(flower(),x,358,.64)
    elif book==2:
        if beat==1:
            back+=path('M-38 423 Q260 385 558 423 V455 Q260 419 -38 455Z')
            back+=path('M-38 407 Q260 370 558 407 V421 Q260 387 -38 421Z')
        if beat in (2,3): back+=ell(260,432,103,28)
        if beat==4: back+=group(tent(),260,139,1.55)
        if beat==6: back+=group(motif('arcoiris'),260,101,2.0)
    elif book==3:
        if beat==1: back+=ell(260,457,97,23)
        if beat in (2,6): front+=table_top()
        if beat==4 and step in (3,4):
            back+=group(motif('cometa'),260,64,1.05)+path('M260 120 Q330 222 260 359','none',2.5)
        if beat==5: back+=group(prop('arco'),260,468,.85)
    else:
        if beat==4: back+=soil_bed()
        if beat in (2,3,5,6): front+=table_top() if beat in (3,6) else ''
    on_table=(book==0 and beat in (5,6)) or (book==3 and beat in (2,6)) or (book==4 and beat in (3,6))
    if on_table:
        front=table_top()
        front+=group(prop(obj),260,389,.75)
        if obj=='pincel': front+=group(prop('paleta'),302,400,.44)
    elif obj=='cesta' and book in (0,1) and beat>2:
        back+=group(prop('cesta'),260,421,1.08)
        back+=group(prop('manzana') if book==0 else prop('zanahoria'),260,386,.5)
    else:
        # Las semillas y piedras se amplían para que puedan colorearse.
        scale=1.02 if obj not in ('semilla','piedra','plato') else 1.20
        back+=group(prop(obj),260,390,scale)

    return back,front

def render(book,i):
    from momentos import steps
    kind=FR[i%5][0]
    beat,v=divmod(i,5)
    _,_,setting,_,_=STORIES[book][beat]
    if book==0 and setting=='mesa': setting='prado'
    if book==4 and setting=='fiesta': setting='sala'
    clip='<defs><clipPath id="marco"><rect x="-38" y="-70" width="596" height="650" rx="25"/></clipPath></defs>'
    bg=stage(setting,i)
    if (book,beat) in ((0,6),(2,5),(3,7),(4,7)):
        third=FR[(i+1)%5][0]
        if third=='pez': bg+=ell(260,236,73,20)
        bg+=group(animal(third),260,183,1.12)
    lhero=v in (0,2)
    lx,rx=125,395
    if v==2: lx,rx=143,385
    if v==3: lx,rx=136,390
    ls=1.38 if lhero else 1.47
    rs=1.47 if lhero else 1.38
    ly=351 if v!=2 else 343
    ry=351 if v!=3 else 342
    if kind=='pez':
        fx=rx if lhero else lx
        fy=ry if lhero else ly
        bg+=ell(fx,fy+53,91,25)+path(f'M{fx-59} {fy+56} q18 -8 36 0 m17 6 q18 -8 36 0','none',2.5)
    if v==0:
        back,front=scene_objects(book,beat)
    else:
        obj=steps(book,beat)[v-1][2]
        back,front=moment_objects(book,beat,v,obj)
    mood=([0,1,0,1,0,3,0,0][beat] if book==4 else 0)
    left=hero(1,mood) if lhero else buddy(kind,1)
    right=buddy(kind,-1) if lhero else hero(-1,mood)
    art=group(left,lx,ly,ls)+group(right,rx,ry,rs)
    frame=rect(-38,-70,596,650,25,'none',3)
    return group(clip+'<g clip-path="url(#marco)">'+bg+back+art+front+'</g>'+frame,80,175)
