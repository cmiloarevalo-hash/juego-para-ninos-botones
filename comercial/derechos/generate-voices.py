import hashlib,json,pathlib,sys,wave,shutil,time
from piper_tts import PiperVoice,SynthesisConfig
model,out=pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2])
expected="234dc4cf0fdb53ccb76b9b2c4d7ef1330364762674c1b78c1b62d8608c528a54"
if hashlib.sha256(model.read_bytes()).hexdigest()!=expected: raise RuntimeError("Unexpected model hash")
if hashlib.sha256(pathlib.Path(str(model)+'.json').read_bytes()).hexdigest()!='c3d92a576c2fb5ac5120c9feeb6dd09e6577a564e20c75b91981ee1ceb441a90': raise RuntimeError('Unexpected model config hash')
voice=PiperVoice.load(model)
cfg=SynthesisConfig(speaker_id=1,length_scale=1.15,volume=.85,sentence_silence=.15)
items=json.loads((out/"voice-manifest.json").read_text(encoding="utf-8"))
seen={};report=[];start=time.monotonic()
for i,item in enumerate(items):
    file=out/item["file"]; text=item["text"]
    if text in seen: shutil.copyfile(seen[text],file)
    else:
        with wave.open(str(file),"wb") as w: voice.synthesize_wav(text,w,cfg)
        seen[text]=file
    with wave.open(str(file),"rb") as w:
        secs=w.getnframes()/w.getframerate()
        if secs<.12: raise RuntimeError(f"Short WAV {file}")
    digest=hashlib.sha256(file.read_bytes()).hexdigest()
    if digest==item["previousSha256"]: raise RuntimeError(f"Old voice still present {file}")
    report.append(dict(file=item["file"],seconds=round(secs,3),sha256=digest))
    if (i+1)%25==0 or i==0: print(i+1,"/",len(items),"elapsed",round(time.monotonic()-start,1),flush=True)
(out/"generated-manifest.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print("VALID WAV",len(report),"unique texts",len(seen),flush=True)
