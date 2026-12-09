import json,pathlib,hashlib,wave,sys,shutil
from piper_tts import PiperVoice,SynthesisConfig
root=pathlib.Path.cwd();model=pathlib.Path(sys.argv[1]);reviewed=pathlib.Path(sys.argv[2]);runtime=pathlib.Path(sys.argv[3])
assert hashlib.sha256(model.read_bytes()).hexdigest()=='234dc4cf0fdb53ccb76b9b2c4d7ef1330364762674c1b78c1b62d8608c528a54'
base=json.loads((reviewed/'generated-manifest.json').read_text(encoding='utf8'))
assert len(base)==565
for x in base:
 p=reviewed/x['file'];assert hashlib.sha256(p.read_bytes()).hexdigest()==x['sha256'],x['file']
 shutil.copyfile(p,runtime/'audio'/x['file'])
rows=[('extra/G075-1.wav','expansion/catalog90.js','Toca a cada amigo para darle una fruta.','Toca el dibujo de cada amigo para darle una fruta.'),('guide/r80-story-G066-8-1.wav','expansion/scenes080.js','Las frotamos por todos lados.','Lavamos bien todas las partes de las manos con jabón.')]
out=root/'comercial/derechos/preschool-es';out.mkdir(parents=True,exist_ok=True)
voice=PiperVoice.load(model);cfg=SynthesisConfig(speaker_id=1,length_scale=1.15,volume=.85,sentence_silence=.15)
manifest=[]
for f,src,old,new in rows:
 p=root/'v080'/src;s=p.read_text(encoding='utf8');assert s.count(old)==1,(src,s.count(old));p.write_text(s.replace(old,new),encoding='utf8',newline='')
 shutil.copyfile(p,runtime/src)
 p=out/f;p.parent.mkdir(parents=True,exist_ok=True)
 with wave.open(str(p),'wb') as w:voice.synthesize_wav(new,w,cfg)
 with wave.open(str(p),'rb') as w:sec=w.getnframes()/w.getframerate();assert sec>.12
 sha=hashlib.sha256(p.read_bytes()).hexdigest()
 shutil.copyfile(p,runtime/'audio'/f)
 manifest.append(dict(file=f,source=src,old=old,text=new,seconds=round(sec,3),sha256=sha,previous_reviewed_sha256=next(x['sha256'] for x in base if x['file']==f)))
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
# Final runtime checks use the approved voice set with the two explicit overrides.
overrides={x['file']:x['sha256'] for x in manifest}
for x in base:assert hashlib.sha256((runtime/'audio'/x['file']).read_bytes()).hexdigest()==overrides.get(x['file'],x['sha256']),x['file']
print('ES reviewed voice set verified:',len(base),'plus',len(manifest),'substitutions')
