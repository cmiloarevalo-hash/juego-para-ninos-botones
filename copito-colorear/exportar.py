#!/usr/bin/env python3
"""Exporta PDF vectorial de 40 páginas y cubiertas KDP para cada idioma.
Requiere Inkscape 1.x, reportlab y pypdf. No publica nada.
"""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from tempfile import TemporaryDirectory
from io import BytesIO
import json, subprocess, shutil
import fitz
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader, PdfWriter
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'pdf'
FONT=Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
BOLD=Path('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
def export(src,dest):
    subprocess.run(['inkscape',str(src),'--export-type=pdf','--export-filename='+str(dest)],
                   check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
def overlay(book,page,lang,n):
    buf=BytesIO()
    c=canvas.Canvas(buf,pagesize=(612,792),pageCompression=1)
    c.setFillColorRGB(.12,.12,.12)
    c.setFont('DV-Bold',17)
    c.drawCentredString(306,739,book['title_'+lang])
    caption=page[lang]
    size=14
    lines=['']
    for word in caption.split():
        candidate=(lines[-1]+' '+word).strip()
        if pdfmetrics.stringWidth(candidate,'DV',size)>500 and lines[-1]:
            lines.append(word)
        else:
            lines[-1]=candidate
    c.setFont('DV',size)
    y=66 if len(lines)>1 else 59
    for line in lines:
        c.drawCentredString(306,y,line)
        y-=16
    c.setFont('DV',9)
    c.drawCentredString(306,30,f'{n:02d} / 40')
    c.showPage(); c.save();buf.seek(0)
    return PdfReader(buf).pages[0]
def main():
    if not shutil.which('inkscape'): raise SystemExit('Se requiere Inkscape.')
    pdfmetrics.registerFont(TTFont('DV',str(FONT)))
    pdfmetrics.registerFont(TTFont('DV-Bold',str(BOLD)))
    OUT.mkdir(exist_ok=True)
    books=json.loads((ROOT/'catalogo.json').read_text(encoding='utf-8'))
    with TemporaryDirectory() as tmp:
        tmp=Path(tmp)
        jobs=[]
        for b in books:
            folder=ROOT/'arte'/b['folder']
            for p in b['pages']:
                src=folder/p['file']
                dst=tmp/(b['id']+'-'+p['file'].replace('.svg','.pdf'))
                jobs.append((src,dst))
            for lang in ('es','en'):
                jobs.append((folder/f'cubierta-kdp-{lang}.svg',OUT/f"{b['folder']}-{lang}-cubierta.pdf"))
        with ThreadPoolExecutor(max_workers=5) as pool:
            list(pool.map(lambda pair:export(*pair),jobs))
        for b in books:
            for lang in ('es','en'):
                writer=PdfWriter()
                for n,p in enumerate(b['pages'],1):
                    src=tmp/(b['id']+'-'+p['file'].replace('.svg','.pdf'))
                    base=PdfReader(src).pages[0]
                    base.merge_page(overlay(b,p,lang,n))
                    writer.add_page(base)
                writer.add_metadata({'/Title':b['title_'+lang],'/Creator':'Colección Copito'})
                buf=BytesIO()
                writer.write(buf)
                with fitz.open(stream=buf.getvalue(),filetype='pdf') as doc:
                    doc.save(OUT/f"{b['folder']}-{lang}-interior.pdf",garbage=4,deflate=True)
if __name__=='__main__': main()
