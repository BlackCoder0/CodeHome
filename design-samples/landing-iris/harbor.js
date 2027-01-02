(()=>{
const host=document.getElementById('landing')
host.className='ascii ink'
document.title='借光 · 虹光 / CodeRains'
host.innerHTML=`<div class="street"></div><div class="shutter" aria-hidden="true"></div><div class="print"><div class="glass"></div><img draggable="false" src="ink.webp" alt="晓雨，发丝与裙摆透出身后的实景"><div class="iris" aria-hidden="true"></div></div>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span>
<div class="controls"><button id="compare" aria-pressed="false">[ 原景 ]</button><button id="light" aria-pressed="true" aria-label="眼睛发光">[ 眸光 ]</button><button id="tone" aria-pressed="false">[ 原色 ]</button><button id="prev" aria-label="上一景">←</button><button id="next">换一景 →</button></div></div>
<div class="meter" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b><label></label></div>
<svg style="position:absolute;width:0;height:0" aria-hidden="true"><filter id="tint" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" id="matrix"/></filter></svg>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><div class="scene-credit"><span id="location" aria-live="polite"></span><a id="credit" target="_blank" rel="noopener noreferrer"></a></div><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title

const person=find('.print'),compare=find('#compare')
let dx=0,dy=0,drag,currentOC=0,active
const outfits=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)')
function prepare(n){
 if(!outfits.has(n))outfits.set(n,(async()=>{
  const ink=new Image(),mask=new Image(),light=new Image()
  light.src="characters/light"+n+".webp"
  ink.src=`characters/oc${n}.webp`;mask.src=`characters/mask${n}.webp`
  await Promise.all([ink.decode(),mask.decode(),light.decode()])
  return {n,ink,mask,light}
 })())
 return outfits.get(n)
}
const preview=Number(new URLSearchParams(location.search).get('first'))
const lightButton=find('#light')
lightButton.onclick=()=>{
 const off=person.classList.toggle('unlit')
 lightButton.setAttribute('aria-pressed',!off)
 lightButton.textContent=off?'[ 熄灭 ]':'[ 眸光 ]'
}
async function randomOutfit(){
 if(!currentOC&&Number.isInteger(preview)&&preview>=1&&preview<=10)return prepare(preview)
 const candidates=Array.from({length:10},(_,i)=>i+1).filter(n=>n!==currentOC)
 return prepare(candidates[Math.floor(Math.random()*candidates.length)])
}
function applyOutfit(next){
 active=next;currentOC=next.n
 person.dataset.oc=currentOC
 find('.iris').style.backgroundImage='url('+next.light.src+')'
 person.style.setProperty('--mask',`url("characters/mask${next.n}.webp")`)
 person.style.aspectRatio=next.ink.naturalWidth+'/'+next.ink.naturalHeight
 find('.print img').src=next.ink.src
 place()
}
const shutter=find('.shutter')
host.changeScene=async commit=>{
 if(host.changing)return false
 host.changing=true
 if(drag&&person.hasPointerCapture(drag.id))person.releasePointerCapture(drag.id)
 drag=null
 const nextButton=find('#next')
 nextButton.setAttribute('aria-busy','true')
 let close,open
 try{
  const next=await randomOutfit()
  // Change both layers at full coverage, keeping the navigation in view.
  if(active&&!reduce.matches){
   close=shutter.animate([{opacity:0},{opacity:1}],{duration:105,easing:'ease-in',fill:'forwards'})
   await close.finished
  }
  commit()
  applyOutfit(next)
  person.classList.add('present')
  if(close){
   open=shutter.animate([{opacity:1},{opacity:0}],{duration:205,easing:'cubic-bezier(.18,.7,.25,1)',fill:'forwards'})
   await open.finished
  }
 }finally{
  close?.cancel()
  open?.cancel()
  host.changing=false
  nextButton.removeAttribute('aria-busy')
 }
 return true
}
function place(){
 const w=host.clientWidth,h=host.clientHeight
 const pw=person.offsetWidth,ph=person.offsetHeight
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
 const center=currentOC===9?.37:.5
 const x=clamp(w*(w<=700?.5:.735)-pw*center+dx,-pw*.18,Math.max(0,w-pw*.82))
 const top=currentOC===9?h-ph*.98:currentOC===10?h-ph*.94:h*(w<=700?.39:.135)
 const y=clamp(top+dy,-ph*.06,Math.max(h*.42,h-ph*.32))
 person.style.transform='translate('+x+'px,'+y+'px)'
 // Match street coordinates across the moving silhouette.
 const glass=find('.glass')
 glass.style.width=w+'px';glass.style.height=h+'px'
 glass.style.transform='translate('+(-x)+'px,'+(-y)+'px)'
 host.position={x,y,pw,ph}
 host.sample?.()
 host.moon={cx:x+pw*.46,cy:y+ph*.18,r:ph*.065}
}
function resize(){
 dx=dy=0
 find('h2').style.setProperty('--fit',Math.min(1,host.clientWidth*(host.clientWidth<=700?.86:.46)/find('h2').offsetWidth))
 place()
}
new ResizeObserver(resize).observe(host)
person.onpointerdown=e=>{
 if(!e.isPrimary||host.changing)return
 person.setPointerCapture(e.pointerId)
 drag=[e.clientX-dx,e.clientY-dy];drag.id=e.pointerId
}
person.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 dx=e.clientX-drag[0];dy=e.clientY-drag[1]
 place()
}
person.onlostpointercapture=()=>drag=null
compare.onclick=()=>{
 const off=host.classList.toggle('original')
 compare.setAttribute('aria-pressed',off)
 compare.textContent=off?'[ 人物 ]':'[ 原景 ]'
}
function time(){find('time').textContent=new Date().toTimeString().slice(0,5)}
time();setInterval(time,10000)
resize()
const warm=()=>Array.from({length:10},(_,i)=>prepare(i+1).catch(()=>{}))
if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:1500});else setTimeout(warm,1000)
})()
