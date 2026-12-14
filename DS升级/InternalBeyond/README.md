# InternalBeyond：雨滴与交互水波

这是从 [Sui-IB/InternalBeyond](https://github.com/Sui-IB/InternalBeyond) 开场抽取的独立效果页。当前入口只保留雨滴、点击/拖动水波，以及图片折射、蓝色雾面两种显示方式。

Windows 双击 [start-local.cmd](D:/桌面/CodeHome/CODEX升级2/InternalBeyond/start-local.cmd)，打开 [本地效果页](http://127.0.0.1:4174/)。也可以在本目录运行 `node serve-local.cjs`。无需安装 npm 依赖。

默认是图片折射；右下角切换蓝色雾面。在水面上按下、拖动即可产生波纹。两种模式在窄屏也都可用。切换模式会重建模拟网格，原来的波纹随之清空。

实现原理、参数和复用步骤见 [实现说明.md](D:/桌面/CodeHome/CODEX升级2/InternalBeyond/实现说明.md)。

完整应用及前次本地兼容调整已归档在 `_archive/before-rain-only/`，当前页面不加载这些文件。运行目录不再加载欢迎文案、画笔、温度滑块、房间、AI、字体或数据库。

保留上游 [LICENSE](D:/桌面/CodeHome/CODEX升级2/InternalBeyond/LICENSE) 和 `LICENSES/`。代码与视觉素材的授权不同，复用时应分别查阅。
