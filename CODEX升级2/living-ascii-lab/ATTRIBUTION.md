# 来源与许可

- **living-ascii**：<https://github.com/yusen-dev/living-ascii>，版本固定于提交 `510bd644e88d37a40a0143e8c926ad989f60da32`。Copyright (c) 2026 Yusen，MIT，完整文本保留于 `vendor/living-ascii/LICENSE`。
  - 复用 `src/maps.js`、`src/field.js`、`src/post.js`、`src/ascii.js`、`src/font5x7.js`。
  - 本地改动：`field.js` 增加 `setAmplitude()` 和 `dispose()`；`post.js`、`ascii.js` 增加 `dispose()`。原绘制 shader 与字形算法不变。
  - `assets/grass.png` 复制自该仓库 `examples/grass.png`，仅作原效果对照。未额外认定仓库示例图片具有独立于仓库说明的素材授权。
- **Three.js 0.169.0**：<https://github.com/mrdoob/three.js/tree/r169>，与上游固定版本一致。MIT，完整文本于 `vendor/three/LICENSE`。本地保存官方发布的 `three.module.min.js`。
- **assets/water.png**：从本地 `CODEX升级2/boat-wake-loading/assets/water.png` 复制的已有海面纹理。来源目录保持原样。
- **assets/ruins.png**：从用户提供的 `CODEX升级2/图片参考/image.png` 复制，仅用于本机适配性试验；不据此推定可公开发布的图片许可。

此目录没有引用 ABOUT 实验、InternalBeyond 代码或主站资源。
