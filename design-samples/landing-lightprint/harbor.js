(()=>{
const host=document.getElementById('landing')
host.className='ascii ink'
document.title='借光 / CodeRains'
host.innerHTML=`<div class="street"></div><div class="print"><div class="glass"></div><img draggable="false" src="ink.webp" alt="透明线稿少女，头发与衣袖映出身后的街景"></div>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span>
<div class="controls"><button id="compare" aria-pressed="false">[ 原景 ]</button><button id="prev" aria-label="上一景">←</button><span id="location" aria-live="polite"></span><button id="next" aria-label="下一景">→</button></div></div>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><span>拖动人物，借一束光</span><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title

const names=['蓝调街口','灯笼小巷','霓虹雨夜','京都暮色']
const person=find('.print'),compare=find('#compare')
const order=[1,0,2,3]
let scene=0,dx=0,dy=0,drag
function change(step){
 scene=(scene+step+names.length)%names.length
 host.style.setProperty('--photo','url("scene'+order[scene]+'.webp")')
 host.style.setProperty('--focus',['50%','42%','61%','50%'][scene])
 host.style.setProperty('--brightness',[1.55,.9,.75,.95][scene])
 find('#location').textContent='0'+(scene+1)+' / '+names[scene]
}
function place(){
 const w=host.clientWidth,h=host.clientHeight
 const pw=person.offsetWidth,ph=person.offsetHeight
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
 const x=clamp(w*(w<=700?.5:.735)-pw/2+dx,-pw*.18,w-pw*.82)
 const y=clamp(h*(w<=700?.265:.065)+dy,-ph*.06,h-ph*.62)
 person.style.transform='translate('+x+'px,'+y+'px)'
 // Match street coordinates across the moving silhouette.
 const glass=find('.glass')
 glass.style.width=w+'px';glass.style.height=h+'px'
 glass.style.transform='translate('+(-x)+'px,'+(-y)+'px)'
 host.moon={cx:x+pw*.46,cy:y+ph*.27,r:ph*.065}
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
find('#prev').onclick=()=>change(-1)
find('#next').onclick=()=>change(1)
compare.onclick=()=>{
 const off=host.classList.toggle('original')
 compare.setAttribute('aria-pressed',off)
 compare.textContent=off?'[ 人物 ]':'[ 原景 ]'
}
function time(){find('time').textContent=new Date().toTimeString().slice(0,5)}
time();setInterval(time,10000)
change(0);resize()
})()
