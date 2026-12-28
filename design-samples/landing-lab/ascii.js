(()=>{
const host=document.getElementById('landing')
host.className='ascii'
document.title='雨落之前 · ASCII / CodeRains'
host.innerHTML=`<canvas aria-label="字符画夜景，点击天空打闪，点击水面泛起涟漪"></canvas>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span><div class="controls"><button id="weather"></button><button id="palette" aria-pressed="false">[ 黑白 ]</button></div></div>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><span>点天空打闪　/　点水面起波纹</span><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title
const c=find('canvas'),g=c.getContext('2d'),sky=document.createElement('canvas'),s=sky.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced,wind=0,target=0,clock=0,stamp=0,flash=-5,bolt=[],waves=[],visible=false
let W,H,cols,rows,dx,dy,shore,moon,rain,lights,reflection
const bg='#050e1d',ice='#a9ddff',gold='#ffdfa1'
let seed
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function mark(ctx,x,y,str,color){
 ctx.fillStyle=color
 ctx.fillText(str,Math.round(x*dx),Math.round((y+.5)*dy))
}
function build(){
 W=host.clientWidth;H=host.clientHeight
 if(!W||!H)return
 const ratio=Math.min(2,devicePixelRatio)
 for(const ctx of [g,s]){
  ctx.canvas.width=Math.round(W*ratio);ctx.canvas.height=Math.round(H*ratio)
  ctx.scale(ratio,ratio)
 }
 const heading=find('h2')
 heading.style.setProperty('--fit',Math.min(1,W*.89/heading.offsetWidth))
 seed=35
 const size=Math.max(9,Math.min(15,Math.round(W/102),Math.floor(H/45)))
 dx=size*.61;dy=size*1.03
 cols=Math.ceil(W/dx);rows=Math.ceil(H/dy);shore=Math.floor(rows*.73)
 for(const ctx of [g,s]){ctx.font=size+'px Consolas, monospace';ctx.textBaseline='middle'}
 s.fillStyle=bg;s.fillRect(0,0,W,H)
 const m=(x,y,ch,col)=>mark(s,x,y,ch,col)
 const field=s.createLinearGradient(0,0,0,shore*dy)
 field.addColorStop(0,bg);field.addColorStop(.59,'#0e203a');field.addColorStop(1,'#305379')
 s.fillStyle=field;s.fillRect(0,0,W,shore*dy)
 for(let y=0;y<shore;y++)for(let x=0;x<cols;x++){
  const n=rnd()
  if(n<.05)m(x,y,n<.002?'+':n<.006?'*':'.',n<.009?'#87acca':'#385879')
 }
 moon=Math.round(cols*.77)
 const my=Math.floor(rows*.178),r=Math.max(3,Math.floor(Math.min(W,H)*.079/dy))
 for(let y=-r;y<=r;y++)for(let x=-2*r;x<=2*r;x++){
  const d=Math.hypot(x*dx/dy,y)
  if(d<r+.25)m(moon+x,my+y,d>r-.5?'+':rnd()<.6?'@':'#',d>r-.5?'#e4cb98':'#fff0c7')
 }
 for(let i=0;i<16;i++){
  const y=Math.floor(rows*(.11+rnd()*.16)),x=Math.floor(cols*rnd())
  m(x,y,'.'+'-'.repeat(3+Math.floor(rnd()*12))+'.','#4f7599')
 }
 // Layered ridges behind the skyline.
 for(let x=0;x<cols;x++){
  const peak=Math.round(shore-rows*(.08+.12*Math.abs(x/cols-.5)+.028*Math.cos(x*.17)+.02*Math.sin(x*.31)))
  for(let y=peak;y<shore;y++)m(x,y,y===peak?'/':rnd()<.4?':':'%',y===peak?'#6785a6':'#426687')
 }
 lights=[];reflection=Array(cols).fill(0)
 for(let layer=0;layer<2;layer++){
  for(let x=-1;x<cols;){
   const w=Math.floor(rnd()*6)+4
   const h=Math.round(rows*(.045+rnd()*.13+Math.abs(x/cols-.5)*.084)*(layer?.68:1))
   const roof=shore-h
   const tint=layer?'#3b6286':'#7190ae'
   s.fillStyle=layer?'#071426':'#132945';s.fillRect(x*dx,roof*dy,w*dx,h*dy)
   if(rnd()<.42){
    m(x+1,roof-1,'[_]',tint);m(x+2,roof-2,'|',tint)
    if(rnd()<.6)m(x+2,roof-3,'+',gold)
   }
   m(x,roof,'+'+'-'.repeat(w-2)+'+',tint)
   for(let j=roof+1;j<shore;j++){
    m(x,j,'|',tint);m(x+w-1,j,'|',tint)
    for(let i=1;i<w-1;i++){
     const n=rnd()
     const lit=n<.29
     m(x+i,j,lit?(n<.09?'#':':'):'.',n<.13?gold:lit?ice:'#365577')
     if(lit&&x+i>=0&&x+i<cols)reflection[x+i]+=n<.13?2:1
     if(layer&&n<.045)lights.push([x+i,j])
    }
   }
   x+=w
  }
 }
 m(0,shore-1,'='.repeat(cols),'#7696b3')
 // Telegraph wires sag towards the middle of the span.
 const post=Math.round(cols*.102),high=Math.round(rows*.2)
 for(let i=0;i<3;i++){
  const y=high+i*2
  for(let x=0;x<cols;x++){
   const d=(x-post)/cols
   const line=y+rows*(d<0?d*.66:d*(.13-d*(.93-i*.06)))
   if(line<0)continue
   const f=line-Math.floor(line)
   m(x,Math.floor(line),f<.33?"'":f<.66?'-':'_', '#6687ab')
  }
  m(post-3,y-1,'i  i  i','#8eafc9')
  m(post-4,y,'===[#]===','#91aec7')
 }
 for(let j=high-1;j<shore;j++)m(post,j,'H','#7192b1')
 rain=Array.from({length:Math.floor(cols*1.05)},()=>[rnd()*cols,rnd()*shore,6+rnd()*14])
 waves=[];bolt=[];flash=-5
 render(performance.now()/1000)
}
function render(now){
 if(!W)return
 g.drawImage(sky,0,0,W,H)
 const m=(x,y,str,col)=>mark(g,x,y,str,col)
 for(const [x,y] of lights)m(x,y,Math.sin(clock*1.5+x+y)>.65?'#':'.',gold)
 waves=waves.filter(w=>now-w.t<1.6)
 for(let y=shore;y<rows;y++){
  const z=y-shore
  for(let x=0;x<cols;x++){
   const ripple=Math.sin(x*.28+clock*2+z*2.7)+Math.cos(x*.15-clock*1.3+z*11)
   let drift=ripple*(.7+z*.12),crest=0
   for(const wave of waves){
    const age=now-wave.t
    const distance=Math.hypot((x-wave.x)*.5,(y-wave.y)*1.6)-age*15
    if(Math.abs(distance)<2){crest=Math.max(crest,(1-age/1.6)*(1-Math.abs(distance)/2));drift+=crest*6}
   }
   const i=Math.round(x+drift)
   const light=(reflection[i]||0)/(1+z*.45)
   const shine=Math.abs(i-moon)<(2+z*.45)
   const k=Math.sin(x*9.73+z*76.5+clock*1.3)
   if(crest>.18)m(x,y,crest>.48?'=':'~',ice)
   else if(shine&&k>-.28)m(x,y,k>.55?'=':'~',z<6?gold:'#b39f81')
   else if(k>.25)m(x,y,light>2?'~':light>1?'-':'.',light>3.5?'#ac9a7b':light>1?'#5889af':'#234364')
  }
 }
 for(const [x,y,v] of rain){
  const row=(y+clock*v)%shore
  const col=(cols+x+row*wind)%cols
  m(Math.floor(col),Math.floor(row),wind<-.1?'/':wind>.1?'\\':'|',v>16?'#5c82a9':'#2a4868')
 }
 if(now-flash<.48){
  g.globalAlpha=1-(now-flash)/.48
  for(const [x,y,ch] of bolt)m(x,y,ch,'#fff')
  if(!reduced){g.globalAlpha*=.13;g.fillStyle=ice;g.fillRect(0,0,W,H)}
  g.globalAlpha=1
 }
}
function strike(e){
 const x=Math.floor(e.offsetX/dx),y=Math.floor(e.offsetY/dy),t=performance.now()/1000
 if(y>=shore){waves.push({x,y,t});waves=waves.slice(-6)}
 else{
  bolt=[];flash=t
  let a=x
  for(let j=0;j<shore;j++){
   const step=Math.round(Math.random()*4-2)
   a+=step
   bolt.push([a,j,step<0?'/':step>0?'\\':'|'])
   if(j%7===2)for(let k=1;k<5;k++)bolt.push([a-k,j+k,'/'])
  }
 }
}
c.addEventListener('click',strike)
c.onpointermove=e=>{target=(e.offsetX/W-.5)*.8}
c.onpointerleave=()=>target=0
const button=find('#weather')
function label(){button.textContent=paused?'[ 继续 ]':'[ 暂停 ]'}
button.onclick=()=>{paused=!paused;label()}
find('#palette').onclick=e=>{
 const mono=host.classList.toggle('mono')
 e.currentTarget.textContent=mono?'[ 夜蓝 ]':'[ 黑白 ]'
 e.currentTarget.setAttribute('aria-pressed',mono)
}
label()
new ResizeObserver(build).observe(host)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(host)
function tick(ms){
 if(visible&&!document.hidden&&ms-stamp>60){
  const now=ms/1000
  if(!paused){clock+=Math.min(.1,(ms-stamp)/1000);wind+=(target-wind)*.16}
  stamp=ms
  if(!paused||now-flash<.6||waves.length)render(now)
  const time=new Date().toTimeString().slice(0,5)
  if(find('time').textContent!==time)find('time').textContent=time
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
})()