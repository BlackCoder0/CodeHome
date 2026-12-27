# CodeRains 开屏研究归档

当前入口是 [研究目录](index.html)、[四版评审](experiments/opening-four-review/index.html) 与 [三版交互视频](experiments/opening-four-review/video/index.html)。

网站阶段成果仍为 [index-extended](../index-extended/index.html?view=continuous)。其灰底白线、原图淡入的旧站风格开屏继续作为已完成基线。实验的比较与归档不代表已选择上线方案。

## 查看方法

直接打开本目录的 index.html 即可查看独立实验与视频。

使用仓库预览服务时，在仓库根执行以下命令。

```powershell
node design-samples/preview.cjs 4412
```

随后打开 http://127.0.0.1:4412/design-samples/opening-research/index.html 。

## 四版说明

| 版本 | 内容 |
| --- | --- |
| 1 | 金线显影原版，保留金色描线、悬浮色纸、拖动旋转、自动翻面与全息反光 |
| 2 | 第一版的节奏和交互，加上厚纸装裱、白底黑线、宽纸边和较弱反光 |
| 3 | opening-lab 的破风画面，接历史 Canvas“晓雨 CodeRains · 01 穿镜”的完整转场与演示正文 |
| 4 | 新增悬空横向长幅，灰底白线绘制后整体翻转为全息彩面 |

第三版进入的是原穿镜演示中的正文。第一、二、四版的“进入站点”指向仓库内的整站阶段页。

视频长约 57 秒，1920 × 1080，无声。完整开场保持原速，前两版的自动操作录屏在交互阶段加速，第三版展示点击穿镜进入正文。

## 保留的探索

experiments 下保存八组独立实验，目录名沿用原副本名称，便于对照会话中的链接。入口按当前评审和历史探索分组。擦色、拉卷边和手风琴折叠保留为过程记录，不能视为已认可方向。

prototypes/11-opening-crossing 至 prototypes/16-ink-run 及其 design-samples 源码按原位置保存，避免改变依赖路径。4313 与 4314 的历史方案不构成后续设计限制。

## 文件范围

- 保存演示源码、必要图片与字体、关键预览图、最终 MP4、录屏和素材生成脚本。
- 保存四版生成器的穿镜原始输入，替换了对本机 Temp 文件的依赖。
- 修复归档副本的返回入口，并将全息遮罩内嵌到引用页面，避免本地 file 预览的遮罩请求被浏览器拦截。
- 不纳入原始 WebM、编码中间 MP4、重复 ZIP、临时截图、工具缓存与 scratch 文件。它们继续保留在原独立副本中。
- 原独立副本未移动，现有浏览器标签页和桌面快捷方式继续使用原路径。
- 代码与说明采用 UTF-8 无 BOM。

各目录中的素材和录屏脚本面向本地开发，生成素材需要 Pillow、NumPy、OpenCV 或 SciPy。录屏需要 Playwright、Chrome 和 FFmpeg，脚本保留当前 Windows 工具路径，其他环境需调整。

视频最终文件可以直接播放，无需安装这些开发依赖。四版生成器会创建新的 v1、v2、v3、v4 目录，重新生成时应在新的独立副本执行，保留已有评审文件。

manifest.json 记录纳入归档的实验目录。线稿来自现有插画轮廓提取，最终笔绘质感仍需进一步打磨。
