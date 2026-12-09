import json, pathlib, hashlib, wave, sys
from piper_tts import PiperVoice,SynthesisConfig
root=pathlib.Path(__file__).resolve().parent
model=pathlib.Path(sys.argv[1])
assert hashlib.sha256(model.read_bytes()).hexdigest()=='6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22'
q=json.loads((root/'preschool-qa-voice-text.json').read_text(encoding='utf8'))
m=json.loads((root/'voice-manifest.json').read_text(encoding='utf8'))
r=json.loads((root/'audio-report.json').read_text(encoding='utf8'))
assert len(m)==len(r)==565 and len(q)==27
voice=PiperVoice.load(model)
cfg=SynthesisConfig(length_scale=1.12,volume=.85,sentence_silence=.13)
for k,x in q.items():
 f='qa/'+k+'.wav';p=root/'overlay/audio'/f;p.parent.mkdir(parents=True,exist_ok=True)
 with wave.open(str(p),'wb') as w:voice.synthesize_wav(x['text'],w,cfg)
 with wave.open(str(p),'rb') as w:
  duration=w.getnframes()/w.getframerate();assert duration>.12 and w.getnchannels()==1
 m.append(dict(file=f,source=x['source'],text=x['text']))
 r.append(dict(file=f,seconds=round(duration,3),sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
 print(f,round(duration,2),flush=True)
for f,data in [('voice-manifest.json',m),('audio-report.json',r)]:
 (root/f).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='')
assert len(set(x['file'] for x in m))==592
for x in r:assert hashlib.sha256((root/'overlay/audio'/x['file']).read_bytes()).hexdigest()==x['sha256'],x['file']
print('592 English WAV verified',flush=True)
