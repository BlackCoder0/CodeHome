const $=s=>document.querySelector(s)
const themes=[
 ['汽水与野莓','#ff245b','#2445fe','#00d7d1','#ffdf00','#9860ff'],
 ['青柠与海盐','#0756ea','#00715a','#99ef09','#fedb1d','#00ced3'],
 ['柿子与晚霞','#fa5522','#7629cb','#ff49bf','#ffd925','#ff7435'],
 ['蓝莓与薄荷','#812cff','#144cba','#ff296b','#04d7c5','#83fc32']
]
let index=0,palette=themes[0],w,h,S,mobile,X,Y,dx=0,dy=0,clock=0,last=0,visible=true
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const art=$('#art'),back=$('#back').getContext('2d'),front=$('#front').getContext('2d')
const rand=i=>{let n=Math.sin(i*71.26+5.323)*42946;return n-Math.floor(n)}
const ink=i=>palette[1+i%5]
const trace=[],bits=[]
function size(){
 const d=Math.min(1.8,devicePixelRatio,2100/art.clientWidth)
 w=art.clientWidth;h=art.clientHeight;S=Math.min(w,h);mobile=w<=760
 for(const c of [back,front]){
  c.canvas.width=w*d;c.canvas.height=h*d;c.setTransform(d,0,0,d,0,0)
 }
 const edge=$('.actions').getBoundingClientRect().bottom-art.getBoundingClientRect().top
 art.style.setProperty('--fade',edge-5+'px')
 art.style.setProperty('--room',h-edge+'px')
 const shot=$('#art img')
 X=shot.offsetLeft+shot.offsetWidth*(mobile?.16:.14);Y=shot.offsetTop+shot.offsetHeight*.34
 draw()
}
function polygon(c,pts,color,line=0){
 c.beginPath();for(const [u,v] of pts)c.lineTo(u,v)
 if(line){c.lineWidth=line;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function petal(c,i,angle,length,thick,color,u=X,v=Y){
 const a=[],b=[],swing=(rand(i+23)-.42)*1.23,phase=rand(i+64)*6.28
 for(let n=0;n<=25;n++){
  const k=n/25,dir=angle+k*swing+Math.sin(clock*.55+phase+k*4)*.074*k
  const A=u+Math.cos(dir)*length*k+dx*k*k*.16,B=v+Math.sin(dir)*length*k+(dy*.18-Math.min(scrollY,h)*.32)*k*k
  const width=thick*Math.sin(Math.PI*k)**.82*(.3+.7*Math.abs(Math.sin(phase+k*3.6+clock*.28)))
  a.push([A-Math.sin(dir)*width,B+Math.cos(dir)*width])
  b.push([A+Math.sin(dir)*width,B-Math.cos(dir)*width])
 }
 polygon(c,a.concat(b.reverse()),color)
 if(thick>S*.018)polygon(c,a,'#fff9',1)
}
function flare(c,u,v,r,color,rot){
 c.save();c.translate(u,v);c.rotate(rot);c.beginPath()
 for(let i=0;i<4;i++){c.moveTo(0,0);c.lineTo(0,-r);c.quadraticCurveTo(0,0,r,0);c.lineTo(0,0);c.rotate(Math.PI/2)}
 c.fillStyle=color;c.fill();c.restore()
}
function draw(){
 for(const c of [back,front])c.clearRect(0,0,w,h)
 back.fillStyle=ink(2);back.beginPath();back.arc(X-S*.16,Y+S*.16,S*.399,0,Math.PI*2);back.fill()
 for(let i=0;i<98;i++){
  const a=i<60?-2.9+rand(i)*3.55:rand(i)*6.28
  const len=S*(.19+.86*rand(i+67))
  petal(back,i,a,len,S*(i%5?.009:.056)*rand(i+401),i%11?ink(i):'#11121a')
 }
 for(let i=0;i<40;i++){
  const a=-1.2+1.96*(rand(i)-.38)
  petal(front,i+20,a,S*(.1+rand(i+4)*.56),S*(i%3?.004:.024),i%7?ink(i):'#11121a')
 }
 for(let i=0;i<16;i++){
  const a=.34+rand(i+15)*.83
  petal(front,90+i,a,S*(.16+rand(i+81)*.87),S*(i%3?.003:.015),ink(i+2),X-S*.04,Y+S*.035)
 }
 for(let i=0;i<190;i++){
  const a=rand(i+294)*6.28,r=S*(.25+rand(i)*.63)
  const u=X+r*Math.cos(a)+Math.sin(clock+i)*6,v=Y+r*Math.sin(a)+Math.cos(clock*.72+i)*9
  if(!mobile&&u<w*.44&&v>h*.125&&v<h*.83||mobile&&v<Y-S*.21&&u<w*.81)continue
  const R=S*(.002+rand(i+440)**4*.023)
  if(i%7===0)flare(front,u,v,R*2,ink(i),clock*.2)
  else{
   front.save();front.translate(u,v);front.rotate(a+.3*Math.sin(clock+i))
   polygon(front,[[0,-R],[R*.7,0],[-R*.8,R],[-R*.5,0]],i%6?ink(i):'#111');front.restore()
  }
 }
 flare(front,X,Y,S*.062,'white',.24)
 for(let i=0;i<5;i++){
  const a=[],b=[]
  trace.forEach((pt,j)=>{
   const r=Math.sin(j/trace.length*Math.PI)*S*.009*pt.life
   const prev=trace[j-1]||pt,next=trace[j+1]||pt
   const angle=Math.atan2(next.y-prev.y,next.x-prev.x)
   const edge=n=>[pt.x-Math.sin(angle)*n*r,pt.y+Math.cos(angle)*n*r]
   a.push(edge(2*i-5));b.push(edge(2*i-3))
  })
  if(a.length)polygon(front,a.concat(b.reverse()),ink(i))
 }
 for(const p of bits)flare(front,p.x,p.y,p.r*p.life,ink(p.i),p.life*4)
}
function pop(u,v){
 bits.length=0
 for(let i=0;i<74;i++){
  const a=rand(i)*6.28,r=S*(.15+rand(i+100)*.9)
  bits.push({x:u,y:v,vx:Math.cos(a)*r,vy:Math.sin(a)*r-S*.15,r:S*(.005+.025*rand(i+122)),life:1,i})
 }
}
function tick(t){
 if(visible&&!document.hidden&&t-last>30&&(!reduced.matches||bits.length||trace.length)){
  const dt=Math.min(.05,(t-last)/1000);last=t
  if(!reduced.matches)clock+=dt
  for(const b of bits){b.life-=dt*1.25;b.x+=dt*b.vx;b.y+=dt*b.vy;b.vy+=dt*S*.7}
  for(const pt of trace)pt.life-=dt*1.8
  while(trace[0]?.life<=0)trace.shift()
  if(bits[0]?.life<=0)bits.length=0
  draw()
 }
 requestAnimationFrame(tick)
}
function move(e){
 const rect=art.getBoundingClientRect(),u=e.clientX-rect.left,v=e.clientY-rect.top
 dx=u-w/2;dy=v-h/2
 trace.push({x:u,y:v,life:1});if(trace.length>56)trace.shift()
}
art.onpointermove=move
art.onclick=e=>{const r=art.getBoundingClientRect();pop(e.clientX-r.left,e.clientY-r.top)}
$('#color').onclick=()=>{
 index=(index+1)%themes.length;palette=themes[index]
 document.documentElement.style.setProperty('--pop',ink(0));document.documentElement.style.setProperty('--blue',ink(1))
 $('.caption span').textContent='0'+(index+1)+' / 04　　'+palette[0];pop(X,Y);draw()
}
new ResizeObserver(size).observe(art)
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(art)
$('#art img').onload=size
new ResizeObserver(size).observe($('#art img'))
size();requestAnimationFrame(tick)
function choose(i){
 const item=projects[i]
 $('#shot').src=item.image;$('#shot').alt=item.name
 $('#workname').textContent=item.name+' / '+item.type
 $('#copy').textContent=item.description
 $('#links').innerHTML=item.links.map(([name,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+' ↗</a>').join('')
 document.querySelectorAll('#choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
projects.forEach((item,i)=>{
 const b=document.createElement('button');b.innerHTML='<small>0'+(i+1)+'</small><b>'+item.name+'</b><span>↗</span>'
 b.onclick=()=>{choose(i);if(mobile)$('.sheet').scrollIntoView({block:'start'})}
 $('#choices').append(b)
})
choose(0)
const dialog=$('dialog')
for(const entry of essays){
 const b=document.createElement('button')
 b.innerHTML='<small>'+entry.date+'</small><b>'+entry.title+'</b><i>↗</i>'
 b.onclick=()=>{$('#reader').innerHTML=entry.body;dialog.showModal();dialog.scrollTop=0}
 $('#entries').append(b)
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let outfit=1
function change(n){outfit=(outfit-1+n+8)%8+1;$('#oc').src='../landing-lab/outfits/oc'+outfit+'.webp';$('#oc').alt='阵雨服装 '+outfit;$('output').value='0'+outfit+' / 08'}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1)