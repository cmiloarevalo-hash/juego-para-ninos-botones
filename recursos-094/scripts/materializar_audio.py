"""Uso: python materializar_audio.py APK_ES APK_EN DESTINO. No modifica APKs."""
import pathlib,sys,csv,json,zipfile,hashlib
base=pathlib.Path(__file__).resolve().parent.parent
meta=json.loads((base/'BASELINES.json').read_text(encoding='utf8'))
rows=list(csv.DictReader((base/'biblioteca/audio/audio_qa_es_en.csv').open(encoding='utf8')))
dest=pathlib.Path(sys.argv[3])
for lang,apk in zip(['es','en'],map(pathlib.Path,sys.argv[1:3])):
 assert hashlib.sha256(apk.read_bytes()).hexdigest()==meta['apk'][lang]['sha256']
 with zipfile.ZipFile(apk) as z:
  for row in rows:
   if row['idioma']!=lang:continue
   b=z.read('assets/'+row['ruta'])
   assert hashlib.sha256(b).hexdigest()==row['sha256']
   p=dest/lang/row['ruta'];p.parent.mkdir(parents=True,exist_ok=True)
   if p.exists():assert p.read_bytes()==b
   else:p.write_bytes(b)
print('WAV verificados y disponibles:',len(rows))
