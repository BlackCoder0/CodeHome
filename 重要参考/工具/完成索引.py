from pathlib import Path
import json,shutil,hashlib,subprocess
r=Path("D:/桌面/CodeHome");base=r/"重要参考"
def w(p,t):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t,encoding="utf-8")
lamp=base/"现有复刻/网页光照台灯"
preview=lamp/"本地预览";preview.mkdir(exist_ok=True)
shutil.copy2(lamp/"app/globals.css",preview/"预览.css")
for f in (lamp/"public").iterdir():
 if f.is_file():shutil.copy2(f,preview/f.name)
w(preview/"index.html",'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MORS² — Meta is observed by Rule to Step in Space</title><link rel="stylesheet" href="预览.css"></head><body><div id="root"></div><script src="预览.js"></script></body></html>')
shutil.copy2(base/"工具/静态服务.cjs",lamp/"预览服务.cjs")
w(lamp/"启动预览.cmd",'@echo off\ncd /d "%~dp0"\nnode "预览服务.cjs" "本地预览" 4363\nif errorlevel 1 pause\n')
items=[
{"category":"网站原版","name":"新锐个人网站","path":"网站原版/新锐个人网站","root":"网站原版/新锐个人网站/源码","port":4351,"entry":"index.html","source":"https://github.com/xinrui-z/xinrui-z.github.io","status":"上游原仓库，未改源码"},
{"category":"网站原版","name":"安比桌面网站","path":"网站原版/安比桌面网站","root":"网站原版/安比桌面网站/线上快照","port":4352,"entry":"index.html","source":"https://anyb.ougonkyou.art/","status":"原站发布快照；未找到公开源码仓库"},
{"category":"原站组件","name":"线稿转彩色开屏","path":"原站组件/线稿转彩色开屏","root":"原站组件/线稿转彩色开屏","port":4353,"entry":"index.html","source":"src/components/LoadingCanvas.tsx","status":"原组件与原图，增加重播外壳"},
{"category":"原站组件","name":"恒星系联系方式","path":"原站组件/恒星系联系方式","root":"原站组件/恒星系联系方式","port":4354,"entry":"index.html","source":"src/components/PlanetSystem.tsx","status":"原组件、7 个入口及原友链"},
{"category":"原站组件","name":"点阵交互","path":"原站组件/点阵交互","root":"原站组件/点阵交互","port":4355,"entry":"index.html","source":"src/components/sections/Contact.tsx","status":"原粒子算法与原图；隔离画布状态"},
{"category":"原站组件","name":"服装卡片库","path":"原站组件/服装卡片库","root":"原站组件/服装卡片库","port":4356,"entry":"index.html","source":"src/components/ui/animated-testimonials.tsx","status":"原组件、8 套原图及完整原文"},
{"category":"现有复刻","name":"武士刀斩切开屏","path":"现有复刻/武士刀斩切开屏","root":"现有复刻/武士刀斩切开屏","port":4361,"entry":"slash loading.html","source":"https://github.com/JIEJOE-WEB-Tutorial/019-slash-loading","status":"已有本地复刻完整副本"},
{"category":"现有复刻","name":"雨滴水波","path":"现有复刻/雨滴水波","root":"现有复刻/雨滴水波","port":4362,"entry":"InternalBeyond.html","source":"https://github.com/Sui-IB/InternalBeyond","status":"已有雨滴提取版；完整应用另见归档"},
{"category":"现有复刻","name":"网页光照台灯","path":"现有复刻/网页光照台灯","root":"现有复刻/网页光照台灯/本地预览","port":4363,"entry":"index.html","source":"https://github.com/jinruozai/HTML-Light-Demo","status":"原本地光照源码，增加静态预览外壳"}
]
w(base/"参考清单.json",json.dumps(items,ensure_ascii=False,indent=2))
for item in items:
 d=base/item["path"];sub="源码" if item["port"]==4351 else "线上快照" if item["port"]==4352 else "本地预览" if item["port"]==4363 else "."
 shutil.copy2(base/"工具/静态服务.cjs",d/"预览服务.cjs")
 w(d/"启动预览.cmd",f'@echo off\ncd /d "%~dp0"\nnode "预览服务.cjs" "{sub}" {item["port"]} "{item["entry"]}"\nif errorlevel 1 pause\n')
# Update generated local links and scripts only, not upstream source.
ports={4301:4351,4302:4352,4303:4353,4304:4354,4305:4355,4306:4356,4311:4361,4312:4362,4313:4363}
for d in [base/"原站组件",base/"现有复刻"]:
 for p in d.rglob("说明.md"):
  t=p.read_text(encoding="utf-8")
  for a,b in ports.items():t=t.replace(f":{a}/",f":{b}/")
  w(p,t)
 for p in d.rglob("整理说明.md"):
  t=p.read_text(encoding="utf-8")
  for a,b in ports.items():t=t.replace(f":{a}/",f":{b}/")
  w(p,t)
w(base/"启动全部预览.cjs",'''const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
const root=__dirname,items=JSON.parse(fs.readFileSync(path.join(root,'参考清单.json'),'utf8'));
const children=[];
for(const item of [{name:'参考库索引',root:'.',port:4350,entry:'index.html'},...items]){
 const child=spawn(process.execPath,[path.join(root,'工具/静态服务.cjs'),path.join(root,item.root),String(item.port),item.entry],{stdio:'inherit',windowsHide:true});
 children.push(child);child.on('error',e=>console.error(item.name+': '+e.message));
}
let stopping=false;function stop(){if(stopping)return;stopping=true;for(const c of children)c.kill();}
process.on('SIGINT',()=>{stop();process.exit(0);});process.on('SIGTERM',()=>{stop();process.exit(0);});process.on('exit',stop);
console.log('参考库索引：http://127.0.0.1:4350/ 。关闭本窗口停止这些预览。');
''')
w(base/"启动全部预览.cmd",'@echo off\ncd /d "%~dp0"\nnode "启动全部预览.cjs"\nif errorlevel 1 pause\n')
rows="\n".join(f'<tr><td>{x["category"]}</td><td><a href="http://127.0.0.1:{x["port"]}/" target="_blank" rel="noopener">{x["name"]} ↗</a></td><td>{x["status"]}</td><td><a href="{x["path"]}/说明.md">说明</a></td></tr>' for x in items)
w(base/"index.html",'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>重要参考 · 本地索引</title><style>body{max-width:1100px;padding:32px 20px;margin:auto;font:16px/1.7 system-ui,sans-serif;color:#242424;background:#faf9f5}h1{font-size:28px}table{border-collapse:collapse;width:100%;text-align:left}th,td{padding:14px 10px;border-bottom:1px solid #ccc}a{color:#154d81}p{color:#555}@media(max-width:650px){body{padding:16px 10px;font-size:13px}th,td{padding:10px 5px}}</style></head><body><h1>重要参考</h1><p>独立参考项目与原站组件。先双击「启动全部预览.cmd」，再打开各项预览。源文件、真实内容和启动范围见各目录说明。</p><table><thead><tr><th>类别</th><th>参考项</th><th>版本范围</th><th>文档</th></tr></thead><tbody>'''+rows+'''</tbody></table><p>第二个网站暂为原站发布快照，未核实到公开源码仓库；后端与远程作品资源的依赖见说明。这里没有收录此前 ABOUT 重设计。</p></body></html>''')
rev=subprocess.check_output(["git","-C",str(base/"网站原版/新锐个人网站/源码"),"rev-parse","HEAD"],text=True).strip()
w(base/"网站原版/新锐个人网站/说明.md",f"""# Xinrui Zhou 个人网站原版

原站：https://xinrui-z.github.io/  
公开仓库：https://github.com/xinrui-z/xinrui-z.github.io  
本次提交：{rev}

## 运行

双击本目录「启动预览.cmd」，访问 http://127.0.0.1:4351/ 。无需构建或安装依赖。

## 还原范围

「源码」是 git clone --depth 1 得到的上游原仓库。HTML、CSS、JS、数据、像素肖像、时间线、书架、厨房、章节、天气、访客地球均未重写或换成自己的内容。页面字形仍沿用原站 Google Fonts。

只在仓库外增加本地服务和启动器。原仓库仍保留 .git，可用 git diff 核对零源码改动。

天气接口、字体和原访客计数 Worker 需要联网；访客 Worker 不在上游仓库，无法声称是完整离线复制。时间、天气、实时计数和视口会影响画面，不能承诺跨时间逐像素相同。

## 授权与用途

保留原 LICENSE、README 与署名。上游 MIT 授权代码；个人文字、数据、像素头像和行走者不在该代码授权范围。本目录按用户要求保存原貌作本地研究，不应把作者内容当作自己的个人信息发布。
""")
w(base/"网站原版/安比桌面网站/说明.md","""# An_Yb 桌面网站发布快照

原站：https://anyb.ougonkyou.art/

## 来源状态

已检查原站 HTML、发布 JS 内可见的 GitHub 链接，并搜索域名与作者帐号相关的 GitHub 公开仓库。当前没有核实到此网站的公开源码仓库；GitHub API 的部分后续请求遇到限流。这里不能冒充开源仓库复刻。

「线上快照」保存原站实际发布的 HTML、Next.js 客户端 JS/CSS 与同源素材。没有画一个相似显示器，也没有重写桌面业务；页面外观和前端交互由原站发布代码产生。

## 运行

双击「启动预览.cmd」，访问 http://127.0.0.1:4352/ 。也可使用参考库统一启动器。

## 边界

- 原 HTML 内保留了服务器注入的当次公开作品数据，因此能用原前端启动桌面。
- 作品图像等 Vercel Blob 外链仍沿用原 URL，需要联网。远端数据改变、资源失效和服务端行为不属于此快照。
- 没有服务器源码、数据库、管理后台或源码许可，不能声称完整项目已经 100% 开源复刻。
- 下载清单.json 保存来源和 SHA-256；其中三条失败记录是扫描误匹配的模板字符串/片段，不是实际静态资源缺失。
- 此副本只作本地观察参考。未取得原素材的再发布授权。

若后续获得作者的准确公开仓库，应在新的目录保留原仓库并做差异核对，再替换本快照入口；不要凭外观另写一版后称其为原版。
""")
w(lamp/"说明.md","""# HTML-Light-Demo 网页光照台灯

来源：https://github.com/jinruozai/HTML-Light-Demo  
复制自本地 CODEX升级2/HTML-Light-Demo。

双击「启动预览.cmd」，访问 http://127.0.0.1:4363/ 。本地预览已预编译，无需 npm 安装。需要浏览器 WebGL 2。

app、public、许可与已有兼容层按原本地项目复制，未重写灯光、物理、HTMLTexture、颜色控件或 MORS² 内容。

为了让参考库开箱预览，新增预览入口.tsx，直接挂载同一个 MorsLightCanvas，并将原 globals.css 和依赖打包到「本地预览」。只跳过 Next/vinext 路由与服务器外壳，属于运行外壳适配，不是新的灯具实现。完整框架源码也保留；重新运行框架前需 npm ci，Node 22.13+；原 Vite 配置依赖 .openai/hosting.json，按原项目配置启动。

构建预览.cjs 当前优先从已有本地项目解析其原依赖版本。搬到新电脑后先安装本目录 package-lock.json 中的依赖，并把 upstream 解析目录指向本目录，再重新构建。已经生成的静态预览无需该路径。

详细技术限制、输入/滚动兼容性与许可见 实现说明.md、LICENSE。
""")
for name in ["武士刀斩切开屏","雨滴水波"]:
 d=base/"现有复刻"/name;w(d/"说明.md",(d/"整理说明.md").read_text(encoding="utf-8"))
table="\n".join(f'| {x["category"]} | [{x["name"]}]({x["path"]}/说明.md) | http://127.0.0.1:{x["port"]}/ | {x["status"]} |' for x in items)
w(base/"说明.md","""# 重要参考

本目录收集可独立查看的参考版本。旧主站、CODEX升级、CODEX升级2 的原文件均保留。未接入主站，没有纳入此前不满意的 ABOUT 重设计。

## 启动

双击「启动全部预览.cmd」，保持窗口运行，打开 http://127.0.0.1:4350/ 。也可以只双击某一项目中的「启动预览.cmd」。静态预览使用本机 Node，不需要全局安装依赖。

所有一级分类与项目目录以中文命名；上游源码内部文件名保留，方便原仓库对照。

## 目录

| 类别 | 项目 | 本地地址 | 版本范围 |
| --- | --- | --- | --- |
"""+table+"""
## 如何理解原版

第一个网站直接保留公开仓库，没有自行设计。第二个网站没有找到可核实的公开仓库，当前保存的是实际发布文件快照；服务器代码与远程作品资源不在快照中，尚不能称为完整原项目复刻。

四个原站模板从根目录 src、public 提取。原始出处目录保存原文件，来源校验.json 保存哈希。三个自包含组件逐字节复制；点阵从 Contact 中分离原算法，并隔离桌面与手机的状态。每项说明都列出增加的外壳和已知原有限制。

现有复刻收录武士刀开屏、InternalBeyond 雨滴水波提取版和 HTML-Light-Demo 本地版。InternalBeyond 的完整应用在归档子目录。台灯新增的是直接运行原光照组件的预编译外壳，原技术实现仍保留。

## 维护

参考清单.json 是预览目录与端口索引。工具目录放构建和校验脚本，node_modules 仅供重新编译使用，已生成预览不依赖它。不要运行整理参考库.py 来覆盖后续改动；它记录首次提取过程。

参考原作者内容、素材和许可证时，应分别查看每个项目的说明与上游许可。此整理库用于本地研究，不代表获得对所有原站个人内容的再发布授权。
""")
w(base/".gitignore","工具/node_modules/\n**/.next/\n**/.wrangler/\n")
print("Created 9-item catalog, static lamp preview and unified launchers.")

