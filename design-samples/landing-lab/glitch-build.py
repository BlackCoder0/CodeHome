from pathlib import Path
lab = Path(__file__).parent
source = (lab.parent / 'index-extended' / 'pixel-opening.html').read_text(encoding='utf8')
start = source.index('function passage(')
# Preserve bindings between the transition and the drawing engine.
end = source.index('\n}',source.index('return {paintAt,settle}',start))+2
fx = (lab / 'glitch-fx.js').read_text(encoding='utf8')
(lab / 'glitch-opening.html').write_text(source[:start]+fx+source[end:],encoding='utf8')
play = (lab / 'play.html').read_text(encoding='utf8')
play = play.replace('../index-extended/pixel-opening.html?v=stage-v4-1','glitch-opening.html?v=1')
play = play.replace('</head>', '''<style>
html:not(.pixel-intro) #pixel-opening-frame{display:block;visibility:hidden;pointer-events:none}
</style></head>''')
(lab / 'glitch.html').write_text(play,encoding='utf8')