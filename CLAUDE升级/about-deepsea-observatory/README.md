# Deep Sea Observatory · 深海观测室

独立实验位于 `Claude升级/about-deepsea-observatory/`，不接入主站。

## 概念

这是一个以"深海观测室"为主题的 ABOUT 页实验，体现以下核心意象：

- **纵向滚动体验**：从海面一路下潜到深海
- **海面阶段**：开阔的海洋景象，动态波纹，柔和的过渡
- **下潜阶段**：台灯作为光点，随滚动逐渐下沉
- **恒星系阶段**：联系方式作为轨道上的行星，环绕中央恒星
- **深海观测室阶段**：玻璃穹顶内的数据面板，显示环境参数

## 画面与实现

- Canvas 模拟海面动态与粒子系统
- CSS 动画实现连续滚动体验（scroll-snap）
- 三体系统（central-star + planets）使用纯 CSS 动画
- 灯光切换控制深海阶段的可见度
- 响应式设计，适配桌面与移动端

## 本地预览

直接双击 `index.html` 打开浏览器，或在本目录执行：
```text
python -m http.server 8080
```
然后访问 <http://localhost:8080/>

## 操作说明

- **鼠标滚轮 / 触摸滑动**：沿纵向滚动，体验下潜过程
- **台灯按钮**：在"进入深海"阶段切换灯光，影响后续可见度
- **底部图标**：
  - ↑ 回到顶部
  - ↓ 直达底部
  - 💡 切换台灯

## 文件结构

```
about-deepsea-observatory/
├── index.html     # 主页面
└── README.md      # 本说明
```

## 验证

- 无外部依赖（无 CDN、无外部字体）
- 无图片资源（所有图形由 CSS 渐变与形状生成）
- 浏览器需支持 CSS scroll-snap 与 flex/grid 布局

## 设计参考

- ocean background from: Claude升级/demo-01-ocean-background.html
- particle field from: DS升级/contact-ruins-field/
- lamp control pattern from: src/components/sections/About.tsx
