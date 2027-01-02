(()=>{
const host=document.querySelector('#landing'),screen=host.querySelector('canvas'),g=screen.getContext('2d')
const img=new Image(),motion=host.querySelector('#motion'),action=host.querySelector('#action')
const views=[document.createElement('canvas'),document.createElement('canvas')]
let W,H,mono=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches
let start=-5000,last=-1000,on=false
const noise=i=>Math.abs(Math.sin(i*76.3)*17251)%1
function compose(canvas,dark){
 const c=canvas.getContext('2d'),mobile=W/H<1.1
 canvas.width=W;canvas.height=H
 const blue='#1542ff',paper='#f3f7ff',ink='#060b18',fg=dark?paper:blue
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const text=(s,x,y,size,color,font='monospace')=>{
  c.fillStyle=color;c.font='bold '+size+'px '+font;c.fillText(s,x,y)
 }
 rect(0,0,W,H,dark?ink:paper)
 const top=H*(mobile?.24:.155),bottom=H*(mobile?.71:.735)
 const height=bottom-top
 rect(0,top,W,height,dark?'#080808':blue)
 const scale=Math.max(W*(mobile?1.23:.79),height*1.26)
 const x=W*(mobile?.54:.61)-scale*.565*16/9,y=top+height*.45-scale*.355
 c.save()
 c.beginPath();c.rect(0,top,W,height);c.clip()
 if(img.naturalWidth){
  c.drawImage(img,x,y,scale*16/9,scale)
  const pixels=c.getImageData(0,0,W,H).data
  const step=Math.max(4,Math.round(W/230))
  for(let j=Math.floor(top);j<bottom;j+=step*2){
   const split=dark?W:W*(mobile?.24:.38)+Math.sin(j*.04)*step*2
   rect(0,j,split,step*2,ink)
   c.font='bold '+step*1.85+'px Consolas,monospace'
   for(let i=0;i<split;i+=step){
    const k=4*(j*W+i),v=(pixels[k]+pixels[k+1]*2+pixels[k+2])/4
    if(v<38)continue
    c.fillStyle=v>130?paper:'#5074ff'
    c.fillText(' .+xX#%@'[Math.floor(v/32)],i,j+step*1.6)
   }
  }
 }
 for(let i=0;i<22;i++){
  const row=top+noise(i)*height,b=1+noise(i+80)*height*.033
  const d=(noise(i+57)-.5)*W*.165
  if(Math.abs(row-top-height*.45)<height*.13)continue
  c.drawImage(canvas,0,row,W,b,d,row,W,b)
 }
 c.restore()
 const size=Math.min(W*.159,H*.26)
 c.save()
 c.font='1000 '+size+'px Arial'
 c.letterSpacing=-size*.072+'px'
 c.translate(W*.039,bottom+size*.53)
 c.scale(W*.935/c.measureText('CODERAINS').width,1)
 c.lineWidth=size*.022;c.strokeStyle=dark?ink:paper
 c.strokeText('CODERAINS',0,0)
 c.fillStyle=dark?paper:ink;c.fillText('CODERAINS',0,0)
 c.restore()
 const small=Math.min(W*.032,H*.028)
 text('晓雨  /  阵雨过后，信号恢复。',W*.045,top-small*1.15,small,dark?paper:ink,'sans-serif')
 text(dark?'CH 02':'CH 07',W*.84,top-small*1.15,small,fg)
 for(let i=0;i<62;i++)rect(W*(.045+i*.003),top-small*3.3,1+noise(i)*3,small*.68,fg)
 for(let i=0;i<140;i++){
  const x=i*W/140,a=(.15+noise(i)*.85)*H*.033
  rect(x,H*.917-a,Math.ceil(W/140)-1,a,fg)
 }
}
function resize(){
 const scale=Math.min(1.5,1700/host.clientWidth)
 W=screen.width=Math.round(host.clientWidth*scale);H=screen.height=Math.round(host.clientHeight*scale)
 views.forEach((v,i)=>compose(v,!!i));draw(performance.now())
}
function draw(t){
 const elapsed=t-start
 const fx=!paused&&elapsed<920
 const v=views[Number(fx&&elapsed<380?!mono:mono)]
 g.drawImage(v,0,0)
 if(paused)return
 const amp=fx?Math.sin(Math.PI*elapsed/920):.05
 for(let i=0;i<(fx?36:4);i++){
  const n=i+Math.floor(t/80)*37,y=H*(.25+noise(n)*.46),b=H*(.002+noise(n+77)*.03)
  g.drawImage(v,0,y,W,b,(noise(n+23)-.5)*W*.48*amp,y,W,b)
 }
 const p=t/5300%1
 g.fillStyle=mono?'#fff6':'#2456ff88';g.fillRect(W*p,H*.16,2,H*.56)
}
function tune(){
 mono=!mono;start=performance.now()
 action.textContent=mono?'切回蓝白频道':'切换字符频道'
 draw(start)
}
function loop(t){
 if(on&&!paused&&!document.hidden&&t-last>40){draw(t);last=t}
 requestAnimationFrame(loop)
}
function sync(){motion.textContent=paused?'播放':'暂停'}
action.onclick=screen.onclick=tune
screen.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();tune()}}
motion.onclick=()=>{paused=!paused;sync();draw(performance.now())}
img.onload=resize;img.src='../landing-lab/driver.webp'
new ResizeObserver(resize).observe(host)
new IntersectionObserver(([e])=>on=e.isIntersecting).observe(host)
sync();resize();requestAnimationFrame(loop)
})()