"""Inventory local CodeHome pages without moving or executing their contents."""
from pathlib import Path
from datetime import datetime
import os,re,json,hashlib,collections,argparse,subprocess
from urllib.parse import quote

MAIN=Path(__file__).resolve().parents[1]
SIBLINGS=MAIN.parent/'CodeHome-independent-replicas'
HYBRID=SIBLINGS/'hybrid-4411-desktop-4401-books-4397-lamp-4411'
ROOTS=[('main','主项目',MAIN),('copies','独立副本',SIBLINGS),('integration','旧集成工作区',MAIN.parent/'CodeHome-integration-dev-ocean')]
SKIP={'.git','node_modules','.next','.local-tools','_next','__pycache__','.venv','.yarn','.agents','.claude','.spec-workflow','.codex-upstream-import-20261127','raw','_scratch'}
EXPLAIN={
'opening-history':'开屏与比较页历史归档。当前第四版已接入完整阶段成果，其余比较、视频、独立试验与备份按用途收纳，原 URL 保留。',
'opening-line-compare':'四份描线固定快照的临时比较，包含并排、单版放大和同时重播。两种未保存中间状态仅说明，不重建。',
'index-extended':'完整连续首页。包含电脑桌面、便签墙、书架阅读、追番、角色、联系与留言。当前已接入第四版四阶灰破风与穿镜。',
'decision-sample':'电脑、书本与吊灯组件实验，也是当前完整阶段页的有效依赖。',
'index-language':'早期黑白像素视觉语言与个人索引，不是当前完整阶段页。',
'opening-pixel-crossing-dither':'黑白像素穿镜的网点版备份，人物带规则抖色颗粒。',
'opening-pixel-crossing':'早期四阶灰去噪开屏副本。完整阶段页已采用描线比较第四版，本目录保留为历史。',
'opening-crossing':'历史破风开屏与正文转场实验，含穿镜、冲线、入海。',
'opening-lab':'蓝色赛车破风独立开屏与红蓝旧站对照。',
'opening-lab-race-v1-archive':'红色破风早期版本归档。',
'opening-lab-race-original-sketch':'使用旧站随机描线分布的红色赛车试验。',
'opening-experiments':'漫画分格、相册翻页、墨水扩散和拼图等历史开屏。',
'comic-press':'历史黑白漫画与纸上剧场方案。',
'wordless':'历史无字开屏与转场试验。',
'petal-book':'花与月的历史开屏方案。',
'wing-book':'白羽序章的历史开屏方案。',
'ink-run':'黑白短篇，破风、末班车、逆潮的历史试验。',
'visual-lab':'早期视觉实验综合页，采用状态待确认。',
'opening-bold-lab-20261227':'独立四方向，破风、纸雕灯箱、foil 全息色纸和沙画。foil 是后续翻面交互参考。',
'opening-directions-20261227':'破格条漫、击掌、四层画稿、雨停四个方向的提案与演示。',
'opening-foil-rush':'赛道烫印、光栅变奏、转速七号三种融合试验。',
'opening-foil-rush-ink':'金线显影，描线后翻成全息彩面。',
'opening-paper-studies':'原纸、厚纸装裱、局部覆膜的静态对照，含灰底白线和白底黑线。',
'opening-paper-worlds':'无边画纸、纸后有风、折入空间三种静态大场景。',
'opening-paper-light':'擦色、拉卷边、折叠交互。用户指出不符合 foil 预期，保留过程。',
'opening-paper-motion':'另一份纸面交互副本，自动显影、卷纸与折页，保留过程。',
'opening-foil-panorama':'将 foil 的旋转和翻面用于整屏画幅、异形人物纸、立体分层。',
'opening-four-review':'四版评审，金线显影、厚纸装裱、破风加穿镜、悬空长幅。附前三版交互视频。',
'opening-sensory-lab':'感光方向的独立开屏探索，采用状态待确认。',
'opening-review-SuUCO7':'开屏方向提案的导出副本，非新的完整网站。',
'full-redesign-preview':'较早的整站预览副本，含 Next.js 工程、public 资源与 docs 导出，非当前完整阶段基线。',
'full-redesign-experiment':'较早的整站实验副本，含文章、素材及设计演示，采用状态待确认。',
'V1-project-preview-options':'早期项目区方向试验与 V1 参考快照。',
'11-opening-crossing':'历史 Canvas 三版，穿镜、冲线、入海。4313 画板。',
'12-wordless':'历史 Canvas 无字版。',
'13-comic-press':'历史 Canvas 漫画版。',
'14-petal-book':'历史 Canvas 花与月。',
'15-wing-book':'历史 Canvas 白羽版。',
'16-ink-run':'历史 Canvas 破风、末班车、逆潮。4314 画板。',
}
records=[];excluded=collections.Counter()
def describe(rel,workspace):
 parts=Path(rel).parts
 for part in reversed(parts):
  if part in EXPLAIN:return EXPLAIN[part]
 if 'prototypes' in parts:return 'HTML Canvas 自包含评审快照，版本号保留演变过程。'
 if '重要参考' in parts:return '第三方参考或原站组件素材，不能视为当前站点方案。'
 if 'CODEX升级2' in parts:return '第二轮海洋、角色、字符、水波、灯光或联系区模块试验，具体内容见标题与相邻说明。'
 if 'CODEX升级' in parts:return '海洋纵深、潜艇舱室、项目、追番与联系区原型，具体内容见标题。'
 if 'CLAUDE升级' in parts:return '海洋背景、下潜转场、样本舱、观测室及海底遗迹模块试验。'
 if 'DS升级' in parts:return '另一组水波、加载、灯光与联系区原型。'
 if parts[0]=='docs':return '旧站 Next.js 静态导出页面，用于部署产物对照，源代码在 src。'
 if parts[0]=='public':return '站点资源目录内的嵌入内容或小工具，不是整站首页。'
 if workspace=='integration':return '旧整合工作区中的页面副本，未作为当前运行源。'
 return '按文件标题与路径收录，具体采用状态待确认。'
def category(rel,suffix,description):
 p=Path(rel).parts
 if '重要参考' in p or any(n in p for n in ['references','reference','vendor','上游源码','kenney_watercraft-pack','ascii-logo-upstream','LICENSES']):return '参考与许可'
 if p[0]=='docs':return '旧站构建输出'
 if suffix=='.md':return '说明与总结'
 if suffix=='.mp4':return '视频'
 if suffix in ['.tsx','.jsx']:return '原站源码'
 if 'prototypes' in p:return 'Canvas 评审快照'
 if any(x in p for x in ['index-extended','index-language','full-redesign-preview','full-redesign-experiment']):return '整站与布局'
 if 'decision-sample' in p or any(x in p for x in ['CODEX升级','CODEX升级2','CLAUDE升级','DS升级']):return '模块与专题实验'
 if any(x.startswith('opening-') for x in p) or any(x in p for x in ['wordless','comic-press','petal-book','wing-book','ink-run']):return '开屏实验'
 if p[0]=='public':return '嵌入页与资源'
 return '其他页面'
for key,label,root in ROOTS:
 if not root.exists():continue
 for parent,dirs,files in os.walk(root):
  for d in dirs:
   if d in SKIP:excluded[d]+=1
  dirs[:]=sorted(d for d in dirs if d not in SKIP)
  for filename in sorted(files):
   f=Path(parent)/filename;ext=f.suffix.lower()
   if ext not in ['.html','.md','.mp4'] and not (filename in ['page.tsx','page.jsx'] and 'src/app' in f.as_posix()):continue
   rel=f.relative_to(root).as_posix()
   if '/project-index/' in '/'+rel:continue
   if ext=='.mp4' and ('part' in filename or not ('opening-four-review/video/' in rel and '交互' in filename)):continue
   try:data=f.read_bytes()
   except OSError:continue
   sha=hashlib.sha256(data).hexdigest()
   title=filename;headings=[]
   if ext!='.mp4':
    txt=data.decode('utf-8-sig',errors='replace')
    clean=re.sub(r'data:[^\s"\x27)]+','[embedded]',txt)
    if ext=='.html':
     t=re.search(r'<title[^>]*>(.*?)</title>',clean,re.S|re.I)
     if t:title=re.sub(r'<[^>]+>|\s+',' ',t.group(1)).strip()
     headings=[re.sub(r'<[^>]+>','',s).strip()[:90] for s in re.findall(r'<h[12][^>]*>(.*?)</h[12]>',clean,re.S|re.I)[:5]]
    elif ext=='.md':
     t=re.search(r'^#\s+(.+)',txt,re.M)
     if t:title=t.group(1).strip()
     headings=re.findall(r'^##\s+(.+)',txt,re.M)[:6]
   desc=describe(rel,key)
   cat=category(rel,ext,desc)
   actual=f.as_posix()
   workspace=label
   if key=='copies':workspace='工作副本' if rel.startswith(HYBRID.name+'/') else '独立副本'
   group=rel.split('/')[0]
   if key=='copies' and rel.startswith(HYBRID.name+'/'):
    group=rel.split('/')[1] if '/' in rel else group
   elif group=='design-samples':group=rel.split('/')[1] if '/' in rel else group
   if 'opening-research/experiments/' in rel:group=rel.split('opening-research/experiments/')[1].split('/')[0]
   state='历史 / 待确认'
   if cat=='参考与许可':state='参考素材'
   if cat=='旧站构建输出':state='构建产物'
   if '/index-extended/index.html' in actual:state='完整阶段基线'
   if '/opening-pixel-crossing/index.html' in actual:state='历史独立试验'
   if '/opening-pixel-crossing-dither/' in actual:state='先前备份'
   if 'opening-four-review' in actual:state='四版评审归档'
   if '/opening-research/' in actual and state=='历史 / 待确认':state='归档副本'
   if '/decision-sample/' in actual:state='阶段页依赖 / 组件'
   if '/opening-line-compare/' in actual:state='历史描线对照'
   if '/opening-line-compare/snapshots/v4.html' in actual:state='已接入来源快照';desc='当前阶段开屏的来源。原站描线逻辑、炭笔笔触、局部补发和眼部清理，07 保持原样。独立页正文属于演示。'
   if '/index-extended/pixel-opening.html' in actual:state='当前阶段开屏';desc='已用于完整阶段成果的四阶灰破风与穿镜开屏，第四版来源。'
   if '/opening-history/' in actual:state='历史归档入口'
   if '/opening-history/backups/' in actual:state='接入前备份'
   if '/landing-lab/' in actual:
    name=f.name
    if name=='index.html':state='首页实验整理入口';desc='上一轮四条路线继续保留。第二轮按技术储备与历史实验分类。'
    elif name.startswith('studio-'):state='上一轮 / 保留';desc='四条整站优化路线，保留对照，尚未选定最终方案。'
    elif name in ('wild-mist.html','wild-rail.html'):state='技术储备';desc='云海邮局或零点环线，保留场景和交互供后续复用。'
    elif name.startswith('wild-'):state='第二轮 / 历史实验';desc='第二轮实验与完整历史评审。云海邮局和零点环线另列为技术储备。'
    elif name in ('rain-cut-ink.html','rain-cut-moon.html','rain-cut-rail.html','azure-signal.html'):state='初始候选 / 保留'
    else:state='首页历史实验'
   rec={'id':len(records),'title':title,'path':actual,'relative':rel,'workspace':workspace,'root':key,'group':group,'category':cat,'state':state,'description':desc,'headings':headings,'hash':sha,'bytes':len(data),'modified':datetime.fromtimestamp(f.stat().st_mtime).strftime('%Y-%m-%d %H:%M'),'file':f.as_uri()}
   if ext=='.md':rec['excerpt']=txt[:16000]
   # HTTP links only target the file actually served from the active worktree.
   if f.is_relative_to(HYBRID):
    rp=f.relative_to(HYBRID).as_posix()
    if rp.startswith(('design-samples/','public/')) and ext in ['.html','.mp4']:rec['http']='http://127.0.0.1:4412/'+quote(rp,safe='/')
   records.append(rec)
byhash=collections.defaultdict(list)
for r in records:byhash[r['hash']].append(r)
def rank(r):
 return (0 if r['root']=='copies' and r['path'].startswith(HYBRID.as_posix()+'/') else 1 if r['root']=='main' else 2 if r['root']=='copies' else 3,r['path'].count('/'),r['path'])
for siblings in byhash.values():
 siblings.sort(key=rank)
 for r in siblings:r['canonical']=siblings[0]['id'];r['duplicates']=len(siblings)
stats={'files':len(records),'unique':len(byhash),'extraCopies':len(records)-len(byhash),'categories':dict(collections.Counter(r['category'] for r in records)),'roots':dict(collections.Counter(r['workspace'] for r in records)),'excluded':dict(excluded)}
def gitinfo(path):
 try:
  result=subprocess.run(['git','-C',str(path),'status','--short','--branch','--untracked-files=no'],capture_output=True,encoding='utf8',timeout=6)
  return result.stdout.strip()[:500] if result.returncode==0 else '非 Git 工作区'
 except Exception:return '未检查'
payload={'generated':datetime.now().astimezone().isoformat(timespec='seconds'),'roots':[{'id':k,'label':l,'path':p.as_posix(),'git':gitinfo(p)} for k,l,p in ROOTS],'stats':stats,'items':records}
out=MAIN/'design-samples/project-index'
out.mkdir(parents=True,exist_ok=True)
encoded=json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace('</',r'<\/')
(out/'catalog.js').write_text('window.PROJECT_CATALOG='+encoded+';\n',encoding='utf8',newline='\n')
# Machine-readable full physical inventory.
(out/'inventory.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n')
report=f"""# CodeRains 页面与副本盘点

盘点时间为 {payload['generated']}。本次保存现有文件与路径，当前第四版已接入完整阶段成果。其余开屏按历史对照与备份整理。

共收录 {stats['files']} 个实体文件，按 SHA-256 区分为 {stats['unique']} 组内容，另有 {stats['extraCopies']} 份字节相同副本。标题相同、内容不同的文件不合并。

## 当前应从哪里进入

| 用途 | 位置 | 内容与边界 |
| --- | --- | --- |
| 全部入口 | [总索引](index.html) | 搜索全部清单并查看相同内容的保存位置 |
| 完整阶段成果 | [index-extended](../index-extended/index.html?view=continuous) | 当前完整网站改版，电脑、便签、书本、角色与联系等全页面，已接入第四版四阶灰破风与穿镜 |
| 当前开屏来源 | [第四版来源快照](../opening-line-compare/snapshots/v4.html) | 已接入完整阶段页，独立页用于参照 |
| 历史集中入口 | [开屏与比较页归档](../opening-history/index.html) | 其余实验、对照、视频与备份，原 URL 保留 |
| 先前开屏 | [网点版备份](../opening-pixel-crossing-dither/index.html) | 先前像素化版本，人物带规则网点 |
| 四版对比 | [四版评审](../opening-research/experiments/opening-four-review/index.html) | 金线显影、白纸厚裱、破风加穿镜、悬空长幅 |
| 视频 | [三版交互视频](../opening-research/experiments/opening-four-review/video/index.html) | 前三版开场与操作视频 |
| 已部署旧站 | https://www.coderains.cn/ | 本次未验证与本地源码逐文件一致 |

## 仓库与独立副本的关系

- D:/桌面/CodeHome 是主 Git 工作区，当前分支 dev/ocean-redesign。
- CodeHome-independent-replicas/hybrid-4411-desktop-4401-books-4397-lamp-4411 是运行中的开发 worktree，4412 当前从此处提供网站页面。当前阶段页和开屏在主项目与此工作副本同步保存。
- CodeHome-integration-dev-ocean 是更早的集成 worktree，内容保留作历史，不能据目录名判断为最新。
- CodeHome-independent-replicas 下 opening-* 目录是独立文件副本。部分已复制进 opening-research/experiments，原路径继续保留。
- full-redesign-preview、full-redesign-experiment、V1-project-preview-options 是更早的整站或项目区副本，采用状态待确认。

## 内容分类

| 分类 | 文件数 |
| --- | --- |
"""
for name,count in stats['categories'].items():report+=f"| {name} | {count} |\n"
report+="""
## 目录内容

| 目录 | 主要内容 |
| --- | --- |
| src/app、src/components | 旧站 Next.js 页面与组件源码 |
| docs | 静态导出 HTML、文章与依赖，作为部署产物对照，不能作为另一个新设计 |
| public | 站点资源、嵌入动画与工具页 |
| design-samples/index-extended | 当前完整阶段页 |
| design-samples/decision-sample | 阶段页实际引用的电脑、文章、吊灯组件，整理时保留路径 |
| design-samples/index-language、archive | 早期布局、方向、像素索引和样板 |
| design-samples/opening-lab | 蓝色赛车破风独立演出及旧站、红色、蓝色对照 |
| design-samples/opening-lab-race-* | 红色破风与描线方式的历史版本 |
| design-samples/opening-crossing | 穿镜、冲线、入海三个历史转场 |
| design-samples/wordless、comic-press、petal-book、wing-book、ink-run | 无字、漫画、花月、白羽、黑白短篇等开屏历史 |
| design-samples/opening-experiments、visual-lab | 漫画分格、相册、墨水、拼图和综合视觉试验 |
| design-samples/opening-research | 最近八组研究归档、四版评审与最终视频 |
| prototypes/01–10 | 电脑便签、共享元素转场、阅读布局、分组、书本、角色快照 |
| prototypes/11–16 | 开屏转场、无字、漫画、花月、白羽、黑白短篇评审 |
| CODEX升级 | 下潜、海洋纵深、潜艇舱室、追番、联系区等模块原型，含原型索引和验证报告 |
| CODEX升级2 | 灯与星、观测舱、墨浪、字符潮汐、水开、雨滴、水波、角色叙事和联系区试验 |
| CLAUDE升级 | 海洋背景、下潜转场、混合样本舱、深海观测、海底遗迹 |
| DS升级 | 雨滴水波、加载、灯光及海底遗迹联系区的另一组试验 |
| 重要参考 | 上游参考、原站组件与素材。本地 HTML 不代表已选择的网站方向 |
| 全面升级*.md、README、各目录说明 | 阶段规划、索引、设计说明、实现记录、来源与许可，具体是否仍适用需对照当前需求 |

## 按保存位置统计

"""
for name,count in stats['roots'].items():report+=f"- {name}共 {count} 个文件。\n"
report+="""
## 查看限制与更新

索引默认合并内容完全相同的副本，并隐藏参考、许可与旧站构建输出。关闭对应选项即可看全。Markdown 说明可在详情中阅读收录的前 16,000 字符，完整内容从原文件打开。

HTTP 页面只提供 4412 当前工作副本的既有可访问入口。其他目录可在本地索引中打开，或复制文件路径，不扩展现有服务器的文件访问权限。源码组件需要开发环境，单独打开 TSX 只能查看源文件。独立副本中依赖本地服务器的页面需要按各自说明运行，索引不代表其依赖已启动。

没有运行全部历史项目，也没有逐页验收其交互。描述依据文件标题、页内标题、目录及会话中已明确用途。状态待确认的条目保留这一标记。

扫描跳过 node_modules、.next、_next、.git、.local-tools、临时下载、自动化配置模板、scratch、录屏原片等目录。包含 docs 中的 HTML，但跳过其中的 _next 运行资源。未纳入 MP4 参考影片，只纳入本轮评审最终视频。

在主项目运行 python scripts/build-project-catalog.py 重新生成数据。本次接入当前第四版开屏，并按用途整理历史入口与说明。原实验文件和路径保留，本轮尚未提交 Git。
"""
(out/'REPORT.md').write_text(report,encoding='utf8',newline='\n')
# The preview service runs from the worktree, keep the same index available there.
if HYBRID.exists() and MAIN.resolve()!=HYBRID.resolve():
 import shutil
 destination=HYBRID/'design-samples/project-index'
 destination.mkdir(parents=True,exist_ok=True)
 for name in ['index.html','index.css','index.js','catalog.js','inventory.json','REPORT.md']:
  source=out/name
  if source.exists():shutil.copyfile(source,destination/name)
print(json.dumps(stats,ensure_ascii=False))
print('Catalog written',out)

