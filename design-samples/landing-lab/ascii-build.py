from pathlib import Path
lab=Path(__file__).parent
def read(name):
    return (lab/name).read_text(encoding="utf-8")
page=read("play.html").replace('<script defer src="lab.js"></script>',"<style>"+read("ascii.css")+"</style>")
page=page.replace("</body>","<script>"+read("ascii.js")+"</script></body>")
(lab/"ascii.html").write_text(page,encoding="utf-8")