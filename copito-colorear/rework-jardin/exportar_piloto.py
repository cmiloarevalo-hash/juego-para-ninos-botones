#!/usr/bin/env python3
"""Exporta piloto editorial carta desde originales SVG sin texto."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import fitz

NUMS = (3, 8, 13, 18, 23, 28, 32, 39)
BOX = fitz.Rect(42, 92, 570, 661)
TEXTBOX = fitz.Rect(60, 682, 552, 740)
FONTDIR = Path('/usr/share/fonts/truetype/dejavu')

def read_svg(svg):
    root = ET.parse(svg).getroot()
    assert root.tag.split('}')[-1] == 'svg'
    if root.get('viewBox') is None:
        raise ValueError(f'{svg}: falta viewBox')
    for el in root.iter():
        tag = el.tag.split('}')[-1]
        if tag in {'script', 'foreignObject', 'image', 'text'}:
            raise ValueError(f'{svg}: elemento no permitido en arte: {tag}')
        href = el.get('href') or el.get('{http://www.w3.org/1999/xlink}href')
        if href and not href.startswith('#'):
            raise ValueError(f'{svg}: referencia no local')
    return root

def export(a):
    captions = json.loads(a.texts.read_text(encoding='utf-8'))
    assert set(captions)=={f'{p:02}' for p in NUMS}
    a.out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        src = {}
        for num in NUMS:
            svg = a.art/f'P{num:02}.svg'
            read_svg(svg)
            pdf = Path(td)/f'{num}.pdf'
            subprocess.run(['inkscape', str(svg), '--export-area-page',
                            '--export-filename='+str(pdf)], check=True, capture_output=True)
            src[num] = fitz.open(pdf)
        for lang in ('es','en'):
            title = {'es':'Un día de juegos en el jardín','en':'A day of play in the garden'}[lang]
            doc = fitz.open()
            for num in NUMS:
                p = doc.new_page(width=612, height=792)
                for name, filename in (('DV','DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf')):
                    p.insert_font(fontname=name,fontfile=str(a.fonts/filename))
                assert p.insert_textbox(fitz.Rect(42,43,570,77),title,fontsize=18,
                                       fontname='DVB',align=1)>=0
                p.show_pdf_page(BOX,src[num],0,keep_proportion=True,overlay=False)
                caption = captions[f'{num:02}'][lang]
                if p.insert_textbox(TEXTBOX,caption,fontsize=17,fontname='DV',
                                    align=1,lineheight=1.25)<0:
                    raise ValueError(f'Texto fuera de caja: {num} / {lang}')
                p.insert_textbox(fitz.Rect(50,745,562,768),f'{num:02} / 40',
                                 fontsize=10,fontname='DV',align=2)
            doc.set_metadata({'title':title,'subject':'REWORK-01 · 8 láminas piloto',
                              'producer':'PyMuPDF + Inkscape'})
            doc.subset_fonts()
            out = a.out/f'jardin-piloto-{lang}.pdf'
            doc.save(out,garbage=4,deflate=True)
            with fitz.open(out) as proof:
                assert len(proof)==8
                for p,num in zip(proof,NUMS):
                    assert tuple(p.rect)==(0,0,612,792)
                    assert f'{num:02} / 40' in p.get_text()
                    norm=lambda s: re.sub(r'\s+',' ',s).strip()
                    assert norm(captions[f'{num:02}'][lang]) in norm(p.get_text())
                    assert p.get_drawings() and not p.get_images(), (lang,num)
                    render=p.get_pixmap(matrix=fitz.Matrix(.4,.4),alpha=False)
                    data=render.samples
                    assert all(data[i]==data[i+1]==data[i+2] for i in range(0,len(data),3)), (lang,num)
                    assert any(d['rect'].intersects(BOX) for d in p.get_drawings())
            print(f'{out}: 8 páginas carta, SVG vectorial, texto y escala de grises verificados')

if __name__=='__main__':
    base=Path(__file__).resolve().parent
    parser=argparse.ArgumentParser()
    parser.add_argument('--arte',dest='art',type=Path,default=base/'arte')
    parser.add_argument('--textos',dest='texts',type=Path,default=base/'produccion'/'textos-piloto.json')
    parser.add_argument('--salida',dest='out',type=Path,default=base/'pdf')
    parser.add_argument('--fuentes',dest='fonts',type=Path,default=FONTDIR)
    export(parser.parse_args())
