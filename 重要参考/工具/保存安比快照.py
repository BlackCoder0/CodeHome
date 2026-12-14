from pathlib import Path
import re, json, subprocess, hashlib, concurrent.futures, urllib.parse
root=Path("D:/桌面/CodeHome/重要参考/网站原版/安比桌面网站")
dest=root/"线上快照"; origin="https://anyb.ougonkyou.art"
html=(dest/"index.html").read_text(encoding="utf-8")
queue=set(re.findall(r'(?:src|href)="(/[^"]+)"',html))
queue|=set(re.findall(r'(/_next/static/[^"\\\s]+?\.(?:js|css))',html))
queue|={"/icon.png","/apple-icon.png"}
seen=set(); records=[]; texts={"index.html":html}
def fetch(p):
 parsed=urllib.parse.urlsplit(p); pathname=urllib.parse.unquote(parsed.path)
 file=dest/pathname.lstrip("/")
 if ".." in Path(pathname).parts: return p,False,"unsafe"
 file.parent.mkdir(parents=True,exist_ok=True)
 if file.is_file():return p,True,file
 command=["curl.exe","-L","--retry","2","--connect-timeout","12","--max-time","40","--fail","--silent","--show-error","-o",str(file),origin+p]
 result=subprocess.run(command,capture_output=True)
 return p,result.returncode==0,file if result.returncode==0 else result.stderr.decode(errors="replace")
for level in range(6):
 batch=queue-seen
 if not batch:break
 seen|=batch;print("Level",level,"fetching",len(batch),flush=True)
 with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
  for p,ok,file in pool.map(fetch,sorted(batch)):
   if not ok:records.append({"url":origin+p,"error":str(file)});continue
   records.append({"url":origin+p,"path":str(file.relative_to(dest)),"sha256":hashlib.sha256(file.read_bytes()).hexdigest()})
   if file.suffix in [".js",".css",".html"]:
    txt=file.read_text(encoding="utf-8");texts[str(file.relative_to(dest))]=txt
    queue|=set(re.findall(r'(/(?:assets|_next/static)/[^"\'\\\s<>():,;]+?\.(?:png|webp|jpg|jpeg|svg|woff2?|mp3|wav|js|css))',txt))
    for x in re.findall(r'["\']((?:[^"\'/]+/)*[^"\'/]+\.(?:js|css|woff2?))["\']',txt):
     if len(x)<90 and not any(c in x for c in "{};, "):
      queue.add("/_next/"+x if x.startswith("static/") else urllib.parse.urljoin(p,x))
    for x in re.findall(r'url\(["\']?([^)"\']+)["\']?\)',txt):
     if not x.startswith(("data:","http:","https:")):
      queue.add(urllib.parse.urljoin(p,x))
(root/"下载清单.json").write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding="utf-8")
summary=[]
for path,txt in texts.items():
 if path.endswith(".js") and "2t0ix" in path:
  for needle in ["/api/","fetch(",".webp",".mp3",".wav","static/chunks/"]:
   summary += [path+" "+m.group(0) for m in list(re.finditer(r'.{0,100}'+re.escape(needle)+r'.{0,220}',txt))[:18]]
(root/"资源检查.txt").write_text("\n".join(summary),encoding="utf-8")
print("Downloaded",sum("path" in x for x in records),"files; failed",sum("error" in x for x in records),flush=True)

