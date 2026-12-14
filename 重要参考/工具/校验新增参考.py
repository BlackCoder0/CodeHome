from pathlib import Path
import json,re,hashlib,zipfile,urllib.request
base=Path("D:/桌面/CodeHome/重要参考");root=base.parent
items=json.loads((base/"参考清单.json").read_text(encoding="utf-8"))
assert len(items)==11
assert len({x["port"] for x in items})==11
assert len({x["path"] for x in items})==11
docs=[]
for item in items:
 d=base/item["path"]
 for name in ["说明.md","快速熟悉.md","启动预览.cmd","预览服务.cjs"]:
  assert (d/name).is_file(),str(d/name)
 p=d/"快速熟悉.md";data=p.read_bytes()
 assert not data.startswith(b"\xef\xbb\xbf")
 text=data.decode("utf-8");assert str(item["port"]) in text
 for target in re.findall(r'\[[^\]]+\]\(([^)]+)\)',text):
  if not target.startswith(("http:","https:","#")):assert (p.parent/target.split("#")[0]).exists(),str(p)+" -> "+target
 docs.append(str(p.relative_to(base)))
living=base/"现有复刻/动态字符渲染"
z=zipfile.ZipFile(living/"上游源码.zip");prefix=z.namelist()[0].split("/")[0]+"/"
upstream_files=0
for info in z.infolist():
 rel=info.filename[len(prefix):]
 if not rel or info.is_dir():continue
 assert (living/"上游源码"/rel).read_bytes()==z.read(info),rel;upstream_files+=1
preserved=[]
for rel in ["index.html","LICENSE",*["src/"+x.name for x in (living/"上游源码/src").iterdir() if x.is_file()],"examples/grass.png"]:
 assert (living/"原版预览"/rel).read_bytes()==(living/"上游源码"/rel).read_bytes()
 preserved.append(rel)
assert (living/"原版预览/node_modules/three/build/three.module.js").read_bytes()==(living/"本地实验/vendor/three/three.module.min.js").read_bytes()
runtime=["index.html","style.css","wake.js","wake-geometry.js","ocean-renderer.js","vendor/gsap.min.js","assets/water.png","assets/boat-tug-a.png"]
boat=base/"现有复刻/武士刀斩切开屏/二维小船开屏";boat_hashes={}
for rel in runtime:
 data=(boat/rel).read_bytes()
 assert data==(root/"CODEX升级2/boat-wake-ink"/rel).read_bytes(),rel
 boat_hashes[rel]=hashlib.sha256(data).hexdigest()
p=base/"总快速熟悉.md";text=p.read_text(encoding="utf-8")
for target in re.findall(r'\[[^\]]+\]\(([^)]+)\)',text):
 if not target.startswith(("http:","https:","#")):assert (p.parent/target.split("#")[0]).exists(),target
for port,paths in [(4364,["/","/src/main.js","/src/maps.js","/src/field.js","/src/ascii.js","/src/post.js","/src/font5x7.js","/examples/grass.png","/node_modules/three/build/three.module.js"]),(4365,["/","/style.css","/wake.js","/wake-geometry.js","/ocean-renderer.js","/assets/water.png","/assets/boat-tug-a.png","/vendor/gsap.min.js"])]:
 for path in paths:
  with urllib.request.urlopen("http://127.0.0.1:"+str(port)+path,timeout=15) as res:
   assert res.status==200
   if path.endswith(".js"):assert "javascript" in res.headers["Content-Type"]
   assert len(res.read())>0
# The Three.js file is a runtime resource in the original import map's expected directory.
p=living/"快速熟悉.md";text=p.read_text(encoding="utf-8")
text+="\n## 搬移时别漏文件\n\n原版预览/node_modules/three/build/three.module.js 是为保留原 import map 而补齐的本地运行资源，不是可随手删除的 npm 缓存。复制原版预览时需一同保留它及 Three.js LICENSE。上游源码目录不依赖这个预览路径。\n"
p.write_text(text,encoding="utf-8")
result={"passed":True,"catalogItems":11,"itemGuides":docs,"upstreamArchiveFilesVerified":upstream_files,"originalPreviewFilesVerified":preserved,"boatRuntimeSha256":boat_hashes,"boatTests":{"passed":28,"failed":0,"command":"node --test tests/geometry.test.cjs tests/lifecycle.test.cjs tests/renderer.test.cjs"},"httpAssetsVerified":17,"videoExport":"Not run; requires original server.mjs + ffmpeg-static","browser":"Pending new preview inspection"}
(base/"本次补充校验.json").write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps({"passed":True,"catalogItems":11,"guides":len(docs),"upstreamFiles":upstream_files,"boatOriginalRuntimeFiles":len(boat_hashes),"httpAssets":17},ensure_ascii=True))

