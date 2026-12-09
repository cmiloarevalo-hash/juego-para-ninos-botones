import json, pathlib, hashlib, wave, sys, re
from piper_tts import PiperVoice,SynthesisConfig
root=pathlib.Path(__file__).resolve().parent
overlay=root/'overlay'
qpath=root/'PRESCHOOL_VOICE_REWORK.json'
queue=json.loads(qpath.read_text(encoding='utf8'))
manifest=json.loads((root/'voice-manifest.json').read_text(encoding='utf8'))
report=json.loads((root/'audio-report.json').read_text(encoding='utf8'))
translations=json.loads((root/'translations.json').read_text(encoding='utf8'))
model=pathlib.Path(sys.argv[1])
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
assert sha(model)=='6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22'
assert sha(pathlib.Path(str(model)+'.json'))=='141d612cc0a95ed7efc1ca936b845c2364967f2e9217c5dbfcf69fc4d6c65860'
m={x['file']:x for x in manifest};r={x['file']:x for x in report}
assert len(m)==len(r)==565
sources={p:p.read_text(encoding='utf8') for p in overlay.rglob('*.js')}
changed=set()
stage=pathlib.Path(sys.argv[2]);stage.mkdir(parents=True,exist_ok=False)
for item in queue['items']:
 f=item['file'];old=item['recorded_script_en'];new=item['proposed_script_en']
 if f=='extra/G025-2.wav':new='Tap the season buttons to find each season in the picture.'
 if f=='extra/G072-1.wav':new='Offer your friend water or company. Ask before giving a hug.'
 item['proposed_script_en']=new
 assert m[f]['text']==old and sha(overlay/'audio'/f)==r[f]['sha256'], f
 suffix=' Tap the star to continue.'
 baseold=old.removesuffix(suffix) if '/r80-story-' in f else old
 basenew=new.removesuffix(suffix) if '/r80-story-' in f else new
 count=0
 for p,s in sources.items():
  a=json.dumps(baseold,ensure_ascii=False);b=json.dumps(basenew,ensure_ascii=False)
  n=s.count(a)
  if n:sources[p]=s.replace(a,b);changed.add(p);count+=n
 assert count==1,(f,count)
 for k,v in list(translations.items()):
  if v==old:translations[k]=new
  elif v==baseold:translations[k]=basenew
 item['source_matches']=count
 item['previous_sha256']=r[f]['sha256']
 m[f]['text']=new
voice=PiperVoice.load(model)
cfg=SynthesisConfig(length_scale=1.12,volume=.85,sentence_silence=.13)
for item in queue['items']:
 f=item['file'];p=stage/f;p.parent.mkdir(parents=True,exist_ok=True)
 with wave.open(str(p),'wb') as w:voice.synthesize_wav(item['proposed_script_en'],w,cfg)
 with wave.open(str(p),'rb') as w:
  sec=w.getnframes()/w.getframerate();assert sec>.12 and w.getnchannels()==1 and w.getsampwidth()==2
 r[f]['seconds']=round(sec,3);r[f]['sha256']=sha(p)
 item['new_sha256']=r[f]['sha256'];item['seconds']=r[f]['seconds'];item['status']='REGRABADO — PENDIENTE ESCUCHA Y RETEST'
 print(f,round(sec,2),flush=True)
for item in queue['items']:
 f=item['file'];(overlay/'audio'/f).write_bytes((stage/f).read_bytes())
for p in changed:p.write_text(sources[p],encoding='utf8',newline='')
def dump(p,data):p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='')
dump(root/'voice-manifest.json',manifest);dump(root/'audio-report.json',report);dump(root/'translations.json',translations);dump(qpath,queue)
for f in r:assert sha(overlay/'audio'/f)==r[f]['sha256'],f
print('VERIFIED',len(queue['items']),'new WAV;',len(r),'total hashes;',len(changed),'JS files',flush=True)
