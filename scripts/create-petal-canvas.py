"""Freeze four interactive poster-to-about review frames from the independent demo."""
import base64
import importlib.util
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'design-samples/petal-book'
out = root / 'prototypes/14-petal-book'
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
for name,mime in [('race.webp','webp'),('mask.png','png')]:
    runtime = runtime.replace(name+'?v=7','data:image/'+mime+';base64,'+base64.b64encode((src/name).read_bytes()).decode())
out.mkdir(exist_ok=True)
for key,title in [('bloom','01 花吹雪'),('moon','02 月之城'),('spring','03 春之扉')]:
    meta = f'<meta name="canvas-parent" content="13-comic-press/01 墨鸦.html"><meta name="canvas-width" content="1280"><meta name="canvas-height" content="720"><meta name="canvas-description" content="{title} · 长按互动，左拖翻页，点击进入关于我，点站名返回。">'
    html = page.replace('<head>','<head>'+meta).replace('花与月',title)
    html += '</main>'+base.script(effects+'\nsignature();\n'+runtime.replace('MODE',key))+'</body></html>'
    (out/(title+'.html')).write_text(html,encoding='utf-8')
print('Created',out)
