"""Draw the breakwater, town, bridge and lighthouse on a pixel grid."""
from PIL import Image, ImageDraw
from random import Random
from math import sin,cos
from pathlib import Path
rnd=Random(87)
r=rnd.randint
def layer():
    return Image.new('RGBA',(900,220))
im=layer()
light=layer()
g=ImageDraw.Draw(im)
lamps=ImageDraw.Draw(light)
def c(v):return (v,v,v,255)
def line(a,b,v=8,n=1):g.line((a,b),c(v),n)
def rect(x,y,w,h,v=8):g.rectangle((x,y,x+w-1,y+h-1),c(v))
def pane(x,y,w,h):
    rect(x,y,w,h,48)
    if r(0,8)>2:lamps.rectangle((x,y,x+w-1,y+h-1),rnd.choice(['#fff9e2','#f5d894','#d8be89']))
def fir(x,y,h):
    line((x,y-h),(x,y))
    for j in range(3,h):
        a=int(j*(.09+rnd.random()*.15))
        line((x-a,y-h+j),(x+a,y-h+j),r(7,18))
        if not r(0,4):g.point((x-a,y-h+j),c(126))
def house(x,y,w,h):
    a=x+w//3;b=y-h;z=b-r(7,14)
    rect(x,b,w,h,13);rect(x,b,w//3,h,42)
    g.polygon([(x-2,b),(a,z),(x+w-5,z),(x+w+2,b)],c(9))
    line((x-2,b),(a,z),187);line((a,z),(x+w-5,z),126)
    line((a,z),(a+w//3,b),81)
    line((x,b),(x+w,b),94)
    rect(x+w-8,z-5,3,7,32)
    rect(x+w-9,z-5,5,1,153)
    for i in range(x+2,x+w-2,5):
        for j in range(b+3,y-4,8):pane(i,j,2,4)
    if r(0,3)==0:
        line((a,z),(a,z-17),126);line((a-5,z-14),(a+5,z-14),114)
# distant headlands
for x in range(900):
    y=int(169+12*sin(x*.02)+9*sin(x*.035)+5*sin(x*.12)+r(0,3))
    line((x,y),(x,219),37)
    for j in range(6):g.point((x,y+r(0,32)),c(r(43,82)))
for x in range(0,900,6):
    y=r(169,196)
    rect(x,y,6,40,25)
    for j in range(3):rect(x+r(0,4),y+r(2,20),1,1,r(45,180))
# arches over the inlet
for i in range(8):
    x=307+42*i
    for j in range(42):
        a=int((1-(j/21-1)**2)**.5*29)
        rect(x+j,172,1,46-a,9)
        rect(x+j,217-a,1,2,115)
    rect(x,166,2,8,90);rect(x-1,162,4,4,220)
rect(307,171,335,1,160);rect(307,167,335,1,97)
for x in range(307,641,4):rect(x,168,1,3,51)
# stepped port
for x in range(0,355,5):
    y=int(155+24*cos(x*.021)+x*.065+sin(x*.066)*8)
    rect(x,y,5,221-y,14)
    if r(0,2)==0:fir(x,y+3,r(20,54))
for j in range(3):
    x=-8
    while x<338:
        w=r(16,31)
        y=int(158+cos(x*.021)*14+x*.056+sin(x*.066)*5+j*18)
        house(x,y,w,r(13,28))
        x+=w
for x in [46,143,249]:
    y=153 if x!=143 else 128
    rect(x-6,y,13,51);rect(x-6,y,2,51,74)
    g.polygon([(x-10,y),(x,y-32),(x+10,y)],c(7))
    line((x-10,y),(x,y-32),159)
    line((x,y-44),(x,y-29),138)
    line((x-4,y-40),(x+4,y-40),177)
    for i in [-3,1]:pane(x+i,y+4,2,7)
for x in range(0,365,19):house(x,218,19,r(9,21))
# lighthouse on a promontory
for x in range(591,900):
    y=min(219,int(214-min(1,(x-591)/80)*54+17*sin(x*.043)+r(-4,3)))
    rect(x,y,1,220-y,r(8,24))
    for j in range(4):rect(x,y+r(0,25),1,1,r(34,112))
for i in range(36):fir(r(753,899),r(165,200),r(32,85))
for i in range(9):fir(r(611,683),r(176,202),r(23,47))
for i in range(6):house(r(708,798),r(177,191),r(15,28),r(15,36))
x=698
for y in range(89,180):
    w=9+(y-89)//12
    rect(x-w,y,w*2+1,1)
    rect(x-w+1,y,3,1,110 if (y//17)%2 else 47)
    rect(x+w-2,y,2,1,55)
for j in range(3):pane(x-1,102+j*19,3,7)
rect(x-14,86,29,6);rect(x-17,85,35,2,122)
rect(x-16,80,33,1)
for j in range(x-16,x+17,4):rect(j,80,1,6)
rect(x-9,70,19,15)
for j in range(3):pane(x-8+j*6,72,5,10)
g.polygon([(x-14,70),(x,58),(x+14,70)],c(8))
line((x,45),(x,64));line((x-4,50),(x+4,50))
for j in range(3):house(662+j*21,187,21,17)
rect(0,218,900,2,152)
for name,a in [('port',im),('windows',light)]:a.save(Path(__file__).with_name(name+'.png'))

