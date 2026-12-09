import pathlib,os,hashlib,json,shutil
from PIL import Image,ImageDraw
import numpy as np
t=pathlib.Path(os.environ['TEMP']);w=t/'copito-visual-v2-proposal';e=t/'copito-visual-v2-pilot-en';runtime=t/'copito-preschool-v3-runtime'
src=pathlib.Path('C:/DRIVE/Copito_Visual_V2_SPR03_Animales_preescolares.png')
im=Image.open(src).convert('RGB');assert im.width==im.height
names=['bird','cow','cat','dog','lamb','hen','frog','rabbit','duck','turtle','butterfly','bee','goldfish','squirrel','horse','pig']
dest=w/'v080/art/visual-v2';en=e/'idiomas/en/overlay/art/visual-v2';rows=[]
for i,name in enumerate(names):
 x=i%4;y=i//4;a=im.crop((x*im.width//4,y*im.height//4,(x+1)*im.width//4,(y+1)*im.height//4))
 ar=np.asarray(a);light=(ar.min(2)>241)&((ar.max(2).astype(int)-ar.min(2))<12)
 mask=Image.fromarray(np.where(light,255,0).astype('uint8'),'L')
 padded=Image.new('L',(mask.width+2,mask.height+2),255);padded.paste(mask,(1,1));ImageDraw.floodfill(padded,(0,0),128)
 bg=np.asarray(padded)[1:-1,1:-1]==128;alpha=Image.fromarray(np.where(bg,0,255).astype('uint8'),'L')
 a=a.convert('RGBA');a.putalpha(alpha);a=a.crop(alpha.getbbox());a.thumbnail((270,270),Image.Resampling.LANCZOS)
 canvas=Image.new('RGBA',(288,288));canvas.alpha_composite(a,((288-a.width)//2,(288-a.height)//2))
 p=dest/('animal-'+name+'.png');canvas.save(p,optimize=True);shutil.copy2(p,en/p.name)
 for lang in ['es','en']:shutil.copy2(p,runtime/lang/'art/visual-v2'/p.name)
 rows.append({'name':name,'file':p.name,'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
m={'source':src.name,'drive':'https://drive.google.com/file/d/1gZ-kGZfGC2xlTfnv6pqp-Z2uMV5WceMN/view?usp=drivesdk','source_sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'method':'Original AI-generated 4x4 sheet; independent crops with border-connected near-white alpha, 288px PNG','assets':rows}
(w/'qa/visual-v2/SPR03.json').write_text(json.dumps(m,indent=2),encoding='utf8')
print('assets',len(rows),'bytes',sum(x['bytes'] for x in rows),'sha',m['source_sha256'])
for lang,root in [('es',w/'v080'),('en',e/'idiomas/en/overlay')]:
 p=root/'expansion/scenes080.js';s=p.read_text(encoding='utf8')
 old="const V2_GAMES=new Set(['G026','G030','G032','G036','G040','G041','G082','G086']);"
 new="const V2_GAMES=new Set(['G017','G019','G020','G026','G030','G031','G032','G036','G040','G041','G082','G086']);\nconst V3_ANIMALS={'🐦':'animal-bird','🐄':'animal-cow','🐮':'animal-cow','🐱':'animal-cat','🐈':'animal-cat','🐶':'animal-dog','🐕':'animal-dog','🐑':'animal-lamb','🐔':'animal-hen','🐸':'animal-frog','🐇':'animal-rabbit','🐰':'animal-rabbit','🦆':'animal-duck','🐢':'animal-turtle','🦋':'animal-butterfly','🐝':'animal-bee','🐟':'animal-goldfish','🐠':'animal-goldfish','🐿️':'animal-squirrel','🐴':'animal-horse','🐎':'animal-horse','🐷':'animal-pig','🐖':'animal-pig'};"
 assert s.count(old)==1;s=s.replace(old,new)
 old="function v2Asset(value,id=exState?.g?.id){"
 new="""function v2Asset(value,id=exState?.g?.id){
 if(['G017','G019','G020'].includes(id)&&V3_ANIMALS[value])return id==='G017'&&value==='🐑'?'copito':V3_ANIMALS[value];"""
 assert s.count(old)==1;s=s.replace(old,new)
 old="let asset=v2Asset(t);if(asset)return v2Pic(asset,x,y,z*1.18,z*(['G036','G026'].includes(exState?.g?.id)?1.12:.78));"
 new="let asset=v2Asset(t);if(asset){let animal=asset.startsWith('animal-')||asset==='copito';return v2Pic(asset,x,y,z*(animal?1.38:1.18),z*(animal?1.02:['G036','G026'].includes(exState?.g?.id)?1.12:.78))}"
 assert s.count(old)==1;s=s.replace(old,new)
 # Story figures become larger and stand on the same landscape, narration and page indices unchanged.
 old="land80('#e1eef5','#c9dfb0')+t80(85,110,f[0],78)+t80(230,110,f[1],72)"
 new="(s.g.id==='G017'?v2Landscape('dino'):land80('#e1eef5','#c9dfb0'))+t80(85,113,f[0],s.g.id==='G017'?105:78)+t80(230,113,f[1],s.g.id==='G017'?99:72)"
 assert s.count(old)==1;s=s.replace(old,new)
 # Avoid volcano in story garden; use neutral scenery.
 s=s.replace("(s.g.id==='G017'?v2Landscape('dino'):land80('#e1eef5','#c9dfb0'))","(s.g.id==='G017'?v3StoryGarden():land80('#e1eef5','#c9dfb0'))")
 # Upgrade care only, distinguish the animal from the food icon.
 start=s.index("function qaCareScene(s,a){");end=s.index("\nfunction qaExperimentScene",start)
 s=s[:start]+"""function qaCareScene(s,a){
 if(s.g.id!=='G031'){let l=s.l,m=land80('#fae5cf','#bad5a1')+t80(160,97,l.pet,82);a.slice(-4).forEach((x,i)=>m+=t80(62+i*65,170,x,40));if(a.length)m+=t80(264,36,'❤️',27);return m}
 let l=s.l,pet=V3_ANIMALS[l.pet],m=v3StoryGarden(),last=a.at(-1);
 m+=pet?v2Pic(l.pet==='🐑'?'copito':pet,163,107,155,112):t80(163,107,l.pet,112);
 if(last==='💧'){m+='<ellipse cx="257" cy="170" rx="39" ry="16" fill="#89cae3" stroke="#447d9b" stroke-width="3"/><ellipse cx="257" cy="164" rx="32" ry="10" fill="#d4f5f9"/><path d="M257 137q-13 13 0 20q13-7 0-20Z" fill="#75bfef"/>'}
 else if(last==='❤️'){m+=t80(256,49,'❤️',51)}
 else if(last){m+='<ellipse cx="260" cy="174" rx="38" ry="13" fill="#fdf2d4" stroke="#ba9868" stroke-width="2"/>'+t80(260,147,last,56)}
 a.slice(-4).forEach((x,i)=>m+=t80(43+i*58,195,x,26));return m
}"""+s[end:]
 # More visible care controls and guided association cues without changing accepted answers.
 s=s.replace("const V3_EN=document.documentElement.lang.startsWith('en');","""function v3StoryGarden(){return '<defs><linearGradient id="v3GardenSky" x2="0" y2="1"><stop stop-color="#85d0ee"/><stop offset="1" stop-color="#e4f5ee"/></linearGradient></defs><rect width="320" height="210" fill="url(#v3GardenSky)"/><circle cx="271" cy="32" r="24" fill="#ffe19b"/><g fill="#fffdf0"><ellipse cx="61" cy="35" rx="30" ry="9"/><circle cx="53" cy="25" r="12"/><ellipse cx="195" cy="21" rx="26" ry="7"/></g><path d="M0 135Q63 78 138 131T320 115V210H0Z" fill="#a9d692"/><path d="M0 167Q88 130 162 160T320 149V210H0Z" fill="#7fc183"/><g fill="#f1d377"><circle cx="18" cy="174" r="4"/><circle cx="28" cy="185" r="4"/><circle cx="302" cy="179" r="4"/><circle cx="289" cy="190" r="4"/></g>'}
const V3_EN=document.documentElement.lang.startsWith('en');""")
 # The animal orchestra retains its existing sound files and answer logic, but gains large visual choices.
 # Free creative activities finish by explicit child action.
 s+="\nconst v3OldFreeExit=qaFreeExit;\nqaFreeExit=function(s){if(['G015','G016','G018'].includes(s.g.id)){let b=fin80(s,V3_EN?'Done':'Terminé');b.classList.add('v3-done')}v3OldFreeExit(s)};\n"
 # Make sound cleanup release the master node once the scheduled notes have ended.
 s=s.replace("const track=n=>{s.v3Nodes.add(n);n.onended=()=>{s.v3Nodes.delete(n);try{n.disconnect()}catch(_){}}};","let pending=0;const track=n=>{pending++;s.v3Nodes.add(n);n.onended=()=>{s.v3Nodes.delete(n);try{n.disconnect()}catch(_){}if(--pending===0)try{master.disconnect()}catch(_){}}};")
 # no late asynchronous music action after navigation; explicit demonstration.
 p.write_text(s.rstrip()+'\n',encoding='utf8')
 p=root/'expansion/paint.js';s=p.read_text(encoding='utf8')
 start=s.index(" function checkCompletion(){");end=s.index("\n function fill(e)",start)
 s=s[:start]+" function checkCompletion(){cancelAuto();/* A coloring page is a free creation: only the Done button finishes. */}"+s[end:]
 p.write_text(s,encoding='utf8')
 for rel in ['expansion/scenes080.js','expansion/paint.js']:shutil.copy2(root/rel,runtime/lang/rel)
css="""
.ex-root[data-v2="G017"] .r80-scene,.ex-root[data-v2="G031"] .r80-scene{height:clamp(245px,38dvh,330px)}
.ex-root[data-v2="G020"] .r80-scene{height:clamp(260px,46dvh,390px)}
.ex-root[data-v2="G020"] .r80-reveal{width:clamp(65px,23vw,88px);height:clamp(65px,23vw,88px);padding:2px}
.ex-root[data-v2="G020"] .r80-reveal [data-v2-sprite]{width:100%;height:100%}
.ex-root[data-v2="G019"] .r80-choice{min-height:98px;min-width:75px;flex:1}
.ex-root[data-v2="G019"] .r80-choice [data-v2-sprite]{width:clamp(60px,20vw,90px);height:clamp(60px,20vw,90px)}
.ex-root[data-v2="G019"] .r80-speaker{min-height:82px}
.ex-root[data-v2="G031"] .r80-choice{min-height:85px}
.v3-music-keys{flex-wrap:wrap}
.v3-music-keys .v3-note-key{min-width:48px}
"""
for lang,base in [('es',w/'v080'),('en',e/'v080')]:
 p=base/'expansion/expansion.css';p.write_text(p.read_text(encoding='utf8').rstrip()+'\n'+css.strip()+'\n',encoding='utf8')
 p=runtime/lang/'expansion/expansion.css';p.write_text(p.read_text(encoding='utf8').rstrip()+'\n'+css.strip()+'\n',encoding='utf8')