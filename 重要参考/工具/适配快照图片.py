from pathlib import Path
import re,json,shutil
base=Path("D:/桌面/CodeHome/重要参考")
p=base/"网站原版/安比桌面网站/线上快照"
html=(p/"index.html").read_text(encoding="utf-8")
# These URLs are public content injected into the actual published HTML.
urls=sorted(u for u in set(re.findall(r'https://[^"\\\s<>]+\.webp',html.replace('\\"','"'))) if '.public.blob.vercel-storage.com/' in u)
assert urls and all(".public.blob.vercel-storage.com/" in u for u in urls),urls[:2]
(p/"快照配置.json").write_text(json.dumps({"origin":"https://anyb.ougonkyou.art","imageUrls":urls},ensure_ascii=False,indent=2),encoding="utf-8")
for d in [*list((base/"原站组件").iterdir()),*list((base/"现有复刻").iterdir()),*list((base/"网站原版").iterdir())]:
 if d.is_dir() and (d/"预览服务.cjs").exists():shutil.copy2(base/"工具/静态服务.cjs",d/"预览服务.cjs")
print("Allowlisted",len(urls),"published artwork image URLs; optimizer requests cached without modifying original client JS.")

