# 首页与转场实验索引

本轮 `color` 参考及其网页尝试已暂停。`chroma/` 仅作归档查看，不作为下一轮设计方向。

## 当前状态

完整网站基线为 ../index-extended/index.html?view=continuous，尚未采用本目录的某个实验为最终主站。

当前最有价值的入口是 `studio-review.html`，用于整站路线比较。第二轮 wild 中，云海邮局与零点环线降为辅助技术储备，盲印与 07 号维修区暂不继续推进。

## 入口与版本

| 入口或前缀 | 内容 | 状态 |
|---|---|---|
| index.html | 按用途整理的总入口 | 当前实验入口 |
| studio-review.html | 四条路线的整站、双端、分章节对照 | 主要评审入口 |
| studio-ink.html | ASCII 黑白，月下港口 | 保留 |
| studio-mist.html | ASCII 灰蓝，雨后薄明 | 保留 |
| studio-rail.html | 末班车，窗内窗外 | 保留 |
| studio-blue.html | 蓝白干扰，双线 | 保留 |
| wild-mist.html | 云海邮局，山谷与时间调节 | 辅助技术储备 |
| wild-rail.html | 零点环线，车厢与站点导航 | 辅助技术储备 |
| wild-ink.html | 盲印，字符肖像与光圈 | 历史实验 |
| wild-blue.html | 07 号维修区，加速与挡位导航 | 历史实验 |
| wild-review.html | 第二轮完整对照，包含以上四版 | 历史评审 |
| history-review.html | 原首页评审，早期转场与六个首页方向 | 历史评审 |
| rain-cut-ink.html / rain-cut-moon.html / rain-cut-rail.html / azure-signal.html | 初始四个候选 | 保留对照 |
| rain-cut-city.html / rain-cut-tide.html | 月亮落水及重做 | 未采用 |
| rain-cut-ascii.html / rain-cut-drizzle.html | 字符暴雨及风起版 | 历史实验 |

## 资源与维护

文件保留原路径，未物理搬移或删除，以保持原链接、相对路径和内嵌组件有效。

studio 开头的 CSS、JS、build.py 与截图属于上一轮。wild 开头的 CSS、JS、build.py、portrait.png 与截图属于第二轮。rain-cut-opening.html 与 azure-signal-opening.html 是共享开屏依赖。outfits、references 和其他画面资源保留供依赖使用。

构建脚本只生成对应演示页面，不会自动更新本说明中的采用状态。更新后需要同步至 4412 所服务的独立工作副本。项目总索引由 scripts/build-project-catalog.py 重新扫描生成。

本次仅整理入口、状态与索引，未改动各演示的视觉及交互。
