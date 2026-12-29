from pathlib import Path
base=Path(__file__).resolve().parent
for key in ('ink','mist','rail','blue'):
    page=(base/f'studio-{key}.html').read_text(encoding='utf8')
    page=page[:page.index('</noscript>')+11]
    page=page.replace('<script defer src="lab.js"></script>','')
    page=page.replace('</head>','<link rel="stylesheet" href="wild.css"></head>')
    page+='<script defer src="wild.js"></script>\n</body></html>'
    (base/f'wild-{key}.html').write_text(page,encoding='utf8')
