from pathlib import Path
import json,hashlib
base=Path("D:/桌面/CodeHome/重要参考");p=base/"原站组件/恒星系联系方式"
f=p/"源码/style.css";t=f.read_text(encoding="utf-8")
t=t.replace("  transform: translate(-50%, -50%);\n  pointer-events: none;\n}\n.stellar-light::before", "  transform: translate(-50%, -50%);\n  pointer-events: none;\n  border-radius: 50%;\n}\n.stellar-light::before")
f.write_text(t,encoding="utf-8")
f=p/"说明.md";t=f.read_text(encoding="utf-8")
t=t.replace("桌面环境光是 800px × 800px 径向范围", "桌面环境光的径向渐变半径是 800px")
t=t.replace("当前外围范围按 800px 直径布置，并增加独立高亮光核", "当前模板按 760px 轨道容器布置外围光晕（400px 渐变半径），并增加独立白色高亮光核")
f.write_text(t,encoding="utf-8")
f=p/"快速熟悉.md";t=f.read_text(encoding="utf-8")
t=t.replace("补齐原站外层灯光，并把白色柔光与暖光对齐轨道中心。", "参考原站外层灯光并对齐轨道中心；独立模板额外增强白色光核，修正第一版低透明度造成的暗雾。")
t=t.replace("stellar-light 白光/暖光", "stellar-light 白亮光核、近场泛光与外围暖光")
f.write_text(t,encoding="utf-8")
f=p/"来源校验.json";info=json.loads(f.read_text(encoding="utf-8"))
info["lightingAdaptation"]="参考原站 ABOUT 灯光色调并重新居中；增强独立模板的白亮光核与近场泛光。原站桌面渐变半径为800px，模板外围渐变半径为400px；不是原页面灯光逐像素复制。PlanetSystem 原文件不变。"
f.write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding="utf-8")
assert (base.parent/"src/components/PlanetSystem.tsx").read_bytes()==(p/"源码/PlanetSystem.tsx").read_bytes()
f=p/"中心灯光校验.json";info=json.loads(f.read_text(encoding="utf-8"))
info["brightnessRevision"]={"previousWhiteAlpha":0.25,"previousWarmLayerOpacity":0.2,"originalDesktopGradientRadiusPx":800,"templateOuterGradientRadiusPx":400,"newCoreCenter":"#ffffff","coreLayerOpacity":1,"haloMinimumOpacity":0.88,"visualCheck":"White luminous core and warm falloff visible in local browser; no console errors observed","adaptation":"Enhanced independent template, not pixel-identical original lighting"}
f.write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding="utf-8")
print("Corrected brightness, round light bloom and source/adaptation documentation.")

