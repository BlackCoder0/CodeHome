(()=>{
const host=document.getElementById('landing')
host.className='ascii ink'
document.title='借光 · 随行 / CodeRains'
host.innerHTML=`<div class="street"></div><div class="print"><div class="glass"></div><img draggable="false" src="ink.webp" alt="晓雨，发丝与裙摆透出身后的实景"></div>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span>
<div class="controls"><button id="compare" aria-pressed="false">[ 原景 ]</button><select id="theme" aria-label="生活场景"><option value="street cafe">街边咖啡</option><option value="cafe interior">日常小店</option><option value="library shelves">书架之间</option><option value="grocery market">蔬果市场</option></select><button id="prev" aria-label="上一景">←</button><button id="next">换一景 ↗</button></div></div>
<div class="wardrobe" role="group" aria-label="切换晓雨形象">${Array.from({length:8},(_,i)=>`<button data-oc="${i+1}" aria-label="晓雨形象 ${i+1}" aria-pressed="false">${String(i+1).padStart(2,'0')}</button>`).join('')}</div>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><div class="scene-credit"><span id="location" aria-live="polite"></span><a id="credit" target="_blank" rel="noopener noreferrer"></a></div><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title

const person=find('.print'),compare=find('#compare')
let dx=0,dy=0,drag,ocRequest=0
async function outfit(n){
 const request=++ocRequest
 const ink=new Image(),mask=new Image()
 ink.src=`characters/oc${n}.webp`;mask.src=`characters/mask${n}.webp`
 try{await Promise.all([ink.decode(),mask.decode()])}catch{return}
 if(request!==ocRequest)return
 person.style.setProperty('--mask',`url("characters/mask${n}.webp")`)
 person.style.aspectRatio=ink.naturalWidth+'/'+ink.naturalHeight
 find('.print img').src=ink.src
 host.querySelectorAll('[data-oc]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.oc)===n))
 resize()
}
host.querySelectorAll('[data-oc]').forEach(b=>b.onclick=()=>outfit(Number(b.dataset.oc)))
function place(){
 const w=host.clientWidth,h=host.clientHeight
 const pw=person.offsetWidth,ph=person.offsetHeight
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
 const x=clamp(w*(w<=700?.5:.735)-pw/2+dx,-pw*.18,w-pw*.82)
 const y=clamp(h*(w<=700?.29:.125)+dy,-ph*.06,h-ph*.48)
 person.style.transform='translate('+x+'px,'+y+'px)'
 // Match street coordinates across the moving silhouette.
 const glass=find('.glass')
 glass.style.width=w+'px';glass.style.height=h+'px'
 glass.style.transform='translate('+(-x)+'px,'+(-y)+'px)'
 host.moon={cx:x+pw*.46,cy:y+ph*.18,r:ph*.065}
}
function resize(){
 dx=dy=0
 find('h2').style.setProperty('--fit',Math.min(1,host.clientWidth*(host.clientWidth<=700?.86:.46)/find('h2').offsetWidth))
 place()
}
new ResizeObserver(resize).observe(host)
person.onpointerdown=e=>{
 if(!e.isPrimary)return
 person.setPointerCapture(e.pointerId)
 drag=[e.clientX-dx,e.clientY-dy]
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
outfit(1+Math.floor(Math.random()*8));resize()
})()
