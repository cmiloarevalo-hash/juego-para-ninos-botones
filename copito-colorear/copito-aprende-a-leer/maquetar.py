"""Maqueta bilingüe de Copito aprende a leer. Ejecutar con --piloto o sin argumentos."""
from pathlib import Path
from io import BytesIO
import sys
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import fitz
from rotulos import locations

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "pdf"
OUT.mkdir(exist_ok=True)
FONT = Path("/usr/share/fonts/truetype/dejavu")
for name, filename in [("DV","DejaVuSans.ttf"),("DVB","DejaVuSans-Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(name,str(FONT / filename)))
pdfmetrics.registerFont(TTFont("Plex",str(ROOT/"fuentes/IBMPlexSans_700Bold.ttf")))
rows = [line.split("|") for line in (ROOT/"escenas.txt").read_text(encoding="utf-8").splitlines()]
assert len(rows) == 40 and all(len(r)==6 for r in rows)
pilot = [4,10,17,24,32,38]
letters = {4:"A",7:"Aa",8:"A*",11:"E",14:"Ee",15:"AE",18:"I",21:"Ii",22:"I",
           25:"O",28:"Oo",29:"IO",32:"U",35:"Uu",36:"OU",38:"UAE",39:"IOA"}
chapters = {
    "es":["Preparar la exposición","La A del árbol","La E del espejo","La I de la isla","La O de la ola","La U de las uvas","La exposición"],
    "en":["Getting ready","A for apple","E for egg","I for insect","O for octopus","U for umbrella","The exhibition"]
}
def chapter(n):
    return 0 if n<=2 else 1 if n<=8 else 2 if n<=15 else 3 if n<=22 else 4 if n<=29 else 5 if n<=36 else 6

def draw_cards(c, chars):
    # Una familia tipográfica estable para todas las letras.
    width, gap = 70, 8
    start = 558 - len(chars)*width - (len(chars)-1)*gap
    for i,ch in enumerate(chars):
        x = start+i*(width+gap)
        c.setLineWidth(1.4)
        c.roundRect(x,76,width,74,7,stroke=1,fill=0)
        if ch=="*":
            pts=[]
            import math
            for j in range(10):
                r=24 if j%2==0 else 11
                a=math.pi/2+j*math.pi/5
                pts.append((x+35+r*math.cos(a),113+r*math.sin(a)))
            p=c.beginPath();p.moveTo(*pts[0])
            for xy in pts[1:]:p.lineTo(*xy)
            p.close();c.drawPath(p)
        else:
            outline(c,ch,x+8,82,54,60)

# Los colores se reservan para los modelos de vocales. El resto se imprime en negro.
COLORS = {"A":"#D92727","E":"#1765C1","I":"#F2C526","O":"#238544","U":"#8044A8"}
COLOR_NAMES = {"es":["rojo","azul","amarillo","verde","morado"],
               "en":["red","blue","yellow","green","purple"]}
VOWELS = "AEIOU"
FOCAL = {4:"A",11:"E",18:"I",25:"O",32:"U"}
# Coordenadas en puntos de página carta, medidas desde la esquina superior izquierda.
INTRO = {
    ("es",1):[(188,337,241,379),(246,337,298,379),(302,337,353,379),(358,337,408,379),(412,337,459,379)],
    ("en",1):[(188,353,237,405),(244,353,293,405),(301,353,350,405),(357,353,405,405),(413,353,460,405)],
    ("es",2):[(157,435,242,473),(263,435,322,473),(375,435,454,473),(194,490,289,531),(324,490,418,531)],
    ("en",2):[(245,402,299,438),(317,402,373,438),(392,402,450,438),(270,456,335,498),(360,456,424,498)]
}

def glyph(c,ch,x,y,w,h,color=None):
    size=min(h*0.92,w*0.86/pdfmetrics.stringWidth(ch,"Plex",1))
    ascent,descent=pdfmetrics.getAscentDescent("Plex",size)
    c.saveState()
    c.setStrokeColorRGB(0,0,0)
    c.setLineWidth(max(0.9,size/34))
    if color:
        c.setFillColor(HexColor(color))
    t=c.beginText()
    t.setFont("Plex",size)
    t.setTextRenderMode(2 if color else 1)
    t.setTextOrigin(x+(w-pdfmetrics.stringWidth(ch,"Plex",size))/2,y+(h-ascent-descent)/2)
    t.textOut(ch)
    c.drawText(t)
    c.restoreState()

def outline(c,ch,x,y,w,h):
    glyph(c,ch,x,y,w,h)

def color_strip(c,n,lang):
    es=lang=="es"
    c.saveState()
    c.setStrokeColorRGB(0,0,0);c.setFillColorRGB(0,0,0)
    if n<=2 or n>=37:
        c.setFont("DVB",12)
        c.drawCentredString(306,104,"Colorea cada letra como su modelo." if es else "Color each letter to match its model.")
        for i,ch in enumerate(VOWELS):
            x=54+i*101
            c.setLineWidth(1.1);c.roundRect(x,43,94,50,5,stroke=1,fill=0)
            if n<=2:
                glyph(c,ch,x+15,47,64,42)
            else:
                glyph(c,ch,x+4,47,40,42,COLORS[ch])
                glyph(c,ch,x+49,47,40,42)
    else:
        ch=VOWEL_FOR_PAGE[n]
        name=COLOR_NAMES[lang][VOWELS.index(ch)]
        c.setFont("DVB",13)
        c.drawCentredString(306,105,(f"Colorea la {ch} de {name}." if es else f"Color the {ch} {name}."))
        if n in FOCAL:
            c.setLineWidth(1.2);c.roundRect(258,42,96,55,6,stroke=1,fill=0)
            glyph(c,ch,271,46,70,46)
        else:
            c.setFont("DV",10)
            c.drawRightString(239,72,"Modelo" if es else "Model")
            c.drawString(371,72,"Colorea" if es else "Color")
            c.setLineWidth(1.2)
            c.roundRect(248,42,52,55,6,stroke=1,fill=0)
            c.roundRect(312,42,52,55,6,stroke=1,fill=0)
            glyph(c,ch,252,46,44,46,COLORS[ch])
            glyph(c,ch,316,46,44,46)
    c.restoreState()

VOWEL_FOR_PAGE = {n:("A" if n<=8 else "E" if n<=15 else "I" if n<=22 else "O" if n<=29 else "U")
                  for n in range(3,37)}

def page(c,n,lang):
    r=rows[n-1]; es=lang=="es"; idx=0 if es else 1
    c.setFillColorRGB(0,0,0);c.setStrokeColorRGB(0,0,0)
    c.setFont("DVB",15)
    c.drawCentredString(306,756,chapters[lang][chapter(n)])
    with Image.open(ROOT/"arte"/lang/f"P{n:02}.png") as im:
        bw=im.convert("L").point(lambda x:255 if x>185 else 0).convert("1",dither=Image.Dither.NONE)
        w,h=bw.size;sc=min(510/w,540/h);nw,nh=w*sc,h*sc
        ix=(612-nw)/2; iy=200+(540-nh)/2
        c.drawImage(ImageReader(bw),ix,iy,nw,nh)
        for ch,(a,b,d,e) in locations(lang,n):
            glyph(c,ch,ix+a*nw,iy+(1-e)*nh,(d-a)*nw,(e-b)*nh,
                  COLORS[ch] if FOCAL.get(n)==ch else None)
        for ch,(a,b,d,e) in zip(VOWELS,INTRO.get((lang,n),[])):
            glyph(c,ch,a,792-e,d-a,e-b,COLORS[ch])
    c.setLineWidth(.7);c.line(54,190,558,190)
    text=r[2+idx]; task=r[4+idx]
    c.setFillColorRGB(0,0,0)
    c.setFont("DV",16)
    y=169
    for line in simpleSplit(text,"DV",16,504):
        c.drawString(54,y,line);y-=20
    c.setFont("DVB",13)
    for line in simpleSplit(task,"DVB",13,504):
        c.drawString(54,y-2,line);y-=17
    assert y>=107,(n,lang,y)
    color_strip(c,n,lang)
    c.setFont("DV",9);c.drawRightString(558,30,f"{n} / 40")
    c.showPage()

def cover(c,lang):
    es=lang=="es"
    path=ROOT/"portada-arte.png"
    if path.exists():
        im=Image.open(path).convert("RGB");buf=BytesIO();im.save(buf,format="JPEG",quality=95);buf.seek(0)
        w,h=im.size;sc=max(612/w,792/h)
        c.drawImage(ImageReader(buf),(612-w*sc)/2,(792-h*sc)/2,w*sc,h*sc)
        c.setFillColorRGB(.08,.19,.29)
    # Letras de color sobre los cinco carteles de la cubierta.
    for ch,(x,top,angle) in zip(VOWELS,[(115,347,-7),(187,354,-4),(259,355,0),(330,349,4),(395,341,10)]):
        c.saveState()
        c.translate(x,792-top)
        c.rotate(angle)
        glyph(c,ch,-28,-33,56,66,COLORS[ch])
        c.restoreState()
    c.setFont("DVB",29)
    c.drawCentredString(306,739,"Copito aprende a leer" if es else "Copito Learns to Read")
    c.setFont("DV",16)
    c.drawCentredString(306,712,"Mis primeras vocales · A E I O U" if es else "My First Vowels · A E I O U")
    c.showPage()

def make(lang,selected,path,with_cover):
    c=canvas.Canvas(str(path),pagesize=letter,pageCompression=1)
    c.setTitle("Copito aprende a leer" if lang=="es" else "Copito Learns to Read")
    if with_cover:cover(c,lang)
    for n in selected:page(c,n,lang)
    c.save()
    with fitz.open(path) as doc:
        assert len(doc)==len(selected)+int(with_cover)
        assert all(tuple(p.rect)==(0,0,612,792) and p.get_text().strip() for p in doc)

if __name__=="__main__":
    if "--piloto" in sys.argv:
        for lang in ("es","en"):make(lang,pilot,OUT/f"piloto-{lang}.pdf",False)
    else:
        for lang,title in [("es","Copito-aprende-a-leer"),("en","Copito-Learns-to-Read")]:
            make(lang,range(1,41),OUT/f"{title}-{lang}-interior.pdf",False)
            make(lang,range(1,41),OUT/f"{title}-{lang}.pdf",True)
