import hashlib,json,pathlib,sys,wave
from piper_tts import PiperVoice,SynthesisConfig
model=pathlib.Path(sys.argv[1])
if hashlib.sha256(model.read_bytes()).hexdigest()!="234dc4cf0fdb53ccb76b9b2c4d7ef1330364762674c1b78c1b62d8608c528a54": raise RuntimeError("Unexpected model")
if hashlib.sha256(pathlib.Path(str(model)+'.json').read_bytes()).hexdigest()!="c3d92a576c2fb5ac5120c9feeb6dd09e6577a564e20c75b91981ee1ceb441a90": raise RuntimeError("Unexpected model config")
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'v080'/'audio'/'qa'
out.mkdir(parents=True,exist_ok=True)
voice=PiperVoice.load(model)
cfg=SynthesisConfig(speaker_id=1,length_scale=1.15,volume=.85,sentence_silence=.15)
rows=[]
for k,t in json.loads((root/'qa'/'progression-voice-text.json').read_text(encoding='utf8')).items():
    p=out/(k+'.wav')
    if not p.exists() or k in sys.argv[2:]:
        with wave.open(str(p),'wb') as w: voice.synthesize_wav(t,w,cfg)
    with wave.open(str(p),'rb') as w: secs=w.getnframes()/w.getframerate()
    if secs<.12: raise RuntimeError("Invalid WAV")
    rows.append(dict(file='audio/qa/'+p.name,text=t,seconds=round(secs,3),sha256=hashlib.sha256(p.read_bytes()).hexdigest()))
(root/'qa'/'progression-voice-report.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf8')
print('Verified',len(rows),'WAV')
