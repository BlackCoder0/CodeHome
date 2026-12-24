"""Freeze this checkout's working components as self-contained HTML Canvas frames.

Prototype-only message bridges check window identity because Canvas uses opaque
sandbox origins. Production HTML/JS and Canvas's sandbox are never changed.
"""
import argparse
import base64
import html
import json
import io
import mimetypes
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'design-samples/decision-sample'


def read(path):
    return path.read_text(encoding='utf-8')


def data_url(path):
    mime = mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    payload = path.read_bytes()
    if path.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'}:
        from PIL import Image
        image = Image.open(io.BytesIO(payload))
        # Inline review assets stay compact as version history accumulates.
        image.thumbnail((640, 480))
        buffer = io.BytesIO()
        image.save(buffer, 'WEBP', quality=48)
        payload = buffer.getvalue()
        mime = 'image/webp'
    return 'data:' + mime + ';base64,' + base64.b64encode(payload).decode()


def asset(value, parent):
    if value.startswith(('data:', 'http:', 'https:', '#')):
        return value
    path = (parent / unquote(urlsplit(value).path)).resolve()
    if not path.is_file() and path.suffix in {'.ttf', '.woff', '.woff2'}:
        path = ROOT / 'public/fonts' / path.name
    if not path.is_relative_to(ROOT) or not path.is_file():
        raise ValueError(f'Missing local asset: {value} in {parent}')
    return data_url(path)


def css(path):
    return re.sub(r'url\([\'"]?([^\)\'\"]+)[\'"]?\)',
                  lambda m: 'url("' + asset(m[1], path.parent) + '")', read(path))


def script(source):
    return '<script>' + source.replace('</script', '<\\/script') + '</script>'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--version', required=True, help='New immutable group, e.g. 01-baseline')
    parser.add_argument('--parent', default='', help='Previous group, e.g. 01-baseline')
    parser.add_argument('--desktop-only', action='store_true', help='Review only the computer room')
    parser.add_argument('--reading-only', action='store_true', help='Review the shelf and reader at desktop and mobile sizes')
    args = parser.parse_args()
    if not re.fullmatch(r'[A-Za-z0-9_-]+', args.version + (args.parent or '')):
        raise ValueError('Group names must contain letters, numbers, - or _')
    out = ROOT / 'prototypes' / args.version
    if out.exists() and any(out.iterdir()):
        raise FileExistsError('Keep reviewed versions; choose a fresh --version')
    commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
    dirty = bool(subprocess.check_output(['git', 'status', '--porcelain', '--', 'design-samples'], cwd=ROOT))
    content = read(ROOT / 'design-samples/pixel-assets/content.js')
    articles = json.loads(content[content.index('{'):content.rindex('}') + 1])['articles']
    assets = {}
    documents = {}
    # These are read into the prototype, never requested from the network.
    for entry in articles:
        path = ROOT / 'public' / entry['htmlPath'].removeprefix('./')
        documents['https://canvas.invalid/public/' + entry['htmlPath'].removeprefix('./')] = read(path)
        thumbnail = entry.get('thumbnail')
        if thumbnail and thumbnail != 'undefined':
            path = ROOT / 'public' / thumbnail.removeprefix('./')
            assets['https://canvas.invalid/public/' + thumbnail.removeprefix('./')] = data_url(path)
    for value in re.findall(r"image: '(/assets/[^']+)'", read(SOURCE / 'sample.js')):
        assets['https://canvas.invalid/public' + value] = data_url(ROOT / 'public' / value.lstrip('/'))
    for document in documents.values():
        for value in re.findall(r'<img[^>]+src=[\'"]([^\'\"]+)', document):
            path = ROOT / 'public' / unquote(value).removeprefix('./').lstrip('/')
            if path.is_file():
                assets['https://canvas.invalid/public/' + unquote(value).removeprefix('./').lstrip('/')] = data_url(path)
    boot = 'window.__canvasAssets=' + json.dumps(assets, ensure_ascii=False) + ';\n'
    boot += 'const canvasDocuments=' + json.dumps(documents, ensure_ascii=False) + ';\n'
    boot += '''window.fetch=async input=>{
      const body=canvasDocuments[String(input)];
      if(body===undefined) throw new Error('This review snapshot has no network access');
      return new Response(body,{status:200,headers:{'Content-Type':'text/html'}});
    };'''
    lamp = read(SOURCE / 'lamp-study/room.js')
    lamp = lamp.replace('new URLSearchParams(location.search).get("lampOnly")==="1"', 'true')
    lamp = lamp.replace('vt.origin===location.origin&&', '').replace('vt.origin!==location.origin||', '')
    lamp = lamp.replace(',location.origin)', ',"*")')
    lamp_html = '<!doctype html><html><head><meta charset="utf-8"><style>' + css(SOURCE / 'lamp-study/study.css') + '</style></head>'
    lamp_html += '<body data-embed="true" data-lamp-only="true"><div id="root"></div>'
    lamp_html += script(content + ';window.pixelContent=pixelContent;') + script(lamp) + '</body></html>'
    page = read(SOURCE / 'index.html')
    page = re.sub(r'<link rel="stylesheet" href="([^\"]+)">', lambda m: '<style>' + css(SOURCE / urlsplit(m[1]).path) + '</style>', page)
    page = re.sub(r'<script\b[^>]*>.*?</script>', '', page, flags=re.S)
    page = re.sub(r'(<img\b[^>]*src=")([^\"]+)(")', lambda m: m[1] + asset(m[2], SOURCE) + m[3], page)
    page = re.sub(r'(<iframe\b[^>]*id="lamp-study-frame"[^>]*?) src="[^\"]+"', lambda m: m[1] + ' srcdoc="' + html.escape(lamp_html, quote=True) + '"', page)
    page = page.replace('<body data-project-view="wide">', '<body data-project-view="wide" data-embedded="true">')
    app = read(SOURCE / 'sample.js')
    app = app.replace("new URL('../../public/', location.href)", "new URL('https://canvas.invalid/public/')")
    app = app.replace("image.src = '../../public' + file.image;", "image.src = window.__canvasAssets['https://canvas.invalid/public' + file.image];")
    app = app.replace('element.src = image.href;', 'element.src = window.__canvasAssets[image.href] || image.href;')
    app = app.replace("bookCover.src = new URL(thumbnail, new URL('https://canvas.invalid/public/')).href;", "bookCover.src = window.__canvasAssets[new URL(thumbnail, 'https://canvas.invalid/public/').href];")
    app = app.replace("new URL(thumbnail, new URL('https://canvas.invalid/public/')).href", "window.__canvasAssets[new URL(thumbnail, 'https://canvas.invalid/public/').href]")
    app = app.replace("if (location.hash !== routeHash) history.replaceState(null, '', routeHash);", '')
    app = re.sub(r'  if \(window.parent !== window\) \{.*?\n  \}', '', app, count=1, flags=re.S)
    app = app.replace("  history.replaceState(null, '', '#article-zone');", '')
    app = re.sub(r"  if \(window.parent !== window\) window.parent.postMessage\(\{ type: 'coderains-reader-close' \}, location.origin\);", '', app)
    app = app.replace('event.origin!==location.origin||', '').replace(',location.origin)', ',"*")')
    cord = read(SOURCE / 'pull-cord.js').replace('event.origin !== location.origin || ', '').replace(', location.origin)', ', "*")')
    runtime = (script(boot) + script(content) + script(read(ROOT / 'design-samples/shared-motion.js'))
               + script(read(SOURCE / 'scene-layout.js')) + script(read(SOURCE / 'wall-notes.js')) + script(app) + script(cord))
    frames = [('Desktop', 1440, 960, '.article-zone{display:none!important}', ''),
              ('Reading-desktop', 1440, 1000, '.project-zone{display:none!important}', 'GE'),
              ('Reading-mobile', 390, 844, '.project-zone{display:none!important}', 'GE')]
    if args.desktop_only:
        frames = frames[:1]
    if args.reading_only:
        frames = [('Library-desktop', 1440, 1000, '.project-zone{display:none!important}', ''),
                  ('Library-mobile', 390, 844, '.project-zone{display:none!important}', '')] + frames[1:]
    out.mkdir(parents=True, exist_ok=True)
    for name, width, height, rules, selected in frames:
        title = args.version + ' · ' + name
        parent_group = args.parent
        parent_name = name.replace('Library-', 'Reading-')
        if parent_group and not (ROOT / 'prototypes' / parent_group / (parent_name + '.html')).is_file():
            parent_group = '01-baseline'
        parent = f'<meta name="canvas-parent" content="{parent_group}/{parent_name}.html">' if parent_group else ''
        metadata = f'<meta name="canvas-width" content="{width}"><meta name="canvas-height" content="{height}">{parent}'
        label = '工作副本 · 基于 ' if dirty else '源码基线 '
        metadata += '<meta name="canvas-description" content="' + label + commit[:7] + '；双击进入交互，Esc 返回画布。">'
        output = page.replace('<head>', '<head>' + metadata, 1)
        output = re.sub(r'<title>.*?</title>', '<title>' + title + '</title>', output, count=1)
        output = output.replace('</head>', '<style>' + rules + '</style></head>')
        init = ''
        if selected:
            init = script("requestAnimationFrame(()=>document.querySelector('[data-article-id=\"" + selected + "\"]').click());")
        output = output.replace('</body>', runtime + init + '</body>')
        if len(output.encode()) > 8 * 1024 * 1024:
            raise ValueError('Frame exceeds HTML Canvas 8 MiB limit')
        (out / (name + '.html')).write_text(output, encoding='utf-8')
        print(name, round(len(output.encode()) / 1024), 'KiB')
    (out / 'source.json').write_text(json.dumps({'commit': commit, 'workingTreeChanges': dirty, 'source': 'design-samples/index-extended/index.html', 'parent': args.parent}, indent=2), encoding='utf-8')


if __name__ == '__main__':
    main()
