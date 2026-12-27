#!/bin/bash
echo "正在启动开屏实验本地服务器..."
echo "服务器地址: http://127.0.0.1:4315"
echo ""
echo "可访问的开屏方案:"
echo "  漫画分格: http://127.0.0.1:4315/comic-grid/"
echo "  墨水扩散: http://127.0.0.1:4315/ink-diffusion/"
echo "  拼图重组: http://127.0.0.1:4315/puzzle-assembly/"
echo "  相册翻页: http://127.0.0.1:4315/album-flip/"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

cd "$(dirname "$0")"
python3 -m http.server 4315
