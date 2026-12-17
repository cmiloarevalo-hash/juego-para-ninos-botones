"""Maqueta carta de Copito, pequeño artista a partir de los originales PNG."""
from pathlib import Path
from io import BytesIO
import json
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
import fitz

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "pdf"
OUT.mkdir(exist_ok=True)
FONT = Path("/usr/share/fonts/truetype/dejavu")
for name, file in [("DV","DejaVuSans.ttf"),("DVB","DejaVuSans-Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(name,str(FONT/file)))
data = json.loads((ROOT/"guion-40.json").read_text(encoding="utf-8"))
pages = data["paginas"]
assert [p["pagina"] for p in pages] == list(range(1,41))

def interior(lang):
    buf = BytesIO()
    c = canvas.Canvas(buf,pagesize=letter, pageCompression=1)
    c.setTitle(data["titulo"] if lang=="es" else data["title"])
    for p in pages:
        n = p["pagina"]
        c.setFillColor(HexColor("#111111"))
        c.setFont("DVB",14)
        c.drawCentredString(306,756,p["microcuento"] if lang=="es" else p["chapter"])
        with Image.open(ROOT/"arte"/f"P{n:02}.png") as source:
            # Versión binaria para impresión; el PNG original se conserva intacto.
            bw = source.convert("L").point(lambda x: 255 if x > 185 else 0)
            bw = bw.convert("1",dither=Image.Dither.NONE)
            w,h = bw.size
            scale = min(518/w,535/h)
            nw,nh = w*scale,h*scale
            c.drawImage(ImageReader(bw),(612-nw)/2,194+(535-nh)/2,nw,nh)
        c.setFont("DV",17)
        lines = simpleSplit(p[lang],"DV",17,490)
        assert len(lines)<=5,(n,lang,lines)
        y = 151 if len(lines)>=4 else 140
        for line in lines:
            c.drawCentredString(306,y,line)
            y -= 21
        c.setFont("DV",9)
        c.drawRightString(566,30,f"{n} / 40")
        c.showPage()
    c.save()
    return buf.getvalue()

def cover(lang):
    buf = BytesIO()
    c = canvas.Canvas(buf,pagesize=letter,pageCompression=1)
    im = Image.open(ROOT/"portada-arte.png").convert("RGB")
    jpg = BytesIO()
    im.save(jpg,format="JPEG",quality=95,subsampling=0)
    jpg.seek(0)
    w,h = im.size
    scale = max(612/w,792/h)
    c.drawImage(ImageReader(jpg),(612-w*scale)/2,(792-h*scale)/2,w*scale,h*scale)
    c.setFillColor(HexColor("#153553"))
    c.setFont("DVB",30)
    c.drawCentredString(306,735,data["titulo"] if lang=="es" else data["title"])
    c.setFont("DV",15)
    c.drawCentredString(306,706,"Arte, baile y música · 6 cuentos para colorear" if lang=="es" else "Art, dance and music · 6 coloring stories")
    c.showPage()
    c.save()
    return buf.getvalue()

for lang, title in [("es","Copito-pequeno-artista"),("en","Copito-the-Little-Artist")]:
    inside = interior(lang)
    cover_bytes = cover(lang)
    (OUT/f"{title}-{lang}-interior.pdf").write_bytes(inside)
    with fitz.open(stream=cover_bytes,filetype="pdf") as full, fitz.open(stream=inside,filetype="pdf") as body:
        assert len(body)==40
        full.insert_pdf(body)
        full.save(OUT/f"{title}-{lang}.pdf",garbage=4,deflate=True)
    with fitz.open(OUT/f"{title}-{lang}.pdf") as full:
        assert len(full)==41
        for i,p in enumerate(full):
            assert tuple(p.rect)==(0,0,612,792)
            assert p.get_text().strip(),i
    print(lang, "40 interiores y cubierta verificados")
