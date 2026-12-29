# CodeRains 页面与副本盘点

盘点时间为 2026-12-29T07:10:20+08:00。本次保存现有文件与路径，当前第四版已接入完整阶段成果。其余开屏按历史对照与备份整理。

共收录 1145 个实体文件，按 SHA-256 区分为 505 组内容，另有 640 份字节相同副本。标题相同、内容不同的文件不合并。

## 当前应从哪里进入

| 用途 | 位置 | 内容与边界 |
| --- | --- | --- |
| 全部入口 | [总索引](index.html) | 搜索全部清单并查看相同内容的保存位置 |
| 完整阶段成果 | [index-extended](../index-extended/index.html?view=continuous) | 当前完整网站改版，电脑、便签、书本、角色与联系等全页面，已接入第四版四阶灰破风与穿镜 |
| 当前开屏来源 | [第四版来源快照](../opening-line-compare/snapshots/v4.html) | 已接入完整阶段页，独立页用于参照 |
| 历史集中入口 | [开屏与比较页归档](../opening-history/index.html) | 其余实验、对照、视频与备份，原 URL 保留 |
| 先前开屏 | [网点版备份](../opening-pixel-crossing-dither/index.html) | 先前像素化版本，人物带规则网点 |
| 四版对比 | [四版评审](../opening-research/experiments/opening-four-review/index.html) | 金线显影、白纸厚裱、破风加穿镜、悬空长幅 |
| 视频 | [三版交互视频](../opening-research/experiments/opening-four-review/video/index.html) | 前三版开场与操作视频 |
| 已部署旧站 | https://www.coderains.cn/ | 本次未验证与本地源码逐文件一致 |

## 仓库与独立副本的关系

- D:/桌面/CodeHome 是主 Git 工作区，当前分支 dev/ocean-redesign。
- CodeHome-independent-replicas/hybrid-4411-desktop-4401-books-4397-lamp-4411 是运行中的开发 worktree，4412 当前从此处提供网站页面。当前阶段页和开屏在主项目与此工作副本同步保存。
- CodeHome-integration-dev-ocean 是更早的集成 worktree，内容保留作历史，不能据目录名判断为最新。
- CodeHome-independent-replicas 下 opening-* 目录是独立文件副本。部分已复制进 opening-research/experiments，原路径继续保留。
- full-redesign-preview、full-redesign-experiment、V1-project-preview-options 是更早的整站或项目区副本，采用状态待确认。

## 内容分类

| 分类 | 文件数 |
| --- | --- |
| 其他页面 | 172 |
| 说明与总结 | 204 |
| 模块与专题实验 | 123 |
| 参考与许可 | 233 |
| 开屏实验 | 125 |
| 整站与布局 | 68 |
| 视频 | 3 |
| 旧站构建输出 | 30 |
| Canvas 评审快照 | 157 |
| 嵌入页与资源 | 22 |
| 原站源码 | 8 |

## 目录内容

| 目录 | 主要内容 |
| --- | --- |
| src/app、src/components | 旧站 Next.js 页面与组件源码 |
| docs | 静态导出 HTML、文章与依赖，作为部署产物对照，不能作为另一个新设计 |
| public | 站点资源、嵌入动画与工具页 |
| design-samples/index-extended | 当前完整阶段页 |
| design-samples/decision-sample | 阶段页实际引用的电脑、文章、吊灯组件，整理时保留路径 |
| design-samples/index-language、archive | 早期布局、方向、像素索引和样板 |
| design-samples/opening-lab | 蓝色赛车破风独立演出及旧站、红色、蓝色对照 |
| design-samples/opening-lab-race-* | 红色破风与描线方式的历史版本 |
| design-samples/opening-crossing | 穿镜、冲线、入海三个历史转场 |
| design-samples/wordless、comic-press、petal-book、wing-book、ink-run | 无字、漫画、花月、白羽、黑白短篇等开屏历史 |
| design-samples/opening-experiments、visual-lab | 漫画分格、相册、墨水、拼图和综合视觉试验 |
| design-samples/opening-research | 最近八组研究归档、四版评审与最终视频 |
| prototypes/01–10 | 电脑便签、共享元素转场、阅读布局、分组、书本、角色快照 |
| prototypes/11–16 | 开屏转场、无字、漫画、花月、白羽、黑白短篇评审 |
| CODEX升级 | 下潜、海洋纵深、潜艇舱室、追番、联系区等模块原型，含原型索引和验证报告 |
| CODEX升级2 | 灯与星、观测舱、墨浪、字符潮汐、水开、雨滴、水波、角色叙事和联系区试验 |
| CLAUDE升级 | 海洋背景、下潜转场、混合样本舱、深海观测、海底遗迹 |
| DS升级 | 雨滴水波、加载、灯光及海底遗迹联系区的另一组试验 |
| 重要参考 | 上游参考、原站组件与素材。本地 HTML 不代表已选择的网站方向 |
| 全面升级*.md、README、各目录说明 | 阶段规划、索引、设计说明、实现记录、来源与许可，具体是否仍适用需对照当前需求 |

## 按保存位置统计

- 主项目共 437 个文件。
- 独立副本共 107 个文件。
- 工作副本共 390 个文件。
- 旧集成工作区共 211 个文件。

## 查看限制与更新

索引默认合并内容完全相同的副本，并隐藏参考、许可与旧站构建输出。关闭对应选项即可看全。Markdown 说明可在详情中阅读收录的前 16,000 字符，完整内容从原文件打开。

HTTP 页面只提供 4412 当前工作副本的既有可访问入口。其他目录可在本地索引中打开，或复制文件路径，不扩展现有服务器的文件访问权限。源码组件需要开发环境，单独打开 TSX 只能查看源文件。独立副本中依赖本地服务器的页面需要按各自说明运行，索引不代表其依赖已启动。

没有运行全部历史项目，也没有逐页验收其交互。描述依据文件标题、页内标题、目录及会话中已明确用途。状态待确认的条目保留这一标记。

扫描跳过 node_modules、.next、_next、.git、.local-tools、临时下载、自动化配置模板、scratch、录屏原片等目录。包含 docs 中的 HTML，但跳过其中的 _next 运行资源。未纳入 MP4 参考影片，只纳入本轮评审最终视频。

在主项目运行 python scripts/build-project-catalog.py 重新生成数据。本次接入当前第四版开屏，并按用途整理历史入口与说明。原实验文件和路径保留，本轮尚未提交 Git。
