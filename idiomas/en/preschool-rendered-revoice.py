import json,pathlib,hashlib,wave,sys
from piper_tts import PiperVoice,SynthesisConfig
root=pathlib.Path(__file__).resolve().parent
m=json.loads((root/'voice-manifest.json').read_text(encoding='utf8'))
r=json.loads((root/'audio-report.json').read_text(encoding='utf8'))
tr=json.loads((root/'translations.json').read_text(encoding='utf8'))
md={x['file']:x for x in m};rd={x['file']:x for x in r}
revisions={
'extra/G052-1.wav':'Add fruit to one side until the scales balance.',
'extra/G075-1.wav':"Tap each friend's picture to share a piece of fruit.",
'extra/G075-2.wav':'Take turns sharing a snack with each friend.',
'guide/bins.wav':'Put each object in its own container.',
'guide/count.wav':'Add as many objects as the dots above.',
'guide/r80-G026.wav':'Choose a fish and take it to the pond. Watch it swim.',
'guide/r80-G048.wav':"Find the friend in the picture and tap that floor. Watch the elevator go up.",
'guide/r80-G081.wav':'Visit the space object that lights up. Listen to find out if it is a planet, a moon or a star.',
'guide/r80-G085.wav':'Follow the path on the map to find the treasure.',
'guide/r80-G095.wav':'Match each tool to the object it is used with.',
'guide/r80-story-G017-15-1.wav':'The butterfly flew towards a flower.',
'guide/r80-story-G066-12-2.wav':'The cake is ready to share.',
'guide/r80-story-G076-3-2.wav':'Copito is thankful to be with his family.',
'guide/r80-story-G080-7-1.wav':'His friend wanted to help.',
}
labels={'Of a kind used for the manufacture of beverages':'Butterfly in the garden','Choose a gift and your friend':'Choose a gift and the matching friend','Balance the balance':'Balance the scales','Balance of the garden':'Garden scales'}
overlay=root/'overlay'
sources={p:p.read_text(encoding='utf8') for p in overlay.rglob('*.js')}
changes=[];dirty=set()
def textchange(old,new):
 count=0
 for p,s in sources.items():
  a=json.dumps(old,ensure_ascii=False);b=json.dumps(new,ensure_ascii=False)
  n=s.count(a)
  if n:sources[p]=s.replace(a,b);dirty.add(p);count+=n
 assert count==1,(old,count)
 for k,v in list(tr.items()):
  if v==old:tr[k]=new
 return count
for old,new in labels.items():
 assert not any(x['text']==old for x in m),old
 textchange(old,new)
 changes.append(dict(type='label',old=old,new=new))
model=pathlib.Path(sys.argv[1]);assert hashlib.sha256(model.read_bytes()).hexdigest()=='6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22'
for f,new in revisions.items():
 old=md[f]['text'];assert hashlib.sha256((overlay/'audio'/f).read_bytes()).hexdigest()==rd[f]['sha256'],f
 textchange(old,new);changes.append(dict(type='voice',file=f,old=old,new=new,previous_sha256=rd[f]['sha256']))
 md[f]['text']=new
# Keep source lineage aligned with the clarified Spanish phrases.
for f,new in {'extra/G075-1.wav':'Toca el dibujo de cada amigo para darle una fruta.','guide/r80-story-G066-8-1.wav':'Lavamos bien todas las partes de las manos con jabón.'}.items():
 old=md[f]['source'];md[f]['source']=new;tr[new]=md[f]['text']
voice=PiperVoice.load(model);cfg=SynthesisConfig(length_scale=1.12,volume=.85,sentence_silence=.13)
for x in changes:
 if x['type']!='voice':continue
 f=x['file'];p=overlay/'audio'/f
 with wave.open(str(p),'wb') as w:voice.synthesize_wav(x['new'],w,cfg)
 with wave.open(str(p),'rb') as w:sec=w.getnframes()/w.getframerate();assert sec>.12
 x['sha256']=hashlib.sha256(p.read_bytes()).hexdigest();x['seconds']=round(sec,3);rd[f].update(sha256=x['sha256'],seconds=x['seconds'])
for p in dirty:p.write_text(sources[p],encoding='utf8',newline='')
for f,a in [('voice-manifest.json',m),('audio-report.json',r),('translations.json',tr),('PRESCHOOL_RENDERED_REWORK.json',changes)]:
 (root/f).write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='')
assert len(m)==len(r)==592
for x in r:assert hashlib.sha256((overlay/'audio'/x['file']).read_bytes()).hexdigest()==x['sha256'],x['file']
print('EN reworked',len(revisions),'voices',len(labels),'labels, all',len(r),'hashes match')
