(()=>{
const host=document.getElementById('landing'),find=s=>host.querySelector(s)
const next=find('#next'),theme=find('#theme'),previous=find('#prev'),credit=find('#credit'),status=find('#location')
const allowed=new Set(['cc0','pdm','by','by-sa'])
const locals=['街角小店','午后咖啡','书架之间','蔬果区'].map((title,i)=>({id:'local'+i,url:`scene${i}.webp`,title,local:true,foreign_landing_url:['https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d','https://images.unsplash.com/photo-1521017432531-fbd92d768814','https://images.unsplash.com/photo-1524995997946-a1c2e315a42f','https://images.unsplash.com/photo-1542838132-92c53300491e'][i]}))
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const shuffle=xs=>xs.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
const valid=x=>x&&allowed.has(x.license)&&!x.mature&&x.category==='photograph'&&(!x.width||x.width>=700)&&/^https:\/\//.test(x.url)&&/^https:\/\//.test(x.foreign_landing_url)
let pools=read('cr-photo-pools-v1',{}),seen=read('cr-photo-seen-v1',[]),history=[],cursor=-1,busy=false,cooldown=0
async function json(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(10000)})
 if(r.status===429){cooldown=Date.now()+300000;throw Error('rate limit')}
 if(!r.ok)throw Error('gallery unavailable')
 return r.json()
}
function show(photo,remember=true){
 host.style.setProperty('--photo',`url(${JSON.stringify(photo.url)})`)
 host.style.setProperty('--focus','50%')
 status.textContent=photo.local?'本地备用 · '+photo.title:'在线实拍 · '+photo.title
 credit.href=photo.foreign_landing_url
 credit.textContent=photo.local?'照片来源 ↗':`${photo.creator||'作者未署名'} · ${photo.license.toUpperCase()} ${photo.license_version||''} ↗`
 credit.title=photo.local?'Unsplash 原始照片':`${photo.title} · 点击查看作者及许可`
 if(remember){history=history.slice(0,cursor+1);history.push(photo);cursor=history.length-1}
 previous.disabled=cursor<1
}
function loadImage(url){return new Promise((resolve,reject)=>{
 const image=new Image(),timer=setTimeout(()=>{image.src='';reject(Error('image timeout'))},6500)
 image.onload=()=>{clearTimeout(timer);image.naturalWidth>=700?resolve():reject(Error('image too small'))}
 image.onerror=()=>{clearTimeout(timer);reject(Error('image unavailable'))}
 image.referrerPolicy='no-referrer';image.src=url
})}
async function candidates(){
 const query=theme.value
 let pool=pools[query]
 const available=pool?.results?.filter(p=>valid(p)&&!seen.includes(p.id))||[]
 if(available.length&&Date.now()-pool.at<86400000)return shuffle(available)
 if(Date.now()<cooldown)return shuffle(available)
 try{
  const page=pool?.pageCount?1+Math.floor(Math.random()*Math.min(12,pool.pageCount)):1
  const params=new URLSearchParams({q:query,page_size:'20',page:String(page),category:'photograph',license:'cc0,pdm,by,by-sa',mature:'false'})
  const data=await json('https://api.openverse.org/v1/images/?'+params)
  pool={at:Date.now(),pageCount:data.page_count,results:data.results.filter(valid)}
  pools[query]=pool;save('cr-photo-pools-v1',pools)
  return shuffle(pool.results.filter(p=>!seen.includes(p.id)))
 }catch{return shuffle(available)}
}
async function change(){
 if(busy)return
 busy=true;next.disabled=true;theme.disabled=true;next.textContent='取景中…'
 try{
  if(cursor<history.length-1){show(history[++cursor],false);return}
  const photos=(await candidates()).slice(0,3)
  for(const photo of photos){
   try{
    await loadImage(photo.url)
    seen=[...seen,photo.id].slice(-500);save('cr-photo-seen-v1',seen)
    show(photo);return
   }catch{seen=[...seen,photo.id].slice(-500)}
  }
  const current=history[cursor]?.id
  show(shuffle(locals.filter(p=>p.id!==current))[0])
 }finally{busy=false;next.disabled=false;theme.disabled=false;next.textContent='换一景 ↗'}
}
next.onclick=change
theme.onchange=()=>{history=history.slice(0,cursor+1);change()}
previous.onclick=()=>{if(!busy&&cursor>0)show(history[--cursor],false)}
show(locals[Math.floor(Math.random()*locals.length)])
// Seed contains metadata only. Pictures continue to load from the credited source.
Promise.resolve(window.photoSeed||{}).then(seed=>{
 for(const [q,data] of Object.entries(seed))if(!pools[q])pools[q]={at:Date.now(),pageCount:data.page_count,results:data.results.filter(valid)}
 save('cr-photo-pools-v1',pools)
}).catch(()=>{}).finally(change)
})()
