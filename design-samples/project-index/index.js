(()=>{
const data=window.PROJECT_CATALOG
const $=s=>document.querySelector(s)
if(!data){$('#list').textContent='清单数据尚未生成，请运行 scripts/build-project-catalog.py。';return}
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const isLocal=location.protocol==='file:'
const records=data.items,byid=new Map(records.map(r=>[r.id,r]))
const special=new Set(['参考与许可','旧站构建输出'])
let page=0,filtered=[],timer
const size=45
function toast(s){$('#toast').textContent=s;$('#toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('#toast').style.display='none',2300)}
async function copy(s){
 try{await navigator.clipboard.writeText(s);toast('路径已复制')}
 catch{const box=document.createElement('textarea');box.value=s;document.body.append(box);box.select();document.execCommand('copy');box.remove();toast('路径已复制')}
}
function target(r){return isLocal?r.file:r.http||null}
function details(id){
 const r=byid.get(id),siblings=records.filter(x=>x.hash===r.hash)
 $('#detail-title').textContent=r.title
 $('#detail-content').innerHTML='<p>'+escape(r.description)+'</p><p>'+escape(r.category)+' / '+escape(r.state)+'</p>'+(r.headings.length?'<p>页内标题　'+r.headings.map(escape).join(' / ')+'</p>':'')+'<p>下列 '+siblings.length+' 个文件的字节内容完全相同。</p>'+siblings.map(s=>'<div class="duplicate"><p><b>'+escape(s.workspace)+' / '+escape(s.group)+'</b></p><p class="path">'+escape(s.path)+'</p><p>'+escape(s.modified)+'　'+Math.round(s.bytes/1024)+' KB</p><div class="rowactions">'+links(s)+'</div></div>').join('')+(r.excerpt?'<h3 style="margin-top:24px">说明文档预览</h3><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.8 inherit">'+escape(r.excerpt)+'</pre>':'')
 $('#detail').showModal()
}
function links(r){
 const url=target(r)
 return (url?'<a href="'+escape(url)+'" target="_blank" rel="noopener">'+(r.category==='说明与总结'||r.category==='原站源码'?'打开文件':'打开页面')+' ↗</a>':'<button data-local="'+r.id+'">本地打开</button>')+'<button data-copy="'+r.id+'">复制路径</button>'
}
const active=records.filter(r=>r.path.includes('/'+(data.activeWorkspaceName||'hybrid-4411-desktop-4401-books-4397-lamp-4411')+'/'))
const find=s=>active.find(r=>r.path.endsWith(s))||records.find(r=>r.path.endsWith(s))
const pinData=[
['完整新版阶段成果','正式改版基线，包含电脑、便签墙、台灯、书架阅读、追番、自设、联系与留言区域。','/design-samples/index-extended/index.html','完整网站基线'],
['首页与转场整理索引','集中查看四条保留路线、两项技术储备与历次实验，尚未选定最终首页。','/landing-lab/index.html','当前实验入口'],
['暂停归档 · color 网页尝试','参考 color 素材制作的网页实验，当前阶段暂不延续，仅保留用于回看。','/chroma/index.html','暂停归档'],
['整站路线主评审 · studio review','当前最有价值的整站比较页，可切换章节、电脑和手机画面，优先用于判断整体方向。','/landing-lab/studio-review.html','主要评审入口'],
['辅助技术储备 · 云海邮局','山谷、缆车和时间调节交互，仅在需要借用局部机制时参考。','/landing-lab/wild-mist.html','辅助储备'],
['辅助技术储备 · 零点环线','夜行车厢、移动城市和站点导航，仅在需要借用局部机制时参考。','/landing-lab/wild-rail.html','辅助储备'],
['开屏与比较页历史归档','旧比较页、视频、独立实验和接入备份集中查找。最新首页历史实验从整理索引进入。','/opening-history/index.html','历史入口']
]
for(const [title,desc,suffix,state] of pinData){
 const r=find(suffix),url=r?target(r):null
 $('#pins').insertAdjacentHTML('beforeend','<article class="pin"><small>'+escape(state)+'</small><h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p>'+(r?(url?'<a href="'+escape(url)+(suffix.includes('index-extended')?'?view=continuous':'')+'" target="_blank" rel="noopener">打开 ↗</a>':'<button data-local="'+r.id+'">查看路径</button>'):'<small>当前扫描范围未发现该文件</small>')+'</article>')
}
$('#pins').insertAdjacentHTML('beforeend','<article class="pin"><small>已经部署的旧站</small><h3>coderains.cn</h3><p>线上旧版入口。部署内容与本地源码是否完全相同，本次未做逐页验证。</p><a href="https://www.coderains.cn/" target="_blank" rel="noopener">访问旧站 ↗</a></article><article class="pin"><small>HTML Canvas 历史评审</small><h3>按版本保留的画板</h3><p>4312 为主画板，4313 为穿镜等历史转场，4314 为黑白短篇。需要一键连接脚本启动。</p><div><a href="http://127.0.0.1:4312/" target="_blank" rel="noopener">主画板</a>　<a href="http://127.0.0.1:4313/" target="_blank" rel="noopener">4313</a>　<a href="http://127.0.0.1:4314/" target="_blank" rel="noopener">4314</a></div></article>')
for(const field of ['category','workspace','state','group']){
 const select=$('#'+field)
 const values=[...new Set(records.map(r=>r[field]))].sort((a,b)=>a.localeCompare(b,'zh-CN'))
 values.forEach(v=>{const o=document.createElement('option');o.value=o.textContent=v;select.append(o)})
 select.onchange=()=>render(true)
}
const stats=data.stats
$('#stats').innerHTML=[[stats.files,'个实体文件'],[stats.unique,'组不同内容'],[stats.extraCopies,'份完全相同副本']].map(([n,t])=>'<div><b>'+n+'</b><span>'+t+'</span></div>').join('')
$('#scan').textContent='盘点时间　'+new Date(data.generated).toLocaleString('zh-CN')+'　｜　分类说明含人工整理，状态不等于已采用'
$('#roots').innerHTML='<ul>'+data.roots.map(r=>'<li>'+escape(r.label)+'　<code>'+escape(r.path)+'</code></li>').join('')+'</ul>'
const local='file:///'+data.roots.find(r=>r.id==='main').path+'/design-samples/project-index/index.html'
$('#local-index').href=local
function render(reset=false){
 if(reset)page=0
 const q=$('#search').value.toLowerCase().trim(),dedup=$('#dedup').checked,aux=$('#aux').checked
 const seen=new Set()
 // Prefer the canonical workspace before grouping duplicates.
 const sorted=records.slice().sort((a,b)=>(a.id===a.canonical?0:1)-(b.id===b.canonical?0:1)||a.path.localeCompare(b.path,'zh-CN'))
 filtered=sorted.filter(r=>{
  if(!aux&&special.has(r.category))return false
  for(const field of ['category','workspace','state','group'])if($('#'+field).value&&$('#'+field).value!==r[field])return false
  if(q&&!(r.title+' '+r.path+' '+r.description+' '+r.headings.join(' ')).toLowerCase().includes(q))return false
  if(dedup&&seen.has(r.hash))return false
  seen.add(r.hash);return true
 })
 filtered.sort((a,b)=>{
  const priority=s=>['完整阶段基线','当前独立试验','四版评审归档','阶段页依赖 / 组件','归档副本'].indexOf(s)
  const aa=priority(a.state),bb=priority(b.state)
  return (aa<0?8:aa)-(bb<0?8:bb)||a.group.localeCompare(b.group,'zh-CN')||a.path.localeCompare(b.path,'zh-CN')
 })
 const pages=Math.max(1,Math.ceil(filtered.length/size));page=Math.min(page,pages-1)
 $('#count').textContent='当前显示 '+filtered.length+' '+(dedup?'组内容':'个文件')+'　/　完整清单 '+stats.files+' 个文件'
 $('#list').innerHTML=filtered.slice(page*size,(page+1)*size).map(r=>'<article class="record"><div><div class="titleline"><h3>'+escape(r.title)+'</h3><span class="state">'+escape(r.state)+'</span></div><p>'+escape(r.description)+'</p><div class="path">'+escape(r.path)+'</div><div class="meta">'+escape(r.category)+'　/　'+escape(r.workspace)+'　/　'+escape(r.group)+'　/　'+escape(r.modified)+'</div></div><div class="rowactions">'+links(r)+'<button data-detail="'+r.id+'">'+(r.duplicates>1?'查看 '+r.duplicates+' 个副本':'详情')+'</button></div></article>').join('')||'<p class="empty">没有匹配项，可以清空筛选或包含参考与构建输出后重试。</p>'
 $('#paging').textContent=(page+1)+' / '+pages
 $('#prev').disabled=page===0;$('#next').disabled=page>=pages-1
}
$('#search').oninput=()=>render(true)
$('#dedup').onchange=$('#aux').onchange=()=>render(true)
$('#prev').onclick=()=>{page--;render();$('#browse').scrollIntoView()}
$('#next').onclick=()=>{page++;render();$('#browse').scrollIntoView()}
$('#reset').onclick=()=>{$('#search').value='';for(const f of ['category','workspace','state','group'])$('#'+f).value='';$('#dedup').checked=true;$('#aux').checked=false;render(true)}
document.addEventListener('click',e=>{
 const copyButton=e.target.closest('[data-copy]'),detail=e.target.closest('[data-detail]'),local=e.target.closest('[data-local]')
 if(copyButton)copy(byid.get(+copyButton.dataset.copy).path)
 if(detail)details(+detail.dataset.detail)
 if(local)details(+local.dataset.local)
})
$('#close').onclick=()=>$('#detail').close()
$('#detail').onclick=e=>{if(e.target===$('#detail'))$('#detail').close()}
render()
})()
