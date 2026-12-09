import os,pathlib,math,colorsys,json,hashlib,shutil
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np
t=pathlib.Path(os.environ['TEMP']);w=t/'copito-visual-v2-proposal';e=t/'copito-visual-v2-pilot-en';a=w/'v080/art/visual-v2';b=e/'idiomas/en/overlay/art/visual-v2'
# High-resolution antialiased independent assets, with soft shadows, highlights and common proportions.
def save(im,name):
 p=a/(name+'.png');im.resize((288,288),Image.Resampling.LANCZOS).save(p,optimize=True);shutil.copy2(p,b/p.name)
def base():
 im=Image.new('RGBA',(576,576));sh=Image.new('RGBA',im.size);d=ImageDraw.Draw(sh);d.ellipse((48,426,528,497),fill=(31,53,57,80));im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(17)));return im
def gradient(im,box,top,bot,r):
 x,y,x2,y2=box;layer=Image.new('RGBA',(x2-x,y2-y));d=ImageDraw.Draw(layer)
 for j in range(y2-y):
  f=j/max(1,y2-y-1);c=tuple(round(u*(1-f)+v*f) for u,v in zip(top,bot));d.line((0,j,x2-x,j),fill=c)
 mask=Image.new('L',layer.size);ImageDraw.Draw(mask).rounded_rectangle((0,0,layer.width-1,layer.height-1),r,fill=255);layer.putalpha(mask);im.alpha_composite(layer,(x,y))
def wagon(name,top,bot):
 im=base();d=ImageDraw.Draw(im);d.rounded_rectangle((14,339,562,381),19,fill='#536878');d.rounded_rectangle((50,160,526,403),40,fill='#3a5262');gradient(im,(60,170,516,393),top,bot,31);d=ImageDraw.Draw(im)
 d.rounded_rectangle((75,185,500,213),13,fill=(*top,255));d.rounded_rectangle((77,360,499,384),10,fill=(*bot,255))
 for x in (103,240,377):
  d.rounded_rectangle((x,226,x+96,326),15,fill='#f7edc3');gradient(im,(x+8,234,x+88,318),(199,245,255),(81,159,201),8)
  d=ImageDraw.Draw(im);d.line((x+14,247,x+76,247),fill='#ebffff',width=5)
 d.rounded_rectangle((57,398,519,421),8,fill='#4b5b64')
 for x in (149,427):
  d.ellipse((x-48,382,x+48,478),fill='#30434d',outline='#1f303c',width=5);d.ellipse((x-24,406,x+24,454),fill='#d6e1dd',outline='#71878e',width=5)
 save(im,name)
for name,top,bot in [('wagon-green',(119,217,145),(39,144,94)),('wagon-orange',(255,196,103),(224,121,40)),('wagon-blue',(127,211,255),(51,116,205)),('wagon-yellow',(255,230,113),(219,161,48))]:wagon(name,top,bot)
# Locomotive with the same wheel elevation as wagons.
im=base();d=ImageDraw.Draw(im);d.rounded_rectangle((30,339,550,382),17,fill='#526877');d.rounded_rectangle((66,233,340,400),40,fill='#a54838');gradient(im,(76,243,330,391),(249,154,100),(195,68,56),31);d=ImageDraw.Draw(im);d.rounded_rectangle((327,160,509,401),22,fill='#ad583f');gradient(im,(337,170,499,391),(255,191,98),(222,105,47),17);d=ImageDraw.Draw(im);d.rounded_rectangle((358,195,478,305),12,fill='#fff0c9');gradient(im,(368,205,468,295),(193,242,251),(87,163,200),8);d=ImageDraw.Draw(im);d.rounded_rectangle((315,143,520,178),12,fill='#d96d52');d.rounded_rectangle((108,184,173,249),10,fill='#566d7d');d.rounded_rectangle((92,167,190,194),12,fill='#3c5466');d.polygon([(26,398),(76,345),(76,410)],fill='#e2824d');d.rounded_rectangle((60,398,520,421),8,fill='#4b5b64')
for x in (145,423):
 d.ellipse((x-48,382,x+48,478),fill='#30434d',outline='#1f303c',width=5);d.ellipse((x-24,406,x+24,454),fill='#d6e1dd',outline='#71878e',width=5)
save(im,'engine')
# Three distinct storage destinations, empty to let actual stored objects be shown by the game.
for name in ['toy-box','shelf','clothes-basket']:
 im=base();d=ImageDraw.Draw(im)
 if name=='shelf':
  d.rounded_rectangle((104,69,472,475),28,fill='#8a573c');gradient(im,(122,87,454,458),(231,178,111),(168,104,63),19);d=ImageDraw.Draw(im)
  for y in (112,285):
   d.rounded_rectangle((148,y,428,y+133),13,fill='#81543e');d.rounded_rectangle((158,y+10,418,y+120),8,fill='#f4e1b8');d.rounded_rectangle((137,y+124,439,y+150),7,fill='#b37b4d')
 else:
  d.rounded_rectangle((56,175,520,430),38,fill='#9d6947');gradient(im,(67,186,509,421),(252,194,115) if name=='toy-box' else (233,184,111),(194,117,59),30);d=ImageDraw.Draw(im);d.rounded_rectangle((43,148,533,227),28,fill='#a77048');d.rounded_rectangle((55,151,521,198),21,fill='#d49b62');d.rounded_rectangle((80,158,496,182),12,fill='#784f3c')
  if name=='toy-box':
   d.rounded_rectangle((211,270,365,345),18,fill='#ffe9af');d.rounded_rectangle((259,295,317,319),10,fill='#b17647')
  else:
   for y in range(245,397,36):
    for x in range(89,490,48):
     d.rounded_rectangle((x+(y%3)*5,y,x+32,y+18),6,fill='#b98350')
 save(im,name)
# All fish use a single freshwater goldfish silhouette; hues affect only warm pigment, not eyes or transparency.
orig=Image.open(a/'fish-orange.png').convert('RGBA')
for name,hue,sat,val in [('fish-red',.015,1.03,.92),('fish-gold',.13,.95,1.06),('fish-white',.11,.12,1.12),('fish-dark',.08,.19,.46)]:
 ar=np.array(orig);rgb=ar[:,:,:3];hsv=np.array(Image.fromarray(rgb).convert('HSV'));mask=(hsv[:,:,0]<65)&(hsv[:,:,1]>50)&(hsv[:,:,2]>65)&(ar[:,:,3]>0)
 hsv[:,:,0][mask]=int(hue*255);hsv[:,:,1][mask]=np.clip(hsv[:,:,1][mask].astype(float)*sat,0,255).astype('uint8');hsv[:,:,2][mask]=np.clip(hsv[:,:,2][mask].astype(float)*val,0,255).astype('uint8')
 res=np.array(Image.fromarray(hsv,'HSV').convert('RGB'));ar[:,:,:3][mask]=res[mask];p=a/(name+'.png');Image.fromarray(ar).save(p,optimize=True);shutil.copy2(p,b/p.name)
files=[p for p in a.glob('*.png')];m={'source':'SPR01 fish-orange and original hand-drawn vector-style assets, rendered with Pillow','assets':[{'file':p.name,'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(files)]}
(w/'qa/visual-v2/SPR02.json').write_text(json.dumps(m,indent=2),encoding='utf8')
print('assets',len(files),'bytes',sum(p.stat().st_size for p in files))