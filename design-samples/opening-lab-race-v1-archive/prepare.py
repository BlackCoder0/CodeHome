from pathlib import Path
from PIL import Image, ImageColor
import cv2, numpy as np, json
src=Image.open('../index-extended/references/cover-night.webp').convert('L').resize((1920,1080))
gray=np.asarray(src)
edge=cv2.Canny(cv2.GaussianBlur(gray,(5,5),1),27,64)
contours,_=cv2.findContours(edge,cv2.RETR_LIST,cv2.CHAIN_APPROX_SIMPLE)
lines=[cv2.approxPolyDP(c,.72,False).reshape(-1,2) for c in contours if cv2.arcLength(c,False)>10]
lines.sort(key=lambda l:np.linalg.norm(l.mean(axis=0)-[975,395])+np.sin(l[0,0])*170)
Path('lines.json').write_text(json.dumps([l.flatten().tolist() for l in lines],separators=(',',':')))
y,x=np.indices(gray.shape,dtype=np.float32)
grain=np.random.default_rng(7).normal(0,3,gray.shape)
def grade(name,colors,light):
    rgb=np.array([ImageColor.getrgb('#'+c) for c in colors.split()])
    img=np.stack([np.interp(light,[28,61,93,133,175,207,233],ch) for ch in rgb.T],axis=-1)
    Image.fromarray(np.clip(img+grain[:,:,None],0,255).astype('uint8')).save(name+'.webp',quality=94)
grade('race','0b0b13 161421 302738 817378 d2b5a8 fff1d9 fffff6',gray*1.08-9)
grade('orbit','060929 0f1842 293574 5e68bf 48d9f4 d9fdff ffffff',gray+9*np.sin(x/127+y/170))
dots=np.sin((x+y)*.59)*np.sin((y-x)*.59)
grade('print','151754 162182 223cb1 446bea ff7194 fff2da fffbe9',gray+dots*32)
print(len(lines))
# Silhouette coordinates on the 800px proof of the commissioned painting.
outline=np.array([(428,0),(386,41),(393,56),(363,73),(335,112),(336,87),(328,77),(322,102),(313,109),(311,84),(301,80),(288,89),(278,85),(259,139),(240,153),(221,177),(177,193),(155,242),(161,269),(190,299),(227,327),(299,340),(288,388),(209,352),(244,395),(218,408),(168,420),(232,415),(98,431),(146,450),(628,450),(642,413),(646,316),(632,278),(587,207),(593,169),(578,130),(539,76),(551,62),(515,58),(463,0)])*2.4
mask=np.zeros(gray.shape,np.uint8)
cv2.fillPoly(mask,[outline.astype('int32')],1)
cv2.fillPoly(mask,[np.int32(np.array([(243,229),(281,167),(335,167),(367,190),(358,224),(312,223),(315,253),(290,240),(264,252)])*2.4)],0)
k=np.ones((27,27),np.uint8)
labels=np.where(mask,3,2).astype('uint8')
labels[cv2.erode(mask,k)>0]=1
labels[cv2.dilate(mask,k)==0]=0
cv2.grabCut(cv2.cvtColor(gray,cv2.COLOR_GRAY2BGR),labels,None,None,None,2,cv2.GC_INIT_WITH_MASK)
Image.fromarray(cv2.GaussianBlur((labels%2)*255,(5,5),1)).save('mask.png')
