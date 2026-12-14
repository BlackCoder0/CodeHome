from pathlib import Path
import shutil,json
base=Path("D:/桌面/CodeHome/重要参考")
for p in base.rglob("启动预览.cmd"):
 t=p.read_text(encoding="utf-8")
 if "chcp 65001" not in t:t=t.replace("@echo off\n","@echo off\nchcp 65001 >nul\n")
 p.write_text(t,encoding="utf-8")
p=base/"启动全部预览.cmd";t=p.read_text(encoding="utf-8").replace("@echo off\n","@echo off\nchcp 65001 >nul\n");p.write_text(t,encoding="utf-8")
for p in [base/"工具/静态服务.cjs",*base.glob("*/*/预览服务.cjs")]:
 t=p.read_text(encoding="utf-8").replace("'.json':'application/json',","'.json':'application/json','.md':'text/plain; charset=utf-8',")
 p.write_text(t,encoding="utf-8")
lamp=base/"现有复刻/网页光照台灯"
(lamp/".openai").mkdir(exist_ok=True)
shutil.copy2(base.parent/"CODEX升级2/HTML-Light-Demo/.openai/hosting.json",lamp/".openai/hosting.json")
p=lamp/"构建预览.cjs"
t=p.read_text(encoding="utf-8").replace('const upstream=path.resolve(__dirname,"../../../CODEX升级2/HTML-Light-Demo");','const upstream=fs.existsSync(path.join(__dirname,"node_modules/three-html-render"))?__dirname:path.resolve(__dirname,"../../../CODEX升级2/HTML-Light-Demo");')
p.write_text(t,encoding="utf-8")
p=lamp/"说明.md";t=p.read_text(encoding="utf-8")
t=t.replace("把 upstream 解析目录指向本目录，再重新构建","构建脚本会自动优先使用本目录已安装依赖，再重新构建")
t=t.replace("当前优先从已有本地项目解析其原依赖版本","优先使用本目录已安装依赖；本次首次构建复用已有本地项目的原依赖版本")
p.write_text(t,encoding="utf-8")
p=base/"网站原版/安比桌面网站/说明.md";t=p.read_text(encoding="utf-8")
t=t.replace("作品图像等 Vercel Blob 外链仍沿用原 URL，需要联网。","作品图像等 Vercel Blob 外链仍沿用原 URL。原前端向 /_next/image 发起优化图片请求，本地服务将这些请求转发给原站并保存到图片缓存目录；仅允许原 HTML 中列出的 91 个公开图片 URL。首次查看未缓存作品需要联网，已缓存的相同尺寸可本地读取。")
t+="\n## 实际核验\n\n已验证开关显示器后显示原桌面与 Gallery，首屏作品缩略图和壁纸成功加载。快照前端未改；本地图片接口适配在预览服务.cjs，配置在快照配置.json。没有伪造图库占位图。\n"
p.write_text(t,encoding="utf-8")
(base/"浏览校验说明.md").write_text("""# 浏览与来源校验

## 已执行

- 九个独立 HTTP 入口返回 200。
- 新锐网站上游工作区干净；原页面与天气显示，Reading 原路由可进入。
- 安比实际发布前端可启动原显示器/桌面/Gallery；首屏壁纸与缩略图成功加载，原前端保持未改。未找到公开源码仓库，快照不包含后端。
- 原站服装卡片由初始之服切换到旗袍，原图和完整说明随之切换。
- 原恒星系邮箱点击出现“已复制”。
- 原点阵在指针位置出现排斥，离开后回弹。
- 原线稿开屏播放到彩色原图，结束后显示外壳增加的重播按钮。
- InternalBeyond 模式由图片折射切换为蓝色雾面，选中状态改变。
- 台灯显示 HTML 光照场景；右键画布由 #FFB36B 切换到 #FFD9A3。原有 Canvas 投影控件不是普通 DOM 的点击坐标，检查时采用页面提示的实际画布交互。
- 武士刀入口成功加载，控制台无错误；未用逐帧截图做时序比对。
- 原始出处与主站当前源文件 SHA-256 一致；三个完整组件逐字节一致，点阵 Particle 类/服装原文一致；复制项目中存在的代码与素材对比一致。见校验结果.json。

## 边界

没有宣称不同时间、浏览器和视口下逐像素相同。天气、日期、动画随机数、远程作品资源与访客服务会变化。
没有重建未公开的服务器逻辑；安比目前是原站发布快照，不是已获得其源代码。
未检查所有手机与浏览器。保留原组件本身的尺寸、缩放、裁切及兼容限制；没有为统一设计而改写它们。
""",encoding="utf-8")
print("Updated Unicode launchers, snapshot explanation, portable lamp builder and validation notes.")

