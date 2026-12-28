const host = document.querySelector('#landing')
const mode = ['race','rain','paint'].find(x=>location.search.includes('art='+x)) || 'race'
host.className=mode
const names={race:'疾驰余像',rain:'雨落之前',paint:'像素工作台'}
document.title=names[mode]+' · 晓雨 CodeRains'
const github='<a href="https://github.com/BlackCoder0">GitHub ↗</a>'
const footer=(hint,link='项目',url='projects')=>`<footer><span>${hint}</span><a href="#${url}">${link}　↓</a></footer>`
const intro='<p>我是晓雨。写代码，也把喜欢的界面<br>做成可以玩的网页。</p>'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function live(draw){
 let active=false
 new IntersectionObserver(([e])=>{active=e.isIntersecting}).observe(host)
 let prev=0
 function loop(t){
  if(active && !document.hidden && t-prev>32){draw(t/1000);prev=t}
  requestAnimationFrame(loop)
 }
 requestAnimationFrame(loop)
}
function race(){
 host.innerHTML=`<div class="tracks"></div><div class="seven">07</div>
 <button class="driver" aria-label="切换阵雨的底片"><img src="driver.webp" alt="阵雨"></button>
 <article><b>●　PERSONAL SITE　 /　 07</b><h2>CODE<br>RAINS<span>.</span></h2>${intro}${github}</article>
 ${footer('＋　点击阵雨 · 切换底片','进入电脑桌面')}`
 const button=host.querySelector('button')
 button.onclick=()=>button.setAttribute('aria-pressed',String(host.classList.toggle('negative')))
 if(!reduced)host.onpointermove=e=>{
   host.style.setProperty('--shift',((e.clientX/innerWidth-.5)*36)+'px')
 }
}
function rain(){
 host.innerHTML=`<canvas aria-hidden="true"></canvas><article><b>✦　 CODERAINS 　/　<span></span></b><h2>你好，我是晓雨。</h2><p>写代码，做网页，也记下一些喜欢的事。</p>
 <button>暂停下雨</button>　 ${github}</article>${footer('点击天空 · 闪电　 /　 水面 · 涟漪','往下逛逛')}`
 const c=host.querySelector('canvas'), g=c.getContext('2d')
 const sky=document.createElement('canvas'),s=sky.getContext('2d')
 let w,h,y,flash=-1,bolt=[],drops=[],paused=reduced,clock=0
 function build(){
  w=c.width=sky.width=Math.round(host.clientWidth/2.5)
  h=c.height=sky.height=Math.round(host.clientHeight/2.5)
  y=Math.floor(h*.72)
  let seed=217
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const rect=(x,z,a,b,color)=>{s.fillStyle=color;s.fillRect(x|0,z|0,a|0,b|0)}
  const grad=s.createLinearGradient(0,0,0,y)
  grad.addColorStop(0,'#080e20');grad.addColorStop(.64,'#243f68');grad.addColorStop(1,'#a2bed3')
  rect(0,0,w,y,grad)
  for(let i=0;i<w*.56;i++)rect(rnd()*w,rnd()*y,1,1,'#cee5ff88')
  const R=Math.round(Math.min(w,h)*.074)
  for(let i=-R;i<=R;i++){
   let l=Math.round(Math.sqrt(R*R-i*i))
   rect(w*.77-l,y*.32+i,l*2,1,'#fffada')
  }
  for(let i=0;i<60;i++){
   const x=rnd()*w,z=y*(.25+rnd()*.7)
   for(let j=0;j<7;j++)rect(x+rnd()*40,z+rnd()*5,rnd()*34,1,'#94bce219')
  }
  for(let j=0;j<3;j++){
   const col=['#516989','#253956','#0b1528'][j]
   for(let x=0;x<w;){
    const a=5+~~(rnd()*17),z=~~(y-h*(.015+rnd()*.18)*(1-j*.21)*(Math.abs(x/w-.47)+.56))
    rect(x,z,a,y-z,col);rect(x+3,z-3,a*.42,4,col)
    if(rnd()<.2)rect(x+4,z-10,1,12,col)
    for(let i=x+2;i<x+a-2;i+=4)for(let k=z+2;k<y-1;k+=4)
     if(rnd()<.31)rect(i,k,2,1,rnd()<.4?'#ffe9ae':'#93b7d9')
    x+=a
   }
  }
  const dark='#060d1b',post=w*.117
  rect(post,.19*h,3,y,dark)
  for(let i=0;i<3;i++){
   const z=h*(.22+i*.056)
   rect(post-8,z,20,2,dark)
   for(let j=-1;j<2;j++)rect(post+7*j,z-3,2,4,dark)
   for(let x=0;x<w;x++){
    let d=(x-post)/w
    rect(x,z-2+h*(d<0?d*.55:d*(.38-d*(.92+i*.22))),1,1,dark)
   }
  }
  rect(0,y-3,w,3,dark)
  for(let z=0;z<h-y;z++)s.drawImage(sky,0,y-z-1,w,1,0,y+z,w,1)
  rect(0,y,w,h-y,'#09162d80')
 }
 new ResizeObserver(build).observe(host)
 const control=host.querySelector('button')
 function label(){control.textContent=paused?'继续下雨':'暂停下雨'}
 label();control.onclick=()=>{paused=!paused;label()}
 c.onpointerdown=e=>{
  const r=c.getBoundingClientRect(),x=e.offsetX*w/r.width,z=e.offsetY*h/r.height
  if(z>y)drops.push([x,z,performance.now()/1000])
  else{
   flash=performance.now()/1000;bolt=[]
   for(let i=0;i<y;i+=6)bolt.push([x+Math.sin(i*.1)*5+Math.random()*9,i])
  }
 }
 live(t=>{
  if(!w)return
  if(!paused)clock+=.035
  host.querySelector('b span').textContent=new Date().toTimeString().slice(0,5)
  g.drawImage(sky,0,0)
  for(let z=y;z<h;z++){
   const offset=Math.round((1+(z-y)*.06)*Math.sin(z*45+clock*3))
   g.drawImage(sky,0,z,w,1,offset,z,w,1)
  }
  g.fillStyle='#cee6ff55'
  for(let i=0;i<w*.7;i++){
   const z=(i*173.6+clock*(55+i%88))%h
   g.fillRect(~~((i*37.27+w-z*.1)%w),~~z,1,1+i%4)
  }
  if(t-flash<.36){
   g.fillStyle='rgba(200,225,255,'+(.36-t+flash)+')';g.fillRect(0,0,w,h)
   g.strokeStyle='white';g.beginPath();bolt.forEach(([x,z])=>g.lineTo(x,z));g.stroke()
  }
  drops=drops.filter(a=>t-a[2]<1.4)
  for(const [x,z,start] of drops){
   const a=Math.max(0,t-start)
   g.strokeStyle='rgba(210,240,255,'+(1-a/1.4)+')'
   g.beginPath();g.ellipse(x,z,a*32,a*6,0,0,7);g.stroke()
  }
 })
}
function paint(){
 host.innerHTML=`<article><b>01　/　HELLO, WORLD!</b><h2>晓雨<span>_</span></h2>${intro}<p class="tech">Web　 /　 Java　 /　 Android</p>${github}</article>
 <div class="editor"><div class="titlebar">▦　RAIN.BMP <span>96 × 72</span></div>
 <canvas width="96" height="72" aria-label="像素画布"></canvas>
 <div class="tools"><button>画笔</button><button>橡皮</button><button>撤销</button><button>清空</button><button>保存 ↓</button></div></div>
 ${footer('按住拖动 · 画一张像素画','去桌面贴便签')}`
 const c=host.querySelector('canvas'),g=c.getContext('2d'),buttons=[...host.querySelectorAll('button')]
 let last=null,undo=[],color
 function clear(){g.fillStyle='#fff';g.fillRect(0,0,96,72)}
 function tool(i){color=i?'white':'#101010';buttons.slice(0,2).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))}
 function snapshot(){undo.push(g.getImageData(0,0,96,72));if(undo.length>48)undo.shift()}
 function point(e){
  const r=c.getBoundingClientRect(),x=Math.floor(e.offsetX*96/r.width),y=Math.floor(e.offsetY*72/r.height)
  let [u,v]=last||[x,y],n=Math.max(Math.abs(x-u),Math.abs(y-v),1)
  g.fillStyle=color
  for(let i=1;i<=n;i++)g.fillRect(Math.round(u+(x-u)*i/n),Math.round(v+(y-v)*i/n),2,2)
  last=[x,y]
 }
 clear();tool(0)
 const img=new Image()
 img.onload=()=>{if(!undo.length&&!last){g.imageSmoothingEnabled=false;g.drawImage(img,13,0,70,70)}}
 img.src='../index-extended/avatar.png'
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);snapshot();point(e)}
 c.onpointermove=e=>{if(last)point(e)}
 c.onlostpointercapture=()=>last=null
 buttons[0].onclick=()=>tool(0);buttons[1].onclick=()=>tool(1)
 buttons[2].onclick=()=>{if(undo.length)g.putImageData(undo.pop(),0,0)}
 buttons[3].onclick=()=>{snapshot();clear()}
 buttons[4].onclick=()=>{
  const a=document.createElement('a')
  a.href=c.toDataURL();a.download='rain.png';a.click()
 }
}
;({race,rain,paint})[mode]()
