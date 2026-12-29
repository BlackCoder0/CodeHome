(()=>{
const root=document.documentElement,k=root.dataset.study,host=document.querySelector('#landing')
const titles={ink:'盲印',mist:'云海邮局',rail:'零点环线',blue:'07 号维修区'}
const ids=['projects','articles','anime','oc','contact'],names=['项目','文章','追番','阵雨','联系']
const labels=['电脑桌面','灯下书架','追番记录','阵雨档案','联系晓雨']
const pad=i=>String(i).padStart(2,'0')
const nav=(fn)=>ids.map((id,i)=>'<a href="#'+id+'">'+fn(i)+'</a>').join('')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const layouts={
 ink:`<div class="printcopy"><small>✳　晓雨　 /　 活字肖像</small><h2>CODE<br>RAINS<span>.</span></h2><div class="types">${nav(i=>'<em>'+pad(i+1)+'</em> '+labels[i]+' ↗')}</div></div><button class="negative">◐　反印</button><div class="legend">移动光圈照亮阵雨　 /　 点击定格</div>`,
 mist:`<div class="air"><small>晓雨的云海邮局　 /　 CODERAINS</small><h2>见字如晤。</h2><p>我把做过的事，寄往不同的山头。</p></div><div class="stops">${nav(i=>'<small>'+pad(i+1)+'</small>'+names[i])}</div><label class="dial"><span>晨</span><input aria-label="调节山谷时间" type="range" min="5" max="22" value="8" step=".1"><span>夜</span><output>08:00</output></label>`,
 rail:`<div class="route"><strong>07</strong><div class="line">${nav(i=>names[i])}</div></div><div class="glass"><small>CODERAINS　　夜行环线　/　07</small><h2>下一站，<br><span>电脑桌面</span></h2><a id="exit" href="#projects">在这里下车　↘</a></div><div class="ticket"><b>CR</b><span>雨夜通票<br>全线有效</span><i></i><strong>01</strong></div><div class="carbuttons"><button aria-label="上一站">←</button><button id="stop">停车</button><button aria-label="下一站">→</button></div>`,
 blue:`<div class="speed"></div><div class="big7">07</div><img class="pilot" src="driver.webp" alt="赛车服阵雨"><div class="racecopy"><small>▰▰▰　CODERAINS　 /　 晓雨</small><h2>FULL<br>THROTTLE<span>.</span></h2><p>写代码，也把喜欢的界面做成可以玩的网页。</p></div><div class="gear">${nav(i=>'<small>'+pad(i+1)+'</small><b>'+names[i]+'</b><span>↗</span>')}</div><button id="launch">按住加速进入项目　▸▸</button><output id="rpm">000</output>`
}
document.title=titles[k]+' · 晓雨 CodeRains'
host.className='world '+k+'World'
host.innerHTML='<canvas aria-hidden="true"></canvas>'+layouts[k]
const $=sel=>host.querySelector(sel),canvas=$('canvas'),g=canvas.getContext('2d')
const tau=Math.PI*2,rnd=i=>{const v=Math.sin(i*127.1+3.7)*43758.54;return v-Math.floor(v)}
const clamp=n=>Math.min(1,Math.max(0,n))
let w,h,mob,px=.82,py=.58,x=px,y=py,time=0,visible=true,dirty=true,locked=false,inv=false,scene,station=0,stopped=false,boost=false,power=0,miles=0,elapsed=0
function layer(a=w,b=h){const el=document.createElement('canvas');el.width=a;el.height=b;return el.getContext('2d')}
function rect(c,X,Y,W,H,col){c.fillStyle=col;c.fillRect(X,Y,W,H)}
function circle(c,X,Y,r,col){c.beginPath();c.arc(X,Y,r,0,tau);c.fillStyle=col;c.fill()}
function line(c,points,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();for(const [u,v] of points)c.lineTo(u,v);c.stroke()}
const oc=new Image()
oc.onload=()=>{dirty=true;scene=null}
if(k==='ink')oc.src='wild-portrait.png'
function portrait(){
 const p=layer(),lit=layer(),cell=Math.max(4,Math.round(w/275)),row=cell*1.62
 const a=Math.ceil(w/cell),b=Math.ceil(h/row),s=layer(a,b)
 const width=mob?w*1.69:Math.min(h*1.46,w*.87),height=width*oc.height/oc.width
 const X=w*(mob?.555:.70)-width*.50,Y=h*(mob?.29:.025)
 s.clearRect(0,0,a,b)
 s.drawImage(oc,X/cell,Y/row,width/cell,height/row)
 const data=s.getImageData(0,0,a,b).data
 for(const c of [p,lit]){c.font='bold '+cell*1.65+'px Consolas,monospace';c.textBaseline='top'}
 for(let j=0;j<b;j++)for(let i=0;i<a;i++){
  const off=(j*a+i)*4,v=(data[off]*.3+data[off+1]*.55+data[off+2]*.15)/255
  if(data[off+3]<80)continue
  p.fillStyle=v>.91?'#fffdf2':v>.77?'#b4b7b6':v>.63?'#67696b':'#494d53'
  p.fillText(' .-+ixOU#%@'[Math.min(10,Math.floor(clamp((v-.29)*1.39)*10))],i*cell,j*row)
  lit.fillStyle=v>.86?'#15130c':'#574117'
  lit.fillText('@%#OU+;:.  '[Math.floor(clamp((v-.35)*1.53)*10)],i*cell,j*row)
 }
 return [p.canvas,lit.canvas]
}
function ink(){
 rect(g,0,0,w,h,'#0b0d0e')
 if(!oc.naturalWidth)return
 if(!scene)scene=portrait()
 const R=Math.min(w,h)*(mob?.24:.173),cx=x*w,cy=y*h
 g.strokeStyle='#565858';g.lineWidth=1
 for(let i=0;i<3;i++){g.beginPath();g.arc(w*(mob?.56:.71),h*.49,R*(2.21+i*.063),0,tau);g.stroke()}
 for(let i=0;i<76;i++)rect(g,rnd(i)*w,((rnd(i+900)+time*.013)%1)*h,1,3+i%6,'#959383')
 g.drawImage(scene[0],0,0)
 g.save();circle(g,cx,cy,R,'#ffcd32');g.clip();g.drawImage(scene[1],0,0);g.restore()
 line(g,[[cx-R-18,cy],[cx-R+11,cy]],'#ffe483')
 line(g,[[cx+R-11,cy],[cx+R+18,cy]],'#ffe483')
 line(g,[[cx,0],[cx,cy-R]],'#ffcd32')
 if(inv){g.globalCompositeOperation='difference';rect(g,0,0,w,h,'white');g.globalCompositeOperation='source-over'}
}

// The same ridge profile is sampled at every hour, so moving the sun keeps the terrain still.
function valley(){
 const hour=+$('.dial input').value
 const L=clamp(Math.min((hour-4)/5,(21-hour)/5))
 const warm=Math.max(0,1-Math.abs(hour-17.7)/2.5)
 const gradient=g.createLinearGradient(0,0,0,h)
 gradient.addColorStop(0,'hsl(209 34% '+(12+L*46)+'%)')
 gradient.addColorStop(.59,'hsl('+(203-warm*175)+' 32% '+(23+L*68)+'%)')
 gradient.addColorStop(1,'#526a7a')
 g.fillStyle=gradient;g.fillRect(0,0,w,h)
 const sx=w*(.83-(hour-5)*.029),sy=h*(.47-.27*Math.sin((hour-5)/17*Math.PI))
 if(L<.5)for(let i=0;i<144;i++)rect(g,rnd(i)*w,rnd(i+1)*h*.59,1,1,'#eefaff')
 circle(g,sx,sy,Math.min(w,h)*.086,'#fff2cc')
 const step=mob?5:6
 g.font=step*1.62+'px monospace'
 for(let n=0;n<5;n++){
  const col='hsl(207 '+(22+n*3)+'% '+(12+L*62-n*(1.5+L*11))+'%)'
  for(let i=0;i<w;i+=step){
   const f=i/w+(x-.5)*.009*n
   const m=Math.sin(f*8+n*1.57)*.068+Math.cos(f*21+n)*.028+Math.sin(f*48+n*8)*.01
   const z=Math.floor(h*(.45+.091*n+m+(.04*rnd(i+n)-.02)-Math.abs(f-.5)*.16)/step)*step
   rect(g,i,z,step,h-z,col)
   g.fillStyle='rgba(231,242,251,'+(.22+.24*L)+')'
   for(let j=0;j<6;j++)g.fillText(' ^/.:+'[(i+n*11+j*7)%6],i,z+j*step*1.6)
   if(n>2&&rnd(i+3)>.58){
    const a=step*(1+n*rnd(i+47))
    g.fillStyle=col;g.fillText('^',i,z-a)
    for(let l=0;l<5;l++)rect(g,i-l,z-a+l*a/5,1+2*l,a*.26,col)
   }
  }
  for(let j=0;j<20;j++){
   const u=((rnd(j+n*14)+time*(.002+n*.0007))%1)*w*1.5-w*.3
   rect(g,u,h*(.46+n*.095+rnd(j+342)*.11),rnd(j+4)*w*.28,1+j%3,'#e6f0fa30')
  }
 }
 const arc=t=>h*(.48+.18*t+.33*t*(1-t))
 for(const offset of [0,5])line(g,Array.from({length:101},(_,i)=>[i*w/100,arc(i/100)+offset]),'#182e40',1.5)
 const t=(.56+time*.027)%1.18-.09
 g.save();g.translate(t*w,arc(t));g.rotate(Math.sin(time*1.7)*.035)
 const r=mob?.73:1;g.scale(r,r)
 rect(g,-2,0,4,28,'#102336');rect(g,-30,25,60,43,'#152c40')
 rect(g,-26,28,52,36,'#c84d31')
 for(let i=0;i<3;i++)rect(g,-23+i*16,32,14,18,'#ffedbd')
 rect(g,-32,23,64,5,'#182b3a');rect(g,-28,55,56,2,'#f7d9a4')
 g.restore()
 for(let i=0;i<6;i++){
  let u=(.12*i+time*.014)%1*w,v=h*(.14+i*.023)
  line(g,[[u-6,v-3*Math.sin(time*3+i)],[u,v+1],[u+6,v-3*Math.sin(time*3+i)]],'#233e54',1.4)
 }
}
function city(){
 const p=layer(2100,420)
 const grad=p.createLinearGradient(0,0,0,420)
 grad.addColorStop(0,'#080e28');grad.addColorStop(.64,'#3568a0');grad.addColorStop(1,'#b18191')
 p.fillStyle=grad;p.fillRect(0,0,2100,420)
 for(let i=0;i<450;i++)rect(p,rnd(i)*2100,rnd(i+79)*255,1,1,'#abc8ff')
 for(let j=0;j<3;j++)for(let i=0;i<2100;i+=28){
  const z=390-(.55+rnd(i+j*952)*.9)*(135-j*33)
  rect(p,i,z,29,420-z,['#31486c','#172b4d','#0b152a'][j])
  if(rnd(i+j)>.67)rect(p,i+6,z-20,2,20,'#12233e')
  if(!j&&i%84===0)rect(p,i+6,z-21,2,2,'#ff7759')
  for(let a=i+3;a<i+24;a+=6)for(let b=z+6;b<420;b+=9)if(rnd(a+b)>.43)rect(p,a,b,3,4,rnd(b)>.68?'#ffdd92':'#81a5cb')
 }
 return p.canvas
}
function train(){
 if(!scene)scene=city()
 const H=h*.79,W=H*5
 const shift=miles*H%W
 g.imageSmoothingEnabled=false
 for(let i=-1;i<Math.ceil(w/W)+1;i++)g.drawImage(scene,i*W-shift,h*.06,W,H)
 circle(g,w*.79,h*(mob?.29:.34),Math.min(h,w)*.062,'#ffefc4')
 for(let i=0;i<260;i++){
  const u=rnd(i)*w,v=((rnd(i+33)+time*(.009+.041*rnd(i+72)))%1)*h
  line(g,[[u,v],[u-2,v+2+i%13]],'#bcdcfb55')
 }
 for(let i=0;i<4;i++){
  const u=((i*.25-miles*.66%1+1)%1)*w*2
  rect(g,u,h*.1,8,h*.75,'#060c1c')
  rect(g,u-19,h*.22,48,5,'#060c1c')
 }
 const shade=g.createLinearGradient(0,0,w,0)
 shade.addColorStop(0,'#05091dcc');shade.addColorStop(.67,'#08152911')
 g.fillStyle=shade;g.fillRect(0,0,w,h)
 rect(g,0,0,w,h*.145,'#10182b')
 rect(g,0,h*.14,w,4,'#aabecf')
 rect(g,0,h*.158,w,3,'#ffa975')
 rect(g,0,h*.185,w,6,'#050b17')
 for(let i=0;i<(mob?3:8);i++){
  const u=w*(i+.45)/(mob?3:8)
  g.save();g.translate(u,h*.19);g.rotate(.12*Math.sin(miles*11+i*.09)+.04*(x-.5))
  rect(g,-4,0,8,34,'#101626')
  line(g,[[0,32],[-13,56],[13,56],[0,32]],'#e2cdac',5);g.restore()
 }
 for(let i=0;i<2;i++)rect(g,i?w*.965:0,h*.14,w*.035,h*.72,'#0b1123')
 rect(g,0,h*.77,w,h*.23,'#10172a');rect(g,0,h*.77,w,6,'#8294ab')
 rect(g,0,h*.81,w,h*.19,'#20335b')
 for(let i=0;i<12;i++){
  rect(g,i*w/11,h*.82,3,h*.18,'#121e37')
  rect(g,i*w/11+4,h*.82,1,h*.18,'#485f84')
 }
 rect(g,0,h*.95,w,h*.05,'#121c33')
}
function speed(){
 const v=power
 for(let i=0;i<66;i++){
  const u=w*(1-(rnd(i)+miles*(.08+rnd(i+100)*.16))%1)
  const z=h*rnd(i+371)
  rect(g,u,z,w*(.02+rnd(i+25)*(.11+v*.3)),i%9===0?5:1,i%5?'#ffffff63':'#050f594d')
 }
 host.style.setProperty('--push',v)
 host.style.setProperty('--yaw',(x-.5)*18+'px')
 $('#rpm').value=String(Math.round(v*307)).padStart(3,'0')
}
function select(i){
 station=(i+5)%5;elapsed=0
 $('.glass h2 span').textContent=labels[station]
 $('#exit').href='#'+ids[station]
 $('.ticket strong').textContent=pad(station+1)
 host.querySelectorAll('.line a').forEach((a,j)=>a.classList.toggle('selected',j===station))
}
if(k==='rail'){
 select(0)
 $('.carbuttons').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.id==='stop'){stopped=!stopped;b.textContent=stopped?'发车':'停车'}
  else select(station+(b===b.parentNode.firstElementChild?-1:1))
  dirty=true
 }
}
if(k==='ink'){
 $('.negative').onclick=()=>{inv=!inv;host.classList.toggle('inverted',inv);root.classList.toggle('proof',inv);rooms.contentDocument?.documentElement.classList.toggle('proof',inv);dirty=true}
 canvas.onclick=()=>{locked=!locked;$('.legend').textContent=locked?'已定格　 /　 点击继续':'移动光圈照亮阵雨　 /　 点击定格'}
}
if(k==='mist')$('.dial input').oninput=e=>{
 const value=Number(e.target.value)
 $('.dial output').value=pad(Math.floor(value))+':'+pad(Math.round((value%1)*60))
 host.classList.toggle('night',value>18||value<6.4)
 const l=clamp(Math.min((value-4)/5,(21-value)/5))
 root.style.setProperty('--daylight',l)
 rooms.contentDocument?.documentElement.style.setProperty('--daylight',l)
 dirty=true
}
if(k==='rail'){
 const navLinks=document.querySelectorAll('.site-nav a')
 navLinks.forEach((a,i)=>{if(i)a.dataset.stop=pad(i)})
}
if(k==='blue'){
 const b=$('#launch')
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);boost=true;dirty=true}
 b.onlostpointercapture=()=>boost=false
 b.onkeydown=e=>{dirty=true;if(e.key===' '||e.key==='Enter')boost=true}
 b.onblur=b.onkeyup=()=>boost=false
}
host.addEventListener('pointermove',e=>{
 const box=host.getBoundingClientRect()
 if(locked)return
 px=(e.clientX-box.left)/w;py=(e.clientY-box.top)/h;dirty=true
})
function resize(){
 w=canvas.width=host.clientWidth;h=canvas.height=host.clientHeight;mob=w<710;scene=null;dirty=true
}
new ResizeObserver(resize).observe(host)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe(host)
resize()
const render={ink,rail:train,mist:valley,blue:speed}[k]
let last=0
function frame(now){
 const dt=Math.min(.075,(now-last)/1000)
 if(visible&&!document.hidden&&(dirty||(!reduced.matches&&dt>.032))){
  last=now;dirty=false
  if(!reduced.matches)time+=dt
  if(!locked){
   x+=(px-x)*(reduced.matches?1:.14);y+=(py-y)*(reduced.matches?1:.14)
  }
  power+=(Number(boost)-power)*(reduced.matches?1:.104)
  if(boost&&power>.992){
   boost=false
   location.hash='projects'
   window.navigateSite?.('#projects',reduced.matches)
  }
  if(!stopped&&!reduced.matches){
   miles+=dt*(k==='blue'?.5+power*7:.174)
   if(k==='rail'&&!root.classList.contains('pixel-intro')&&!host.matches(':focus-within')&&!$('.glass').matches(':hover')){
    elapsed+=dt;if(elapsed>9)select(station+1)
   }
  }
  g.clearRect(0,0,w,h);render()
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
const rooms=document.querySelector('#redesign-frame')
function mount(){
 const d=rooms.contentDocument
 if(!d?.querySelector('.room')||d.documentElement.dataset.route)return
 d.documentElement.dataset.route=k
 d.documentElement.style.setProperty('--daylight',root.style.getPropertyValue('--daylight')||'.8')
 d.documentElement.classList.toggle('proof',inv)
 const css=d.createElement('link')
 css.rel='stylesheet';css.href=new URL('wild-room.css',location.href).href;d.head.append(css)
 const wall=d.querySelector('.room-backwall')
 if(k==='rail'||k==='mist'){
  const pane=d.createElement('canvas')
  pane.className='vista';wall.prepend(pane)
  const paint=pane.getContext('2d')
  let prev=0
  function view(t){
   const top=rooms.getBoundingClientRect().top
   if(top<innerHeight&&top>-innerHeight*1.2&&t-prev>80){
    prev=t
    if(!visible&&!reduced.matches){time+=.08;if(!stopped)miles+=.014;render()}
    if(pane.width!==w||pane.height!==h){pane.width=w;pane.height=h}
    paint.drawImage(canvas,0,0)
   }
   requestAnimationFrame(view)
  }
  requestAnimationFrame(view)
 }
}
rooms.addEventListener('load',mount);mount()
})()