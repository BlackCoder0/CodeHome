from pathlib import Path
import json
import cv2
import numpy as np
from PIL import Image

WIDTH, HEIGHT = 1920, 1080
art = Image.open('../../public/assets/bg_big2.webp').convert('RGB').resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
art.save('race.webp', quality=97, method=6)
gray = np.asarray(art.convert('L'))
small = cv2.resize(gray, (960, 540), interpolation=cv2.INTER_AREA)

# Trace the silhouette against the sky, including holes between locks.
outline = [(1030,0),(1104,0),(1190,80),(1250,132),(1290,152),(1321,149),(1272,169),(1350,260),(1400,350),(1426,440),(1407,503),(1498,612),(1545,701),(1555,777),(1541,873),(1548,967),(1530,1049),(1512,1080),(1480,1080),(1513,1025),(1530,938),(1465,1038),(1405,1080),(1320,1080),(1386,1029),(1433,965),(1462,888),(1407,902),(1352,995),(1301,1049),(1303,1080),(556,1080),(598,1013),(506,1041),(434,1080),(385,1080),(464,1036),(382,1065),(322,1065),(265,1044),(242,1015),(313,1041),(392,1048),(455,1032),(579,990),(536,944),(492,838),(535,925),(590,967),(648,943),(621,871),(679,922),(710,900),(710,877),(668,886),(636,869),(682,863),(717,838),(731,814),(579,797),(476,738),(444,688),(373,632),(373,599),(382,566),(375,539),(420,474),(438,458),(488,455),(533,413),(558,419),(617,350),(627,303),(671,245),(678,218),(698,195),(716,201),(730,189),(756,202),(753,263),(778,238),(774,188),(788,182),(807,214),(804,245),(862,177),(937,136),(927,92),(993,25)]
holes = [
 [(697,394),(752,404),(770,404),(779,428),(741,445),(807,449),(785,475),(835,455),(826,492),(805,519),(740,531),(743,571),(751,590),(724,572),(673,603),(602,537),(585,533),(622,493),(618,481)],
 [(1368,611),(1437,687),(1420,741),(1384,790),(1318,825),(1355,733)],
 [(1312,272),(1370,333),(1387,374),(1380,385),(1345,382),(1334,327)],
 [(1263,232),(1294,257),(1321,362)],
 [(1219,459),(1226,619),(1190,643),(1182,625)],
 [(755,544),(782,540),(762,570)]]
alpha = np.zeros((HEIGHT, WIDTH),np.uint8)
cv2.fillPoly(alpha,[np.array(outline)],255)
for gap in holes:
    cv2.fillPoly(alpha,[np.array(gap)],0)
distance = cv2.distanceTransform(alpha,cv2.DIST_L2,5)
outside = cv2.distanceTransform(255-alpha,cv2.DIST_L2,5)
proposal = np.where(alpha,cv2.GC_PR_FGD,cv2.GC_PR_BGD).astype(np.uint8)
proposal[distance>10]=cv2.GC_FGD
proposal[outside>9]=cv2.GC_BGD
cv2.grabCut(np.asarray(art),proposal,None,None,None,3,cv2.GC_INIT_WITH_MASK)
alpha = (proposal%2)*255
alpha[830:, :710] = np.maximum(alpha[830:, :710],(distance[830:,:710]>1).astype(np.uint8)*255)
Image.fromarray(cv2.GaussianBlur(alpha,(5,5),1)).save('mask.png')

# Visit each edge pixel once. Lift the pen at branches instead of
# connecting unrelated points or tracing both sides of an open stroke.
edges=cv2.Canny(cv2.GaussianBlur(small,(5,5),1.2),35,80)
edges[cv2.resize(alpha,(960,540))<25]=0
remaining={(int(x),int(y)) for y,x in zip(*np.nonzero(edges))}
def extend(points):
    while True:
        x,y=points[-1]
        dx,dy=np.subtract((x,y),points[max(0,len(points)-4)])
        options=[(x+i,y+j) for i in (-1,0,1) for j in (-1,0,1) if (x+i,y+j) in remaining]
        if not options:
            return
        def score(q):
            a,b=q[0]-x,q[1]-y
            return (a*dx+b*dy-.1)/np.hypot(a,b)
        point=max(options,key=score)
        remaining.remove(point)
        points.append(point)

rng=np.random.default_rng(29)
lines=[]
for point in sorted(remaining,key=lambda p:p[::-1]):
    if point not in remaining:
        continue
    remaining.remove(point)
    pts=[point]
    extend(pts)
    pts.reverse()
    extend(pts)
    x,y=pts[len(pts)//2]
    face=430<x<560 and 172<y<260
    if len(pts)<(6 if face else 16):
        continue
    region=0 if y<165 else 1 if x<380 else 2 if y<288 else 3 if x>610 else 4
    priority=0 if len(pts)>65 else 1 if len(pts)>30 or face else 2
    path=cv2.approxPolyDP(np.array(pts,np.int32),.65 if face else 1.1,False).reshape(-1,2)*2
    if path[0,1]>path[-1,1]:
        path=path[::-1]
    lines.append((priority,region+rng.random(),path.flatten().tolist()))
lines=[item[2] for item in sorted(lines)]
Path('lines.json').write_text(json.dumps(lines,separators=(',',':')),encoding='utf-8')
print(len(lines),art.getpixel((210,120)))
