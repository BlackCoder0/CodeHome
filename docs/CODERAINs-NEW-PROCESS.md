# CodeRains 改版新进程快速上手

这份文档用于启动下一轮 CodeRains 改版工作。它把当前有效入口、历史材料、独立副本和验证方式放在一起，避免把旧实验误当成当前方向。

## 先看这三个入口

| 用途 | 地址 |
| --- | --- |
| 项目总索引 | [design-samples/project-index/index.html](../design-samples/project-index/index.html) |
| 完整新版阶段成果 | [design-samples/index-extended/index.html?view=continuous](../design-samples/index-extended/index.html?view=continuous) |
| 首页与转场整理页 | [design-samples/landing-lab/index.html](../design-samples/landing-lab/index.html) |

完整新版阶段成果是当前整站基线。它包括电脑桌面、便签墙、书架和书本、追番记录、阵雨、台灯、联系我、友情链接、留言簿和响应式布局。

## 当前状态

- **实景与 OC 技术储备**　本轮先暂停设计，保留 [借光系列说明](REAL-SCENE-OC-RESERVE.md)。最新副本为 landing-iris，包含实景镂空、实时借色、10 套随机形象与虹膜发光。按技术储备查阅，尚未选为正式首页。

- **整站基线**　使用 `design-samples/index-extended/`。后续整站修改先复制副本，验收后再接入。
- **开屏基线**　使用完整阶段成果里已经接入的当前开屏。历史描线版本在 [opening-line-compare](../design-samples/opening-line-compare/index.html) 和 [opening-history](../design-samples/opening-history/index.html) 查阅。
- **主要评审入口**　[studio-review.html](../design-samples/landing-lab/studio-review.html) 是当前最有价值的整站比较页，用于判断整体方向、章节关系和双端表现。
- **辅助技术储备**　[云海邮局](../design-samples/landing-lab/wild-mist.html) 与 [零点环线](../design-samples/landing-lab/wild-rail.html) 只在需要借用局部场景或交互机制时参考，不作为主方向。
- **HTML Canvas 评审**　4312 是主画板，4313 和 4314 是历史评审入口。它们用于比较和批注，不代表当前网站方向。
- **color 参考及其网页尝试**　暂时放弃。参考素材位于 `重要参考/color/`，网页尝试保留在 `design-samples/chroma/`，现在只作为暂停归档查看，不作为下一轮设计依据。相关视频和页面不要自动延续。

## 启动本地预览

在仓库根目录执行：

```powershell
node design-samples/preview.cjs 4412
```

然后打开：

- `http://127.0.0.1:4412/design-samples/`
- `http://127.0.0.1:4412/design-samples/project-index/index.html`
- `http://127.0.0.1:4412/design-samples/index-extended/index.html?view=continuous`

如果 4412 已被其他工作副本占用，先确认当前服务对应的目录。不要把 4412 的页面误认为主 Git 工作区的实时内容。

## 新实验的建议流程

1. 从项目总索引确认现有页面和状态。
2. 复制到独立副本，使用新目录名和独立端口。
3. 先做静态构图，再做交互和转场。
4. 用电脑尺寸和手机尺寸各检查一次，重点看横向溢出、首屏高度、点击区域和资源路径。
5. 把已验证的结果加入项目总索引，并在对应 README 记录来源、用途和当前状态。
6. 用户确认后，再同步到阶段成果或执行 Git 提交。

推荐的副本命名方式：

```text
opening-<方向>-<日期>/
landing-<方向>-<日期>/
site-<方向>-<日期>/
```

不要直接覆盖 `index-extended/`、`decision-sample/` 或当前正在评审的页面。历史文件保留原路径，避免相对路径和旧链接失效。

## Git 保存方式

查看工作区：

```powershell
git status --short
git branch --show-current
```

提交前至少检查本次文件范围、参考素材和临时文件是否被误加入、主工作区和预览 worktree 是否同步，以及页面是否能从项目总索引进入。

常用保存流程：

```powershell
git add <本次需要保存的路径>
git diff --cached --stat
git commit -m "describe the change"
git push origin dev/ocean-redesign
```

不要使用强制推送或硬重置来整理历史。需要回退时，先保留一个独立副本。

## 目录速查

- `src/app/`、`src/components/`　正式 Next.js 网站源码
- `public/`　共享图片、字体和嵌入资源
- `design-samples/index-extended/`　完整新版阶段成果
- `design-samples/decision-sample/`　阶段成果实际引用的电脑、文章、灯和组件
- `design-samples/project-index/`　项目总索引、扫描报告和清单
- `design-samples/landing-lab/`　开屏、整站路线和技术储备
- `design-samples/opening-history/`　开屏历史归档
- `design-samples/opening-research/`　开屏研究、评审和视频归档
- `prototypes/`　HTML Canvas 评审与早期组件原型
- `重要参考/`　参考素材、旧站组件和许可信息，不代表已选方向

## 给下一轮 AI 的工作约束

先阅读本文件、[项目总索引](../design-samples/project-index/index.html) 和 [盘点报告](../design-samples/project-index/REPORT.md)。把完整阶段成果当作网站结构基线，把历史实验当作可选技术资料。当前没有选定新的开屏风格，color 方向处于暂停状态。需要提出新方向时，建立独立副本并给出可直接打开的网页，完成电脑和手机检查后再讨论接入。
