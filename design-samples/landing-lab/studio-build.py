from pathlib import Path
root=Path(__file__).resolve().parent
def read(name):
    return (root/name).read_text(encoding="utf8")
for key,src in [('ink','rain-cut-ink'),('mist','rain-cut-moon'),('rail','rain-cut-rail'),('blue','azure-signal')]:
    page=read(src+'.html').replace('<html lang="zh-CN">',f'<html lang="zh-CN" data-study="{key}">')
    if key in ('ink','mist'):
        old=read('ascii-ink.js' if key=='ink' else 'ascii.js').strip()
        assert old in page
        if key=='ink':
            scene=old[:old.index(' s.fillStyle=\'#fff\';s.fillRect')] + read('studio-harbor.js')+'\n'+old[old.index('function strike('):]
        else:
            scene=old
            for a,b in {'#050e1d':'#172637','#0e203a':'#334b60','#305379':'#adc0c9','#071426':'#213549','#132945':'#4a6376','#3b6286':'#768ea2','#7190ae':'#adc4d1','#234364':'#4c6576','#a9ddff':'#d5e4ea','#6687ab':'#92a8b7'}.items():
                scene=scene.replace(a,b)
        page=page.replace(old,scene)
    page=page.replace('</head>','<link rel="stylesheet" href="studio.css"></head>')
    page=page.replace('</body>','<script defer src="studio.js"></script></body>')
    (root/f'studio-{key}.html').write_text(page,encoding='utf8')
