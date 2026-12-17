#!/usr/bin/env python3
"""Copito para colorear. Genera originales SVG independientes del juego."""
from pathlib import Path
import json, math, html
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'arte'
def path(d, fill='white', sw=3):
    return f'<path d="{d}" fill="{fill}" stroke-width="{sw}"/>'
def ell(x,y,rx,ry,fill='white',sw=3):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" stroke-width="{sw}"/>'
def rect(x,y,w,h,r=0,fill='white',sw=3):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke-width="{sw}"/>'
def group(s,x=0,y=0,scale=1):
    return f'<g transform="translate({x} {y}) scale({scale})">{s}</g>'
def star():
    pts=[(math.sin(i*math.pi/5)* (39 if i%2==0 else 19),-math.cos(i*math.pi/5)*(39 if i%2==0 else 19)) for i in range(10)]
    return path('M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z')
def heart():
    return path('M0 35 C-15 20 -43 4 -39 -17 C-36 -39 -12 -42 0 -24 C12 -42 36 -39 39 -17 C43 4 15 20 0 35Z')
def flower():
    s=path('M-5 10 L-5 76 Q-33 40 -47 45 Q-43 68 -5 78 L5 78 Q39 64 43 42 Q20 44 5 64 L5 10Z')
    for i in range(5):
        a=2*math.pi*i/5
        s+=ell(round(math.sin(a)*26,1),round(-math.cos(a)*26,1),19,19)
    return s+ell(0,0,18,18)
def cloud():
    return path('M-55 18 C-80 12 -70 -17 -48 -18 C-44 -51 -7 -58 10 -32 C31 -48 56 -27 55 -10 C83 -10 85 22 57 23Z')
def sun():
    s=ell(0,0,30,30)
    for i in range(8):
        a=i*math.pi/4
        s+=path(f'M{39*math.cos(a):.1f} {39*math.sin(a):.1f} L{52*math.cos(a):.1f} {52*math.sin(a):.1f}', 'none')
    return s
def lamb(mood=0):
    # Silueta, orejas, ojos y pañuelo basados en v080/index.html.
    s=rect(-36,30,15,32,7)+rect(22,30,15,32,7)
    s+=path('M-36 54 H-21 V62 H-36Z M22 54 H37 V62 H22Z')
    s+=path('M-44 0 C-60 4 -59 25 -48 31 C-52 46 -33 53 -22 48 C-9 62 8 60 19 49 C35 56 48 43 46 32 C60 22 57 6 43 1Z')
    s+=path('M-32 -25 Q-70 -44 -67 -22 Q-62 -5 -33 -12Z M32 -25 Q70 -44 67 -22 Q62 -5 33 -12Z')
    s+=path('M-39 -24 Q-56 -34 -59 -23 Q-55 -13 -40 -16Z M39 -24 Q56 -34 59 -23 Q55 -13 40 -16Z', 'white',2)
    s+=path('M-41 -24 Q-47 -39 -34 -48 Q-35 -62 -19 -63 Q-7 -77 6 -67 Q23 -73 30 -59 Q47 -54 43 -35 Q51 -20 39 -8 Q44 12 26 18 Q0 30 -26 18 Q-44 10 -39 -8 Q-48 -16 -41 -24Z')
    s+=path('M-33 -24 Q-26 -36 -15 -34 Q-7 -23 4 -32 Q17 -24 31 -31 Q38 -19 33 -6 Q34 15 0 20 Q-34 15 -33 -6Z')
    s+=ell(-14,-15,7,10)+ell(14,-15,7,10)
    s+=ell(-14,-14,3.2,5,'#222',1)+ell(14,-14,3.2,5,'#222',1)
    s+=ell(-24,1,6,3,'white',2)+ell(24,1,6,3,'white',2)
    s+=path('M-5 -3 Q0 -7 5 -3 L0 3Z','white',2)
    mouths=['M-8 8 Q0 17 8 8','M-7 10 Q0 12 7 10','M-6 12 Q0 4 6 12','M-5 9 Q0 19 5 9Z']
    s+=path(mouths[mood%4], 'white' if mood%4==3 else 'none',2.2)
    s+=path('M-31 15 Q0 27 32 15 L30 27 Q0 39 -31 27Z')
    s+=path('M-10 28 Q-6 38 -20 51 L-5 55 Q6 39 6 29Z')+ell(0,28,8,5)
    return s
def friend(kind):
    if kind=='conejo':
        s=ell(-13,-34,10,31)+ell(13,-34,10,31)+ell(-13,-37,4,21)+ell(13,-37,4,21)
        s+=ell(0,18,32,31)+ell(-21,42,15,8)+ell(21,42,15,8)+ell(0,-1,33,27)
    elif kind=='pajaro':
        s=path('M-25 12 L-48 -1 L-43 29 L-18 30Z')+ell(0,8,35,36)
        s+=path('M-24 6 Q-1 -5 4 17 Q-5 38 -25 23Z')+path('M27 -4 L49 4 L28 12Z')
        s+=path('M-8 -27 Q-15 -42 0 -33 Q8 -45 13 -29Z')
    elif kind=='pez':
        s=path('M22 -1 L51 -24 L51 26 L22 10Z')+ell(-5,0,37,26)
        s+=path('M-4 -25 Q7 -43 21 -20Z M-4 25 Q8 42 19 18Z')
        s+=path('M0 -6 Q24 3 0 14Z')+path('M-18 -20 Q-8 0 -18 21','none',2)
    elif kind=='elefante':
        s=ell(-27,-1,20,27)+ell(27,-1,20,27)+ell(0,0,31,28)
        s+=path('M-8 10 Q-10 39 8 40 Q26 39 26 23 L17 21 Q14 34 7 30 Q4 23 7 10Z')
    else:
        s=path('M-17 -22 L-19 -39 L-12 -41 L-7 -23 M9 -23 L15 -41 L22 -38 L18 -20Z')
        s+=ell(-17,-40,6,6)+ell(18,-40,6,6)+ell(-28,-19,12,8)+ell(28,-19,12,8)
        s+=path('M-15 13 L-20 46 H19 L15 11Z')+ell(0,-1,29,27)
        s+=path('M-15 31 L-6 26 L0 36 L-12 40Z M7 30 L14 26 L17 36 L8 40Z')
    ex=-23 if kind=='pez' else 0
    s+=ell(ex-9,-6,4,6,'#222',1)+ell(ex+9,-6,4,6,'#222',1)
    s+=path(f'M{ex-5} 8 Q{ex} 15 {ex+5} 8','none',2)
    return s
def motif(name):
    if name in ('flor','girasol'): return flower()
    if name=='sol': return sun()
    if name=='nube': return cloud()
    if name=='estrella': return star()
    if name in ('corazon','abrazo','amistad'): return heart()
    if name=='arbol':
        return path('M-10 14 L-15 77 H16 L10 14Z')+path('M-48 21 C-75 1 -57 -30 -34 -30 C-30 -63 15 -66 31 -36 C63 -41 77 -7 53 15 Q24 42 -48 21Z')
    if name=='regalo':
        return rect(-40,-15,80,62,5)+rect(-46,-29,92,17,4)+rect(-9,-29,18,76,2)+path('M0 -30 Q-42 -28 -31 -48 Q-17 -61 0 -30 Q42 -28 31 -48 Q17 -61 0 -30Z')
    if name=='pelota':
        return ell(0,0,48,48)+path('M-42 -23 Q-4 -18 16 45 M-21 -43 Q29 -24 43 22 M-47 8 Q-15 9 0 46','none',2.5)
    if name=='libro':
        return path('M0 -23 Q-28 -42 -51 -29 V35 Q-22 25 0 43 Q22 25 51 35 V-29 Q28 -42 0 -23Z')+path('M0 -23 V43 M-40 -12 Q-23 -18 -10 -10 M10 -10 Q26 -18 40 -12','none',2.5)
    if name=='canasta':
        return path('M-36 -4 Q-36 -53 0 -53 Q36 -53 36 -4 L28 -4 Q28 -42 0 -42 Q-28 -42 -28 -4Z')+path('M-48 -6 L-33 40 Q0 51 33 40 L48 -6Z')+rect(-50,-10,100,13,4)+path('M-27 8 L-20 34 M0 8 V38 M27 8 L20 34','none',2.5)
    if name=='manzana':
        return path('M0 -23 C-44 -53 -58 2 -34 32 Q-18 52 0 39 Q18 52 34 32 C58 2 44 -53 0 -23Z')+path('M-3 -23 Q-6 -44 5 -53 L10 -48 Q0 -36 4 -23Z')+path('M7 -38 Q19 -57 37 -47 Q28 -29 7 -38Z')
    if name=='zanahoria':
        return path('M-25 -16 Q0 -32 25 -16 Q13 18 0 48 Q-17 14 -25 -16Z')+path('M0 -24 Q-31 -37 -22 -53 Q-3 -48 0 -24 Q-7 -56 8 -60 Q22 -44 0 -24 Q22 -55 35 -43 Q30 -28 0 -24Z')+path('M-18 -4 L-5 0 M5 12 L14 15','none',2.5)
    if name=='regadera':
        return path('M-24 -15 Q-62 -42 -62 3 Q-59 31 -27 22 L-26 12 Q-51 18 -51 1 Q-51 -24 -24 -4Z')+rect(-30,-24,58,58,12)+path('M24 5 L55 -23 L62 -15 L28 24Z')+ell(58,-24,13,7)
    if name=='semilla':
        return path('M-39 16 Q-32 -25 39 -30 Q26 38 -16 40 Q-32 37 -39 16Z')+path('M-25 26 Q-2 1 23 -16','none',2.5)
    if name=='mariposa':
        return path('M-6 -7 C-61 -73 -67 1 -28 8 C-60 37 -18 61 -5 18Z M6 -7 C61 -73 67 1 28 8 C60 37 18 61 5 18Z')+ell(0,6,7,22)+path('M-3 -13 Q-9 -30 -18 -34 M3 -13 Q9 -30 18 -34','none',2.5)
    if name=='hoja':
        return path('M-45 33 Q-53 -29 46 -41 Q54 23 -27 35Z')+path('M-47 44 Q-12 8 29 -22 M-12 8 L-16 -11 M5 -5 L26 -1','none',2.5)
    if name=='montana':
        return path('M-65 39 L-18 -46 L24 18 L42 -16 L70 39Z')+path('M-37 -11 L-18 -46 L4 -12 L-8 -16 L-19 -8 L-26 -17Z')
    if name=='rio':
        return path('M-18 -41 Q47 -26 13 -1 Q-15 19 56 35 L-44 43 Q-76 13 -23 -6 Q0 -19 -18 -41Z')+path('M-20 12 Q-4 6 12 12 M-24 27 Q-8 22 7 27','none',2.5)
    if name=='puente':
        return path('M-65 21 Q0 -52 65 21 L65 39 H44 Q0 -12 -44 39 H-65Z')+path('M-59 12 Q0 -51 59 12 M-39 -2 L-39 16 M0 -20 V-2 M39 -2 V16','none',2.5)
    if name=='casa':
        return rect(-42,-9,84,54,4)+path('M-52 -9 L0 -52 L52 -9Z')+rect(-11,12,22,33,4)+rect(20,2,15,15,2)
    if name=='barco':
        return path('M-56 15 H56 L34 42 H-34Z M-5 -49 V10 H-46Z M4 -41 L43 9 H4Z')
    if name=='mochila':
        return path('M-22 -30 Q-23 -49 0 -49 Q23 -49 22 -30 L14 -30 Q15 -40 0 -40 Q-15 -40 -14 -30Z')+rect(-37,-33,74,81,16)+rect(-25,5,50,31,8)+path('M-17 15 H17','none',2.5)
    if name=='cometa':
        return path('M0 -52 L41 -13 L0 27 L-41 -13Z')+path('M0 -52 V27 M-41 -13 H41 M0 27 Q-22 40 0 54','none',2.5)+path('M-12 42 L-2 46 L7 39 L8 51 L-2 46Z')
    if name=='tambor':
        return path('M-41 -14 V29 Q0 53 41 29 V-14Z')+ell(0,-14,41,15)+path('M-37 1 L-20 35 L0 4 L20 35 L37 1','none',2.5)+path('M-29 -43 L3 -18 M20 -48 L-5 -22','none',3)
    if name=='bloques':
        return rect(-49,0,45,42,4)+rect(4,0,45,42,4)+path('M-28 -4 L0 -45 L28 -4Z')
    if name=='pincel':
        return path('M-35 39 Q-24 24 -20 10 L24 -47 Q37 -52 39 -37 L-7 20 Q-18 41 -35 39Z')+path('M-20 10 L-7 20 M-35 39 Q-48 28 -33 15 Q-23 11 -20 10','none',2.5)
    if name=='musica':
        return path('M-16 23 V-34 L35 -46 V9 H25 V-30 L-6 -22 V23Z')+ell(-25,25,15,10)+ell(16,12,15,10)
    if name=='rompecabezas':
        return path('M-42 -38 H-10 Q-17 -57 0 -57 Q17 -57 10 -38 H42 V-8 Q60 -15 60 1 Q60 17 42 10 V42 H-42Z')+path('M0 -36 V-9 Q-16 -15 -16 1 Q-16 17 0 10 V42','none',2.5)
    if name=='arcoiris':
        s=''
        for r in (52,39,26):
            s+=path(f'M{-r} 25 A{r} {r} 0 0 1 {r} 25 H{r-10} A{r-10} {r-10} 0 0 0 {-r+10} 25Z')
        return s
    raise ValueError(name)
def extra(name):
    if name=='girasol':
        s=path('M-5 0 V82 Q-35 56 -42 64 Q-36 81 -5 86 H5 Q38 74 42 56 Q19 55 5 73 V0Z')
        for i in range(10):
            a=i*math.pi/5
            s+=ell(round(35*math.sin(a),1),round(35*math.cos(a),1),12,12)
        return s+ell(0,0,28,28)
    if name=='caja':
        return path('M-46 -16 L0 -37 L46 -16 V28 L0 48 L-46 28Z')+path('M-46 -16 L0 5 L46 -16 M0 5 V48 M-19 -28 L27 -6','none',2.5)
    if name=='tobogan':
        return path('M-49 41 V-22 H-36 V41Z M-29 41 V-22 H-16 V41Z')+path('M-49 -22 H-14 Q10 -22 23 16 Q34 39 55 33 V45 Q21 52 8 21 Q-3 -7 -17 -8 H-49Z')+path('M-48 0 H-29 M-48 18 H-29','none',3)
    if name=='tamborin':
        return ell(0,0,43,34)+ell(0,0,32,24)+ell(-38,0,8,12)+ell(38,0,8,12)
    if name=='campana':
        return path('M-39 22 Q-27 11 -25 -13 Q-23 -38 0 -38 Q23 -38 25 -13 Q27 11 39 22Z')+ell(0,29,12,10)+ell(0,-40,8,8)+path('M-17 -11 Q-16 -23 -7 -27','none',2.5)
    if name=='luna':
        return path('M19 -49 C-40 -58 -63 11 -23 39 Q17 64 50 27 Q-6 34 -14 -5 Q-20 -29 19 -49Z')
    if name=='cojin':
        return path('M-43 -30 Q0 -21 43 -30 Q34 0 43 32 Q0 23 -43 32 Q-35 0 -43 -30Z')+path('M-29 -16 Q0 -10 29 -16 M-29 18 Q0 12 29 18','none',2.5)
    if name=='farol':
        return path('M-27 -23 Q-27 -51 0 -51 Q27 -51 27 -23 L20 -23 Q20 -44 0 -44 Q-20 -44 -20 -23Z')+path('M-31 -21 L-22 35 H22 L31 -21Z')+rect(-36,-28,72,10,4)+rect(-29,32,58,11,4)+path('M0 21 Q-19 8 0 -12 Q19 8 0 21Z')
    if name=='taza':
        return path('M25 -17 Q57 -24 54 0 Q51 20 26 17 V8 Q43 10 44 -1 Q45 -14 25 -8Z')+path('M-34 -20 H30 L24 20 Q0 38 -28 20Z')+ell(-2,-20,32,8)+path('M-15 -33 Q-23 -41 -12 -49 M4 -34 Q-4 -42 7 -50','none',2.5)
    if name=='globo':
        return ell(0,-15,34,42)+path('M-6 26 L0 17 L7 26Z')+path('M0 26 Q-16 38 2 52 Q12 62 0 75','none',3)+path('M-21 -25 Q-19 -40 -8 -45','none',2.5)
    if name=='carta':
        return rect(-46,-28,92,60,5)+path('M-43 -25 L0 5 L43 -25 M-43 28 L-13 1 M43 28 L13 1','none',2.5)
    if name=='linterna':
        return path('M-41 -13 H-5 L24 -32 V31 L-5 13 H-41Z')+ell(24,0,9,32)+rect(-37,-9,12,18,3)+path('M-13 -13 V13','none',2.5)
    if name=='paseo':
        return path('M-48 31 Q-15 1 3 9 Q16 -1 48 -35 L48 -6 Q12 28 -18 37Z')+ell(-19,-14,11,11)
    if name=='hoja':
        return path('M-42 30 Q-49 -29 45 -40 Q48 23 -25 33Z')+path('M-48 41 Q-8 1 28 -23 M-12 7 L-14 -11 M4 -6 L26 -3','none',2.5)
    if name=='cancion':
        return path('M-16 23 V-34 L35 -46 V9 H25 V-30 L-6 -22 V23Z')+ell(-25,25,15,10)+ell(16,12,15,10)
    return motif(name)

BOOKS=[
 ('amigos','Copito y sus amigos','Copito and Friends','Amigos y cariño','Friends and Kindness',
  [('pelota','la pelota','the ball'),('regalo','el regalo','the gift'),('libro','el libro','the book'),('canasta','la canasta','the basket'),('corazon','el corazón','the heart'),('bloques','los bloques','the blocks'),('musica','las notas musicales','the musical notes'),('abrazo','el corazón de amistad','the friendship heart')]),
 ('jardin','El jardín de Copito','Copito’s Garden','Plantas y flores','Plants and Flowers',
  [('flor','la flor','the flower'),('girasol','el girasol','the sunflower'),('arbol','el árbol','the tree'),('manzana','la manzana','the apple'),('zanahoria','la zanahoria','the carrot'),('regadera','la regadera','the watering can'),('semilla','la semilla','the seed'),('mariposa','la mariposa','the butterfly')]),
 ('aventuras','Aventuras con Copito','Adventures with Copito','Paseos por la naturaleza','Nature Adventures',
  [('montana','las montañas','the mountains'),('rio','el río','the river'),('puente','el puente','the bridge'),('casa','la casa','the house'),('barco','el barco','the boat'),('mochila','la mochila','the backpack'),('arcoiris','el arcoíris','the rainbow'),('nube','la nube','the cloud')]),
 ('juegos','Jugamos con Copito','Play with Copito','Juegos y música','Games and Music',
  [('cometa','la cometa','the kite'),('tambor','el tambor','the drum'),('pincel','el pincel','the paintbrush'),('rompecabezas','el rompecabezas','the puzzle piece'),('caja','la caja','the box'),('tobogan','el tobogán','the slide'),('tamborin','el tamborín','the tambourine'),('campana','la campana','the bell')]),
 ('emociones','Copito y sus emociones','Copito’s Feelings','Un paseo por las emociones','A Journey Through Feelings',
  [('luna','la luna','the moon'),('cojin','el cojín','the cushion'),('farol','el farol','the lantern'),('taza','la taza','the cup'),('globo','el globo','the balloon'),('carta','la carta','the letter'),('linterna','la linterna','the flashlight'),('hoja','la hoja','the leaf')])
]
FRIENDS=[('conejo','el conejo','the rabbit'),('pajaro','el pájaro','the bird'),('pez','el pez','the fish'),('elefante','el elefante','the elephant'),('jirafa','la jirafa','the giraffe')]
PALETTES=[
 ['#f7d98b','#9ed9db','#f4b1aa','#c6dfac','#bcb9e6'],
 ['#b9dfa1','#f6d788','#f0a9bc','#9ddad4','#c6bde7'],
 ['#a8dbe9','#f6d995','#acd4ab','#d6bce8','#f4b3a8'],
 ['#f3adba','#f6d486','#a6dce2','#c3b9e8','#bfdda7'],
 ['#c6b9e8','#f3b4bc','#a6d9d7','#f8d68d','#bfdda7']
]
STYLE='stroke="#252525" stroke-linecap="round" stroke-linejoin="round"'
def svg(body,w=680,h=880,units=True):
    size=' width="8.5in" height="11in"' if units else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"{size}><g {STYLE}>{body}</g></svg>\n'
SECONDARY=[
 [('corazon','el corazón','the heart'),('estrella','la estrella','the star'),('regalo','el regalo','the gift'),('libro','el libro','the book'),('pelota','la pelota','the ball')],
 [('hoja','la hoja','the leaf'),('semilla','la semilla','the seed'),('manzana','la manzana','the apple'),('flor','la flor','the flower'),('mariposa','la mariposa','the butterfly')],
 [('nube','la nube','the cloud'),('sol','el sol','the sun'),('casa','la casa','the house'),('barco','el barco','the boat'),('montana','la montaña','the mountain')],
 [('estrella','la estrella','the star'),('musica','las notas musicales','the musical notes'),('cometa','la cometa','the kite'),('tambor','el tambor','the drum'),('bloques','los bloques','the blocks')],
 [('corazon','el corazón','the heart'),('estrella','la estrella','the star'),('nube','la nube','the cloud'),('carta','la carta','the letter'),('luna','la luna','the moon')]
]
def draw_motif(name):
    return extra(name) if name in ('girasol','caja','tobogan','tamborin','campana','luna','cojin','farol','taza','globo','carta','linterna','hoja','cancion') else motif(name)
def secondary(book,i):
    primary=BOOKS[book][5][i//5][0]
    j=i%5
    if SECONDARY[book][j][0]==primary: j=(j+1)%5
    return SECONDARY[book][j]
def tree_outline():
    return (path('M-11 4 L-18 72 H19 L11 4Z')
            +path('M-2 24 L-18 8 M3 18 L19 1','none',2.5)
            +path('M-40 12 C-62 2 -59 -26 -38 -31 C-34 -58 0 -67 16 -45 C43 -52 64 -27 51 -5 Q38 22 12 14 Q-9 31 -40 12Z'))
def setting(book,layout,i,friend_kind):
    # El marco contiene el fondo completo. Las regiones se cierran en sus bordes
    # y se recortan al marco para que el niño pueda colorearlas por separado.
    left,right,top,bottom=-38,558,-70,580
    clip='<defs><clipPath id="marco"><rect x="-38" y="-70" width="596" height="650" rx="25"/></clipPath></defs>'
    s=rect(left,top,596,650,0,'white',0)
    v=i%4
    horizon=218+v*7
    if book in (0,1,2,3):
        # Cielo, colina lejana y terreno forman áreas grandes y delimitadas.
        s+=path(f'M-45 {horizon+18} Q70 {horizon-49} 190 {horizon+3} T390 {horizon-8} Q475 {horizon-49} 565 {horizon+8} V590 H-45Z')
        s+=path(f'M-45 {horizon+67} Q92 {horizon+9} 235 {horizon+55} T430 {horizon+39} Q510 {horizon+17} 565 {horizon+50} V590 H-45Z')
        s+=group(sun(),475,1+v*7,.77)
        s+=group(cloud(),55,4+v*8,.75)
        s+=group(cloud(),410,94-v*7,.50)
    if book==0:
        # Mantel y cesta en una pradera.
        s+=group(tree_outline(),18,184,.90)
        s+=path('M-43 485 Q75 449 184 479 T389 475 Q488 451 565 483 V590 H-43Z')
        s+=path('M51 508 L127 466 H397 L477 508 L450 565 H76Z')
        s+=path('M66 525 H468 M74 546 H456 M131 470 L122 564 M205 467 L201 564 M284 467 L289 564 M365 467 L378 564 M419 480 L434 563','none',2.5)
    elif book==1:
        s+=group(tree_outline(),13,193,1.05)+group(tree_outline(),519,206,.90)
        s+=path('M-45 489 Q84 451 180 492 T369 488 Q463 454 565 483 V590 H-45Z')
        s+=path('M-40 536 Q50 483 142 535 L129 590 H-40Z')
        s+=path('M379 539 Q477 484 563 531 V590 H392Z')
        for x,y,scale in [(14,534,.55),(74,535,.48),(440,537,.5),(514,531,.56)]:
            s+=group(flower(),x,y,scale)
    elif book==2:
        # Montañas nevadas y sendero que llega al primer plano.
        s=rect(left,top,596,650,0,'white',0)
        s+=group(sun(),472,-2+v*4,.72)+group(cloud(),46,-2+v*6,.69)
        s+=path('M-45 207 L55 93 L133 172 L225 62 L357 198 L426 99 L565 217 V590 H-45Z')
        s+=path('M24 129 L55 93 L88 130 L70 123 L54 139 L41 124Z M181 115 L225 62 L280 122 L252 110 L234 132 L211 111 L197 126Z M394 143 L426 99 L461 142 L439 134 L426 149 L414 136Z')
        s+=path('M-45 240 Q75 195 188 235 T381 228 Q487 191 565 237 V590 H-45Z')
        s+=path('M-45 294 Q83 255 208 283 T427 278 Q512 253 565 280 V590 H-45Z')
        s+=path('M254 268 Q210 307 268 345 Q320 381 262 420 Q183 481 168 590 H359 Q305 517 342 466 Q407 390 309 339 Q265 310 280 268Z')
        s+=path('M-42 514 Q44 484 120 504 M390 506 Q476 475 562 503','none',3)
    elif book==3:
        s+=path('M-40 37 Q255 104 560 33','none',3)
        for x in [0,71,142,213,284,355,426,497]:
            y=37+29*(1-abs(x-260)/300)
            s+=path(f'M{x} {y:.1f} l37 2 -19 40Z')
        s+=path('M-45 486 Q78 453 176 488 T378 484 Q480 454 565 479 V590 H-45Z')
        s+=path('M-45 538 Q93 510 205 541 T423 533 Q494 516 565 533 V590 H-45Z')
        s+=path('M-18 557 Q30 537 75 553 L58 587 H-30Z M463 557 Q505 535 551 554 L566 587 H478Z')
    else:
        # Habitación con ventana, pared, suelo y alfombra.
        s=path('M-45 337 H565 V590 H-45Z')
        s+=path('M-45 353 H565 M-45 410 H565 M-45 492 H565 M32 354 L-2 590 M185 354 L163 590 M353 354 L382 590 M490 354 L555 590','none',2.5)
        s+=rect(-15,-33,155,202,15)+rect(-4,-21,133,177,9)
        s+=path('M62 -20 V155 M-4 67 H129','none',3)
        s+=group(sun() if v%2==0 else extra('luna'),29,20,.34)
        s+=group(cloud(),94,114,.30)
        s+=rect(-23,167,173,13,4)
        s+=ell(260,504,255,69)+ell(260,504,226,51,'white',2.5)
        s+=path('M454 146 H536 V215 H454Z M448 140 H542 V150 H448Z M448 214 H542 V225 H448Z')
        s+=group(heart() if v%2==0 else star(),495,183,.46)
    # El pez permanece en un pequeño estanque delimitado.
    if friend_kind=='pez':
        loc={0:(375,428),1:(145,428),2:(420,410),3:(373,340),4:(145,340)}[layout]
        s+=ell(loc[0],loc[1],69,19)+path(f'M{loc[0]-42} {loc[1]+4} q15 -7 30 0 m20 3 q15 -7 30 0','none',2.5)
    return clip+'<g clip-path="url(#marco)">'+s+'</g>'+rect(-38,-70,596,650,25,'none',3)
def scene(book,i):
    prop=BOOKS[book][5][i//5][0]
    f=FRIENDS[i%5][0]
    layout=(i//5+i%5)%5
    hero=lamb(i%4) if book==4 else lamb()
    obj=draw_motif(prop)
    small=draw_motif(secondary(book,i)[0])
    bg=setting(book,layout,i,f)
    if layout in (0,1):
        # El objeto principal queda en la zona alta de la escena.
        art=group(obj,260,137,1.35)
        left,right=(hero,friend(f)) if layout==0 else (friend(f),hero)
        ls,rs=(1.62,1.25) if layout==0 else (1.25,1.62)
        art+=group(left,145,361,ls)+group(right,375,365,rs)
        art+=group(small,260,468,.58)
    elif layout==2:
        art=group(obj,260,358,1.1)+group(hero,99,352,1.25)+group(friend(f),420,356,1.08)
        art+=group(small,260,125,.85)
    elif layout==3:
        art=group(hero,143,278,1.52)+group(friend(f),373,283,1.18)
        art+=group(obj,260,428,1.05)+group(small,260,115,.70)
    else:
        art=group(friend(f),145,279,1.18)+group(hero,371,278,1.52)
        art+=group(obj,260,428,1.05)+group(small,260,115,.70)
    return group(bg+art,80,175,1)
def cover(book,lang):
    key,es,en,subes,suben,items=BOOKS[book]
    title=es if lang=='es' else en
    sub=subes if lang=='es' else suben
    pal=PALETTES[book]
    body=rect(-5,-5,690,890,0,pal[1],0)
    body+=path('M-5 495 Q130 375 300 481 T685 450 V885 H-5Z',pal[3],0)
    body+=path('M-5 675 Q140 570 330 664 T685 610 V885 H-5Z',pal[0],0)
    body+=group(cloud().replace('white',pal[4]),85,318,.7)+group(sun().replace('white',pal[0]),592,307,.85)
    body+=rect(48,42,584,216,34,'#fff4d9',3)
    size=48 if len(title)>19 else 54
    lines={'Copito y sus amigos':['Copito y sus','amigos'],'Copito and Friends':['Copito and','Friends'],'El jardín de Copito':['El jardín','de Copito'],'Copito’s Garden':['Copito’s','Garden'],'Aventuras con Copito':['Aventuras','con Copito'],'Adventures with Copito':['Adventures','with Copito'],'Jugamos con Copito':['Jugamos','con Copito'],'Play with Copito':['Play with','Copito'],'Copito y sus emociones':['Copito y sus','emociones'],'Copito’s Feelings':['Copito’s','Feelings']}[title]
    for j,line in enumerate(lines):
        body+=f'<text x="340" y="{128+j*57}" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="{size}" fill="#284458" stroke="none">{html.escape(line)}</text>'
    body+=f'<text x="340" y="234" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="18" fill="#284458" stroke="none">{html.escape(sub)}</text>'
    # Ilustración de portada con colores por parte del personaje.
    import xml.etree.ElementTree as ET
    def colored_lamb():
        node=ET.fromstring('<g>'+lamb()+'</g>')
        colors={0:'#efc9a9',1:'#efc9a9',2:'#ad806e',3:'#f4e5cf',4:'#eac3a8',
                5:'#efa8ae',6:'#fff2da',7:'#f1d0b1',12:'#efaaaa',13:'#efaaaa',
                14:'#b66b78',16:'#65add7',17:'#65add7',18:'#438fc0'}
        for n,e in enumerate(node):
            if n in colors: e.set('fill',colors[n])
        return ''.join(ET.tostring(e,encoding='unicode') for e in node)
    hero=colored_lamb()
    friendart=friend(FRIENDS[book][0])
    node=ET.fromstring('<g>'+friendart+'</g>')
    for e in node:
        if e.get('fill')=='white': e.set('fill',pal[2])
    friendart=''.join(ET.tostring(e,encoding='unicode') for e in node)
    hero_prop=[heart(),extra('girasol'),motif('montana'),motif('cometa'),extra('luna')][book]
    hero_prop=hero_prop.replace('fill="white"',f'fill="{pal[0]}"')
    body+=f'<g stroke="#36536a">{group(hero_prop,345,333,1.1)}'
    body+=group(hero,240,526,2.0)+group(friendart,466,552,1.65)+'</g>'
    body+=rect(71,785,538,52,25,'#fff4d9',2)
    label=(f'Libro {book+1} • 40 dibujos • 3–5 años' if lang=='es' else f'Book {book+1} • 40 pictures • Ages 3–5')
    body+=f'<text x="340" y="819" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold" font-size="19" fill="#284458" stroke="none">{label}</text>'
    return body
def main():
    OUT.mkdir(exist_ok=True)
    manifest=[]
    for b,book in enumerate(BOOKS):
        folder=OUT/f'{b+1:02d}-{book[0]}'
        folder.mkdir(exist_ok=True)
        pages=[]
        for i in range(40):
            prop=book[5][i//5]
            friendinfo=FRIENDS[i%5]
            filename=f'{i+1:02d}.svg'
            (folder/filename).write_text(svg(scene(b,i)),encoding='utf-8')
            sec=secondary(b,i)
            pages.append({'file':filename,'friend':friendinfo[0],'object':prop[0],'secondary':sec[0],
              'es':f'Colorea {prop[1]} y {sec[1]} con Copito y {friendinfo[1]}.',
              'en':f'Color {prop[2]} and {sec[2]} with Copito and {friendinfo[2]}.'})
        for lang in ('es','en'):
            front=cover(b,lang)
            (folder/f'portada-{lang}.svg').write_text(svg(front),encoding='utf-8')
            # KDP, 40 páginas, papel blanco y tinta negra, sin texto en el lomo.
            spine=40*0.002252*80
            width=1380+spine
            back=rect(-5,-5,width+10,910,0,PALETTES[b][1],0)
            back+=rect(42,95,608,530,30,'#fff4d9',3)
            back+=group(lamb(),345,338,1.9)
            blurb=('Un libro para colorear con Copito y sus amigos.' if lang=='es' else 'A coloring book with Copito and his friends.')
            back+=f'<text x="346" y="555" text-anchor="middle" font-family="DejaVu Sans" font-size="17" font-weight="bold" fill="#284458" stroke="none">{html.escape(blurb)}</text>'
            back+=rect(465,746,180,95,2,'white',0) # reserva para código de barras
            back+=f'<g transform="translate({690+spine} 10)">{front}</g>'
            wrap=f'<svg xmlns="http://www.w3.org/2000/svg" width="{width/80:.6f}in" height="11.25in" viewBox="0 0 {width} 900"><g {STYLE}>{back}</g></svg>\n'
            (folder/f'cubierta-kdp-{lang}.svg').write_text(wrap,encoding='utf-8')
        manifest.append({'id':book[0],'title_es':book[1],'title_en':book[2],'folder':folder.name,'pages':pages})
    (ROOT/'catalogo.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
if __name__=='__main__': main()
