from pathlib import Path
import re, json, shutil, hashlib
from PIL import Image

root = Path(__file__).resolve().parents[1]
home = root.parents[1]
light = root.parent / 'HTML-Light-Demo'
for folder in ['assets/oc', 'vendor/three', 'vendor/html', 'ascii/shaders', 'qa', 'tests']:
    (root / folder).mkdir(parents=True, exist_ok=True)

source = (home / 'src/components/sections/About.tsx').read_text(encoding='utf-8')
pattern = r'quote:\s*("(?:[^"\\]|\\.)*")\s*,\s*name:\s*("(?:[^"\\]|\\.)*")\s*,\s*designation:\s*("(?:[^"\\]|\\.)*")\s*,\s*src:\s*("(?:[^"\\]|\\.)*")'
outfits = []
for i, match in enumerate(re.finditer(pattern, source), 1):
    quote, name, designation, src = [json.loads(v) for v in match.groups()]
    outfits.append(dict(quote=quote, name=name, designation=designation, src=f'./assets/oc/oc{i}.webp', original=f'/original-oc/oc{i}.png'))
    im = Image.open(home / 'public' / src).convert('RGB')
    im.thumbnail((1100, 1600), Image.Resampling.LANCZOS)
    im.save(root / f'assets/oc/oc{i}.webp', quality=91)
assert len(outfits) == 8
(root / 'outfits.json').write_text(json.dumps(outfits, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
copies = {
    light / 'node_modules/three/build/three.module.min.js': 'vendor/three/three.module.js',
    light / 'node_modules/three/build/three.core.min.js': 'vendor/three/three.core.min.js',
    light / 'node_modules/three/examples/jsm/interaction/InteractionManager.js': 'vendor/three/InteractionManager.js',
    light / 'node_modules/three/LICENSE': 'vendor/three/LICENSE',
    light / 'node_modules/three-html-render/dist/polyfill.mjs': 'vendor/html/polyfill.mjs',
    light / 'node_modules/three-html-render/LICENSE': 'vendor/html/LICENSE',
    light / 'LICENSE': 'vendor/LICENSE-HTML-Light-Demo',
}
ascii_root = root.parent / 'contact-particle-field/ascii'
for name in ['renderer.js', 'ruins.js', 'glyph-atlas.js', 'samples.js', 'LICENSE-Codrops', 'shaders/cell.frag.glsl', 'shaders/post.frag.glsl', 'shaders/quad.vert.glsl']:
    copies[ascii_root / name] = 'ascii/' + name
for source, dest in copies.items():
    shutil.copyfile(source, root / dest)
baseline = {str(p.relative_to(home)).replace('\\','/'): hashlib.sha256(p.read_bytes()).hexdigest() for p in [home/'src/components/sections/About.tsx', home/'src/components/PlanetSystem.tsx', light/'app/light/MorsLightCanvas.tsx', light/'app/light/three-html-compatibility.ts', root.parent/'boat-wake-ink/index.html', root.parent/'contact-particle-field/index.html']}
(root / 'qa/source-hashes.json').write_text(json.dumps(baseline, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print('Prepared 8 original outfits, local renderer dependencies, and source baselines.')
