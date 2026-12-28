from pathlib import Path
lab = Path(__file__).resolve().parent

def read(path):
    return (lab/path).read_text(encoding="utf8")

src = read("../index-extended/pixel-opening.html")
start = src.index("function passage(")
end = src.index("\n}",src.index("return {paintAt,settle}",start))+2
fx = read("rain-cut.js").replace(" const draw=cut",read("rain-cut-tide.js")+"\n const draw=cut")
opening = src[:start] + read("rain-cut-rail.js") + "\n" + fx + src[end:]
opening=opening.replace("const query = new URLSearchParams(location.search);", """const query = new URLSearchParams(location.search);
if(new URLSearchParams(parent.location.search).has('quick')) query.set('start','color');""")
(lab/"rain-cut-opening.html").write_text(opening,encoding="utf8")

for cut,base in (("city","play"),("rail","play"),("tide","play"),("ascii","ascii"),("drizzle","ascii"),("moon","ascii"),("ink","ascii-ink")):
    page = read(base+".html")
    original = "../index-extended/pixel-opening.html?v=stage-v4-1"
    assert original in page
    page = page.replace(original,"rain-cut-opening.html?cut="+cut)
    page = page.replace("</head>","<style>html:not(.pixel-intro) #pixel-opening-frame{display:block;visibility:hidden;pointer-events:none}</style></head>",1)
    if cut in ("city","tide","rail"):
        page=page.replace("<head>", """<head><script>if(!location.search.includes("art=rain")){const u=new URL(location);u.searchParams.set("art","rain");history.replaceState(null,"",u)}</script>""",1)
    (lab/f"rain-cut-{cut}.html").write_text(page,encoding="utf8")

