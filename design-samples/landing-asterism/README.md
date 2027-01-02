# 夜航观星台

独立评审副本。仓库根执行 node design-samples/preview.cjs 4511，打开 /design-samples/landing-asterism/index.html?view=continuous 。#stargaze 可直达画面。

使用 index-extended 的原站结构、描线开场及正文，保留 decision-sample 共享依赖。新增内容为星盘转场 shutter.js 和观星台 night.js、night.css。illustrate.py 使用 Pillow 和 NumPy 生成像素图层，字标使用 Windows 的 Baskerville 旧式字体栅格化。无需运行脚本即可预览。

移动指针瞄准，点击天空连星，拖动绘制，七颗星召来流星和鸟群。点击月亮切换天文钟。壁纸只保存画布。手机可逐点绘制并保留纵向滚动。暂停和减少动态效果模式保留静态互动。
