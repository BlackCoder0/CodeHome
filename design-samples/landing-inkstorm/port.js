(()=>{
const el=document.querySelector('#landing'), canvas=el.querySelector('canvas'),g=canvas.getContext('2d')
const {PI,sin,cos,abs,min,max,floor,round,sqrt}=Math
let w,h,m,t=0,seed=8,px=.5,py=.5,active=false,then=0
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(a),round(b))}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill()}
function shape(d,c,stroke,width=1){const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}}
function txt(s,x,y,size,c,font="Consolas,monospace",align='left'){g.textAlign=align;g.fillStyle=c;g.font='bold '+size+'px '+font;g.fillText(s,x,y)}
function size(){
 const ratio=el.clientWidth/el.clientHeight
 m=ratio<1.12;w=canvas.width=m?600:min(1750,round(ratio*800));h=canvas.height=round(w/ratio)
 build();draw()
}
const pause=el.querySelector('button')
function sync(){pause.textContent=paused?'播放':'暂停';pause.setAttribute('aria-pressed',String(paused))}
pause.onclick=()=>{paused=!paused;sync();draw()}
function track(e){px=e.offsetX/canvas.clientWidth;py=e.offsetY/canvas.clientHeight;if(paused)draw()}
canvas.onpointermove=track
canvas.onclick=e=>{track(e);act();draw()}
canvas.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();act();draw()}}
function tick(now){
 if(active&&!document.hidden&&!paused&&!document.documentElement.classList.contains('pixel-intro')&&now-then>32){
  t+=min(.07,(now-then)/1000);then=now;draw()
 }
 requestAnimationFrame(tick)
}
const a=new Image(),b=new Image(),black='#09091b',paper='#fffdf2',blue='#193dff'
let panels=[],page=0,turned=-3
function build(){
 panels=[a,b].map((image,index)=>{
  const panel=document.createElement('canvas'),p=panel.getContext('2d',{willReadFrequently:true})
  const width=panel.width=1400,height=panel.height=1000
  if(!image.naturalWidth)return panel
  box(0,0,w,h,paper)
  p.fillStyle=blue;p.fillRect(0,0,width,height)
  const scale=index?2350:1960
  const aspect=image.naturalWidth/image.naturalHeight
  p.drawImage(image,700-scale*aspect*(index?.352:.58),500-scale*(index?.20:.353),scale*aspect,scale)
  const img=p.getImageData(0,0,width,height)
  const palettes=[[7,8,24],[25,57,249],[126,188,255],[255,253,242]]
  for(let i=0;i<img.data.length;i+=4){
   const x=i/4%width,y=floor(i/4/width)
   const lum=(img.data[i]+2*img.data[i+1]+img.data[i+2])/4
   const dot=sin((x+y)*.46)*sin((y-x)*.47)
   const l=lum+dot*31
   const col=palettes[l<69?0:l<145?1:l<200?2:3]
   for(let j=0;j<3;j++)img.data[i+j]=col[j]
  }
  p.putImageData(img,0,0)
  return panel
 })
}
function act(){turned=performance.now();page=1-page}
function draw(){
 const P=panels[page],Q=panels[1-page]
 const warp=paused?0:max(0,1-(performance.now()-turned)/430)
 const d=10+8*sin(t)+20*(px-.5)
 box(0,0,w,h,black)
 function frame(points,src,zoom,dx,dy){
  g.save();g.beginPath()
  for(const [x,y] of points)g.lineTo(w*x,h*y)
  g.closePath();g.clip()
  const S=max(w/1400,h/1000)*zoom
  g.drawImage(src,dx*w-700*S+d,dy*h-500*S,1400*S,1000*S)
  g.restore()
 }
 if(m){
  frame([[0,0],[1,0],[1,.47],[0,.55]],P,.58,.52,.288)
  frame([[0,.57],[1,.49],[1,1],[0,1]],Q,.61,.56,.73)
 }else{
  frame([[.31,0],[1,0],[1,.627],[.48,.825]],P,.85,.725,.34)
  frame([[.48,.85],[1,.65],[1,1],[.48,1]],Q,.78,.74,.928)
 }
 const extent=m?.26:.48
 if(!m){
  shape('M0 0 H'+(w*.29)+' L'+(extent*w)+' '+h+' H0 Z',blue)
  g.save();g.clip(new Path2D('M0 0 H'+(w*.29)+' L'+(extent*w)+' '+h+' H0 Z'))
  for(let n=0;n<115;n++){
   const k=n*2.39
   const x=w*.13,y=h*.49
   shape('M'+x+' '+y+'l'+w*cos(k)+' '+w*sin(k)+' l11 9Z','#1033c9')
  }
  g.restore()
 }
 for(let n=0;n<22;n++){
  const y=h*(.12+((n*.199+t*.031)%.77))
  const x=w*(1-(.03+.16*(.5+.5*sin(n*34+t))))
  box(x,y,w-x,1+n%4,n%3?paper:black)
 }
 if(warp>0)for(let i=0;i<36;i++){
  const y=h*i/36
  g.drawImage(canvas,0,y,w,h/36,warp*w*.26*sin(i*923),y,w,h/36)
 }
}
a.onload=b.onload=()=>{if(a.naturalWidth&&b.naturalWidth){build();draw()}}
a.src='../landing-lab/driver.webp';b.src='flowers.webp'

sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()