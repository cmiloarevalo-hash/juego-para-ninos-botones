from PIL import Image,ImageDraw
from pathlib import Path
import sys
root=Path(sys.argv[1]); ids=sys.argv[2:]; nums=[1,2,3,4,5,6,7,8,9,10,15,16,21,30]
for g in ids:
    w,h=156,338; sheet=Image.new('RGB',(7*w,2*(h+22)), '#f3f3f3'); d=ImageDraw.Draw(sheet)
    for j,n in enumerate(nums):
        x=j%7*w;y=j//7*(h+22);d.text((x+4,y+2),f'{g} L{n:02}',fill='black');im=Image.open(root/g/f'L{n:02}.jpg').resize((w,h));sheet.paste(im,(x,y+20))
    sheet.save(root/g/'comparativa.jpg',quality=88)