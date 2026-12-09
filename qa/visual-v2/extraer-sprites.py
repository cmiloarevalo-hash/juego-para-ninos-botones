from PIL import Image,ImageDraw
import pathlib,os,numpy as np,json,hashlib,shutil
t=pathlib.Path(os.environ['TEMP']);w=t/'copito-visual-v2-proposal';e=t/'copito-visual-v2-pilot-en'
src=pathlib.Path('C:/DRIVE/Copito_Visual_V2_SPR01_Objetos_independientes.png')
im=Image.open(src).convert('RGB');assert im.width==im.height
names=['trex','sauropod','rock','gem','elephant','giraffe','zebra','lion','soap','mud','foam','camera','mushroom','fish-orange','fish-blue','copito']
dest=w/'v080/art/visual-v2';dest.mkdir(parents=True,exist_ok=True);rows=[]
for i,name in enumerate(names):
 x=i%4;y=i//4;a=im.crop((x*im.width//4,y*im.height//4,(x+1)*im.width//4,(y+1)*im.height//4))
 ar=np.asarray(a);light=(ar.min(2)>239)&((ar.max(2).astype(int)-ar.min(2))<13)
 mask=Image.fromarray(np.where(light,255,0).astype('uint8'),'L')
 padded=Image.new('L',(mask.width+2,mask.height+2),255);padded.paste(mask,(1,1));ImageDraw.floodfill(padded,(0,0),128)
 bg=np.asarray(padded)[1:-1,1:-1]==128
 alpha=Image.fromarray(np.where(bg,0,255).astype('uint8'),'L')
 a=a.convert('RGBA');a.putalpha(alpha);box=alpha.getbbox();assert box
 a=a.crop(box);a.thumbnail((270,270),Image.Resampling.LANCZOS)
 canvas=Image.new('RGBA',(288,288));canvas.alpha_composite(a,((288-a.width)//2,(288-a.height)//2))
 p=dest/(name+'.png');canvas.save(p,optimize=True);rows.append(dict(name=name,file=p.name,sha256=hashlib.sha256(p.read_bytes()).hexdigest(),bytes=p.stat().st_size))
en=e/'idiomas/en/overlay/art/visual-v2';shutil.copytree(dest,en)
m={'source':'Copito_Visual_V2_SPR01_Objetos_independientes.png','drive':'https://drive.google.com/file/d/1_oPRrPyYy9u6_IUm4AGrjMGwyAouT5NF/view?usp=drivesdk','source_sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'assets':rows,'method':'4x4 crop, border-connected neutral white alpha, PNG optimized 288px; original AI-generated illustration'}
(w/'qa/visual-v2/SPR01.json').write_text(json.dumps(m,indent=2),encoding='utf8')
print(json.dumps({'count':len(rows),'bytes':sum(x['bytes'] for x in rows),'source':m['source_sha256']}))