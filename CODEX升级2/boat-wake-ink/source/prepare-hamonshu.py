"""Prepare a tileable sea from the public-domain Hamonshu scan. Sources: source/hamonshu/."""
from pathlib import Path
import hashlib
import json
import numpy as np
from PIL import Image, ImageFilter

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT/"source"/"hamonshu"
metadata=json.loads((SOURCE/"sources.json").read_text(encoding="utf-8"))
original=SOURCE/"v3-0005-watersurface.jpg"
assert hashlib.sha256(original.read_bytes()).hexdigest()==metadata["sha256"][original.name]

def clean(crop):
    grey=crop.convert("L")
    # Local paper estimation removes scan yellowing without thinning the drawn ink.
    background=grey.filter(ImageFilter.GaussianBlur(7))
    return np.clip((np.asarray(background,dtype=float)-np.asarray(grey,dtype=float)-8)/48,0,1)**.8

def seam(cost):
    rows,columns=cost.shape
    parents=np.zeros((rows,columns),dtype=np.int16)
    previous=np.full(columns,1e6)
    previous[columns//2]=cost[0,columns//2]
    indexes=np.arange(columns)
    for row in range(1,rows):
        options=np.stack([np.r_[1e6,previous[:-1]],previous,np.r_[previous[1:],1e6]])
        steps=np.argmin(options,axis=0)-1
        parents[row]=indexes+steps
        previous=cost[row]+options[steps+1,indexes]
    result=np.empty(rows,dtype=np.int16)
    result[-1]=columns//2
    for row in range(rows-1,0,-1):
        result[row-1]=parents[row,result[row]]
    return result

def boundary(a,b):
    return seam((a-b)**2+.08*(a+b))

def join(left,right,overlap):
    a,b=left[:,-overlap:],right[:,:overlap]
    cut=boundary(a,b)
    out=np.concatenate([left[:,:-overlap],right],axis=1)
    mask=np.arange(overlap)[None,:]<cut[:,None]
    out[:,left.shape[1]-overlap:left.shape[1]]=np.where(mask,a,b)
    return out

def periodic_x(patch,overlap):
    period=patch.shape[1]-overlap
    a,b=patch[:,:overlap],patch[:,period:]
    cut=boundary(a,b)
    out=patch[:,:period].copy()
    mask=np.arange(overlap)[None,:]<cut[:,None]
    out[:,:overlap]=np.where(mask,b,a)
    return out

with Image.open(original) as scan:
    assert scan.size==(1386,966)
    left=clean(scan.crop((30,390,635,928)))
    right=clean(scan.crop((740,390,1348,928)))
alpha=join(left,right,96)
alpha=periodic_x(alpha,96)
alpha=periodic_x(alpha.T,96).T
assert np.isfinite(alpha).all()
assert .06<(alpha>.5).mean()<.4
# Uniform scaling retains the artist's curve proportions and makes the fine ink legible.
mask=Image.fromarray(np.uint8(alpha*255)).resize(
    (round(alpha.shape[1]*1.5),round(alpha.shape[0]*1.5)),Image.Resampling.LANCZOS)
alpha=np.asarray(mask,dtype=float)/255
paper=np.array([239.,237.,220.])
ink=np.array([30.,40.,51.])
rgb=paper*(1-alpha[:,:,None])+ink*alpha[:,:,None]
rgb+=np.random.default_rng(1903).normal(0,.28,(*alpha.shape,1))
image=Image.fromarray(np.uint8(np.clip(rgb,0,255)))
image.save(ROOT/"assets/water.png",optimize=True)
metrics={"sourcePixels":[1386,966],"cropBounds":[[30,390,635,928],[740,390,1348,928]],
         "outputPixels":list(image.size),"inkCoverage":float((alpha>.5).mean()),
         "horizontalEdgeError":float(np.mean(abs(alpha[:,0]-alpha[:,-1]))),
         "verticalEdgeError":float(np.mean(abs(alpha[0]-alpha[-1])))}
(SOURCE/"processing.json").write_text(json.dumps(metrics,indent=2)+"\n",encoding="utf-8")
print(json.dumps(metrics))
