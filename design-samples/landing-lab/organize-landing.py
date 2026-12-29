from pathlib import Path
import shutil
lab=Path(__file__).resolve().parent
old=lab/'index.html'
if not (lab/'history-review.html').exists():
    shutil.copyfile(old,lab/'history-review.html')
old.write_text((lab/'organize-home.html').read_text(encoding='utf8'),encoding='utf8')
p=lab/'wild-review.html'
s=p.read_text(encoding='utf8')
s=s.replace('<h1>你想怎么<span>进来？</span></h1>','<h1>第二轮 · 历史评审</h1><p>云海邮局与零点环线列为技术储备。盲印与 07 号维修区暂不继续推进。<a href="index.html">返回整理索引 ↗</a></p>')
s=s.replace("['ink','盲印'","['ink','盲印 · 历史实验'").replace("['mist','云海邮局'","['mist','云海邮局 · 技术储备'").replace("['rail','零点环线'","['rail','零点环线 · 技术储备'").replace("['blue','07 号维修区'","['blue','07 号维修区 · 历史实验'")
p.write_text(s,encoding='utf8')
p=lab/'studio-review.html'
s=p.read_text(encoding='utf8').replace('<h1>同一座站，四种光。</h1>','<h1>同一座站，四种光。</h1><p>上一轮四条路线均继续保留，尚未选定最终方案。<a href="index.html">返回整理索引 ↗</a></p>')
p.write_text(s,encoding='utf8')
root=lab.parents[1]
p=root/'design-samples/project-index/index.js'
s=p.read_text(encoding='utf8').replace('const pinData=[','''const pinData=[
['首页与转场整理索引','上一轮四条路线继续保留。云海邮局、零点环线列为技术储备，第二轮其余方向归入历史实验。','/landing-lab/index.html','当前实验入口'],''',1)
p.write_text(s,encoding='utf8')
p=root/'scripts/build-project-catalog.py'
s=p.read_text(encoding='utf8')
needle="   rec={'id':len(records)"
insert="""   if '/landing-lab/' in actual:
    name=f.name
    if name=='index.html':state='首页实验整理入口';desc='上一轮四条路线继续保留。第二轮按技术储备与历史实验分类。'
    elif name.startswith('studio-'):state='上一轮 / 保留';desc='四条整站优化路线，保留对照，尚未选定最终方案。'
    elif name in ('wild-mist.html','wild-rail.html'):state='技术储备';desc='云海邮局或零点环线，保留场景和交互供后续复用。'
    elif name.startswith('wild-'):state='第二轮 / 历史实验';desc='第二轮实验与完整历史评审。云海邮局和零点环线另列为技术储备。'
    elif name in ('rain-cut-ink.html','rain-cut-moon.html','rain-cut-rail.html','azure-signal.html'):state='初始候选 / 保留'
    else:state='首页历史实验'
"""
assert needle in s
s=s.replace(needle,insert+needle,1)
p.write_text(s,encoding='utf8')
dest=Path(r'D:/桌面/CodeHome-independent-replicas/hybrid-4411-desktop-4401-books-4397-lamp-4411/design-samples/landing-lab')
for name in ['index.html','history-review.html','studio-review.html','wild-review.html','README.md']:
    shutil.copyfile(lab/name,dest/name)
