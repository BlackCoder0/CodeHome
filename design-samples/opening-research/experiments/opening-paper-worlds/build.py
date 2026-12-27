from PIL import Image,ImageFilter
import cv2
from pathlib import Path
im=cv2.imread('assets/source.webp',0)
im=cv2.resize(im,(1440,810))
edge=cv2.Canny(cv2.GaussianBlur(im,(7,7),1.6),35,85)
lines=[]
for c in cv2.findContours(edge,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)[0]:
 if len(c)<22:continue
 p=cv2.approxPolyDP(c,1.3,False).reshape(-1,2)
 lines.append('M'+' L'.join(str(x)+' '+str(y) for x,y in p))
for name,bg,ink in [('white','#f7f6f1','#272a2e'),('grey','#85898d','#fffef7')]:
 svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 810"><rect width="1440" height="810" fill="'+bg+'"/><g fill="none" stroke="'+ink+'" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" opacity=".9">'
 svg+=''.join('<path d="'+p+'"/>' for p in lines)+'</g></svg>'
 Path('assets/'+name+'.svg').write_text(svg,encoding='utf8')
