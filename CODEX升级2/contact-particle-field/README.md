# 沉海 · 保留轮廓的 ASCII 遗址

独立实验位于 `CODEX升级2/contact-particle-field/`，不接入主站。

## 画面与实现

- 根据 `../图片参考/image.png` 的海底遗址，重建右侧高柱、左侧残柱、中央拱门、铺石和碎石的空间关系；属于构图再创作，并非图片的逐像素复刻。
- 雕像参考只用于理解侵蚀质感。运行时不加载参考照片，也没有照片底图。
- Three.js 将真实几何和光照画入离屏纹理，再按局部形状与邻域对比，从 95 个 ASCII 字符中选择合适字形；最终建筑和地面仅以字符显示。
- 算法改编自 Edoardo Lunardi / Codrops 的 shape-aware ASCII renderer，来源与许可见 [ATTRIBUTION.md](ATTRIBUTION.md)。
- 深青背景、缓慢光照变化和标题周围留白用于背景式构图；竖屏镜头拉远保留主要建筑轮廓。
- 字符网格限制在约 14,500 格，像素比最高 1.5，动画最高约 30 fps；这是工作量上限，不代表所有设备都能达到该帧率。

## 本地预览

双击 `start-local.cmd`，访问 <http://127.0.0.1:4178/>。需要本机 Node.js。
也可在本目录执行 `node serve-local.cjs`，服务只监听本机；关闭终端即可停止。

浏览器需支持 WebGL 2。由于使用 ES 模块和 shader 文件加载，请通过本地 HTTP 服务打开。
Three.js 和渲染资源已放在本目录，预览无需安装依赖或访问 CDN。

## 操作

- 拖动 / 方向键：小幅改变镜头角度。
- Enter：扫描光；双击 / Home / Escape：复位。
- 暂停：停止持续动画，仍可拖动检查结构。
- 原版对照：查看 `source/previous.html`，退出后卸载对照页面。
- 页面隐藏时停止动画；系统“减少动态效果”下默认静态显示。

## 验证与存档

执行 `node tests/browser-check.cjs`，需要可解析的 Playwright 安装和 Chromium。测试自带临时本地服务。
检查五种桌面/手机视口、字符缓冲区、拖动与键盘、暂停、原版对照、减少动态效果、无溢出和无外部/参考图片请求。
截图与报告为 `qa/ascii-*.png` 和 `qa/ascii-browser-report.json`。

`source/previous.html` 的原版 SHA256 记录在 `source/baseline.json`。
旧 `field.js`、图片和 `source/image-particles.html` 保留作历史源码，不由当前入口加载；后者不是可直接打开的完整预览。
上游源码保留在 `source/ascii-logo-upstream/`，运行时不依赖该目录。

自动检查不能代替视觉判断；手机真机、Safari 和真实 GPU 性能尚未验证。
