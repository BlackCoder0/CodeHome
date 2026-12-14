from pathlib import Path
import json,shutil,hashlib,html,re,zipfile
r=Path("D:/桌面/CodeHome");base=r/"重要参考"
def write(p,t):
 p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t,encoding="utf-8")
def clone_preview_server(d,port,sub):
 shutil.copy2(base/"工具/静态服务.cjs",d/"预览服务.cjs")
 write(d/"启动预览.cmd",f'@echo off\nchcp 65001 >nul\ncd /d "%~dp0"\nnode "预览服务.cjs" "{sub}" {port} "index.html"\nif errorlevel 1 pause\n')
living=base/"现有复刻/动态字符渲染";upstream=living/"上游源码";preview=living/"原版预览"
if (upstream/".git").exists() and not (upstream/".下载未完成记录").exists():
 (upstream/".git").rename(upstream/".下载未完成记录")
for name in ["index.html","LICENSE","README.md","README.zh-CN.md","package.json","server.mjs"]:
 shutil.copy2(upstream/name,preview/name) if preview.exists() else None
preview.mkdir(exist_ok=True)
for name in ["index.html","LICENSE","README.md","README.zh-CN.md","package.json","server.mjs"]:
 shutil.copy2(upstream/name,preview/name)
for name in ["src","examples"]:
 shutil.copytree(upstream/name,preview/name,dirs_exist_ok=True)
# Preserve the upstream import map and scripts: supply only the same Three.js revision at its expected local URL.
three=preview/"node_modules/three/build";three.mkdir(parents=True,exist_ok=True)
shutil.copy2(living/"本地实验/vendor/three/three.module.min.js",three/"three.module.js")
shutil.copy2(living/"本地实验/vendor/three/LICENSE",three.parent/"LICENSE")
(preview/"input").mkdir(exist_ok=True)
clone_preview_server(living,4364,"原版预览")
clone_preview_server(living/"本地实验",4366,".")
boat=base/"现有复刻/武士刀斩切开屏/二维小船开屏";clone_preview_server(boat,4365,".")
# Historical instructions are kept, but the new local address is explicit.
for md in boat.rglob("*.md"):
 if "source" in md.relative_to(boat).parts:continue
 t=md.read_text(encoding="utf-8").replace("http://127.0.0.1:4176/","http://127.0.0.1:4365/")
 write(md,t)
write(living/"说明.md","""# Living ASCII 动态字符渲染

上游：https://github.com/yusen-dev/living-ascii  
固定提交：510bd644e88d37a40a0143e8c926ad989f60da32（与本地既有实验来源一致）。上游源码由 GitHub 提交归档获取，校验信息见 上游来源.json。

- 上游源码：原文件快照，保留 README、中文 README、MIT、src、server.mjs 和导出脚本。
- 原版预览：原版 index.html、src 和样例逐字节复制；只补齐其 import map 预期的 Three.js 0.169.0 本地文件。双击本目录 启动预览.cmd，访问 http://127.0.0.1:4364/ 。
- 本地实验：原有 CODEX升级2/living-ascii-lab 的完整副本，用于对照草地、水面和图片。它有自定义中文控制界面及资源释放补丁，不称为原版界面。可双击其 启动预览.cmd，访问 http://127.0.0.1:4366/ 。

统一预览入口打开原版草地，M 切换 ascii/flow，Space 暂停。可通过 ?width=640 降低分辨率；不传参数保持上游默认值。必须用 HTTP 与支持 WebGL 2 的浏览器。

静态预览仅提供实时渲染，不提供 POST /frame、/encode。要导出 MP4，在 上游源码 目录按原 README 执行 npm install、npm start，使用原 server.mjs 与 ffmpeg-static；不要在静态入口加 export 参数后误认为导出已接好。

源码和依赖保留 MIT 许可。上游示例图、已有水面/遗址图片的来源见原文与 本地实验/ATTRIBUTION.md。使用限制、迁移入口与改动位置见 快速熟悉.md。
""")
write(boat/"说明.md","""# 二维小船开屏（墨浪版）

复制来源：CODEX升级2/boat-wake-ink。属于 JIEJOE 武士刀斩切开屏原理的本地衍生版本，放在「武士刀斩切开屏」下便于对照。

这里收录的是 Canvas 2D 的纸底排线、墨线卷浪、固定拖船版；没有用夜海 WebGL 版或 Living ASCII 字符海面版替代。index.html、业务 JS、CSS、图片和原测试均按现有版本复制。

双击 启动预览.cmd，访问 http://127.0.0.1:4365/ 。无需 npm、模型加载或外部 CDN。可暂停/继续、跳过、重新启航；支持减少动态效果。

关键源码、改动位置、素材和边界见 快速熟悉.md、实现说明.md、素材来源.md。
""")
items=json.loads((base/"参考清单.json").read_text(encoding="utf-8"))
new=[
 {"category":"现有复刻","name":"动态字符渲染","path":"现有复刻/动态字符渲染","root":"现有复刻/动态字符渲染/原版预览","port":4364,"entry":"index.html","source":"https://github.com/yusen-dev/living-ascii","status":"固定提交原源码与原版草地预览；保留既有对照实验"},
 {"category":"现有复刻","name":"二维小船开屏","path":"现有复刻/武士刀斩切开屏/二维小船开屏","root":"现有复刻/武士刀斩切开屏/二维小船开屏","port":4365,"entry":"index.html","source":"CODEX升级2/boat-wake-ink","status":"Canvas 2D 纸底墨浪、固定拖船；武士刀原理衍生"}]
for item in new:
 if not any(x["path"]==item["path"] for x in items):
  if item["name"]=="二维小船开屏":
   at=next(i for i,x in enumerate(items) if x["name"]=="武士刀斩切开屏")+1;items.insert(at,item)
  else:items.append(item)
write(base/"参考清单.json",json.dumps(items,ensure_ascii=False,indent=2))
details={
"新锐个人网站":(
"原仓库的个人索引、人生时间线、书架、厨房、经历、天气和访客地球；重点参考信息怎样自然展开。不是自己的内容模板成品。",
"上游原仓库快照，源码未改。作者的个人文字和像素素材不应冒用。",
[("源码/README.md","原作者的功能、运行与许可说明"),("源码/data.js","个人资料、Now、书籍/菜谱、人生章节与习惯等内容"),("源码/index.html","页面骨架、导航、About 静态内容与资源引入"),("源码/script.js","页面交互和内容呈现"),("源码/styles.css","黑白、点阵纹理和响应式样式"),("源码/weather.js、globe.js、globe-land.js","天气与访客地球")],
"先看首页与时间线，再进入 Reading、Kitchen、Chapters、Visitors。随后读 data.js → index.html → script.js，最后看 styles.css 与两项外部数据功能。",
"替换个人内容先从 data.js 开始，并同步修改 index.html 中的标题、About 和外链。版式改动集中在 styles.css。若要保留原站作参照，先另复制一个实验目录。",
"天气、字体与访客 Worker 需要联网；Worker 后端不在仓库。时间、天气与计数会改变画面。代码 MIT，个人内容授权边界以原 README 为准。"),
"安比桌面网站":(
"原站 CRT 显示器、反射、开关、Windows 风格桌面与作品图库。重点参考把导航和作品放进一个可操作场景。",
"真实线上发布快照；尚未核实公开 GitHub 源码仓库，不能当成可维护的原始源码项目。",
[("说明.md","快照来源、核验范围和缺失部分"),("线上快照/index.html","原服务器注入的页面与公开作品数据"),("线上快照/_next/static/chunks/","原 Next.js 发布 JS/CSS，文件名不代表可读的业务模块"),("线上快照/assets/","显示器、场景、反射等原站同源素材"),("线上快照/快照配置.json","原页面公开图片 URL 白名单"),("预览服务.cjs、线上快照/图片缓存/","图片优化请求转发与本地缓存"),("下载清单.json","下载来源和哈希记录")],
"先打开显示器电源，再观察 Gallery、窗口与桌面；对照说明.md，明确哪些是发布文件、哪些是本地图片服务。不要先钻压缩 JS。",
"适合直接观察场景叙事与交互层级。若要重新开发，应另建项目；这个目录保留可运行原样，不在压缩包里当作正常工程直接重构。",
"没有原服务端、数据库或源码许可。未缓存作品仍需联网；快照可能受原资源有效期影响。未取得素材再发布授权。"),
"线稿转彩色开屏":(
"原站灰底白线逐步描画、叠入彩色原图、淡出结束的开屏，原组件加一个演示外壳。",
"LoadingCanvas.tsx 与原始出处逐字节一致。外壳只增加结束后的重播按钮与同一张底图。",
[("源码/App.tsx","挂载原组件、接收完成回调与重播"),("源码/LoadingCanvas.tsx","cover 裁图、灰度边缘、线段追踪、动画与结束回调"),("assets/bg_big2.webp","原站用于线稿与彩色显示的同一张原图"),("源码/style.css","用于预览的原站样式与 Tailwind 入口"),("build.cjs、package.json","重建预览.js/预览.css"),("原始出处/、来源校验.json","未改动来源和哈希")],
"先完整播放一遍；读 App.tsx 的 onFinish，再读 LoadingCanvas 的 initializeCanvas → processImage → traceLine → startSketchAnimation → startColorAnimation。",
"更换图像在组件 img.src，同时更换外壳底图路径。边缘阈值、每帧线段数量和停顿分别在 processImage 与 startSketchAnimation；先在新实验目录试参数。",
"原算法按视口采样，线条顺序带随机性；大画布处理较重。原组件不自动处理 resize，改窗口尺寸后刷新。原图的权利不等于代码依赖的许可。"),
"恒星系联系方式":(
"原站三条轨道上的七个社交/联系入口、悬停暂停和邮箱复制；附原友链作为 #contact 的目标。",
"PlanetSystem.tsx 原组件未改；新增黑色演示外壳和原站友链文字。",
[("源码/PlanetSystem.tsx","ringData、轨道结构、旋转时长、悬停与复制提示"),("源码/App.tsx","黑底容器和 #contact 的真实友链"),("源码/style.css","rotateRing 与原站/Tailwind 样式"),("assets/gitee.svg、bilibili.svg、lofter.svg","原站图标"),("原始出处/、来源校验.json","原组件与校验信息"),("build.cjs","重新生成预览文件")],
"先观察三层轨道；悬停一颗星，再点击邮箱确认复制。读 PlanetSystem 的 ringData → 渲染循环 → onClick，最后看 App 的布局外壳。",
"链接、分组和半径集中在 ringData。外部布局改 App 的容器；要改图标对应补 assets。更新源码后运行 npm run build，浏览器刷新。",
"原始轨道尺寸保留，小屏裁切没有重新设计。邮箱复制依赖安全上下文，localhost 可用；直接 file 打开不保证复制与资源路径正常。"),
"点阵交互":(
"用原站透明 Logo 图按像素生成白色粒子，指针靠近时排开、离开后回到原位。",
"从 Contact.tsx 提取原 Particle 类和手机/桌面采样算法；只隔离两端 refs，并统一 Pointer Events。",
[("源码/App.tsx","Particle、两种画布初始化与采样、输入事件、最小外壳"),("assets/logo/白画透明.png","原始点阵取样图片"),("原始出处/Contact.tsx","完整原站组件，供对照上下文"),("来源校验.json","原始文件哈希"),("源码/style.css、build.cjs","显示断点与构建入口")],
"先用鼠标扫过粒子并移开；然后读 Particle.update/draw → generateParticles → animate → move。桌面和触屏参数分别保留。",
"取样图片在 img.src；点距、透明度阈值和缩放在 generateParticles；排斥半径/力、摩擦与回弹在 Particle.update。不要把不可见画布和可见画布重新共享同一套 refs。",
"没有留言板或真实统计接口。桌面保留原 384px 侧栏所造成的画布宽度约束，但移除了栏内内容；图案的原始偏移和采样规则也保留。不是后续的海底废墟或 ASCII 方案。"),
"服装卡片库":(
"八套 OC 服设的原图、原标题与完整原文，使用原堆叠卡片、切换与文字渐显组件。",
"AnimatedTestimonials 与原站组件逐字节相同，服设数据直接由 About.tsx 提取，没有采用 ABOUT 重设计。",
[("源码/App.tsx","挂载服装卡片的黑底外壳"),("源码/服设数据.ts","8 套名称、副标题、说明和图片路径"),("源码/animated-testimonials.tsx","前后切换、卡片堆叠、文字与链接动画"),("assets/oc/","原站 8 套图片"),("原始出处/About.tsx、animated-testimonials.tsx","完整来源"),("build.cjs","重建静态预览")],
"先切换两次卡片并阅读说明；按 服设数据.ts → animated-testimonials.tsx → App.tsx 阅读。不要把编译后的预览.js 当作编辑源。",
"新增/调整服设优先改数据数组并补图片。卡片布局、裁图与动画在组件中；改动后 npm run build。",
"原图版权与代码依赖许可分别处理。原组件自身的手机裁图、随机旋转与排版行为保留，素材并非自动获得公开发布授权。"),
"武士刀斩切开屏":(
"JIEJOE 原开屏：武士刀进入并斩开两片遮罩，露出底层页面；旁边保留二维小船衍生子目录。",
"已有本地复刻的原文件副本，刀与遮罩实现未重写。二维小船是另一个版本，不能混称为原版。",
[("slash loading.html","SVG 刀、两片 CSS 遮罩与 loading.intro 时间轴"),("vendor/gsap.min.js","本地 GSAP 3.12.5"),("katana.svg","独立刀素材，当前入口内嵌 SVG"),("实现说明.md","切点计算、遮罩 polygon 与时序"),("二维小船开屏/快速熟悉.md","Canvas 2D 衍生版本入口"),("LICENSE、README.md","上游署名、许可和教程")],
"刷新看一轮；读 HTML 的 .mask_up/.mask_down → .katana → loading.intro → timeline.onUpdate。随后对比二维小船的几何与播放控制。",
"刀形在内嵌 SVG，速度与等待在 timeline，开口来自每帧 clipPath。实际网站内容要放在遮罩后方，并在完成时处理遮罩的事件阻挡。",
"这是固定动画演示，不是业务接口加载进度。原动画结束不等于主站完成加载；GSAP 使用条件与项目许可应分别保留。"),
"二维小船开屏":(
"纸色程序排线海面、深色墨线卷浪、固定拖船沿中心航线行驶，尾迹逐步打开真实底层 DOM。",
"逐文件复制 CODEX升级2/boat-wake-ink。Canvas 2D 版本，不使用夜海着色器或 Living ASCII 字符海面。",
[("index.html","destination、intro、ocean、boat 与播放按钮"),("wake.js","素材就绪、同一 GSAP 时间轴、暂停/跳过/重播、完成事件"),("wake-geometry.js","中心航线、35° 最低倾角、船首船尾与三角展开"),("ocean-renderer.js","Canvas 2D 海面与贝塞尔墨线卷浪"),("style.css、assets/water.png、assets/boat-tug-a.png","纸面风格、排线贴图和拖船"),("source/、tests/","离线素材/生成记录和既有自动检查")],
"先看自动开场，再暂停/继续、跳过、重新启航。按 index → wake.js → wake-geometry.js → ocean-renderer.js 阅读，最后看素材来源。",
"接入内容从 #destination 开始；航向/船体锚点在几何与 vessel 参数中；水色与线稿浪花在渲染器；生成贴图在 source/generate-water.py。保留 window.boatWake API 和 boat-wake-complete 事件。",
"运行时只需本地普通 JS、GSAP 和图片，不加载三维模型。完整 source 归档包含未采用素材，只作为历史；后续改动请另开副本。全屏单实例代码，减少动态效果时直接跳过。"),
"雨滴水波":(
"InternalBeyond 开场抽出的图片折射水波与蓝色雾面两种模式，自动落雨和按下拖动拨水。",
"已有本地雨景提取版。不是完整上游应用；完整应用另存于 _archive/before-rain-only。",
[("InternalBeyond.html","水面层次、两个 Canvas、模式切换按钮"),("rain-water.js","水波网格、步进、折射绘制、雨滴、指针和模式生命周期"),("rain-water.css","层叠、雾面、背景与响应式"),("bg-internal.jpg、bg-canvas.png","当前背景素材"),("实现说明.md","算法、参数与复用边界"),("LICENSES/、_archive/","代码/素材授权与完整应用归档")],
"先观察雨滴，按下拖动，再切换蓝色雾面。读 JS 的 poke/stepWater/renderWater → 指针处理 → gridFit/loop/setMode。",
"换背景先看 CSS/图片引用；雨滴节奏和波纹在 JS。嵌入局部容器时要一起改画布尺寸、输入坐标映射与层叠，不能只缩小一个 Canvas。",
"代码非商业授权，素材另有许可，换图不改变代码授权。模式切换会重建网格并清除原波纹。完整归档不用来替换当前最小入口。"),
"网页光照台灯":(
"真实 HTML 生成纹理后接受 Three.js 灯光，带可拖动吊灯、摆动、光照控制和原 MORS² 内容。",
"原本地光照源码与兼容层保留；本地预览仅增加直接挂载原 Canvas 的静态外壳。",
[("app/light/MorsLightCanvas.tsx","Three 场景、HTMLTexture、灯具、物理、指针和渲染循环"),("app/light/MorsPageSurface.tsx","真实 HTML 与控件内容"),("app/light/config.ts","文案、灯光初值和颜色预设"),("app/light/three-html-compatibility.ts","本地 HTMLTexture 上传兼容桥接"),("app/globals.css","原页面样式"),("预览入口.tsx、构建预览.cjs、本地预览/","最小挂载、打包入口与预编译结果")],
"先拉动吊灯，右键画布观察颜色变化，再看控制面板；按 PageSurface → config → Canvas → compatibility 阅读。",
"内容先改 PageSurface/config，灯具和物理改 Canvas。不要删除 HTML 源、InteractionManager、首帧 paint 检查或兼容层。已有静态预览修改后需重新打包。",
"需 WebGL 2。HTML 快照对复杂输入、内部滚动、光标等有兼容限制；不能理解成任意 DOM 都完美支持。源码模式需匹配锁文件/Node 版本，静态预览无需安装依赖。"),
"动态字符渲染":(
"把静态图重建为方向性细线，再把每个 5×7 单元变成匹配笔触角度与粗细的字形，随风和光照形成循环。",
"上游固定提交的完整快照与原版草地预览；本地实验明确分开，只作旧实验对照。",
[("上游源码/README.zh-CN.md","原作者中文介绍、URL 参数和导出步骤"),("上游源码/src/maps.js","从亮度和结构张量提取高度/方向图"),("上游源码/src/field.js","细线几何、风、摆动和光照 shader"),("上游源码/src/ascii.js、font5x7.js、post.js","方向字形、颜色求解和多阶段渲染"),("上游源码/src/main.js、server.mjs","URL/快捷键/实时预览与视频导出服务"),("原版预览/、本地实验/","未改版前端运行副本与既有中文对照实验")],
"先看默认草地，M 切换细线/字符，Space 暂停。读中文 README → maps → field → ascii/post → main。旧实验可另启动 4366 对照原图/线条/ASCII。",
"原版参数从 URL 调整：img、amp、wind、light、density、width/height、loop。新素材放原版预览/input，用 ?img=input/文件名.jpg；要改算法请另复制并保留固定上游源码。",
"细长方向纹理合适，建筑、脸和文字会被细线扭曲，不是保留轮廓的 ASCII 渲染器。静态 4364 不支持 MP4 导出；导出使用上游 server.mjs 与 ffmpeg。默认分辨率较高，性能不足可按原参数降低 width/density。")
}
for item in items:
 name=item["name"];concept,version,files,order,edit,limits=details[name]
 table="\n".join(f"| {a} | {b} |" for a,b in files)
 doc=f"""# {name} · 快速熟悉

## 先知道它是什么

{concept}

版本范围：{version}

来源：{item["source"]}

## 一分钟运行

在本目录双击「启动预览.cmd」，或在参考库根目录运行「启动全部预览.cmd」。打开 http://127.0.0.1:{item["port"]}/ 。使用 HTTP，保持服务窗口运行。

## 五分钟阅读顺序

{order}

## 文件地图

| 文件或目录 | 负责什么 |
| --- | --- |
{table}

## 从哪里改

{edit}

## 边界与验收

{limits}

先复现预览中已有行为，再改源码；不要直接修改预览.js 或压缩发布文件。原文件、授权和更长解释见本目录 [说明.md](说明.md) 及上游说明。
"""
 write(base/item["path"]/"快速熟悉.md",doc)
# A separate short note sits with the optional Chinese experiment.
write(living/"本地实验/快速熟悉.md","""# Living ASCII 本地实验 · 快速熟悉

这是已做过的中文素材实验完整副本，来源 CODEX升级2/living-ascii-lab；不是上游原界面。

双击本目录 启动预览.cmd，访问 http://127.0.0.1:4366/ 。它单独启动，不占用原版草地的 4364。

先看 README.md、ATTRIBUTION.md，再看 index.html → app.js → vendor/living-ascii/。app.js 管素材、显示模式、播放与资源释放；vendor 内保留上游算法并有 setter/dispose 小补丁。

草地、水面、遗址只是三个适配对照；此目录未接入 ABOUT。原图/线条/ASCII、暂停与图片选择保留。原算法仍可能破坏建筑轮廓；无需 npm，需 WebGL 2。
""")
rows="\n".join(f'| {x["category"]} | [{x["name"]}]({x["path"]}/快速熟悉.md) | http://127.0.0.1:{x["port"]}/ | {x["status"]} |' for x in items)
overview="""# 重要参考 · 总快速熟悉

## 先用两分钟建立边界

这是本地参考库，不是主站分支。11 项独立参考分为网站原版、原站组件、现有复刻。原主站和 CODEX升级/CODEX升级2 不作为本次修改目标；此前不满意的 ABOUT 重设计不在本库。

先保留参照，再到另一个子目录开发。不要在这些原始参考上把不同方案混成一个新 ABOUT。

## 先运行，再阅读

1. 双击根目录「启动全部预览.cmd」。
2. 打开 http://127.0.0.1:4350/ ，从索引选一个效果。
3. 看该目录「快速熟悉.md」的五分钟阅读顺序。
4. 长说明看「说明.md」「实现说明.md」和原作者 README；具体代码按文件地图找。
5. Living ASCII 的旧中文对照实验可单独启动其 本地实验/启动预览.cmd，端口 4366；统一入口默认打开未改界面的原版草地。

## 目录与版本一眼看清

| 类别 | 快速熟悉文档 | 地址 | 版本范围 |
| --- | --- | --- | --- |
"""+rows+"""

## 不要混淆的三组关系

- 武士刀斩切开屏是原教学例；其子目录 二维小船开屏 是 Canvas 2D 纸底排线与固定拖船衍生版。不是夜海 WebGL，也不是 Living ASCII 字符海面。
- Living ASCII 是图像方向场/细线/字符循环技术；原站点阵交互是透明图片采样与弹簧粒子排斥。它们用途与数据结构不同。
- 原站服装卡片库和恒星系是已存在组件的独立提取，不是前面重新设计的 ABOUT；原站线稿开屏也与武士刀/小船遮罩方案不同。

## 按目的找参考

| 想解决的问题 | 先看哪项 |
| --- | --- |
| 个人网站怎样组织内容、逐层展开 | 新锐个人网站 |
| 同一场景怎样容纳作品与互动入口 | 安比桌面网站 |
| 图片如何从线稿变成彩色 | 线稿转彩色开屏 |
| 联系方式如何空间化 | 恒星系联系方式 |
| 原图轮廓怎样变成会回弹的粒子 | 点阵交互 |
| OC 图片和长说明怎样切换 | 服装卡片库 |
| 双遮罩与移动物体怎样打开页面 | 武士刀斩切开屏 → 二维小船开屏 |
| 雨滴、雾面与折射水波 | 雨滴水波 |
| 灯光怎样照亮真实 HTML | 网页光照台灯 |
| 草、水纹、笔触怎样成为循环字符纹理 | 动态字符渲染 |

## 必须知道的版本限制

新锐网站保留原仓库。安比网站还没有可核实的公开仓库，仅保存真实发布快照；它的后端与源工程不在这里，图片首次加载可能联网。

Living ASCII 固定于提交 510bd644e88d37a40a0143e8c926ad989f60da32。上游源码保留原文件；原版预览只补齐本地 Three.js。视频导出需原 Node 服务和 ffmpeg，静态预览不支持导出接口。

四个原站组件附原始出处与哈希；点阵有必要的状态隔离，其余三个完整组件按原文件复制。已有复刻的本地兼容层和范围详见各项说明。

代码许可、依赖许可与图像/个人内容权利分开看。InternalBeyond 非商业限制仍适用。

## 维护者或另一个 AI 从哪里开始

- 参考清单.json：11 项目录、端口、入口与来源的索引。
- 启动全部预览.cjs：读取清单，为每项启动独立本地服务。
- 工具/静态服务.cjs：静态资源 MIME 与安比图片白名单/缓存适配。
- 校验结果.json、浏览校验说明.md：上一轮已有参考的检查范围。
- 本次补充校验.json：新增两项复制来源、原版预览与新增文档的校验。
- 工具/校验参考库.py：现有全库 HTTP、源文件和素材一致性检查。
- 原站组件的 源码/ 与各项源文件才是编辑入口；预览.js/预览.css 是构建结果。
- 工具中的首次整理脚本会覆盖目标目录，不要为了更新索引而重跑它们；直接维护清单、文档和对应入口。

总入口说明另见 [说明.md](说明.md)。本文件负责快速定位，各项快速熟悉文档负责局部上手。
"""
write(base/"总快速熟悉.md",overview)
p=base/"说明.md";t=p.read_text(encoding="utf-8")
t=t.replace("## 目录","## 快速熟悉\n\n先读 [总快速熟悉.md](总快速熟悉.md)，每一项另有「快速熟悉.md」，覆盖入口、阅读顺序、关键文件、改动位置和版本边界。本库当前共 11 项。\n\n## 目录",1)
start=t.index("| 类别 | 项目 |");end=t.index("## 如何理解原版")
t=t[:start]+"| 类别 | 项目快速熟悉 | 本地地址 | 版本范围 |\n| --- | --- | --- | --- |\n"+rows+"\n\n"+t[end:]
t+="\n## 新增参考\n\nLiving ASCII 上游固定源码与原版草地预览放在「现有复刻/动态字符渲染」。原版前端只补本地 Three.js；旧中文实验单独保存。\n\n二维 Canvas 纸底墨浪固定拖船版放在「现有复刻/武士刀斩切开屏/二维小船开屏」，保留与武士刀原理的关系。\n"
write(p,t)
p=base/"index.html";t=p.read_text(encoding="utf-8")
table="\n".join(f'<tr><td>{html.escape(x["category"])}</td><td><a href="http://127.0.0.1:{x["port"]}/" target="_blank" rel="noopener">{html.escape(x["name"])} ↗</a></td><td>{html.escape(x["status"])}</td><td><a href="{x["path"]}/快速熟悉.md">快速熟悉</a> · <a href="{x["path"]}/说明.md">说明</a></td></tr>' for x in items)
t=re.sub(r"<tbody>[\s\S]*?</tbody>","<tbody>"+table+"</tbody>",t)
t=t.replace("<h1>重要参考</h1>","<h1>重要参考 · 11 项</h1><p><a href=\"总快速熟悉.md\">总快速熟悉</a> · <a href=\"说明.md\">完整说明</a></p>")
write(p,t)
print("Added 2 items; wrote 11 item guides, optional lab guide, total guide, catalog and launcher entries.")

