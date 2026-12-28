from pathlib import Path
import base64, re, io, shutil
from PIL import Image, ImageOps

lab = Path(__file__).parent
stage = lab.parent / 'index-extended'
def read(name):
    return (stage / name).read_text(encoding="utf-8")
def save(name, value):
    (lab / name).write_text(value, encoding="utf-8")

html = read('index.html')
html = re.sub(r'(src|href)="(?=[a-zA-Z])(?!(?:https?:|mailto:|scene-bridge|pixel-opening-bridge))', r'\1="../index-extended/', html)
html = html.replace('</head>', '''<link rel="stylesheet" href="lab.css">
  <script defer src="lab.js"></script>
</head>''')
html = html.replace('<div class="bio-body">','<div id="landing"></div><div class="bio-body">')
save('play.html',html)
save('scene-bridge.js',read('scene-bridge.js').replace('if (!main)',"if (!main || !doc.getElementById('article-zone'))"))
save('pixel-opening-bridge.js',read('pixel-opening-bridge.js').replace('scrollY-80',"scrollY-document.querySelector('.masthead').offsetHeight"))
shutil.copytree(stage/'outfits',lab/'outfits',dirs_exist_ok=True)
(lab/'references').mkdir(exist_ok=True)
shutil.copy(stage/'references/wake-water.webp',lab/'references')
art = read('pixel-opening.html').split('async function prepare()')[1]
mask, source = [Image.open(io.BytesIO(base64.b64decode(v))) for v in re.findall(r"loadImage\('data:image/.*?;base64,([^']+)",art)[:2]]
gray=ImageOps.grayscale(source)
portrait=ImageOps.colorize(gray,'#090d19','#fff',mid='#9daec2',blackpoint=61,whitepoint=223)
portrait.putalpha(mask.convert('L'))
portrait.save(lab/'driver.webp',quality=94)
