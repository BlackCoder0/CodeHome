# 实景与 OC 叠合技术储备

本轮按用户要求暂停设计，作为技术储备保留。页面仍可预览，状态不代表已选定首页方案。整站基线继续使用 index-extended，后续按实际需求取用其中功能。

## 预览入口

项目根目录执行 `node design-samples/preview.cjs 4525`，即可用同一端口访问以下全部副本。目录与历史链接保持原样。

| 副本 | 内容 | 入口 |
| --- | --- | --- |
| landing-iris | 最新，10 套形象与虹膜发光 | [随机体验](../design-samples/landing-iris/index.html?view=continuous#about) |
| landing-daywalk | 8 套形象，默认原色，快门换景，生活实拍 | [体验](../design-samples/landing-daywalk/index.html?view=continuous#about) |
| landing-contactsheet | 混合图库、区域采色、预加载队列 | [体验](../design-samples/landing-contactsheet/index.html?view=continuous#about) |
| landing-everyday | 8 套形象与 Openverse 初版 | [体验](../design-samples/landing-everyday/index.html?view=continuous#about) |
| landing-daylight | 站内 OC 与四张清晰日常实拍 | [体验](../design-samples/landing-daylight/index.html?view=continuous#about) |
| landing-lightprint | 用户参考人物线稿与四张摄影作品 | [体验](../design-samples/landing-lightprint/index.html?view=continuous#about) |

成图可用 [花海直达](../design-samples/landing-iris/index.html?view=continuous&first=9#about) 与 [赛车服直达](../design-samples/landing-iris/index.html?view=continuous&first=10#about) 对照。first 参数只指定初始形象，后续换景仍随机人物。

## 可复用内容

| 能力 | 文件位置，以 landing-iris 为准 | 当前实现 |
| --- | --- | --- |
| 实景透过人物 | harbor.css、characters/oc*.webp、mask*.webp | 人物轮廓蒙版内显示同位置照片，叠加透明线稿 |
| 环境借色 | scenes.js、harbor.js 内 SVG 色彩矩阵 | 采样人物附近 RGB，仅微调残留人物图层，默认原色，按钮开启借色 |
| 在线取景 | scenes.js、photo-seed.js、daily-seed.js | Openverse 与 Wikimedia Commons，随机查询与分页，保留来源和许可 |
| 快速换景 | scenes.js | 后台下载与解码，在线 Blob 复用，本地实拍备用，近期去重 |
| 随机人物 | harbor.js | 每次换景同步随机形象，避免连续相同，预加载立绘 |
| 快门过渡 | harbor.js、harbor.css | 约 310 毫秒暗场切换，减少动态效果设置下直接切换 |
| 虹膜发光 | characters/light1.webp 至 light10.webp、harbor.css | 局部光晕叠层，保留原画，眸光按钮可对照 |

## 本轮偏好与结论

- 生活化、真实场景方向可以保留，优先买菜、候车、交谈等活动内容。
- 背景不添加模糊，摄影作品原有景深保持原样。左侧暗影已经降低。
- 人物使用站内 OC，随每次换景随机出现，移除手动选择栏。
- 8 套立绘恢复日常底片的尺寸规则，默认原色，点击后开启借色。
- 按双眼位置统一放大、竖向裁切显现、鼠标跟随高光均受到负面反馈，作为历史实验保留。
- 最新虹膜发光、快门过渡和两张成图尚未收到最终认可，本轮先归档。

## 素材与局限

8 套立绘来自 public/assets/oc/oc1.png 至 oc8.png，两张成图来自同目录的花海图.png 与赛车服图.jpg。赛车服原图带 Sample 字样，预览保留。花海与赛车服采用人工轮廓和透明度处理，边缘、线条和人物比例仍有继续精修空间。生成资产已保存，生成脚本本轮未整理成可复用工具。

landing-lightprint 的人物来自会话参考图，与站内 OC 来源不同，复用时注意区分。

在线图库会遇到限流、失效、跨域与下载延迟。当前随机是候选池内随机与分页探索，无法从全网等概率抽样，也不保证无限不重复。生活活动分类和文字筛选仍可能混入内容或构图不合适的照片。照片作者与许可链接在预览页下方展示。

验证覆盖过桌面与手机、连续换景、随机形象、拖动、原色与借色、原景对照及减少动态效果。没有把本轮实验整合到正式基线。本次整理只修改文档与索引，未执行 Git 提交或推送。
