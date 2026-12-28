from pathlib import Path
lab=Path(__file__).parent
source=(lab.parent/'index-extended'/'pixel-opening.html').read_text(encoding='utf8')
start=source.index('function passage(')
end=source.index('\n}',source.index('return {paintAt,settle}',start))+2
for style in ('signal','blend'):
    fx=(lab/'azure-fx.js').read_text(encoding='utf8').replace('__STYLE__',style)
    (lab/f'azure-{style}-opening.html').write_text(source[:start]+fx+source[end:],encoding='utf8')
    page=(lab/'glitch.html').read_text(encoding='utf8').replace('glitch-opening.html?v=1',f'azure-{style}-opening.html?v={6 if style=="signal" else 5}')
    if style=='blend':
        page=page.replace('src="lab.js"','src="azure.js?v=5"').replace('</head>','<link rel="stylesheet" href="azure.css?v=5"></head>')
    (lab/f'azure-{style}.html').write_text(page,encoding='utf8')
