import { traceOriginal, shuffleOriginal } from '../opening-lab/original-sketch.js?v=9';
const $=s=>document.querySelector(s)
const canvas=$('canvas'), c=canvas.getContext('2d')
const names=['race','orbit','print'], buttons=[...document.querySelectorAll('nav button')].slice(0,3)
let mode=Math.max(0,names.indexOf(location.hash.slice(1)))
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let w,h,s,left,topY,origin,ready=false,held=false,power=0,t=0,prev=0,raf
let mx=.5,my=.5,trail=[],lastPoint
const tau=Math.PI*2, sin=Math.sin, cos=Math.cos
const clamp=x=>Math.max(0,Math.min(1,x))
const rand=i=>Math.abs(sin(i*784.31+4)*13943)%1
function surface(){
 const el=document.createElement('canvas')
 el.width=1920; el.height=1080
 return el.getContext('2d')
}
async function image(url){
 const img=new Image()
 img.src=url
 await img.decode()
 return img
}
const ink=surface(), brush=surface()
let pics,lines,drawn,sketchSource,sketchData,sketchFinishedAt=null
async function load(){
 const [source,mask,...imgs]=await Promise.all([image('../opening-lab/race.webp'),image('../opening-lab-race-v1-archive/mask.png'),...names.map(n=>image('../opening-lab-race-v1-archive/'+n+'.webp'))])
 sketchSource=source
 const m=surface()
 m.drawImage(mask,0,0)
 const alpha=m.getImageData(0,0,1920,1080).data
 pics=imgs.map(img=>{
  const g=surface()
  g.drawImage(img,0,0)
  const p=g.getImageData(0,0,1920,1080)
  for(let i=0;i<alpha.length;i+=4)p.data[i+3]=alpha[i]
  g.putImageData(p,0,0)
  return g.canvas
 })
 resize()
 play(mode,!paused)
}
function resize(){
 const ratio=Math.min(devicePixelRatio,2,2100/Math.max(innerWidth,innerHeight))
 w=canvas.width=Math.round(innerWidth*ratio)
 h=canvas.height=Math.round(innerHeight*ratio)
 s=h/1080
 left=w/2-986*s; topY=0
 if(sketchSource){
  sketchData=traceOriginal(sketchSource,innerWidth,innerHeight)
  lines=shuffleOriginal(sketchData.paths);drawn=0
  ink.clearRect(0,0,1920,1080)
 }
 if(ready)wake()
}
function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(x,y,a,b)}
function disc(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 box(x-r,y-r,2*r,2*r,g)
}
function portrait(img,dx=0){c.drawImage(img,left+dx,topY,1920*s,h)}
function pencil(elapsed,skip=false){
 const batches=Math.ceil(lines.length/3)
 const interval=Math.max(1000/60,8500/Math.max(1,batches))
 const end=skip?lines.length:Math.min(drawn+3,Math.floor(elapsed/interval)*3,lines.length)
 ink.strokeStyle='#15121bba';ink.lineWidth=sketchData.lineWidth;ink.lineJoin=ink.lineCap='round'
 while(drawn<end)ink.stroke(lines[drawn++])
 box(0,0,w,h,'white');portrait(ink.canvas)
}
function star(x,y,r,color){
 c.save();c.translate(x,y);c.fillStyle=color;c.beginPath()
 for(let j=0;j<8;j++){
  const a=j*tau/8,k=j%2?.15:1
  c.lineTo(cos(a)*k*r,sin(a)*k*r*1.45)
 }
 c.fill();c.restore()
}
function race(){
 const red='#ff4022',paper='#fff1da',black='#12101a'
 box(0,0,w,h,red)
 c.save();c.translate(0,h*.46);c.transform(1,-.155,-.28,1,0,0)
 box(-w,-h*.13,3*w,h*.32,black)
 for(let j=0;j<4;j++)box(-w,h*(.2+.015*j),3*w,h*.006,black)
 const k=h*.046
 for(let i=-1;i<w/k+12;i++)for(let j=0;j<2;j++)if((i+j)%2)box(i*k-(t*.05)%(2*k),-h*.239+j*k,k+.5,k+.5,paper)
 c.restore()
 c.font='italic 1000 '+h*.37+'px Arial Black, Arial'
 c.fillStyle=paper;c.fillText('07',w*.022,h*.33,w*.37)
 c.save();c.translate(w*.97,h*.92);c.rotate(-Math.PI/2)
 c.font='italic 900 '+Math.min(h*.116,w*.14)+'px Arial'
 c.fillText('OVERDRIVE',0,0,h*.65);c.restore()
 portrait(pics[0])
 for(let i=0;i<95;i++){
  const x=((rand(i)*w+t*(.13+rand(i+72)*.44))%(w*1.6))-w*.3
  const y=rand(i+240)*h+(my-.5)*(x-w/2)*.24
  if(y<h*.56&&Math.abs(x-w/2)<h*.175)continue
  const len=h*(.02+rand(i+91)*(.12+.32*power))
  c.save();c.translate(x,y);c.rotate(-.153)
  box(-len,0,len,h*(.001+rand(i)*.004),i%3? '#fff5dfaa':red)
  c.restore()
 }
 c.save();c.translate(left,0);c.scale(s,s)
 c.clip(new Path2D('M816 288 Q885 180 1076 214 Q1100 250 1080 277 Q1024 320 920 285 L853 358 L815 352Z'))
 const x=960+(mx-.5)*250+sin(t*.001)*70
 glow(x,275,125,'#ff3700f0')
 c.transform(1,0,-.5,1,140,0)
 box(x,160,12,250,paper);box(x+23,160,4,250,paper);c.restore()
}
function orbit(){
 box(0,0,w,h,'#050721')
 glow(w*.5,h*.6,h*.85,'#4238dfef')
 glow(w*.2,h*.9,h*.56,'#ff56bab0')
 const cx=w*.5,cy=h*.46
 for(let i=0;i<600;i++){
  const x=rand(i)*w,y=(rand(i+190)+t*.000008)%1*h
  if(i%30===0)star(x,y,4+3*sin(t*.002+i),'#fff')
  else box(x,y,1.5,1.5,'#d2faffad')
 }
 disc(cx,cy,h*.39,'#b6fcff')
 disc(cx+h*.031,cy-h*.01,h*.378,'#161855')
 portrait(pics[1])
 c.save();c.translate(cx,cy);c.rotate(-.37+(my-.5)*.65)
 for(let j=0;j<4;j++){
  const a=h*(.56+.06*j),b=h*(.16+.03*j)
  c.strokeStyle=['#fff','#a5fbff88','#ac99ff66','#ffe8bbaa'][j]
  c.beginPath();c.ellipse(0,0,a,b,0,0,Math.PI);c.stroke()
  for(let i=0;i<84;i++){
   const theta=(rand(i+94*j)*tau+t*.00015+mx+j)%Math.PI
   const x=a*cos(theta),y=b*sin(theta)+sin(i*14)*h*.012
   if(i%24===0){glow(x,y,h*.04,'#52f8ffa0');star(x,y,h*.012,'white')}
   else disc(x,y,rand(i)*1.8,'#ffffffbd')
  }
 }
 c.restore()
 glow(mx*w,my*h,h*.16,'#55ffff6f')
 trail.forEach(([x,y],i)=>{
  if(i){c.beginPath();c.moveTo(...trail[i-1]);c.lineTo(x,y);c.strokeStyle='#fff9';c.stroke()}
  star(x,y,h*.009,'#fffab8')
 })
}
function print(){
 box(0,0,w,h,'#fff1d2')
 const blue='#1635bb',pink='#ff4875'
 disc(w*.5,h*.48,h*.44,pink)
 for(let i=-1;i<w/12;i++)for(let j=0;j<h/12;j++){
  const x=i*12,y=j*12
  if(x<w*.24||x>w*.76)disc(x,y,1.6+sin(i*.09+j*.15+t*.0005),blue)
 }
 for(let i=0;i<7;i++)star(rand(i+13)*w,rand(i+36)*h,h*(.04+rand(i)*.09),i%2?blue:'#fff1d2')
 portrait(pics[2])
 portrait(brush.canvas)
 c.strokeStyle=blue;c.lineWidth=2;c.beginPath();c.arc(mx*w,my*h,h*.073,0,tau);c.stroke()
}
function reveal(p){
 c.save()
 c.beginPath()
 if(mode===0){
  for(let j=0;j<32;j++){
   const y=j*h/32,x=(p*1.4-.22*rand(j))*w
   c.rect(0,y,Math.max(0,x-y*.12*w/h),h/32+1)
  }
 }else if(mode===1)c.arc(w/2,h*.36,p*Math.hypot(w*.51,h*.66),0,tau)
 else for(let x=0;x<w+36;x+=36)for(let y=0;y<h+36;y+=36){
  const r=27*clamp(2*p-rand(x*23+y))
  c.moveTo(x+r,y);c.arc(x,y,r,0,tau)
 }
 c.clip();[race,orbit,print][mode]();c.restore()
}
function wake(){if(pics&&!raf)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0
 const dt=Math.min(50,now-prev);prev=now
 power+=((held?1:0)-power)*.08
 if(!paused)t+=dt*(1+power*4)
 const elapsed=now-origin
 if(!ready){
  pencil(elapsed)
  if(drawn===lines.length)sketchFinishedAt??=now
  const q=sketchFinishedAt===null?0:clamp((now-sketchFinishedAt-500)/2360)
  if(q>0&&q<1)reveal(.04*q+.96*q*q*(3-2*q))
  if(q===1){ready=true;document.body.classList.add('ready')}
 }
 if(ready)[race,orbit,print][mode]()
 if(!ready||!paused)wake()
}
function play(i,animate=true){
 lines=shuffleOriginal(sketchData.paths)
 sketchFinishedAt=null
 mode=i;origin=performance.now();ready=!animate;drawn=0;held=false;power=0;trail=[]
 ink.clearRect(0,0,1920,1080);brush.clearRect(0,0,1920,1080)
 document.body.classList.toggle('ready',ready)
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('small').textContent=['按住加速，移动改变风向','拖动绘制星座，轻点清空','拖动擦出底色，轻点复原'][i]
 $('#pause').textContent=paused?'播放':'暂停'
 wake()
}
buttons.forEach((b,i)=>b.onclick=()=>{
 history.replaceState(null,'','#'+names[i]);play(i,!paused)
})
$('#again').onclick=()=>play(mode)
$('#pause').onclick=e=>{
 paused=!paused;e.target.textContent=paused?'播放':'暂停';wake()
}
function point(e){
 mx=e.clientX/innerWidth;my=e.clientY/innerHeight
 const x=mx*w,y=my*h
 if(held&&lastPoint&&Math.hypot(x-lastPoint[0],y-lastPoint[1])>h*.025){
  if(mode===1){trail.push([x,y]);if(trail.length>80)trail.shift()}
  if(mode===2){
   brush.save();brush.beginPath();brush.arc((x-left)/s,y/s,80,0,tau);brush.clip()
   brush.drawImage(pics[1],0,0);brush.restore()
  }
  lastPoint=[x,y];moved=true
 }
 wake()
}
let moved=false
canvas.onpointerdown=e=>{
 if(!ready){pencil(0,true);sketchFinishedAt=performance.now()-2860;wake();return}
 canvas.setPointerCapture(e.pointerId);point(e);held=true;moved=false;lastPoint=[mx*w,my*h]
}
canvas.onpointermove=point
canvas.onpointerup=()=>{
 if(held&&!moved){trail=[];brush.clearRect(0,0,1920,1080)}
 held=false;wake()
}
canvas.onpointercancel=()=>{held=false}
window.onresize=resize
load().catch(err=>{
 console.error(err)
 document.body.innerHTML='<img src="../index-extended/references/cover-night.webp" style="width:100%;height:100dvh;object-fit:cover">'
})
