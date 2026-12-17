#!/usr/bin/env python3
from pathlib import Path
import json, hashlib, xml.etree.ElementTree as ET
from pypdf import PdfReader
root=Path(__file__).resolve().parent
books=json.loads((root/'catalogo.json').read_text(encoding='utf-8'))
assert len(books)==5
hashes=set()
captions={'es':set(),'en':set()}
for book in books:
    folder=root/'arte'/book['folder']
    assert len(book['pages'])==40
    for page in book['pages']:
        p=folder/page['file']
        root_svg=ET.parse(p).getroot()
        ns={'s':'http://www.w3.org/2000/svg'}
        assert root_svg.find('.//s:clipPath[@id="marco"]',ns) is not None, f'Sin fondo: {p}'
        assert len(root_svg.findall('.//s:path',ns)) >= 15, f'Pocos contornos: {p}'
        for lang in ('es','en'):
            assert page[lang] not in captions[lang], f'Texto repetido: {page[lang]}'
            captions[lang].add(page[lang])
        digest=hashlib.sha256(p.read_bytes()).hexdigest()
        assert digest not in hashes, f'Duplicado {p}'
        hashes.add(digest)
    for lang in ('es','en'):
        ET.parse(folder/f'portada-{lang}.svg')
        ET.parse(folder/f'cubierta-kdp-{lang}.svg')
        interior=PdfReader(root/'pdf'/f"{book['folder']}-{lang}-interior.pdf")
        assert len(interior.pages)==40
        for p in interior.pages:
            assert abs(float(p.mediabox.width)-612)<.1
            assert abs(float(p.mediabox.height)-792)<.1
        cover=PdfReader(root/'pdf'/f"{book['folder']}-{lang}-cubierta.pdf")
        assert len(cover.pages)==1
        assert abs(float(cover.pages[0].mediabox.height)-810)<.1
        assert abs(float(cover.pages[0].mediabox.width)-1248.486)<.1
print(f'Correcto: {len(books)} libros, {len(hashes)} dibujos únicos y 20 PDF.')
