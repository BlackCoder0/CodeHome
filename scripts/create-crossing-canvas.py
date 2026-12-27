"""Freeze three interactive poster-to-about review frames from the independent demo."""
import base64
import importlib.util
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'design-samples/opening-crossing'
out = root / 'prototypes/11-opening-crossing'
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
styles = base.css(src/'continuous.css') + read('crossing.css')
page = page.replace('</head>', '<style>'+styles+'</style></head>')
effects = read('continuous-effects.mjs').split('function wardrobes')[0]
runtime = read('original-sketch.js')+'\n'+read('passage.js')+'\n'+re.sub(r'^import .*', '', read('crossing.js'), flags=re.M)
runtime = runtime.replace('export function','function')
runtime = re.sub(r'^.*history\.(replace|push)State.*$', '',runtime,flags=re.M)
runtime = runtime.replace("new URLSearchParams(location.search)","new URLSearchParams('start=color&mode=MODE')")
runtime = runtime.replace("window.navigateSite(hash,true)", "window.scrollTo(0,0)")
for name,mime in [('race.webp','webp'),('mask.png','png')]:
    runtime = runtime.replace(name+'?v=7','data:image/'+mime+';base64,'+base64.b64encode((src/name).read_bytes()).decode())
out.mkdir(exist_ok=False)
for key,title in [('lens','01 穿镜'),('flag','02 冲线'),('tide','03 入海')]:
    meta = f'<meta name="canvas-width" content="1280"><meta name="canvas-height" content="720"><meta name="canvas-description" content="{title} · 上拖预览，点击进入关于我，点站名返回。">'
    html = page.replace('<head>','<head>'+meta).replace('破风试映',title)
    html += '</main>'+base.script(effects+'\nsignature();\n'+runtime.replace('MODE',key))+'</body></html>'
    (out/(title+'.html')).write_text(html,encoding='utf-8')
print('Created',out)
