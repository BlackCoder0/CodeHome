const $=s=>document.querySelector(s), main=$('main'), fold=$('#folds'), buttons=[...document.querySelectorAll('nav button')]
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const img=new Image(),grain=new Image()
img.src='art/color.webp';grain.src='art/grain.png'
const layer=(node=document.createElement('canvas'))=>node.getContext('2d')
const ctx=layer($('#scene')),light=layer($('#light')),paper=layer(),color=layer(),wash=layer(),mask=layer()
const leaves=Array.from({length:6},()=>{
 const node=document.createElement('div')
 node.className='leaf';node.innerHTML='<canvas></canvas><div class="shade"></div>';fold.append(node)
 return {node,panel:layer(node.firstChild),shade:node.lastChild}
})
const lines=strokes.map((p,i)=>{
 let path=new Path2D(),len=0;path.moveTo(p[0],p[1])
 for(let k=2;k<p.length;k+=2){
  len+=Math.hypot(p[k]-p[k-2],p[k+1]-p[k-1])
  path.lineTo(p[k],p[k+1])
 }
 return {path,len,at:3.85*i/strokes.length,duration:.12+len*.00125,index:i}
})
let w,h,d,scale,left,artTop,mode=0,white=false,complete=false,epoch,last=0,clock=0,progress=0,goal=0,velocity=0
let down=false,drag=false,manual=false,ox,oy,startValue,activeId,px=.56,py=.42,x=.56,y=.42,trail=[],wave=null,flip=false,dirty=true
const names=['infinite','peel','fold']
const rand=i=>Math.abs(Math.sin(i*927.8)*19731)%1
function size(){
 w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2,2200/Math.max(w,h))
 for(const c of [ctx,light,paper,color,wash,mask]){
  c.canvas.width=Math.round(w*d);c.canvas.height=Math.round(h*d);c.setTransform(d,0,0,d,0,0)
 }
 scale=Math.max(h/1080,w/1920)
 left=clamp(w/2-979*scale,w-1920*scale,0);artTop=clamp(h*.37-410*scale,h-1080*scale,0)
 color.drawImage(img,left,artTop,1920*scale,1080*scale)
 for(const {node,panel} of leaves){
  node.style.width=w/6+1+'px';node.style.height=h+'px'
  panel.canvas.width=Math.ceil(w*d/6)+2;panel.canvas.height=Math.round(h*d)
  panel.canvas.style.width=w/6+1+'px'
 }
 dirty=true;complete=false
}
function drawInk(t){
 if(complete)return
 paper.fillStyle=white?'#f8f6ef':'#787d83';paper.fillRect(0,0,w,h)
 paper.save();paper.translate(left,artTop);paper.scale(scale,scale)
 paper.strokeStyle=white?'#22242a':'#fffef9';paper.lineJoin=paper.lineCap='round'
 for(const {path,len,at,duration,index} of lines){
  if(t<at)break
  let f=clamp((t-at)/duration)
  paper.lineWidth=(1.08+rand(index)*.85)*Math.max(1,.73/scale)
  paper.globalAlpha=.72+.28*rand(index+39)
  paper.setLineDash(f>=1?[]:[len*f,len+1]);paper.stroke(path)
 }
 paper.restore()
 paper.globalAlpha=.38;paper.globalCompositeOperation='multiply'
 paper.fillStyle=paper.createPattern(grain,'repeat');paper.fillRect(0,0,w,h)
 paper.globalCompositeOperation='source-over';paper.globalAlpha=1
 complete=t>4.65;dirty=true
}
function draw(c,source){c.drawImage(source.canvas,0,0,w,h)}
function spectrum(c,start,end,opacity){
 const g=c.createLinearGradient(start,0,end,-.24*(end-start))
 ;['#6aceff00','#83efff','#a59fff','#ffbcec','#ffffdc','#8dffe6','#67caff00'].forEach((v,i)=>g.addColorStop(i/6,v))
 c.save();c.globalAlpha=opacity;c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(-w,-h,3*w,3*h);c.restore()
}
function spot(c,a,b,r,fade=1){
 const g=c.createRadialGradient(a,b,r*.17,a,b,r)
 g.addColorStop(0,'rgba(255,255,255,'+fade+')');g.addColorStop(.64,'rgba(255,255,255,'+fade*.77+')');g.addColorStop(1,'#fff0')
 c.fillStyle=g;c.fillRect(a-r,b-r,2*r,2*r)
}
function infinite(t,now){
 draw(ctx,paper)
 const r=Math.hypot(w,h)
 mask.clearRect(0,0,w,h)
 if(flip){mask.fillStyle='white';mask.fillRect(0,0,w,h)}
 if(wave){
  const u=reduce?1:clamp((now-wave.at)/1250)
  mask.globalCompositeOperation=flip?'destination-out':'source-over'
  spot(mask,wave.x*w,wave.y*h,r*4*smooth(u)+1)
  mask.globalCompositeOperation='source-over'
  if(u===1){flip=!flip;wave=null;trail=[]}
 }
 const a=(manual?px:.545+.045*Math.sin(clock*.72))*w,b=(manual?py:.37+.055*Math.cos(clock*.8))*h
 if(!wave&&!flip){
  spot(mask,a,b,Math.min(w,h)*(.66+.055*Math.sin(clock))*smooth((t-4.32)/1.9)+.01)
  trail=trail.filter(p=>now-p.at<2200)
  for(const p of trail)spot(mask,p.x*w,p.y*h,Math.min(w,h)*.26,1-smooth((now-p.at)/2200))
 }
 wash.clearRect(0,0,w,h);draw(wash,color)
 spectrum(wash,a-w*.28-b*.24,a+w*.18-b*.24,.24)
 wash.globalCompositeOperation='destination-in';draw(wash,mask);wash.globalCompositeOperation='source-over'
 draw(ctx,wash)
}
function peel(){
 draw(ctx,color)
 let z=progress
 const slope=(py-.5)*.51+.16+.036*Math.sin(clock*.7)
 const mid=(1-z)*w+(.5-z)*Math.abs(slope)*h
 const band=Math.min(w*.18,h*.145)*smooth(z*6)*smooth((1-z)*6)
 const edge=mid-slope*h/2
 ctx.save();ctx.transform(1,0,slope,1,edge,0)
 const shadow=ctx.createLinearGradient(0,0,band*1.45+1,0)
 shadow.addColorStop(0,'#031331bb');shadow.addColorStop(.36,'#09173455');shadow.addColorStop(1,'#12244000')
 ctx.fillStyle=shadow;ctx.fillRect(0,0,band*1.45+1,h)
 ctx.restore()
 ctx.save();ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(edge,0);ctx.lineTo(edge+slope*h,h);ctx.lineTo(-1,h);ctx.closePath();ctx.clip()
 draw(ctx,paper);ctx.restore()
 if(band<1)return
 ctx.save();ctx.transform(1,0,slope,1,edge,0)
 ctx.beginPath();ctx.rect(-band,0,band+1,h);ctx.clip()
 ctx.fillStyle=white?'#dcdad4':'#949aa4';ctx.fillRect(-band,0,band+1,h)
 ctx.save();ctx.globalAlpha=.21
 ctx.transform(-1,0,slope,1,0,0)
 ctx.drawImage(paper.canvas,-edge,0,w,h);ctx.restore()
 const curl=ctx.createLinearGradient(-band,0,0,0)
 ;[[0,'#14182970'],[.045,'#ffffff90'],[.22,'#ffffff19'],[.58,'#ffffff91'],[.71,'#ffffffcc'],[.88,'#31436150'],[1,'#0e1834bb']].forEach(([p,c])=>curl.addColorStop(p,c))
 ctx.fillStyle=curl;ctx.fillRect(-band,0,band+1,h)
 const shift=(.15+py*.65)*h*.24+Math.sin(clock*1.4)*band*.25
 spectrum(ctx,-band*1.65-shift,band*.94-shift,.64)
 ctx.fillStyle='#fffc';ctx.fillRect(-band,0,1.3,h)
 ctx.restore()
}
function accordion(t){
 const g=ctx.createLinearGradient(0,0,0,h)
 g.addColorStop(0,'#142d53');g.addColorStop(1,'#93b7d1')
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 const amount=clamp(progress),angle=amount*1.04
 const width=w/6,dx=width*Math.cos(angle),dz=width*Math.sin(angle)
 const open=smooth((t-4.25)/1.9)
 for(let i=0;i<6;i++){
  const {node,panel,shade}=leaves[i],sign=i%2?-1:1
  const depth=i%2?0:-dz
  const a=sign*angle
  node.style.transform='translate3d('+(w/2+(i-3)*dx)+'px,0,'+depth+'px) rotateY('+(-a)+'rad)'
  let mix=open*clamp(1-amount*(sign>0?1.9:.34))
  if(dirty||Math.abs((node.mix??-1)-mix)>.004){
   const sw=paper.canvas.width/6
   panel.globalAlpha=1;panel.drawImage(paper.canvas,i*sw,0,sw+1,paper.canvas.height,0,0,panel.canvas.width,panel.canvas.height)
   panel.globalAlpha=mix;panel.drawImage(color.canvas,i*sw,0,sw+1,color.canvas.height,0,0,panel.canvas.width,panel.canvas.height)
   node.mix=mix
  }
  const pos=(px*6-i)*100+Math.cos(clock)*26
  shade.style.background='linear-gradient(90deg,rgba(8,21,47,'+amount*.42+'),transparent 86%,rgba(255,255,255,'+amount*.3+')),linear-gradient(112deg,transparent '+(pos-120)+'%,#93e7ff50 '+(pos-55)+'%,#ffeefc91 '+pos+'%,#feecae54 '+(pos+30)+'%,transparent '+(pos+90)+'%)'
  shade.style.transform=sign>0?'':'scaleX(-1)'
  shade.style.opacity=String(Math.min(1,amount*1.6+.1*open))
 }
 dirty=false
}
function frame(now){
 const dt=Math.min(.04,(now-last)/1000);last=now
 if(!reduce)clock+=dt
 const t=reduce?12:(now-epoch)/1000
 const follow=reduce?1:1-Math.exp(-dt*9)
 px+=(x-px)*follow;py+=(y-py)*follow
 drawInk(t)
 document.body.classList.toggle('drawing',t<4.4)
 if(!manual){
  const u=smooth((t-4.4)/2.2)
  goal=mode===1?u*(.435+.052*Math.sin(clock*.84)):(.83*u-.41*smooth((t-6.55)/1.4)+u*.054*Math.sin(clock*.94))
 }
 if(down||reduce){progress=goal;velocity=0}
 else{
  velocity+=((goal-progress)*112-velocity*17)*dt;progress=clamp(progress+velocity*dt)
 }
 if(mode===0)infinite(t,now)
 if(mode===1)peel()
 if(mode===2)accordion(t)
 light.clearRect(0,0,w,h)
 if(t>4.4){
  light.globalAlpha=smooth((t-4.4)/1.2)
  for(let i=0;i<54;i++){
   const a=(rand(i)*w+clock*(3+rand(i+43)*11))%w
   const b=(rand(i+100)*h-clock*(4+rand(i+4)*12)%h+h)%h
   light.fillStyle='rgba(255,255,249,'+(.34+.25*Math.sin(i+clock*1.5))+')'
   light.beginPath();light.arc(a,b,rand(i+2)*1.8+.35,0,Math.PI*2);light.fill()
  }
 }
 requestAnimationFrame(frame)
}
function select(i){
 mode=i;epoch=performance.now();manual=false;complete=false;dirty=true;wave=null;flip=false;trail=[];velocity=progress=goal=0;down=false
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#hint').textContent=['滑动追光 · 按住涂色 · 轻点切换全幅','拖动卷边 · 上下改变倾角 · 轻点揭开或合上','左右拖动收放长卷 · 轻点展开或折起'][i]
 fold.hidden=i!==2
 history.replaceState(null,'','#'+names[i])
}
function toggle(){
 manual=true
 if(mode===0){if(!wave)wave={at:performance.now(),x,y}}
 else if(mode===1)goal=progress>.65?0:1
 else goal=progress>.23?0:.78
}
function point(e){x=clamp(e.clientX/w);y=clamp(e.clientY/h)}
main.onpointerdown=e=>{
 if(down)return
 main.setPointerCapture(e.pointerId);activeId=e.pointerId
 point(e);down=true;drag=false;ox=x;oy=y;manual=true;goal=startValue=progress
 epoch=Math.min(epoch,performance.now()-6800)
}
main.onpointermove=e=>{
 if(down&&e.pointerId!==activeId)return
 point(e)
 if(mode===0&&performance.now()-epoch>4700)manual=true
 if(!down)return
 if(Math.hypot((x-ox)*w,(y-oy)*h)>5)drag=true
 if(mode===0&&drag){
  if(trail.length>70)trail.shift()
  trail.push({x,y,at:performance.now()})
 }
 if(mode===1)goal=clamp(startValue+ox-x)
 if(mode===2)goal=clamp(startValue+(ox-x)*1.6,0,.91)
}
main.onpointerup=e=>{
 if(e.pointerId!==activeId)return
 down=false
 if(!drag)toggle()
}
main.onlostpointercapture=e=>{if(e.pointerId===activeId)down=false}
buttons.forEach((b,i)=>b.onclick=()=>select(i))
$('#tone').onclick=()=>{
 white=!white;document.body.classList.toggle('white',white)
 $('#tone').textContent=white?'灰纸白线':'白纸黑线';complete=false
}
$('#replay').onclick=()=>select(mode)
function clean(){document.body.classList.toggle('clean')}
$('#hide').onclick=$('#restore').onclick=clean
onkeydown=e=>{
 if(e.key==='Escape')document.body.classList.remove('clean')
 if(e.key==='ArrowRight')select((mode+1)%3)
 if(e.key==='ArrowLeft')select((mode+2)%3)
 if(e.code==='Space'&&document.activeElement===document.body){e.preventDefault();epoch-=7000;toggle()}
}
Promise.all([img.decode(),grain.decode()]).then(()=>{
 size();onresize=size;select(Math.max(0,names.indexOf(location.hash.slice(1))));requestAnimationFrame(frame)
}).catch(()=>{main.textContent='插画加载失败，请检查 art 文件夹是否完整。'})
