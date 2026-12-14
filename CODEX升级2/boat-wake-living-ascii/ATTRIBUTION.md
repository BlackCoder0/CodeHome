# 来源与许可

- `living-ascii`，Yusen，MIT，版本提交 `510bd644e88d37a40a0143e8c926ad989f60da32`。复用 `maps.js`、`field.js`、`post.js`、`ascii.js` 和 `font5x7.js`。完整许可见 `vendor/living-ascii/LICENSE`。
- Three.js 0.169.0，MIT，与 living-ascii 上游依赖版本一致。完整许可见 `vendor/three/LICENSE`。
- GSAP 3.12.5，完整许可见 `LICENSE`。
- JIEJOE-WEB-Tutorial/019-slash-loading 的 MIT 许可见 `LICENSE`；本实验沿用它的页面遮罩/开屏思路，以及本地 `boat-wake-loading/wake.js`、`wake-geometry.js`、`ocean-renderer.js` 的副本。
- 水面、泡沫和船 PNG 来自本地 `CODEX升级2/boat-wake-loading/assets/`；船模型许可见 `assets/Kenney-Watercraft-License.txt`。来源目录不作修改。

living-ascii 的本地改动：`ocean-renderer.js` 让纹理边长可配置；`wake.js` 载入字符纹理并加入原版水面切换；`living-water.js` 将上游渲染器作为独立运行时纹理源。算法 shader 与字形实现保留。
