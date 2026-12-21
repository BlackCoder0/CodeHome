# HTML Canvas 改版评审

从已推送阶段 `f094b36` / 源码提交 `cd07fce` 开始，后续方案在这里评审。

## 打开与反馈

在当前独立副本根目录运行：

```powershell
powershell -NoProfile -File scripts/html-canvas.ps1
powershell -NoProfile -File scripts/html-canvas.ps1 -Action feedback
powershell -NoProfile -File scripts/html-canvas.ps1 -Action url
```

默认画布：http://127.0.0.1:4312 。原站仍在 http://127.0.0.1:4412/design-samples/index-extended/index.html?view=continuous 。

双击画框或使用“逐张看”进入交互，按 Esc 返回画布。使用“采纳 / 保留 / 弃用”和“批注”记录反馈。批注坐标对应画框内容；CLI 会生成 `.html-canvas/feedback.md`，后续修改前先读它。状态文件由工具维护，不手动覆盖。

## 基线与后续版本

`01-baseline/` 包含桌面、桌面阅读区、手机阅读区三个自包含的交互快照。样式、脚本、文章和图片由实际源码生成，图片仅为控制快照大小压缩。快照保留窗口、书本和灯绳交互，不需要 4412 服务来读取资源。页面过长时在“逐张看”中滚动。

完整连续首页（开屏、海面、自设等）仍通过原站端口验收。画布中的快照聚焦当前正在迭代的电脑与阅读组件，不宣称替代整站验证。HTML Canvas 采用不透明来源沙箱；生成器仅在快照内将灯的消息桥改为校验发送窗口身份，没有修改生产页的同源校验或 Canvas 沙箱。

每一轮建立新目录，不覆盖已评审的文件。完成实验源码后，在相应独立副本生成下一组：

```powershell
python scripts/create-canvas-baseline.py --version 02-next --parent 01-baseline
```

同组使用相同尺寸，`canvas-parent` 将新旧版本关联。生成器需要 Python 3 和 Pillow。不要让未完成方案进入基线目录；先读取批注，再复制/生成新版本，验收后才合并到主改版分支。

继续使用独立 worktree 和独立端口验证源码；画布提供视觉比较和反馈，Git 提供版本隔离。

## 本地工具

HTML Canvas：https://github.com/tt-a1i/html-canvas ，本次固定到 `d14f248589580dd6d87e6412ae0ddb936e10ee05`（MIT）。已使用其 `skills/html-canvas/SKILL.md` 工作流。

工具放在 Git 忽略的 `.local-tools/`，没有全局安装，也没有改动系统 Node 20。使用从 https://nodejs.org/dist/v22.24.0/node-v22.24.0-win-x64.zip 获取的便携 Node 22.24.0。

新副本初始化：

```powershell
git clone https://github.com/tt-a1i/html-canvas.git .local-tools/html-canvas
git -C .local-tools/html-canvas checkout d14f248589580dd6d87e6412ae0ddb936e10ee05
```

将上述官方 Node ZIP 解压到 `.local-tools/` 后即可使用启动脚本。工具无运行时 npm 依赖。不要提交工具、Node ZIP 或服务器注册信息。

导出供评审：`powershell -NoProfile -File scripts/html-canvas.ps1 -Action export -Output review.html`。导出文件包含原型源码和批注，保存为新文件；回传后可用上游 CLI 的 `feedback review.html` 读取。
