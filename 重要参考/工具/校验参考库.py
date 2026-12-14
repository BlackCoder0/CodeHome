from pathlib import Path
import json,hashlib,re,urllib.request,urllib.parse,concurrent.futures
base=Path("D:/桌面/CodeHome/重要参考");root=base.parent
items=json.loads((base/"参考清单.json").read_text(encoding="utf-8"))
results=[]
for item in items:
 with urllib.request.urlopen("http://127.0.0.1:"+str(item["port"])+"/",timeout=15) as res:
  data=res.read();assert res.status==200 and b"<" in data
 results.append({"name":item["name"],"http":200,"bytes":len(data)})
for d in (base/"原站组件").iterdir():
 info=json.loads((d/"来源校验.json").read_text(encoding="utf-8"))
 source=root/info["source"]; saved=d/"原始出处"/source.name
 assert hashlib.sha256(source.read_bytes()).hexdigest()==info["sha256"]
 assert source.read_bytes()==saved.read_bytes()
 if d.name!="点阵交互":assert source.read_bytes()==(d/"源码"/source.name).read_bytes()
 for f in ["预览.js","预览.css"]:
  assert (d/f).stat().st_size>100
contact=(root/"src/components/sections/Contact.tsx").read_text(encoding="utf-8")
particle=contact[contact.index("class Particle {"):contact.index("const Contact:")]
assert particle in (base/"原站组件/点阵交互/源码/App.tsx").read_text(encoding="utf-8")
about=(root/"src/components/sections/About.tsx").read_text(encoding="utf-8")
data=re.search(r'const testimonials = \[[\s\S]*?\n\];',about).group(0)
assert data.replace("const testimonials","export const testimonials")==(base/"原站组件/服装卡片库/源码/服设数据.ts").read_text(encoding="utf-8")
for old,new in [("019-slash-loading","武士刀斩切开屏"),("InternalBeyond","雨滴水波"),("HTML-Light-Demo","网页光照台灯")]:
 source=root/"CODEX升级2"/old;dest=base/"现有复刻"/new;count=0
 for p in dest.rglob("*"):
  if not p.is_file() or p.suffix.lower() not in [".tsx",".ts",".js",".css",".svg",".png",".jpg",".webp"]:continue
  original=source/p.relative_to(dest)
  if original.is_file():
   assert p.read_bytes()==original.read_bytes(),str(p);count+=1
 results.append({"source":old,"matching_original_code_and_assets":count})
for d in (base/"原站组件").iterdir():
 for p in (d/"源码").iterdir():
  if p.is_file():assert not p.read_bytes().startswith(b"\xef\xbb\xbf"),str(p)
# Actual local server boundary and original image optimizer forwarding.
url="http://127.0.0.1:4352/_next/image?url=https%3A%2F%2Fexample.com%2Fx.webp&w=256&q=75"
try:urllib.request.urlopen(url,timeout=10);raise AssertionError("unknown image should be forbidden")
except urllib.error.HTTPError as e:assert e.code==403
(base/"校验结果.json").write_text(json.dumps({"passed":True,"checks":results,"scope":"HTTP启动、原始副本与原算法/服设原文一致性、复制项目源码与素材校验、UTF-8无BOM、快照图片白名单"},ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps(results,ensure_ascii=False,indent=2))

