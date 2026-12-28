(()=>{
const el=document.querySelector('#landing')
const kind=new URLSearchParams(location.search).get('art')
const titles={ridge:'山间来信',print:'阵雨印刷所',orbit:'晓雨星图'}
const mode=Object.hasOwn(titles,kind)?kind:'ridge'
document.title=titles[mode]+' · CodeRains'
el.className='mono-'+mode
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const $=s=>el.querySelector(s)
const link='<a href="#projects">去电脑桌面 ↓</a>'
const github='<a href="https://github.com/BlackCoder0">GitHub ↗</a>'
let t=0,active=false,dirty=true,paint,resize
function animate(){
 let last=0
 new IntersectionObserver(([e])=>{active=e.isIntersecting}).observe(el)
 new ResizeObserver(()=>{resize();dirty=true}).observe(el)
 function frame(ms){
  if(active && !document.hidden && ms-last>=40 && (dirty||(!reduce&&mode!=='print'))){
   if(!reduce)t+=Math.min(.06,(ms-last)/1000)
   last=ms;dirty=false;paint()
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function ridge(){
 el.innerHTML=`<canvas aria-hidden="true"></canvas>
 <article><b>CODERAINS</b><h2>你好，我是晓雨。</h2><p>写代码，做网页，收藏好玩的交互。</p>
 <button>切到夜景</button>　${github}</article>
 <button class="car" aria-label="让缆车掉头"><svg viewBox="0 0 52 60" fill="currentColor">
 <path d="M17 0h19v4h-8v10h7v4H17v-4h7V4h-7zM6 19h40v4h4v28h-4v5h-5v3H11v-3H6v-5H2V23h4z"/>
 <path fill="var(--bg)" d="M7 25h10v15H7zm14 0h10v15H21zm14 0h10v15H35zM9 49h34v2H9z"/></svg></button>
 <footer><span>↔　点击缆车掉头</span>${link}</footer>`
 const c=$('canvas'),g=c.getContext('2d'),car=$('.car'),night=$('article button')
 const plate=document.createElement('canvas'),s=plate.getContext('2d')
 let w,h,dir=1,phase=-.35,prev=0
 night.onclick=()=>{night.textContent=el.classList.toggle('night')?'切到白天':'切到夜景'}
 car.onclick=()=>{dir*=-1;phase+=reduce?1:0;dirty=true}
 const cable=x=>h*(.33+x*.23+.082*Math.sin(x*Math.PI))
 resize=()=>{
  const scale=Math.max(2,Math.round(el.clientWidth/550))
  w=c.width=plate.width=Math.ceil(el.clientWidth/scale);h=c.height=plate.height=Math.ceil(el.clientHeight/scale)
  s.fillStyle='#fff';s.fillRect(0,0,w,h)
  function ink(x,y,a=1,b=1){s.fillStyle='#000';s.fillRect(Math.floor(x),Math.floor(y),a,b)}
  const r=Math.min(w,h)*.109,cx=w*.79,cy=h*(w<h?.28:.21)
  for(let y=-Math.round(r);y<=r;y++)if(y<0||y%3!==0){
   const l=Math.sqrt(Math.max(0,r*r-y*y));ink(cx-l,cy+y,Math.ceil(l*2))
  }
  const lines=[
   [63,54,60,55,58,50,53,43,51,46,53,47,51],
   [56,60,64,59,68,61,65,58,61,59,54,58,50],
   [66,69,65,72,74,68,72,69,71,65,69,66,59],
   [73,75,79,77,82,80,74,79,77,76,71,79,73],
   [80,85,87,83,86,87,89,85,86,80,83,77,81]]
  for(const [i,row] of lines.entries())for(let x=0;x<w;x++){
   const k=x/w*12,j=Math.floor(k),z=(row[j]+(row[j+1]-row[j])*(k-j))/100
   const y=Math.floor(h*(z+(w<h?.14*(1-x/w)*(1-i*.22):0))+1.1*Math.sin(x*.17+i)+.6*Math.cos(x*.68))
   s.fillStyle='#fff';s.fillRect(x,y,1,h-y)
   const light=row[j+1]>row[j]
   for(let v=y;v<h;v++){
    if(v===y||(i===0?(x+v*3)%7===0:i===1?(x+v)%(light?3:5)===0:i===2?(x+v)%2===0:i===3?(x+v)%(light?6:3)!==0:true))ink(x,v)
   }
   if(i===4&&x%5===0){
    const a=4+Math.floor((1+Math.sin(x*3.1))*h*.026)
    for(let d=0;d<a;d++){const b=Math.floor(d*.19);ink(x-b,y-a+d,1+b*2)}
   }
  }
  for(let x=0;x<w;x++)ink(x,cable(x/w),1,2)
  const px=w*.92,py=cable(.92)
  ink(px-6,py-2,14,3);ink(px,py,3,h*.22)
  for(let i=0;i<6;i++)ink(px-5,py+3+i*6,12,1)
 }
 paint=()=>{
  g.drawImage(plate,0,0)
  phase+=dir*(t-prev)*.22;prev=t
  const p=.68+.22*Math.sin(phase)
  car.style.left=p*100+'%';car.style.top=cable(p)*100/h+'%'
  g.fillStyle='black'
  for(let i=0;i<6;i++){
   const x=Math.floor(w*.54+((i*15+t*5)%(w*.39))),y=Math.floor(h*((w<h?.36:.16)+.038*Math.sin(i+1)+.01*Math.sin(t+i)))
   for(let j=-4;j<=4;j++)g.fillRect(x+j,y-Math.round(Math.abs(j)*.6*Math.sin(t*4+i)),1,1)
  }
 }
}
function print(){
 el.innerHTML=`<div class="paper"><div class="num">07</div><canvas aria-label="阵雨的网点肖像"></canvas></div>
 <article><b>NO. 07　 /　 CODERAINS</b><h2>晓雨<span>。</span></h2>
 <p>写代码，也喜欢画画。<br>这里收藏了我的作品、文章和阵雨。</p>
 <label>网点大小 <output>04</output><input type="range" min="2" max="12" value="4"></label>
 <div><button>反印</button>　${github}</div></article>
 <footer><span>阵雨　 /　 赛车服　✳</span>${link}</footer>`
 const c=$('canvas'),g=c.getContext('2d'),img=new Image(),slider=$('input')
 const source=document.createElement('canvas'),ctx=source.getContext('2d',{willReadFrequently:true})
 img.onload=()=>dirty=true;img.src='driver.webp'
 slider.oninput=()=>{$('output').value=slider.value.padStart(2,'0');dirty=true}
 $('button').onclick=()=>$('.paper').classList.toggle('reverse')
 resize=()=>{c.width=c.clientWidth;c.height=c.clientHeight}
 paint=()=>{
  if(!img.naturalWidth)return
  const step=Number(slider.value),w=source.width=Math.ceil(c.width/step),h=source.height=Math.ceil(c.height/step)
  const height=Math.min(h*1.04,w*1.15),width=height*16/9
  ctx.drawImage(img,w*.5-width*.52,h-height,width,height)
  const a=ctx.getImageData(0,0,w,h).data
  g.clearRect(0,0,c.width,c.height)
  for(let i=0;i<a.length;i+=4){
   if(a[i+3]<120)continue
   const x=i/4%w*step,y=Math.floor(i/4/w)*step
   const d=Math.round(Math.pow(1-Math.min(1,a[i+1]/239),.53)*step)
   g.fillStyle='#fff';g.fillRect(x,y,step,step)
   g.fillStyle='#000';g.fillRect(x+Math.floor((step-d)/2),y+Math.floor((step-d)/2),d,d)
  }
 }
}
function orbit(){
 const dest=[['projects','电脑'],['articles','书架'],['anime','追番'],['oc','阵雨'],['contact','联系']]
 el.innerHTML=`<canvas aria-hidden="true"></canvas><article><b>CODERAINS</b><h2>晓雨</h2><p>写代码的人，也在收集故事。</p>${github}</article>
 <div class="map">${dest.map(([id,n])=>'<a href="#'+id+'">'+n+' ↗</a>').join('')}</div>
 <footer><span>拖动星球旋转　 /　 选择目的地</span>${link}</footer>`
 const c=$('canvas'),g=c.getContext('2d'),map=$('.map')
 let w,h,r,cx,cy,angle=0,start=null
 const stars=Array.from({length:260},(_,i)=>[Math.abs(Math.sin(i*17)),Math.abs(Math.sin(i*43)),i%11])
 resize=()=>{
  w=c.width=Math.round(el.clientWidth/2);h=c.height=Math.round(el.clientHeight/2)
  const rect=map.getBoundingClientRect(),base=el.getBoundingClientRect()
  cx=Math.round((rect.left-base.left+rect.width/2)/2);cy=Math.round((rect.top-base.top+rect.height/2)/2)
  r=Math.floor(Math.min(rect.width,rect.height)*.15)
 }
 map.onpointerdown=e=>{
  if(e.target!==map)return
  start=e.clientX;map.setPointerCapture(e.pointerId)
 }
 map.onpointermove=e=>{if(start!==null){angle+=(e.clientX-start)*.02;start=e.clientX;dirty=true}}
 map.onlostpointercapture=()=>start=null
 paint=()=>{
  g.clearRect(0,0,w,h);g.fillStyle='white'
  for(const [x,y,i] of stars){
   if(x<.44&&y>.2&&y<.7)continue
   const a=Math.round(x*w),b=Math.round(y*h)
   if(Math.cos(i+t*2+x*15)>.82&&i<3){g.fillRect(a-2,b,5,1);g.fillRect(a,b-2,1,5)}
   else if(i%3)g.fillRect(a,b,1,1)
  }
  const dot=(x,y,n=1)=>g.fillRect(Math.round(cx+x),Math.round(cy+y),n,n)
  function ring(back){
   for(let i=0;i<630;i++){
    const a=i/100,x=r*1.76*Math.cos(a),y=r*.4*Math.sin(a)
    if((y<0)!==back)continue
    dot(x,y-x*.34)
    if(i%3===0)dot(x,y-x*.34+4)
   }
  }
  ring(true)
  for(let y=-r;y<=r;y++){
   const edge=Math.floor(Math.sqrt(r*r-y*y))
   g.fillStyle='black';g.fillRect(cx-edge,cy+y,edge*2+1,1);g.fillStyle='white'
   for(let x=-edge;x<=edge;x++){
    let lon=Math.asin(x/(edge||1))+angle+t*.12,lat=Math.asin(y/r)
    const land=Math.sin(lon*4+Math.sin(lat*8))+Math.cos(lat*9+lon*2)+.55*Math.cos(lon*12+lat*16)
    const light=(.65-x/r*.54-y/r*.3)
    if(Math.abs(x)===edge||Math.abs(y)===r||((land>.38?1:.18)*light>((x&1)*.52+((y+x)&1)*.25+.11)))dot(x,y)
   }
  }
  ring(false)
 }
}
;({ridge,print,orbit})[mode]();animate()
})()