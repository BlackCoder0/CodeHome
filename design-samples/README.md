# 网站改版阶段成果

当前完整阶段页已试接四阶灰“破风 + 穿镜”开屏，描线约提速 15%、笔宽提高 25%，加入炭笔颗粒并隐藏右上角工具。集成前备份提交为 b077abe，已推送 dev/ocean-redesign。此轮接入改动尚未提交。


最新开屏探索已整理到 [开屏研究归档](opening-research/index.html)，包含 [四版评审](opening-research/experiments/opening-four-review/index.html) 与 [三版交互视频](opening-research/experiments/opening-four-review/video/index.html)。实验独立保存，尚未选定替换网站基线的最终方案。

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
