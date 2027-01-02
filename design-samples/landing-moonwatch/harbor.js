(async()=>{
const host=document.getElementById('landing')
host.className='ascii ink'
document.title='月下港口 · 守灯人 / CodeRains'
host.innerHTML=`<canvas aria-label="点击夜空落雷，拖动连星，点击月亮开关灯，点击水面泛起涟漪"></canvas>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span><div class="controls"><button id="clear" hidden>[ 清空 ]</button><button id="stars" aria-pressed="false">[ 连星 ]</button><button id="weather"></button><button id="palette" aria-pressed="false">[ 关灯 ]</button></div></div>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><span class="hint">点天空落雷　拖动连星　点水面起波</span><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title
const [luna,port,windows]=await Promise.all(['luna','port','windows'].map(async name=>{
 const img=new Image()
 img.src=name+'.png';await img.decode();return img
}))
const ctx=find('canvas'),g=ctx.getContext('2d',{alpha:false})
const {round,floor,max,min,abs,sin,cos,hypot,PI}=Math
const make=()=>document.createElement('canvas'),bg=make(),town=make()
const white='#fbfbfb',ink='#080808',gold='#ffdc8a'
const rand=i=>abs(sin(i*271.11+32)*47877)%1
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,m,shore,X,Y,R,ratio,zoom,x0,roof,lit=true,paused=reduce,clock=0,stamp=0,visible=false
let strokes=[],waves=[],bolt=[],drag=null,flash=-4,impact=0,flight=-20,wind=0
const clear=find('#clear'),mode=find('#stars')
const paint=(p,x,y,a,b,color)=>{p.fillStyle=color;p.fillRect(round(x),round(y),round(a),round(b))}
function star(p,x,y,r,color){
 paint(p,x-r,y,2*r+1,1,color);paint(p,x,y-r,1,2*r+1,color)
 if(r>3)paint(p,x-1,y-1,3,3,color)
}
function build(){
 const W=host.clientWidth,H=host.clientHeight
 if(!W||!H)return
 m=W<=700
 w=ctx.width=m?450:min(1400,max(810,round(W*.8)))
 h=ctx.height=round(w*H/W);ratio=W/w
 for(const a of [bg,town]){a.width=w;a.height=h}
 const heading=find('h2')
 heading.style.setProperty('--fit',min(1,W*(m?.89:.55)/heading.offsetWidth))
 shore=round(h*(m?.736:.746))
 X=round(w*(m?.735:.784));R=round(min(w*(m?.234:.162),h*(m?.155:.249)))
 Y=round(h*(m?.458:.342))
 host.moon={cx:X*ratio,cy:Y*ratio,r:R*ratio}
 const s=bg.getContext('2d'),a=town.getContext('2d')
 s.imageSmoothingEnabled=a.imageSmoothingEnabled=g.imageSmoothingEnabled=false
 paint(s,0,0,w,h,ink)
 for(let i=0;i<735;i++){
  const x=rand(i)*w,y=rand(i+855)*shore
  if(x<w*.61&&y<h*.43&&i%4)continue
  if(i%37===0)star(s,x,y,2,'#aaa')
  else paint(s,x,y,1,1,i%4?'#5c5c5c':'#aaa')
 }
 for(let i=0;i<180;i++){
  const v=PI*2*i/180,r=R+9
  paint(s,X+r*cos(v),Y+r*sin(v),1,1,i%5?'#656565':'white')
 }
 s.drawImage(luna,X-R,Y-R,R*2,R*2)
 zoom=m?min(1.38,h*.00177):min(w*1.04/900,h*.00223)
 x0=round(X-698*zoom)
 function coast(p,img){
  if(m){
   // Compress the bridge, not the lantern or the foreground houses.
   const pier=round(w*.32),point=round(X-106*zoom)
   p.drawImage(img,353,0,239,220,pier,shore-149,point-pier+1,149)
   p.fillStyle='#929292';p.fillRect(pier-4,shore-33,point-pier+12,1)
   p.drawImage(img,0,0,352,220,pier-228,shore-143,229,143)
   const z=round(220*zoom)
   p.drawImage(img,592,0,308,220,point,shore-z,round(308*zoom),z)
   return
  }
  const width=round(900*zoom),height=round(220*zoom)
  for(let offset of [-width,0,width]){
   p.drawImage(img,x0+offset,shore-height,width,height)
  }
 }
 coast(a,port)
 const pixels=a.getImageData(0,0,w,shore).data
 roof=Array.from({length:w},(_,x)=>{
  let y=0
  while(y<shore&&pixels[(y*w+x)*4+3]<100)y++
  return y
 })
 if(lit)coast(a,windows)
 const now=performance.now()/1000
 flash=-5;waves=[];render(now)
}
function ripple(x,y,t){
 waves.push({x,y,t});waves=waves.slice(-6)
}
function lightning(x,y,now){
 bolt=[];flash=now
 const end=max(2,min(w-2,x)),height=roof[round(end)]
 impact=end
 let prev=end+sin(now*113)*25
 for(let j=0;j<=height;j+=6){
  const pull=min(1,14/min(height-j+1,abs(j-y)+1))
  const n=prev+(Math.random()-.5)*18*(1-pull)+(end-prev)*pull
  bolt.push([prev,j,n,j+6])
  if(Math.random()<.14){
   let u=n
   for(let k=0;k<6;k++){
    const v=u+Math.random()*14-3
    bolt.push([u,j+k*4,v,j+k*4+4,true]);u=v
   }
  }
  prev=n
 }
 bolt.push([prev,height-1,end,height+6])
 ripple(x,shore+5,now)
}
function trace(now){
 const f=now-flash
 if(f<.6){
  const alpha=(1-f/.6)*(reduce?.52:1)
  g.save();g.globalAlpha=alpha
  const halo=g.createRadialGradient(impact,roof[round(impact)],0,impact,roof[round(impact)],w*.28)
  halo.addColorStop(0,'#ffffff8a');halo.addColorStop(1,'#ffffff00')
  g.fillStyle=halo;g.fillRect(0,0,w,shore)
  for(const [x,y,a,b,branch] of bolt){
   if(y>f*shore*10)continue
   g.strokeStyle=branch?'#bcbcbc':'white';g.lineWidth=branch?1:2
   g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
  }
  star(g,impact,roof[round(impact)],7,gold)
  g.restore()
 }
 for(const path of strokes){
  g.strokeStyle='#c8d8ff';g.lineWidth=1;g.beginPath()
  for(const [x,y] of path)g.lineTo(x*w,y*h)
  g.stroke()
  for(const [x,y] of path){
   star(g,x*w,y*h,5,ink);star(g,x*w,y*h,4,white)
  }
 }
}
function render(now){
 g.drawImage(bg,0,0)
 const beamX=X,beamY=shore-143*zoom
 if(lit){
  g.save();g.translate(beamX,beamY);g.rotate(-.08+.134*sin(clock*.65))
  const grad=g.createLinearGradient(0,0,-w*.58,0)
  grad.addColorStop(0,'#fff6d38a');grad.addColorStop(1,'#fff5ce00')
  g.fillStyle=grad;g.beginPath();g.moveTo(0,-3);g.lineTo(-w*.58,-h*.075);g.lineTo(-w*.58,h*.075);g.lineTo(0,4);g.fill();g.restore()
 }
 g.drawImage(town,0,0)
 for(let i=0;i<56;i++){
  const x=rand(i)*w,y=(rand(i+243)*shore+clock*(12+rand(i)*34))%shore
  if(hypot(x-X,y-Y)>R&&y<roof[round(x)])paint(g,x+wind*y*.07,y,1,2,'#999')
 }
 waves=waves.filter(v=>now-v.t<1.6)
 paint(g,0,shore,w,h-shore,ink)
 for(let j=0;j<h-shore;j+=2){
  const shift=round((sin(clock*1.35+j*.89)+cos(j*8-clock))*(1+j*.085))
  const v=shore-2-j*1.63
  g.globalAlpha=.6-j/(h-shore)*.45
  for(const a of [bg,town])g.drawImage(a,0,v,w,2,shift,shore+j,w,2)
  g.globalAlpha=1
  for(let k=0;k<16;k++){
   const x=w*rand(k*101+j)+sin(clock+k+j)*9
   paint(g,x,shore+j,rand(x*.001+j)*14,1,k%3?ink:'#626262')
  }
  if(lit)paint(g,X+shift*1.4-j*.12,shore+j,rand(j)*j*.32+2,1,j%8?gold:white)
 }
 for(const q of waves){
  const age=now-q.t
  g.save();g.beginPath();g.rect(0,shore,w,h-shore);g.clip()
  for(let k=0;k<3;k++){
   const r=age*95-k*15
   if(r<0)continue
   g.strokeStyle='rgba(255,255,255,'+(1-age/1.6)+')'
   g.beginPath();g.ellipse(q.x,q.y,r,r*.21,0,0,2*PI);g.stroke()
  }
  g.restore()
 }
 trace(now)
 if(now-flight<2.5&&!reduce){
  for(let i=0;i<9;i++){
   const u=(now-flight-i*.09)/1.6
   if(u<0||u>1)continue
   const x=(1-u)*w,y=(.04+rand(i)*.18+u*.32)*h
   for(let k=0;k<46;k++)paint(g,x+k,y-k*.37,1,1,k<4?white:k<20?'#aaa':'#555')
  }
 }
}
let drawing=false
function link(x,y,start,now){
 if(start||!strokes.length||strokes.at(-1).length>=50)strokes.push([])
 strokes=strokes.slice(-8)
 const path=strokes.at(-1),last=path.at(-1)
 if(last&&hypot(last[0]*w-x,last[1]*h-y)<max(18,w*.044))return
 path.push([x/w,y/h])
 if(path.length===7)flight=now
 clear.hidden=false
}
function coords(e){
 const b=ctx.getBoundingClientRect()
 return [max(0,min(w-1,(e.clientX-b.left)/ratio)),max(0,min(h-1,(e.clientY-b.top)/ratio))]
}
ctx.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 const [x,y]=coords(e)
 ctx.setPointerCapture(e.pointerId)
 drag={x,y,active:false}
}
ctx.onpointermove=e=>{
 const [x,y]=coords(e),now=performance.now()/1000
 wind=x/w-.5
 if(!drag||!e.isPrimary||drag.y>=shore||y>=shore)return
 if(!drag.active&&hypot(x-drag.x,y-drag.y)*ratio>9){
  drag.active=true;link(drag.x,drag.y,true,now)
 }
 if(drag.active){link(x,y,false,now);render(now)}
}
ctx.onpointercancel=()=>{drag=null}
ctx.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 const {x,y,active}=drag,now=performance.now()/1000
 drag=null
 if(!active){
  if(y>=shore)ripple(x,y,now)
  else if(drawing)link(x,y,false,now)
  else if(hypot(x-X,y-Y)<R)find('#palette').click()
  else lightning(x,y,now)
 }
 render(now)
}
mode.onclick=()=>{
 drawing=!drawing
 mode.setAttribute('aria-pressed',String(drawing))
 mode.textContent=drawing?'[ 落雷 ]':'[ 连星 ]'
 ctx.style.touchAction=drawing?'none':'pan-y'
 find('.hint').textContent=drawing?'点按或拖动连星，七星召来流星':'点天空落雷　拖动连星　点水面起波'
}
clear.onclick=()=>{strokes=[];clear.hidden=true;render(performance.now()/1000)}
find('#palette').onclick=e=>{
 lit=!lit;e.currentTarget.textContent=lit?'[ 关灯 ]':'[ 开灯 ]'
 e.currentTarget.setAttribute('aria-pressed',String(!lit));build()
}
const pause=find('#weather')
function label(){pause.textContent=paused?'[ 继续 ]':'[ 暂停 ]'}
pause.onclick=()=>{paused=!paused;label()}
label()
function tick(ms){
 if(visible&&!document.hidden&&ms-stamp>33){
  const now=ms/1000
  if(!paused)clock+=min(.08,(ms-stamp)/1000)
  stamp=ms
  if(!paused||now-flash<.8||waves.length||now-flight<2.8)render(now)
  const time=new Date().toTimeString().slice(0,5)
  if(find('time').textContent!==time)find('time').textContent=time
 }
 requestAnimationFrame(tick)
}
build();new ResizeObserver(build).observe(host)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(host)
requestAnimationFrame(tick)
})()
