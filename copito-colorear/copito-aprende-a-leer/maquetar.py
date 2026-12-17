"""Maqueta bilingüe de Copito aprende a leer. Ejecutar con --piloto o sin argumentos."""
from pathlib import Path
from io import BytesIO
import sys
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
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

def outline(c,ch,x,y,w,h):
    size=min(h*0.88,w*0.86/pdfmetrics.stringWidth(ch,"Plex",1))
    ascent,descent=pdfmetrics.getAscentDescent("Plex",size)
    c.saveState()
    t=c.beginText()
    t.setFont("Plex",size)
    t.setTextRenderMode(1)
    c.setLineWidth(max(0.8,size/32))
    t.setTextOrigin(x+(w-pdfmetrics.stringWidth(ch,"Plex",size))/2,y+(h-ascent-descent)/2)
    t.textOut(ch)
    c.drawText(t)
    c.restoreState()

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
            outline(c,ch,ix+a*nw,iy+(1-e)*nh,(d-a)*nw,(e-b)*nh)
    c.setLineWidth(.7);c.line(54,190,558,190)
    cards="" if locations(lang,n) else letters.get(n,"")
    # Las páginas con varias tarjetas reservan espacio para el juego visual.
    right=558-len(cards)*78-12 if cards else 558
    if cards:draw_cards(c,cards)
    width=right-54
    text=r[2+idx]; task=r[4+idx]
    c.setFont("DV",16)
    y=169
    for line in simpleSplit(text,"DV",16,width):
        c.drawString(54,y,line);y-=20
    c.setFont("DVB",13)
    for line in simpleSplit(task,"DVB",13,width):
        c.drawString(54,y-2,line);y-=17
    assert y>=37,(n,lang,y)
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
