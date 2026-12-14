from pathlib import Path
import json,hashlib,shutil
root=Path("D:/桌面/CodeHome");p=root/"重要参考/原站组件/恒星系联系方式"
css=p/"源码/style.css"
text=css.read_text(encoding="utf-8")
text+="""
/* 原站 ABOUT 的灯光属于外层背景；独立提取时将白光与暖光对齐到轨道中心。 */
.stellar-light {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 250px 250px at 50% 50%, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.1) 30%, rgba(0, 0, 0, 1) 70%);
}
.stellar-light::after {
  content: "";
  position: absolute;
  width: 320px;
  height: 320px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  background: radial-gradient(circle, rgba(255, 200, 100, 0.3) 0%, rgba(255, 230, 150, 0.1) 50%, transparent 80%);
  filter: blur(30px);
  opacity: 0.2;
  animation: stellar-warm-pulse 3s ease-in-out infinite alternate;
}
@keyframes stellar-warm-pulse { from { opacity: 0.1; } to { opacity: 0.2; } }
@media (prefers-reduced-motion: reduce) { .stellar-light::after { animation: none; } }
"""
css.write_text(text,encoding="utf-8")
info=json.loads((p/"来源校验.json").read_text(encoding="utf-8"))
lighting=[]
for src in ["src/components/sections/About.tsx","src/app/globals.css"]:
 f=root/src;shutil.copy2(f,p/"原始出处"/f.name)
 lighting.append({"source":src,"sha256":hashlib.sha256(f.read_bytes()).hexdigest()})
info["lightingSources"]=lighting
info["lightingAdaptation"]="原站外层白色柔光与暖光参数，移入独立外壳并与三条轨道中心对齐；PlanetSystem 原文件不变。"
(p/"来源校验.json").write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding="utf-8")
pdoc=p/"说明.md";text=pdoc.read_text(encoding="utf-8")
text+="\n## 中心灯光恒星\n\n补齐原站 ABOUT 外层的白色径向柔光与暖色模糊光晕，位置对齐三条轨道共同中心。外壳在源码/App.tsx，灯光样式在源码/style.css 的 stellar-light；没有添加实体球模型，也不拦截轨道点击。原站灯光片段来源是 globals.css 的 lamp-light 样式和 About.tsx 的暖光层，副本/哈希保存在原始出处和来源校验.json。为独立模板重新居中，PlanetSystem.tsx 本身未改动。\n"
pdoc.write_text(text,encoding="utf-8")
pdoc=p/"快速熟悉.md";text=pdoc.read_text(encoding="utf-8")
text=text.replace("新增黑色演示外壳和原站友链文字。","新增黑色演示外壳和原站友链文字；补齐原站外层灯光，并把白色柔光与暖光对齐轨道中心。")
text=text.replace("| 源码/App.tsx | 黑底容器和 #contact 的真实友链 |","| 源码/App.tsx | 黑底容器、中心灯光层和 #contact 的真实友链 |")
text=text.replace("| 源码/style.css | rotateRing 与原站/Tailwind 样式 |","| 源码/style.css | rotateRing、原站/Tailwind 样式与 stellar-light 白光/暖光 |")
text=text.replace("最后看 App 的布局外壳。","最后看 App 的布局外壳及 style.css 中 stellar-light 的中心柔光；来源对照原始出处/About.tsx 与 globals.css。")
pdoc.write_text(text,encoding="utf-8")

