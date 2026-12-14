# About · 阵雨与她的世界

这是一个独立的 ABOUT 场景验证，位于 `CODEX升级2/narrative-index-lab/`，不接入主站。

页面只保留一个连续场景：恒星系、阵雨服设档案和台灯同时出现。整体借鉴周刊式编辑排版，以暖白纸色、宋体标题、细线和目录式列表组织内容；没有使用参考品牌的商标、Logo 或原业务素材。恒星系继续承担原站社交入口，台灯照亮 OC 档案，关灯时恒星系提高亮度。选择服设会展示原图、标题和完整原站说明，当前收录原站已有的 8 套；7 个联系入口与 5 条友链取自原站数据。

## 运行

双击 `start-local.cmd`，或在本目录运行 `node serve-local.cjs`，打开 <http://127.0.0.1:4190/>。也可直接打开 `index.html`。

## 内容来源

- OC 标题、说明和图片：`src/components/sections/About.tsx`、`public/assets/oc/`
- 社交链接与轨道分组：`src/components/PlanetSystem.tsx`
- 友链名称与说明：`src/components/sections/Contact.tsx`

图片与图标是原站素材的本地副本，便于实验页独立预览。人物、文案和链接未接入主站，也没有补写履历或新增个人资料。

## 交互

- 点击 8 个服设按钮切换原站档案。
- 拖动台灯改变灯罩角度，点击开关切换 OC 暖光和恒星亮度。
- 点击恒星访问对应链接；友链星体滚动到页面底部的原站友链。

灯具目前是轻量 HTML/SVG 与 CSS 的布局验证，尚未接入 `HTML-Light-Demo` 的 Three.js/HTMLTexture 渲染器。先用真实内容确认构图和信息关系，再决定是否迁入该渲染技术。
