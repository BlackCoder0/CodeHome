"""Prepare monochrome screen tones and outlines from the 4313 portrait."""
from pathlib import Path
import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1] / 'design-samples/ink-run'
v = np.asarray(Image.open(root/'race.webp').convert('L'))
mask = np.array(Image.open(root/'mask.png').convert('L'))
v = cv.bilateralFilter(v, 7, 18, 4)
edges = cv.Canny(v, 41, 90)
edges = cv.dilate(edges,cv.getStructuringElement(cv.MORPH_ELLIPSE,(3,3)))
outline = cv.morphologyEx(mask,cv.MORPH_GRADIENT,np.ones((6,6),np.uint8))
lines = np.maximum(edges,outline)
alpha = cv.dilate(mask,np.ones((5,5),np.uint8))
y,x = np.ogrid[:1080,:1920]
screen = np.cos((x+y)*.56)+np.cos((x-y)*.56)
for key in ['sprint','last','surf','pen']:
    cutoff={'sprint':92,'last':135,'surf':79,'pen':0}[key]
    field = np.where(v<cutoff,0,255)
    if key!='pen':
        density = np.clip((201-v.astype(float))/(218-cutoff),0,1)
        field[screen>2-3*density]=0
    im=Image.fromarray(np.minimum(field,255-lines).astype('uint8'))
    im.putalpha(Image.fromarray(alpha))
    brush=ImageDraw.Draw(im)
    for cx,cy,r in [(925,413,12),(1050,395,16)]:
        brush.ellipse((cx-r,cy-r,cx+r,cy+r+2),fill=(0,255))
        brush.ellipse((cx-r*.74,cy-r,cx+r*.08,cy-r*.19),fill=(255,255))
        brush.ellipse((cx+3,cy+4,cx+7,cy+8),fill=(255,255))
    im.save(root/(key+'.png'),optimize=True)

import json
white=Image.new('LA',(1920,1080),(255,255))
white.putalpha(Image.fromarray(alpha))
white.save(root/'silhouette.png')
paths=[]
for curve in cv.findContours(cv.bitwise_and(lines,alpha),cv.RETR_LIST,cv.CHAIN_APPROX_SIMPLE)[0]:
    if cv.arcLength(curve,False)<12:continue
    coords=cv.approxPolyDP(curve,1.6,False).reshape(-1,2)
    for i in range(0,len(coords)-1,48):
        paths.append(coords[i:i+49].flatten().tolist())
(root/'outlines.js').write_text('const outlines='+json.dumps(paths,separators=(',',':'))+';'+chr(10),encoding='utf8')
