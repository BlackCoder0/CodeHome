from pathlib import Path
import shutil,json,re,hashlib
r=Path("D:/桌面/CodeHome"); base=r/"重要参考"
def w(p,t):
 p.parent.mkdir(parents=True,exist_ok=True);p.write_text(t,encoding="utf-8")
def cp(a,b):
 b.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(a,b)
server="""const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||__dirname),port=Number(process.argv[3]||4300),entry=process.argv[4]||'index.html';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
 let p;try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
 const file=path.resolve(root,'.'+(p==='/'?'/'+entry:p));
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.stat(file,(err,s)=>{if(err||!s.isFile()){res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':s.size,'Cache-Control':'no-cache'});
 if(req.method==='HEAD'){res.end();return;}const stream=fs.createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);});
});
server.on('error',e=>{console.error(e.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:'+port+'/ (Ctrl+C to stop)'));
"""
w(base/"工具/静态服务.cjs",server)
def launch(d,port,entry="index.html",sub="."):
 cp(base/"工具/静态服务.cjs",d/"预览服务.cjs")
 w(d/"启动预览.cmd",f'@echo off\ncd /d "%~dp0"\nnode "预览服务.cjs" "{sub}" {port} "{entry}"\nif errorlevel 1 pause\n')
launch(base/"网站原版/新锐个人网站",4301,sub="源码")
for name,src,port,entry in [("武士刀斩切开屏","019-slash-loading",4311,"slash loading.html"),("雨滴水波","InternalBeyond",4312,"InternalBeyond.html"),("网页光照台灯","HTML-Light-Demo",4313,"index.html")]:
 d=base/"现有复刻"/name
 shutil.copytree(r/"CODEX升级2"/src,d,ignore=shutil.ignore_patterns(".git","node_modules",".next",".wrangler","dist",".openai"),dirs_exist_ok=True)
 if port!=4313:launch(d,port,entry)
 for md in d.rglob("*.md"):
  w(md,md.read_text(encoding="utf-8").replace("D:/桌面/CodeHome/CODEX升级2/"+src,d.as_posix()))
 w(d/"整理说明.md",f"# {name}\n\n来源：CODEX升级2/{src} 的现有本地复刻，复制整理，不改视觉、算法或交互。原目录保留。\n\n运行：启动预览.cmd；地址 http://127.0.0.1:{port}/ 。台灯需要 Node 22.13+，保留原本地兼容层。\n\n详细说明和授权见 README.md、实现说明.md、许可文件（如有）。\n")
specs=[("线稿转彩色开屏","src/components/LoadingCanvas.tsx",4303),("恒星系联系方式","src/components/PlanetSystem.tsx",4304),("点阵交互","src/components/sections/Contact.tsx",4305),("服装卡片库","src/components/ui/animated-testimonials.tsx",4306)]
css=re.sub(r'@import [^\n]+\n','',(r/"src/app/globals.css").read_text(encoding="utf-8"))
fontcss=""
for f in (r/"docs/_next/static/css").glob("*.css"):
 for block in re.findall(r'@font-face\s*\{[^}]+\}',f.read_text(encoding="utf-8")):
  if "Geist" in block and "Mono" not in block:fontcss+=block.replace("../media/","./assets/fonts/")+"\n"
deps={n:json.loads((r/"node_modules"/n/"package.json").read_text())["version"] for n in ["react","react-dom","react-icons","motion","@tabler/icons-react"]}
dev={n:json.loads((r/"node_modules"/n/"package.json").read_text())["version"] for n in ["postcss","@tailwindcss/postcss","tailwindcss"]}
dev["esbuild"]=json.loads((r/"CODEX升级2/HTML-Light-Demo/node_modules/esbuild/package.json").read_text())["version"]
w(base/"工具/package.json",json.dumps({"name":"reference-tools","private":True,"dependencies":deps|dev},indent=2))
build="""const fs=require('node:fs'),path=require('node:path');const roots=[__dirname,path.resolve(__dirname,'../../工具')];
const esbuild=require(require.resolve('esbuild',{paths:roots})),postcss=require(require.resolve('postcss',{paths:roots})),tailwind=require(require.resolve('@tailwindcss/postcss',{paths:roots}));
(async()=>{
 const css=await postcss([tailwind({base:__dirname})]).process(fs.readFileSync(path.join(__dirname,'源码/style.css'),'utf8'),{from:path.join(__dirname,'源码/style.css'),to:path.join(__dirname,'预览.css')});
 fs.writeFileSync(path.join(__dirname,'预览.css'),css.css);
 await esbuild.build({entryPoints:[path.join(__dirname,'源码/App.tsx')],bundle:true,outfile:path.join(__dirname,'预览.js'),platform:'browser',format:'iife',jsx:'automatic',nodePaths:roots.map(r=>path.join(r,'node_modules')),define:{'process.env.NODE_ENV':'"production"'},minify:true});
 console.log('Built '+path.basename(__dirname));})().catch(e=>{console.error(e);process.exitCode=1;});
"""
for i,(name,src,port) in enumerate(specs):
 d=base/"原站组件"/name;cp(r/src,d/"原始出处"/Path(src).name)
 w(d/"源码/style.css",'@import "tailwindcss" source(none);\n@source "./";\n'+css+'\n'+fontcss+'\nbody{margin:0;--font-geist-sans:Geist,Arial,sans-serif;--font-geist-mono:monospace}\n')
 for font in re.findall(r'assets/fonts/([^")]+)',fontcss):cp(r/"docs/_next/static/media"/font,d/"assets/fonts"/font)
 w(d/"package.json",json.dumps({"name":f"original-reference-{i+1}","private":True,"scripts":{"build":"node build.cjs","start":f"node 预览服务.cjs . {port}"},"dependencies":deps,"devDependencies":dev},indent=2))
 w(d/"build.cjs",build)
 w(d/"index.html",f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{name} · 原站模板</title><link rel="stylesheet" href="./预览.css"></head><body><div id="root"></div><script src="./预览.js"></script></body></html>')
 launch(d,port)
 w(d/"来源校验.json",json.dumps({"source":src,"sha256":hashlib.sha256((r/src).read_bytes()).hexdigest()},ensure_ascii=False,indent=2))
 w(d/"说明.md",f"# {name}\n\n原始来源：{src}。原始出处目录保留逐字节副本，来源校验.json 记录哈希。\n\n双击 启动预览.cmd，访问 http://127.0.0.1:{port}/ 。index.html、预览.js、预览.css 和 assets 是已构建预览，无需安装 npm 依赖。请用 HTTP 访问。\n\n源码目录是最小演示入口。参考库内共用 工具/node_modules 构建；单独搬走本目录后可运行 npm install 和 npm run build，不依赖主站文件。\n\n")
def note(d,s):
 with (d/"说明.md").open("a",encoding="utf-8") as f:f.write(s+"\n")
d=base/"原站组件/线稿转彩色开屏";cp(r/"src/components/LoadingCanvas.tsx",d/"源码/LoadingCanvas.tsx");cp(r/"public/assets/bg_big2.webp",d/"assets/bg_big2.webp")
w(d/"源码/App.tsx",'''import React,{useCallback,useState} from "react";import {createRoot} from "react-dom/client";import LoadingCanvas from "./LoadingCanvas";
function App(){const [playing,setPlaying]=useState(true);const finish=useCallback(()=>setPlaying(false),[]);
return <><img src="/assets/bg_big2.webp" alt="" style={{position:"fixed",inset:0,width:"100%",height:"100%",objectFit:"cover"}}/>{playing?<LoadingCanvas onFinish={finish}/>:<button onClick={()=>setPlaying(true)} style={{position:"fixed",right:20,bottom:20,padding:"10px 18px",background:"#fff",color:"#222",border:"1px solid #777"}}>重播原版开屏</button>}</>;}createRoot(document.getElementById("root")!).render(<App/>);
''')
note(d,"原 LoadingCanvas.tsx 逐字节保留；外壳只增加结束后的重播按钮，并用同一彩色图接住开屏。保留边缘提取、随机线条、每帧 3 条线、500ms 停顿、彩色叠加与淡出。原组件不处理 resize，改变尺寸后请刷新。")
contact=(r/"src/components/sections/Contact.tsx").read_text(encoding="utf-8")
friends=re.search(r'  const friendLinks = (\[[\s\S]*?\n  \]);',contact).group(1)
d=base/"原站组件/恒星系联系方式";cp(r/"src/components/PlanetSystem.tsx",d/"源码/PlanetSystem.tsx")
for a in ["gitee.svg","bilibili.svg","lofter.svg"]:cp(r/"public/assets"/a,d/"assets"/a)
w(d/"源码/App.tsx",'''import React from "react";import {createRoot} from "react-dom/client";import PlanetSystem from "./PlanetSystem";
const friendLinks='''+friends+''';
function App(){return <main style={{minHeight:"100vh",background:"#000",color:"#fff"}}><div style={{height:780,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",width:760,height:760,left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}><PlanetSystem/></div></div><section id="contact" style={{maxWidth:760,margin:"auto",padding:24}}><h1>原站友链</h1>{friendLinks.map(f=><p key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.name} · {f.description}</a></p>)}</section></main>;}createRoot(document.getElementById("root")!).render(<App/>);''')
note(d,"PlanetSystem.tsx 未改动：3 条圆轨道、7 个真实入口、15/20/25 秒旋转、悬停暂停、邮箱复制均沿用原组件。外壳提供黑底和原站 5 条友链，接住原 #contact 锚点。轨道半径保持原值，小屏裁切未重新设计。")
d=base/"原站组件/服装卡片库";cp(r/"src/components/ui/animated-testimonials.tsx",d/"源码/animated-testimonials.tsx")
about=(r/"src/components/sections/About.tsx").read_text(encoding="utf-8")
data=re.search(r'const testimonials = \[[\s\S]*?\n\];',about).group(0)
w(d/"源码/服设数据.ts",data.replace("const testimonials","export const testimonials"))
cp(r/"src/components/sections/About.tsx",d/"原始出处/About.tsx");shutil.copytree(r/"public/assets/oc",d/"assets/oc",dirs_exist_ok=True)
w(d/"源码/App.tsx",'''import React from "react";import {createRoot} from "react-dom/client";import {AnimatedTestimonials} from "./animated-testimonials";import {testimonials} from "./服设数据";
createRoot(document.getElementById("root")!).render(<main style={{minHeight:"100vh",background:"#000",paddingTop:40}}><AnimatedTestimonials testimonials={testimonials}/></main>);''')
note(d,"原 AnimatedTestimonials 逐字节复制。8 套图片、标题、说明直接从 About.tsx 提取，保留堆叠旋转、跃动、前后按钮与文字渐显，只移除周围 ABOUT 场景。")
d=base/"原站组件/点阵交互";cp(r/"public/assets/logo/白画透明.png",d/"assets/logo/白画透明.png")
particle=contact[contact.index("class Particle {"):contact.index("const Contact:")]
mobile=contact[contact.index("  // 移动端点阵图"):contact.index("  // 初始化点阵图")]
desktop=contact[contact.index("  // 桌面端点阵图"):contact.index("  const handleMouseMove")]
def component(name,effect,ref):
 return f'''function {name}(){{
 const {ref}=useRef<HTMLCanvasElement>(null),particlesRef=useRef<Particle[]>([]),mouseRef=useRef({{x:-1000,y:-1000}}),animationRef=useRef<number|undefined>(undefined);
 {effect}
 const move=(e:React.PointerEvent<HTMLCanvasElement>)=>{{const c={ref}.current;if(!c)return;const b=c.getBoundingClientRect();mouseRef.current={{x:(e.clientX-b.left)*c.width/b.width,y:(e.clientY-b.top)*c.height/b.height}};}};
 return <canvas ref={{{ref}}} onPointerMove={{move}} onPointerDown={{move}} onPointerLeave={{()=>{{mouseRef.current={{x:-1000,y:-1000}};}}}} style={{{{width:"100%",height:"100%",display:"block",touchAction:"none",cursor:"crosshair"}}}}/>;
}}
'''
w(d/"源码/App.tsx",'''import React,{useRef,useEffect} from "react";import {createRoot} from "react-dom/client";
'''+particle+component("MobileParticles",mobile,"mobileCanvasRef")+component("DesktopParticles",desktop,"desktopCanvasRef")+'''
function App(){return <main style={{minHeight:"100vh",position:"relative",background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)"}}><div className="hidden lg:block" style={{height:"100vh",maxWidth:"calc(100vw - 384px)"}}><DesktopParticles/></div><div className="lg:hidden" style={{height:320}}><MobileParticles/></div><div style={{position:"absolute",top:32,left:32,color:"white",pointerEvents:"none"}}><h1 style={{fontFamily:"Times New Roman,serif",fontSize:60,fontWeight:"bold",margin:0}}>CONTACT</h1><p style={{fontSize:18,opacity:.7}}>Interactive Particle System</p></div></main>;}createRoot(document.getElementById("root")!).render(<App/>);''')
note(d,"直接提取 Contact.tsx 的 Particle 类、两段采样/动画算法和原白画透明 PNG。保留间距 6/4、粒子半径 2、排斥力 2.5、摩擦 .08、回弹 .01、感应半径 100/60 和原背景。桌面保留原右侧 384px 栏位尺寸约束，但移除统计等内容。必要隔离：桌面/手机分别使用自己的 refs，避免隐藏画布竞争同一份粒子数据；输入统一为 Pointer Events。没有用后续海底或 ASCII 实验替换原效果。")
print("Created 3 copied projects and 4 component templates.")

