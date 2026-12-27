"""Freeze four interactive poster-to-about review frames from the independent demo."""
import base64
import importlib.util
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'design-samples/wing-book'
out = root / 'prototypes/15-wing-book'
spec = importlib.util.spec_from_file_location('baseline', root / 'scripts/create-canvas-baseline.py')
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)
def read(name):
    return base.read(src / name)

page = read('index.html').split('<section class="redesign-composite"')[0]
page = re.sub(r'<script\b[^>]*>.*?</script>|<link [^>]*>', '', page, flags=re.S)
page = re.sub(r'<nav .*?</nav>', '', page, flags=re.S)
page = page.replace('<html lang="zh-CN">','<html lang="zh-CN" class="in-intro">')
page = page.replace('../../public/assets/logo/白画透明.png', base.asset('../../public/assets/logo/白画透明.png',src))
styles = base.css(src/'continuous.css') + read('press.css')
page = page.replace('</head>', '<style>'+styles+'</style></head>')
effects = read('continuous-effects.mjs').split('function wardrobes')[0]
runtime = read('original-sketch.js')+'\n'+''+'\n'+re.sub(r'^import .*', '', read('press.js'), flags=re.M)
runtime = runtime.replace("window.navigateSite('#about',true)","window.scrollTo(0,0)")
runtime = runtime.replace('export function','function')
runtime = re.sub(r'^.*history\.(replace|push)State.*$', '',runtime,flags=re.M)
runtime = runtime.replace("new URLSearchParams(location.search)","new URLSearchParams('mode=MODE&start=color')")
runtime = runtime.replace("window.navigateSite(hash,true)", "window.scrollTo(0,0)")

from PIL import Image,ImageDraw,ImageOps,ImageFilter
import io
def png_url(im):
    stream=io.BytesIO()
    im.save(stream,format="PNG")
    return "data:image/png;base64,"+base64.b64encode(stream.getvalue()).decode()
import numpy as np
portrait=Image.open(src/'white.png').resize((1188,1880),Image.Resampling.LANCZOS)
v=np.asarray(portrait.convert('L'),dtype=np.float32)
gray=Image.fromarray(np.clip(np.where(v>230,252,np.where(v<100,v*.53,v*1.01)),0,255).astype('uint8'))
gray.putalpha(portrait.getchannel('A'))
brush=ImageDraw.Draw(gray)
for x in [552,636]:
    brush.ellipse((x-18,211,x+18,252),fill=(43,255))
    brush.ellipse((x-9,220,x+9,240),fill=(15,255))
    brush.ellipse((x-14,217,x,231),fill=(255,255))
    brush.ellipse((x+5,230,x+10,235),fill=(255,255))
    brush.ellipse((x-6,243,x-2,247),fill=(255,255))
brush.line((586,292,594,294,602,291),fill=(55,255),width=2)
v=np.asarray(Image.open(src/'race.webp').convert('L'),dtype=np.float32)
alpha=Image.open(src/'mask.png').convert('L')
m=np.array(alpha)
def shift(n,axis):
    return np.roll(v,n,axis)
edge=np.maximum(abs(shift(1,0)-shift(-1,0)),abs(shift(1,1)-shift(-1,1)))
local=(shift(3,0)+shift(-3,0)+shift(3,1)+shift(-3,1))/4-v
ink=np.clip(np.maximum(edge/64,local/29)-.115,0,1)
for axis in [0,1]:
    for n in [-2,2]:
        ink=np.maximum(ink,(np.roll(m,n,axis)<90)*.72)
y,x=np.ogrid[:1080,:1920]
tone=np.clip((178-v)/112,0,1)
dots=np.clip((np.cos((x+y)*.77)+np.cos((x-y)*.77)-1.94+tone*1.83)*3,0,1)
shade=255-tone*31-dots*106-167*np.clip((84-v)/35,0,1)
race=Image.fromarray(np.clip(shade*(1-ink)+ink*20,26,255).astype('uint8'))
race.putalpha(alpha)
brush=ImageDraw.Draw(race)
for x,y,r in [(925,413,11),(1050,395,15)]:
    brush.ellipse((x-r,y-r-2,x+r,y+r+2),fill=(42,255))
    brush.ellipse((x-r*.6,y-r,x+r*.16,y-r*.25),fill=(255,255))
    brush.ellipse((x+3,y+3,x+7,y+7),fill=(255,255))
runtime=runtime.replace("if(value==='race')prepare(value);else paintDress();","prints.race=source;prints.dress=dress;")
runtime=runtime.replace("race.webp?v=7",png_url(race)).replace("white.png?v=7",png_url(gray))
runtime=runtime.replace("mask.src='mask.png?v=7';","").replace(",mask.decode()","")
out.mkdir(exist_ok=True)
for key,title in [('wing','01 羽之章'),('clock','02 时之章'),('race','03 风之章')]:
    meta = f'<meta name="canvas-parent" content="14-petal-book/01 花吹雪.html"><meta name="canvas-width" content="1280"><meta name="canvas-height" content="720"><meta name="canvas-description" content="{title} · 长按互动，左拖翻页，点击进入关于我，点站名返回。">'
    html = page.replace('<head>','<head>'+meta).replace('白羽序章',title)
    html += '</main>'+base.script(effects+'\nsignature();\n'+runtime.replace('MODE',key))+'</body></html>'
    (out/(title+'.html')).write_text(html,encoding='utf-8')
print('Created',out)
