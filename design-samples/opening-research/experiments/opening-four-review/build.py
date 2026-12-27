from pathlib import Path
import shutil,re
from PIL import Image,ImageFilter
import numpy as np
root=Path('.')
src=Path('../opening-foil-rush-ink')
for n in [1,2,4]:
 d=root/('v'+str(n))
 shutil.copytree(src,d,ignore=shutil.ignore_patterns('*.jpg','*.png','__pycache__'))
 # copytree ignore strips texture jpg, restore required art
 for f in (src/'assets/gen').glob('*'):
  shutil.copyfile(f,d/'assets/gen'/f.name)
 h=(d/'index.html').read_text(encoding='utf8')
 h=h.replace('href="../opening-foil-rush/index.html"','href="../index.html"').replace('前三版','返回评审')
 if n==1:continue
 js=(d/'foil.js').read_text(encoding='utf8')
 if n==2:
  css="""
  body{background:#e2e0d9;color:#292d34}
  .foil-stage{background:radial-gradient(ellipse at 50% 35%,#f8f7f2,#d5d4ce)}
  .foil-stage:before{display:none}
  .face.back,.face.front{background-color:#f8f7f2;border-radius:1px;box-shadow:0 2px 1px #fff,0 5px 0 #d9d7d0,0 7px 0 #eceae2,0 28px 50px #242b3b38}
  .face.back{background-image:url(assets/gen/paper_back.jpg)}
  .face.front{background-image:url(assets/gen/paper_front.jpg)}
  .face.front:after{border-radius:1px;box-shadow:inset 0 0 0 1px #b5b0a15e}
  #ink{inset:9%;width:82%;height:82%;background:#faf9f4}
  #glint{opacity:.13}
  .sheen,.holo,.gloss{inset:9%;opacity:calc(var(--holoO,.1)*.52)}
  .front-label{color:#292d34;text-shadow:none;bottom:2.7%;padding:0 5%}
  .hero-title{color:#292d34;text-shadow:none}
  """
  js=js.replace('pen.strokeStyle=gold','pen.strokeStyle="#25272c"')
  front=Image.open(d/'assets/gen/foil_front.jpg').convert('RGB')
  for key in ['front','back']:
   o=Image.new('RGB',(1200,1500),'#f8f7f2')
   if key=='front':o.paste(front.resize((984,1230)),(108,135))
   else:
    import json
    from PIL import ImageDraw
    paths=json.loads((d/'strokes.js').read_text()[len('const strokes='):])
    draw=ImageDraw.Draw(o)
    for p in paths:draw.line([(108+p[i]*.82,135+p[i+1]*.82) for i in range(0,len(p),2)],fill='#25272c',width=2)
   from PIL import ImageDraw
   draw=ImageDraw.Draw(o)
   draw.rectangle((106,133,1093,1366),outline='#d5d1c6',width=2)
   o.save(d/('assets/gen/paper_'+key+'.jpg'),quality=95)
 else:
  race=Image.open('../opening-paper-worlds/assets/color.webp')
  race.save(d/'assets/gen/wide.webp')
  css="""
  .foil-stage{background:radial-gradient(ellipse at 50% 38%,#536b89,#152a48 65%,#08172c)}
  .card{width:93vw;max-width:1700px;aspect-ratio:16/9}
  .face.front{background-image:url(assets/gen/wide.webp);border-radius:0;box-shadow:0 35px 70px #020d2360,0 0 0 2px #e0e9f4}
  .face.back{background:#85898d url(assets/gen/wide_back.jpg) center/100% 100%;border-radius:0;box-shadow:0 25px 60px #06153080}
  .face.front:after{border-radius:0}
  #ink{background:#85898d}
  #glint{opacity:.24}
  .floor-shadow{width:84vw}
  .front-label{bottom:4%;padding:0 3%}
  .hero-title{bottom:10vh}
  @media(max-width:700px){.card{width:94vw;aspect-ratio:3/4}.face.front{background-size:cover}.face.back{background-size:cover}.hero-title{display:none}}
  """
  # render full landscape strokes from vector material
  shutil.copyfile('../opening-foil-panorama/lines.js',d/'wide-strokes.js')
  h=h.replace('src="strokes.js"','src="wide-strokes.js"')
  p=(d/'wide-strokes.js').read_text().replace('const strokes=','const landscape=')
  p+=';const strokes=landscape.map(p=>p.map((v,i)=>i%2?v*1500/1080:v*1200/1920));'
  (d/'wide-strokes.js').write_text(p,encoding='utf8')
  import json
  from PIL import ImageDraw
  paths=json.loads(Path('../opening-foil-panorama/lines.js').read_text()[len('const strokes='):])
  back=Image.new('RGB',(1920,1080),'#85898d');dr=ImageDraw.Draw(back)
  for p in paths:dr.line(list(zip(p[::2],p[1::2])),fill='#fffefa',width=2)
  back.save(d/'assets/gen/wide_back.jpg',quality=95)
  js=js.replace('pen.strokeStyle=gold','pen.strokeStyle="#fffefa"')
 h=h.replace('</style>',css+'</style>')
 (d/'index.html').write_text(h,encoding='utf8')
 (d/'foil.js').write_text(js,encoding='utf8')
# Third version uses complete crossing frame, with exact poster from requested opening-lab.
s=Path('sources/crossing-original.html').read_text(encoding='utf8')
poster=Path('../../../opening-lab/show.js').read_text(encoding='utf8')
poster=poster[poster.index('function drawPoster()'):poster.index('function frame(now)')]
s=s[:s.index('function drawPoster()')]+poster+s[s.index('function frame(now)'):]
s=s.replace("const query = new URLSearchParams('start=color&mode=lens');","const query = new URLSearchParams('mode=lens');")
s=s.replace("['lens','flag','tide'].includes(value) ? value : 'lens'","'lens'")
# Keep exact crossing frame site content and interactive transition.
(root/'v3').mkdir()
(root/'v3/index.html').write_text(s,encoding='utf8')
print('Built four variants')
