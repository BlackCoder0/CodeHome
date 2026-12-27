"""Freeze three interactive poster-to-about review frames from the independent demo."""
import base64
import importlib.util
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / 'design-samples/ink-run'
out = root / 'prototypes/16-ink-run'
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
styles = base.css(src/'continuous.css') + read('story.css')
page = page.replace('</head>', '<style>'+styles+'</style></head>')
effects = read('continuous-effects.mjs').split('function wardrobes')[0]

runtime=read('outlines.js')+read('story.js').replace('const review=false','const review=true')
runtime=runtime.replace('new URLSearchParams(location.search)',"new URLSearchParams('start=color&mode=MODE')")
assets={name:'data:image/png;base64,'+base64.b64encode((src/(name+'.png')).read_bytes()).decode() for name in ('sprint','last','surf','silhouette')}
runtime=runtime.replace("im.src=key+'.png'", "im.src="+repr(assets)+"[key]")
out.mkdir(exist_ok=True)
for key,title,hint in [('sprint','01 破风','长按冲刺 · 书脊翻页'),('last','02 末班车','擦开车窗 · 错层翻页'),('surf','03 逆潮','长按掀浪 · 斜角翻页')]:
    meta = f'<meta name="canvas-parent" content="11-opening-crossing/01 穿镜.html"><meta name="canvas-width" content="1280"><meta name="canvas-height" content="720"><meta name="canvas-description" content="{hint} · 点 ↻ 重画，向左拖进正文">'
    html = page.replace('<head>','<head>'+meta).replace('黑白短篇',title)
    html += '</main>'+base.script(effects+'\nsignature();\n;(()=>{'+runtime.replace("mode=MODE","mode="+key)+'})();')+'</body></html>'
    (out/(title+'.html')).write_text(html,encoding='utf-8')
print('Created',out)
