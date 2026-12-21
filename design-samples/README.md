# 网站改版阶段成果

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
