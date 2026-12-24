"""Create self-contained Canvas review frames for the two grouped outer scenes."""
import argparse
import importlib.util
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('canvas_baseline', ROOT / 'scripts/create-canvas-baseline.py')
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)
SOURCE = ROOT / 'design-samples/index-extended'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--version', required=True)
    parser.add_argument('--parent', default='05-screen-transitions')
    args = parser.parse_args()
    if not re.fullmatch(r'[A-Za-z0-9_-]+', args.version):
        raise ValueError('Invalid version name')
    out = ROOT / 'prototypes' / args.version
    page = base.read(SOURCE / 'index.html')
    page = re.sub(r'<script\b[^>]*>.*?</script>', '', page, flags=re.S)
    page = re.sub(r'<link rel="icon"[^>]*>', '', page)
    page = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
                  lambda m: '<style>' + base.css(SOURCE / m[1].split('?')[0]) + '</style>', page)
    page = re.sub(r'<iframe\b.*?</iframe>', '', page, flags=re.S)
    page = re.sub(r'(<img\b[^>]*src=")([^"]+)(")',
                  lambda m: m[1] + base.asset(m[2], SOURCE) + m[3], page)
    effects = base.read(SOURCE / 'continuous-effects.mjs')
    effects = effects[effects.index('function wardrobes()'):effects.index('\nopening();')]
    effects = re.sub(r"img.dataset.src = .*?;", "img.dataset.src = reviewOutfits[outfit.src];", effects)
    effects = re.sub(r'const logo = name => .*?;', 'const logo = name => \'<img alt="" src="\' + reviewLogos[name] + \'">\';', effects)
    # All paths come from the real content catalog, preserving the selected outfits.
    content = base.read(ROOT / 'design-samples/pixel-assets/content.js')
    catalog = json.loads(content[content.index('{'):content.rindex('}') + 1])
    outfits = {}
    for outfit in catalog['gallery']:
        file = SOURCE / 'outfits' / Path(outfit['src']).name.replace('.png', '.webp')
        outfits[outfit['src']] = base.data_url(file)
    logos = {name: base.data_url(ROOT / 'public/assets' / (name + '.svg'))
             for name in ['github', 'gitee', 'bilibili', 'lofter']}
    boot = 'const reduced=matchMedia("(prefers-reduced-motion: reduce)"),small=matchMedia("(max-width:590px)"),publicRoot="../../public/";'
    boot += 'const reviewOutfits=' + json.dumps(outfits) + ',reviewLogos=' + json.dumps(logos) + ';'
    continuous = base.read(SOURCE / 'continuous.js').split("  const nav = [...document.querySelectorAll")[0] + '\n})();'
    runtime = base.script(content) + base.script(base.read(SOURCE / 'data.js'))
    runtime += base.script(base.read(ROOT / 'design-samples/shared-motion.js')) + base.script(continuous)
    runtime += base.script(boot + effects + '\nwardrobes();contacts();')
    runtime += base.script(base.read(SOURCE / 'globe-land.js')) + base.script(base.read(SOURCE / 'globe.js'))
    runtime += base.script('const globe=createGlobe(document.querySelector(".guest-globe canvas"));globe.look(27,109);new IntersectionObserver(([e])=>globe.setActive(e.isIntersecting)).observe(document.querySelector(".guest-globe canvas"));')
    out.mkdir(parents=True, exist_ok=True)
    for scene in ['Interests', 'Contact']:
        for mode, width, height in [('desktop',1440,900),('mobile',390,844)]:
            name = scene + '-' + mode
            target = out / (name + '.html')
            if target.exists():
                raise FileExistsError('Keep reviewed snapshots, choose a new version')
            show = '.interests-screen' if scene == 'Interests' else '.closing'
            display = 'grid' if mode == 'desktop' or scene == 'Interests' else 'flex'
            rules = ':root{--screen-available:100svh!important} .cover,.masthead,.skip-link,body>noscript{display:none!important} #content>*{display:none!important} #content>'+show+'{display:'+display+'!important}'
            parent = ROOT / 'prototypes' / args.parent / (name + '.html')
            lineage = f'<meta name="canvas-parent" content="{args.parent}/{name}.html">' if parent.is_file() else ''
            meta = f'<meta name="canvas-width" content="{width}"><meta name="canvas-height" content="{height}">{lineage}<meta name="canvas-description" content="真实源码的组合排版，分组与自设切换、恒星系、地球均可交互。">'
            output = page.replace('<head>', '<head>' + meta, 1)
            output = re.sub(r'<title>.*?</title>', '<title>' + args.version + ' · ' + name + '</title>', output, count=1)
            output = output.replace('</head>', '<style>' + rules + '</style></head>')
            output = output.replace('</body>', runtime + '</body>')
            if len(output.encode()) > 8 * 1024 * 1024:
                raise ValueError('Frame exceeds 8 MiB')
            target.write_text(output, encoding='utf8')
            print(name, len(output.encode()) // 1024, 'KiB')


if __name__ == '__main__':
    main()
