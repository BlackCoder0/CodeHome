from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
import random as R,math as M
d=Path(__file__).parent
R.seed(487)
rng=np.random.default_rng(413)
r=R.randint
def noise(w,h,k):
 a=Image.fromarray(rng.random((max(2,h//k),max(2,w//k))).astype('f'))
 return np.asarray(a.resize((w,h),Image.Resampling.BICUBIC))
def field(w,h):
 return sum((noise(w,h,k)-.5)*amp for k,amp in [(65,.7),(28,.46),(13,.3),(6,.23),(3,.15),(1,.09)])
def screen(a,steps=6):
 b=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])
 y,x=np.indices(a.shape)
 return np.uint8(np.clip(np.floor(a*steps+b[y%4,x%4]/16)*255/steps,0,255))
n=316
y,x=np.indices((n,n));x=(x-158)/156;y=(y-158)/156
rad=x*x+y*y
z=np.sqrt(np.maximum(0,1-rad))
f=field(n,n)
a=.98-.29*(1-z)**2+.09*y-.04*x + .18*f-.15*(f<-.115)-.08*(f<-.23)
for i in range(170):
 cx,cy=R.uniform(-1,1),R.uniform(-1,1)
 sz=(R.random()**4)*.06+.007
 dist=((x-cx)**2+(y-cy)**2)**.5/sz
 a[dist<1]-=.055
 a[(dist>.77)&(dist<1.04)&(y<cy)]+=.15
 a[(dist<.95)&(dist>.71)&(y>cy)]-=.09
a[rad>.976]=1
im=Image.fromarray(screen(a,7)).convert('RGBA');im.putalpha(Image.fromarray(np.uint8(rad<1)*255));im.save(d/'luna.png')
for i in range(3):
 w,h=1080,225
 y,x=np.indices((h,w))
 a=field(w,h)
 level=y-100+np.sin(x/86+i*2)*22+np.cos(x/44)*14+np.sin(x/23)*5+a*54
 for j in range(240):
  xx=r(0,w);rr=r(4,44)
  yy=138-23*M.sin(xx/86+i*2)-14*M.cos(xx/44)+r(-26,12)
  level=np.maximum(level,(rr*rr-(x-xx)**2-(y-yy)**2)/rr*.8+a*17)
 lum=np.clip(.83-level/95+.23*field(w,h),.09,1)*[.64,.41,.19][i]
 lum[level<3]+=.11
 im=Image.fromarray(screen(lum,12)).convert('RGBA')
 im.putalpha(Image.fromarray(np.uint8(level>=0)*255));im.save(d/f'cloud{i}.png')
def sheet(w,h):
 global im,g
 im=Image.new('RGBA',(w,h));g=ImageDraw.Draw(im)
def color(v):return (v,v,v,255)
def line(a,b,c=10,width=1):g.line((a,b),color(c),width)
def rect(x,y,w,h,c):g.rectangle((x,y,x+w-1,y+h-1),color(c))
def poly(points,c):g.polygon(points,color(c))
def dot(x,y,c):g.point((x,y),color(c))
def pine(x,y,h):
 line((x,y),(x,y-h),9)
 for j in range(3,h):
  a=int((.085+.15*R.random())*j*(.6+(j%6)/10))
  line((x-a,y-h+j),(x+a,y-h+j),8)
  if r(0,3)==0:dot(x-a,y-h+j,174)
def rock(x,y,w,height):
 for i in range(-w,w):
  length=(1-abs(i)/w)**.71*height
  low=y+int(length*(.73+.16*M.cos(i*.16)+.09*M.cos(i*.44)+R.random()*.1))
  line((x+i,y),(x+i,low),8)
  if i%7<3:
   line((x+i,y+4),(x+i,low),r(15,42))
  if r(0,6)==0:line((x+i,y+2),(x+i,low+r(2,17)),r(35,91))
  for j in range(4):dot(x+i,r(y,low),r(32,115))
  if r(0,5)==0:rect(x+i,low+r(2,29),r(1,2),r(1,4),r(52,170))
 for j in range(2*w):
  a=x+r(-w,w);b=y-r(0,6)
  rect(a,b,r(1,5),y-b+1,r(6,33))
  dot(a,b,r(75,245))
def house(x,y,w,h):
 apex=y-h-r(9,24)
 rect(x,y-h,w,h,7);rect(x,y-h,w//3,h,42)
 poly([(x-3,y-h),(x+w//3,apex),(x+w+4,y-h)],9)
 line((x-3,y-h),(x+w//3,apex),132)
 line((x-2,y-h),(x+w,y-h),80)
 rect(x+w-6,y-h-10,3,11,9)
 for a in range(x+3,x+w-2,5):
  for b in range(y-h+4,y-2,7):
   rect(a,b,2,4,R.choice([30,82,192,248]))
def tower(x,y,w,h):
 rect(x-w,y-h,w*2,h,8);rect(x-w+1,y-h,3,h,56)
 for k in range(4):
  rect(x-w-3,y-h+k*4,2*w+6,2,8)
 poly([(x-w-3,y-h),(x,y-h-w*3),(x+w+3,y-h)],10)
 line((x,y-h-w*3-13),(x,y-h),12)
 for yy in range(y-h+18,y-5,11):
  rect(x-2,yy,2,6,220);rect(x+2,yy,1,6,130)
sheet(440,385)
for i in range(3):
 x,y=[(40,234),(112,201),(363,221)][i]
 rock(x,y,[26,43,42][i],r(34,71))
 for k in range(7):pine(x+r(-19,18),y-3,r(15,46))
for x,y,a,b in [(40,232,114,198),(115,198,226,194),(258,195,372,217)]:
 for j in range(a-x):
  s=j/(a-x)
  v=int((1-s)*y+s*b+4*s*(1-s)*24)
  rect(x+j,v,1,2,9)
  if j%4==0:rect(x+j,v-8,1,9,13)
  dot(x+j,v-9,15)
for j in range(36):pine(r(144,300),195,r(12,66))
tower(274,191,9,65)
tower(195,193,7,54)
for j in range(9):house(r(144,282),194,r(11,25),r(15,42))
# Observatory dome, copper ribs and balustrade
rect(204,129,57,65,10)
g.pieslice((201,99,263,161),180,360,color(10))
for j in range(5):g.arc((201+j*5,99,263-j*5,161),182,269,color(82+j*20))
for j in range(12):rect(205+j*5,138,2,34,40)
for j in range(7):
 rect(208+j*7,140,3,14,205)
 rect(208+j*7,145,3,1,10)
for j in range(3):
 rect(198,126+j*4,68,3,9);rect(198,126+j*4,68,1,113)
rect(201,119,63,1,9)
for i in range(201,265,4):rect(i,119,1,8,9)
for j in range(4):house(169+j*23,194,r(19,31),r(17,30))
for x in [133,154,289,308,316,331]:pine(x,198,r(28,66))
rock(229,194,99,124)
house(357,216,15,13)
for x,y in [(112,201),(229,194),(365,221)]:
 line((x,y-46),(x,y-85),12)
 poly([(x,y-85),(x-14,y-80),(x,y-77)],12)
for i in range(3):
 x=191+i*36
 for j in range(19):
  rect(x+r(-3,4),197+r(0,39),1,r(6,87),r(94,206))
im.save(d/'isles.png')
sheet(136,44)
for x,width,H,c in [(4,46,12,16),(40,47,18,24),(68,53,24,10),(109,12,32,12),(121,5,30,86)]:
 rect(x,22-H//2,width,H,c)
 rect(x,22-H//2,width,1,141)
 rect(x,24-H//2,width,1,77)
 rect(x,20+H//2,width,2,39)
for x,H in [(10,15),(35,18),(42,23),(66,28),(71,28),(102,29),(109,34),(124,35)]:
 rect(x,22-H//2,4,H,5);rect(x+1,23-H//2,1,H-3,136)
rect(126,9,2,27,246)
im.save(d/'lens.png')
# Low resolution lettering with crisp edges
sheet(480,90)
g.text((0,-2),'CodeRains',font=ImageFont.truetype('C:/Windows/Fonts/BASKVILL.TTF',78),fill='white')
im=im.crop(im.getbbox())
im.putalpha(im.getchannel('A').point(lambda p:255 if p>105 else 0))
im.save(d/'title.png')
