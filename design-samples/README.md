# 网站改版阶段成果

改版新进程请先阅读 [快速上手文档](../docs/CODERAINs-NEW-PROCESS.md)。`color` 参考及其网页尝试目前只作暂停归档。

当前完整阶段页已接入描线比较第四版“原站逻辑 · 炭笔补发”。保留原站采样、随机排序与每帧三笔，使用四阶灰人物、炭笔笔触、局部头发补线与眼部两点清理，07 保持回退后的原样。右上角工具隐藏，穿镜直接进入整站正文。接入来源及哈希见 index-extended/opening-version.json。

最新入口按以下顺序使用。整站比较优先查看 `landing-lab/studio-review.html`，云海邮局和零点环线只作为辅助技术储备。

- [完整阶段成果](index-extended/index.html?view=continuous)
- [项目总索引](project-index/index.html)
- [开屏与比较页历史归档](opening-history/index.html)

历史四版评审、视频、独立实验与描线对照继续保留地址，不表示当前采用方向。集成前较早备份提交为 b077abe，最近一次本地保存为 42f915d。本轮接入和收纳尚未提交。

当前评审入口：[index-extended/index.html?view=continuous](index-extended/index.html?view=continuous)。
本次阶段基线包含连续首页、可拖拽电脑窗口、黑白像素应用图标、回收站彩蛋、响应式书架、文章封面与稳定高度分页、暖光吊灯。

## 目录约定

- `index-extended/`：当前整站改版入口。
- `decision-sample/`：当前入口引用的电脑、文章和灯组件，属于有效依赖，不归档移动。
- `pixel-assets/`、`art/`：共享资源，保留路径。
- `archive/`：早期实验的 HTML 入口；通过 base 继续引用原有共享样式和脚本。
- `index-language/`：早期视觉语言实验，按目录保留，通过工作台统一收纳。
- 根目录的旧页面地址：兼容跳转，保留查询参数和锚点。

启动：在仓库根执行 `node design-samples/preview.cjs 4412`，打开 `/design-samples/`。
本阶段属于静态设计预览，尚未替换 Next.js 生产首页。后续交互实验单独提交，方便退回此阶段基线。

## 安全验证流程

继续使用独立 Git worktree 或独立副本，每个实验使用独立端口。验收后合并到 `dev/ocean-redesign`，不要直接覆盖主工作区。
HTML Canvas 可以增加方案比较与批注能力，但不承担版本隔离；参见 [工作流评估](workflow-review.md)。

已接入 [HTML Canvas 评审基线与使用说明](../prototypes/README.md)。画布本地地址为 http://127.0.0.1:4312 ，后续组件方案另存版本，通过父版本关系与批注进行迭代。

## 阶段基线与灯绳实验

阶段性成果及归档提交：`cf069eb`（不含新灯绳，可用于比较或恢复）。

随后单独增加右侧现代白色拉绳：借鉴 Hanging Pass 的 Verlet/PBD 绳链、120Hz 固定步长与阻尼回弹；下拉超过阈值后松手切换吊灯，普通拖动只摆动。支持键盘空格/Enter、指针取消与减少动态效果设置。沿用现有吊灯状态，通过受同源与父窗口校验的消息同步；保留原灯罩开关及拖拽。

来源：https://github.com/xu-yaoting/hanging-pass 。物理逻辑参考 `src/scripts/lanyard-physics.ts` 与 `lanyard-pass.ts`；许可保留在 `decision-sample/vendor/hanging-pass.LICENSE`。细绳使用 SVG 渲染，没有引入工牌、轮播、3D 缎带或新的框架依赖。
