# 双击连接网站与 HTML Canvas

双击项目根目录的「启动预览和画布.vbs」，也可以使用桌面的「CodeHome 一键连接」快捷方式。

窗口打开后会自动启动或复用当前独立副本的四个服务，就绪后打开网站与三个画板。连接中不需要操作。窗口每三秒检查状态，服务退出后会重新启动。关闭网页后，可以在窗口点击「打开网站」或「打开画布」。

- 网站预览使用 http://127.0.0.1:4412/design-samples/index-extended/index.html?view=continuous#projects
- 主 HTML Canvas 使用 http://127.0.0.1:4312/
- 开屏原版画板使用 http://127.0.0.1:4313/，对应 prototypes/11-opening-crossing
- 黑白漫画画板使用 http://127.0.0.1:4314/，对应 prototypes/16-ink-run

窗口为两个实验画板提供单独的打开按钮。后续需要改变端口对应画板时，可修改 scripts/preview-connect.ps1 顶部的 extraBoards 配置。

关闭窗口后，已启动的服务继续运行，自动检查随窗口关闭。重启电脑后重新双击启动即可。该工具不设置开机自启，不修改 Git 提交，也不生成新的画框。

如果端口被别的副本或程序使用，窗口显示占用提示，不会关闭其他程序。点击「查看日志」打开本地日志目录，处理占用后点击「一键连接并打开」重试。

脚本依赖本机 Python 3 和副本现有的 `.local-tools/` 便携 Node / HTML Canvas。当前电脑已具备这些依赖。复制到其他电脑时，先按 prototypes/README.md 准备本地工具并安装 Python 3。

日志位于被 Git 忽略的 `.local-tools/preview-connection/`。VBScript 启动器通过 UTF-8 读取 PowerShell 文件，兼容中文路径和无 BOM 源码。
