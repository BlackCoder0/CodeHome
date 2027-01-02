(()=>{
const host=document.querySelector('#landing'),el=s=>host.querySelector(s)
const previous=el('#prev'),credit=el('#credit'),tone=el('#tone')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const shuffle=a=>{
 const result=[...a]
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[result[i],result[j]]=[result[j],result[i]]
 }
 return result
}
const titles=['骑车去街角','靠窗的位置','书架之间','今天买点菜','一起赶稿','开饭了','下班路上','海边合照','晚餐聚会','碰个杯','刚出炉']
const local=window.film.map((id,i)=>({id,title:titles[i],url:'scene'+i+'.webp',source:'https://images.unsplash.com/photo-'+id})).filter((_,i)=>[0,1,4,6,7,8].includes(i))
const past=get('film-recent',[])
const shown=new Set(past),failed=new Set(),pending=new Set()
let deck=shuffle(local).sort((a,b)=>past.includes(a.id)-past.includes(b.id))
let history=[],cursor=-1,current,enabled=false,frame,wantsNext=false
const ready=[],web=[]
// Read the same centre-cropped portion the two background layers display.
const canvas=document.createElement('canvas')
canvas.width=80;canvas.height=56
const ctx=canvas.getContext('2d',{willReadFrequently:true})
let pixels
function measure(){
 if(!current)return
 const image=current.image,w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight)
 const sw=w/scale,sh=h/scale
 ctx.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)/2,sw,sh,0,0,80,56)
 pixels=ctx.getImageData(0,0,80,56).data
 host.sample()
}
function average(cx,cy,rx,ry){
 const sums=[0,0,0]
 let count=0
 for(let y=0;y<56;y++)for(let x=0;x<80;x++){
  const weight=Math.max(0,1-Math.abs(x/80-cx)/rx)*Math.max(0,1-Math.abs(y/56-cy)/ry)
  if(!weight)continue
  count+=weight
  for(let i=0;i<3;i++)sums[i]+=pixels[(y*80+x)*4+i]*weight
 }
 return sums.map(x=>Math.round(x/(count||1)))
}
function tint(){
 frame=0
 const pos=host.position
 if(!pixels||!pos)return
 const w=host.clientWidth,h=host.clientHeight
 const x=(pos.x+pos.pw*.5)/w,y=Math.min(.85,Math.max(.15,(pos.y+pos.ph*.23)/h))
 const colors=[-.23,-.12,0,.12,.23].map(offset=>average(Math.min(.99,Math.max(.01,x+offset)),y,.11,.27))
 const rgb=colors[2],mean=(rgb[0]+rgb[1]+rgb[2])/3
 el('.meter label').textContent='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()
 el('.meter').querySelectorAll('b').forEach((b,i)=>b.style.background='rgb('+colors[i]+')')
 // Modulate only the ink layer, preserving its alpha and the actual photo.
 const matrix=[]
 for(let i=0;i<3;i++){
  const bias=Math.max(-.14,Math.min(.14,(rgb[i]-mean)/350))
  const row=[0,0,0,0,enabled?.03+bias*.28:0]
  row[i]=enabled?.87+mean/1900+bias:1
  matrix.push(...row)
 }
 el('#matrix').setAttribute('values',matrix.join(' ')+' 0 0 0 1 0')
 const light=average(.26,.42,.23,.15)
 host.classList.toggle('sunny',light[0]*.3+light[1]*.59+light[2]*.11>158)
}
host.sample=()=>{if(!frame)frame=requestAnimationFrame(tint)}
new ResizeObserver(measure).observe(host)
tone.onclick=()=>{enabled=!enabled;host.classList.toggle("borrow",enabled);tone.setAttribute('aria-pressed',enabled);tone.textContent=enabled?'[ 借色 ]':'[ 原色 ]';host.sample()}
async function decode(photo){
 const image=new Image()
 let url=photo.url
 const remote=url.startsWith('https:')
 if(remote){
  const response=await fetch(url,{signal:AbortSignal.timeout(8500),referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('photo unavailable')
  url=URL.createObjectURL(await response.blob())
 }
 try{
  image.src=url
  await image.decode()
  if(image.naturalWidth<850)throw Error('small')
  if(remote){
   const probe=document.createElement('canvas')
   probe.width=32;probe.height=24
   const g=probe.getContext('2d')
   g.drawImage(image,0,0,32,24)
   const samples=g.getImageData(0,0,32,24).data
   let blank=0
   for(let j=0;j<samples.length;j+=4){
    const sum=samples[j]+samples[j+1]+samples[j+2]
    if(sum>724||sum<28)blank++
   }
   if(blank>360)throw Error('blank frame')
  }
  return {...photo,url,image}
 }catch(error){
  if(remote)URL.revokeObjectURL(url)
  throw error
 }
}
let filling=false
async function fill(){
 if(filling)return
 filling=true
 try{
  if(!deck.length)deck=shuffle(local).filter(p=>p.id!==current?.id&&!ready.some(q=>q.id===p.id)).sort((a,b)=>past.slice(0,7).includes(a.id)-past.slice(0,7).includes(b.id))
  const batch=deck.splice(0,Math.max(0,4-ready.length))
  await Promise.allSettled(batch.map(async p=>{
   const photo=await decode(p)
   ready.push(photo)
   if(!current||wantsNext)advance()
  }))
 }finally{filling=false;if(ready.length<2)setTimeout(fill,200)}
}
async function show(photo){
 await host.changeScene(()=>{
 current=photo
 host.style.setProperty('--photo','url('+JSON.stringify(photo.url)+')')
 host.style.setProperty('--focus','50%')
 el('#location').textContent=String(cursor+1).padStart(2,'0')+'  /  '+photo.title
 credit.textContent=photo.by||'Unsplash ↗'
 credit.href=photo.source
 previous.disabled=cursor===0
 past.unshift(photo.id);past.length=Math.min(120,past.length)
 shown.add(photo.id)
 save('film-recent',past)
 measure()
 })
}
function advance(){
 if(host.changing)return
 const candidates=web.length?web:ready
 const photo=candidates.splice(Math.floor(Math.random()*candidates.length),1)[0]
 if(!photo){
  wantsNext=true
  el('#next').textContent='取景中…'
  fill();replenish();return
 }
 wantsNext=false
 el('#next').textContent='换一景 →'
 // Previous navigates history. Next always draws a fresh candidate.
 for(const old of history.splice(cursor+1))if(old.url.startsWith('blob:'))URL.revokeObjectURL(old.url)
 history.push(photo)
 if(history.length>10){
  const old=history.shift()
  if(old.url.startsWith('blob:'))URL.revokeObjectURL(old.url)
 }
 cursor=history.length-1
 show(photo)
 fill()
 replenish()
}
previous.onclick=()=>{if(cursor>0&&!host.changing)show(history[--cursor])}
el('#next').onclick=advance
const seeds=window.photoSeed||{}
const queries=['people buying vegetables market','street food vendor serving','friends eating outdoor cafe','people waiting bus stop','neighbors walking residential street','people shopping small grocery','cyclists commuting street','bakery customer','people chatting cafe']
let searchDeck=shuffle(queries)
const pageCounts=Object.fromEntries(Object.entries(seeds).map(([q,v])=>[q,v.page_count||1]))
const visits=get('film-search-pages-v2',{})
let pool=[],loading=false,searching=false,retryAt=Number(get('film-gallery-retry-v2',0)),timer
function eligible(p){
 return p&&!p.mature&&p.category==='photograph'&&['by','by-sa','pdm','cc0'].includes(p.license)&&(!p.width||p.width>=850)&&(!p.height||p.width/p.height>=1.15)&&/^https:\/\//.test(p.url)&&/^https:\/\//.test(p.foreign_landing_url)&&! /infographic|diagram|screenshot|poster|illustration|map of|collage|menu board|bus stop flag|signage|empty interior|still life/i.test(p.title)
}
function merge(items){
 const unique=new Map([...pool,...items].filter(eligible).filter(p=>!shown.has(p.id)&&!failed.has(p.id)).map(p=>[p.id,p]))
 pool=shuffle([...unique.values()])
 save('film-gallery-pool-v2',pool.slice(0,240))
}
const activityPattern=/people|customer|vendor|shopping|eating|waiting|walking|commut|family|friends|pedestrian/i
merge([...get('film-gallery-pool-v2',[]).filter(p=>p.activity||activityPattern.test(p.title)),...(window.dailySeed||[])])
const categories=['People at markets','Street food vendors','People shopping','People in cafés','People in parks','People eating','Pedestrians','People in trams']
let categoryDeck=shuffle(categories),commonsLoading=false,commonsRetry=0
const cursors=get('film-commons-pages-v1',{})
if(!cursors['Street markets']&&window.commonsSeed?.continue)cursors['Street markets']=window.commonsSeed.continue
const plain=html=>new DOMParser().parseFromString(html||'','text/html').body.textContent.trim()
async function searchCommons(){
 if(commonsLoading||Date.now()<commonsRetry)return
 commonsLoading=true
 if(!categoryDeck.length)categoryDeck=shuffle(categories)
 const category=categoryDeck.pop()
 try{
  const params=new URLSearchParams({action:'query',format:'json',origin:'*',generator:'categorymembers',gcmtitle:'Category:'+category,gcmtype:'file',gcmlimit:20,prop:'imageinfo',iiprop:'url|extmetadata|size',iiurlwidth:1600})
  if(cursors[category])params.set('gcmcontinue',cursors[category])
  const response=await fetch('https://commons.wikimedia.org/w/api.php?'+params,{signal:AbortSignal.timeout(7000)})
  if(!response.ok)throw Error('Commons unavailable')
  const data=await response.json()
  if(data.error)throw Error('Commons API unavailable')
  cursors[category]=data.continue?.gcmcontinue||null
  save('film-commons-pages-v1',cursors)
  const photos=[]
  for(const page of Object.values(data.query?.pages||{})){
   const info=page.imageinfo?.[0],meta=info?.extmetadata||{}
   const license=meta.LicenseShortName?.value||''
   if(!info||!/CC BY|CC0|Public domain/i.test(license)||/\.(svg|pdf|tif|gif|webm|ogg)$/i.test(page.title))continue
   photos.push({id:'commons-'+page.pageid,title:page.title.replace(/^File:/,''),url:info.thumburl||info.url,foreign_landing_url:info.descriptionurl,creator:plain(meta.Artist?.value)||'Wikimedia Commons',license:/Public domain/i.test(license)?'pdm':/CC0/i.test(license)?'cc0':/SA/i.test(license)?'by-sa':'by',license_version:license.replace(/^CC (BY-SA|BY)\s*/i,''),category:'photograph',width:info.thumbwidth||info.width,height:info.thumbheight||info.height,activity:true})
  }
  merge(photos)
  commonsRetry=Date.now()+5000
 }catch{commonsRetry=Date.now()+20000}
 finally{commonsLoading=false;schedule()}
}
function schedule(delay=1000){
 clearTimeout(timer)
 timer=setTimeout(replenish,delay)
}
async function search(){
 if(searching||Date.now()<retryAt)return
 searching=true
 if(!searchDeck.length)searchDeck=shuffle(queries)
 const q=searchDeck.pop(),visited=visits[q]||[]
 const pages=Array.from({length:Math.max(1,Math.min(25,pageCounts[q]||8))},(_,i)=>i+1)
 const unvisited=pages.filter(p=>!visited.includes(p))
 const page=shuffle(unvisited.length?unvisited:pages)[0]
 try{
  const params=new URLSearchParams({q,page_size:20,page,category:'photograph',license:'cc0,pdm,by,by-sa',mature:false})
  const res=await fetch('https://api.openverse.org/v1/images/?'+params,{signal:AbortSignal.timeout(6000)})
  if(!res.ok){
   const seconds=Number(res.headers.get('Retry-After'))
   retryAt=Date.now()+(res.status===429?Math.max(60000,(seconds||60)*1000):20000)
   save('film-gallery-retry-v2',retryAt)
   return
  }
  const data=await res.json()
  pageCounts[q]=data.page_count||1
  visits[q]=[...visited,page].slice(-25)
  save('film-search-pages-v2',visits)
  merge(data.results||[])
  retryAt=Date.now()+8000
 }catch{retryAt=Date.now()+20000}
 finally{searching=false;schedule()}
}
async function replenish(){
 if(loading||web.length>=4)return
 loading=true
 try{
  pool=pool.filter(p=>!shown.has(p.id)&&!failed.has(p.id))
  if(pool.length<48){void search();void searchCommons()}
  const batch=shuffle(pool.filter(p=>!pending.has(p.id)&&!web.some(x=>x.id===p.id))).slice(0,Math.min(3,4-web.length))
  await Promise.allSettled(batch.map(async p=>{
   pending.add(p.id)
   try{
    const photo=await decode({id:p.id,url:p.url,title:p.title,source:p.foreign_landing_url,by:(p.creator||'Openverse')+' · '+p.license.toUpperCase()+' '+(p.license_version||'')+' ↗'})
    if(shown.has(p.id))URL.revokeObjectURL(photo.url)
    else{
     web.push(photo)
     if(wantsNext)advance()
    }
   }catch{failed.add(p.id)}
   finally{pending.delete(p.id)}
  }))
 }finally{
  loading=false
  if(web.length<4)schedule(pool.some(p=>!failed.has(p.id)&&!shown.has(p.id)&&!web.some(x=>x.id===p.id))?200:Math.max(1500,retryAt-Date.now()))
 }
}
el('#next').addEventListener('click',fill)
fill()
replenish()
})()
