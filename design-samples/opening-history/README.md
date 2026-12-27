# 开屏与比较页历史归档

index.html 按比较记录、备份、更早实验三组收纳入口，完整阶段页始终是当前采用版本的入口。原文件及 URL 不移动，避免破坏样式、脚本、相对路径和既有标签页。

本次采用的源文件是 opening-line-compare/snapshots/v4.html。index-extended/pixel-opening.html 由它接入宿主消息桥并移除比较控制，保留其描线、人物、背景、眼部局部清理和 07 原样。来源 SHA-256 记录在 index-extended/opening-version.json。

backups/integrated-before-v4.html 是接入前的嵌入页源码，需宿主页面消息桥使用，不作为独立演示发布。

当前阶段页不增加实验工具按钮。历史比较页继续提供暂停和进度查看。当前页面点击或上拖通过穿镜进入完整网站，导航站名返回开屏，内容深链接绕过开屏。

接入验收覆盖桌面与手机的完整描线、点击进入、上拖取消、返回开屏和正文深链接。修正组件字体引用到已有 public/fonts 文件。正文组件另有既存的 assets/studio.svg 缺失，影响其笔筒与风扇装饰，未在本轮重绘该资源。历史归档页的 21 个本地链接均通过 HTTP 检查。
