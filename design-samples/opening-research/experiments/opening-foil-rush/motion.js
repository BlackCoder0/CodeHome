const $=s=>document.querySelector(s), pages=[...document.querySelectorAll('section')],buttons=[...document.querySelectorAll('nav button')],main=$('main')
const limit=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=v=>{v=limit(v);return v*v*(3-2*v)}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let pressedAt,mode,start,last=0,clock=0,x=0,y=0,px=0,py=0,down=false,dx,dy,moved,angle,target,auto,boost,split,lock,spin,rpm,playing,canvas,ctx,prev,activity
function select(i){
 mode=i;start=performance.now();clock=0;down=false;auto=!reduce;angle=target=auto?180:0;boost=0;split=.6;lock=null;spin=0;rpm=1;playing=!reduce;activity=-10000
 pages.forEach((s,j)=>{s.classList.toggle('active',i===j);buttons[j].classList.toggle('on',i===j);buttons[j].setAttribute('aria-pressed',j===i)})
 document.body.classList.toggle('disc',i===2)
 canvas=pages[i].querySelector('canvas');resize()
 $('#hint').textContent=['轻点翻面 · 横拖旋转 · 按住加速','左右滑动显影 · 轻点切换全幅','拖动搓碟 · 轻点启停'][i]
 history.replaceState(null,'','#'+(i+1))
}
function resize(){
 if(!canvas)return
 const d=Math.min(2,devicePixelRatio)
 canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx=canvas.getContext('2d');ctx.scale(d,d)
}
onresize=resize
buttons.forEach((b,i)=>b.onclick=()=>select(i))
$('#again').onclick=()=>select(mode)
function point(e){x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;activity=performance.now()}
function polar(e){let r=$('.vinyl').getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)}
main.onpointerdown=e=>{
 main.setPointerCapture(e.pointerId);point(e);down=true;pressedAt=performance.now();dx=e.clientX;dy=e.clientY;moved=0;auto=false;target=angle;prev=polar(e)
}
main.onpointermove=e=>{
 point(e)
 if(!down){if(mode===1&&Math.abs(e.movementX)>1){lock=null;if((performance.now()-start)>5500)auto=false};return}
 const d=e.clientX-dx;moved+=Math.abs(d)+Math.abs(e.clientY-dy);dx=e.clientX;dy=e.clientY
 if(mode===0)angle+=d*280/Math.min(innerWidth,850)
 if(mode===1&&moved>5)lock=null
 if(mode===2){
  let a=polar(e),v=Math.atan2(Math.sin(a-prev),Math.cos(a-prev));prev=a;spin+=v;rpm=limit(v*34,-6,6)
 }
}
function tap(){
 auto=false
 if(mode===0)target=Math.round(angle/180)*180+180
 if(mode===1)lock=(lock??split)>.5?-.25:1.25
 if(mode===2)playing=!playing
}
main.onlostpointercapture=e=>{
 if(!down)return
 down=false
 if(moved<7&&performance.now()-pressedAt<450)tap()
 else target=Math.round(angle/180)*180
}
onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')select((mode+(e.key==='ArrowLeft'?2:1))%3)
 if(e.code==='Space'&&document.activeElement===document.body){e.preventDefault();tap()}
}
const rand=i=>Math.abs(Math.sin(i*734.123)*8347)%1
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 const t=reduce?9:(now-start)/1000,w=innerWidth,h=innerHeight
 const follow=reduce?1:1-Math.exp(-dt*8)
 px+=(x-px)*follow;py+=(y-py)*follow
 boost+=((down?1:0)-boost)*follow
 if(!reduce)clock+=dt*(1+boost*5)
 main.style.setProperty('--x',(50+px*42+Math.sin(clock)*12)+'%')
 main.style.setProperty('--y',(50+py*43+Math.cos(clock)*9)+'%')
 if(mode===0){
  if(auto)angle=target=180*(1-ease((t-1.6)/1.35))
  else if(!down)angle+=(target-angle)*follow
  $('.holder').style.transform='translate(-50%,-50%) rotateZ('+(-6+Math.sin(clock*.7)*2)+'deg) rotateX('+(-py*16)+'deg) rotateY('+(angle+px*21+Math.sin(clock)*6)+'deg) scale('+(1+.05*boost)+')'
 }else if(mode===1){
  const goal=lock??(now-activity<2600?(x+1)*.5:.65+.12*Math.sin(clock*.7))
  split+=(goal-split)*follow
  const progress=auto?ease(t/2):1
  $('.plate').style.opacity=ease((progress-.58)/.42)
  if(auto&&t<5.4)split=-.22+1.48*ease((t-2.25)/2.3)-.65*ease((t-4.55)/.85)
  const lean=.115+py*.065
  $('.art').style.clipPath='polygon(0 0,'+((split+lean)*100)+'% 0,'+((split-lean)*100)+'% 100%,0 100%)'
  ctx.clearRect(0,0,w,h)
  if(progress<1){
   ctx.save()
   const s=h/1080
   ctx.translate((w-1920*s)*(w<=h?.54:.6),0)
   ctx.scale(s,s)
   ctx.lineWidth=1.65;ctx.strokeStyle='#ffde98';ctx.lineJoin='round'
   paths.forEach((path,i)=>{
    const amount=limit((progress-rand(i)*.78)/.22)
    if(!amount)return
    ctx.beginPath();ctx.moveTo(path[0],path[1])
    for(let k=2;k<path.length*amount;k+=2)ctx.lineTo(path[k],path[k+1])
    ctx.stroke()
   })
   ctx.restore()
  }
  ctx.save();ctx.transform(1,0,-2*lean*w/h,1,w*(split+lean),0)
  for(let i=-6;i<=6;i++){
   ctx.fillStyle=i===0?'white':i%2?'#ffde9366':'#97eeff77'
   ctx.fillRect(i*6,0,i===0?2:1,h)
  }
  ctx.restore()
 }else{
  const mobile=w<=h
  const out=.68*ease((t-.45)/1.8)
  $('.vinyl').style.transform='translate('+(mobile?0:100*out)+'%,'+(mobile?-out*83:0)+'%)'
  if(!down){rpm+=((playing?1:0)-rpm)*follow;spin+=rpm*dt*1.8}
  $('.grooves').style.transform='rotate('+spin+'rad)'
  $('.label').style.transform='rotate('+spin+'rad)'
  $('.sleeve img:first-child').style.opacity=.1+.9*ease((t-.5)/1.6)
  $('.sleeve img:nth-child(2)').style.opacity=1-.86*ease((t-.5)/1.6)
  $('.album').style.rotate=(px*4+Math.sin(clock)*.8)+'deg'
 }
 if(ctx&&mode<2){
  if(mode===0)ctx.clearRect(0,0,w,h)
  ctx.save();ctx.transform(1,-.21,0,1,0,0)
  for(let i=1;i<110;i++){
   const a=((rand(i)+clock*(.1+rand(i+63)*.28))%1)*1.5*w-w*.3,b=rand(i+133)*(h+w*.21)
   if(mode===1&&a>w*.32&&a<w*.79)continue
   ctx.fillStyle=i%4?'#d7faff80':'#fff'
   ctx.fillRect(a,b,i%3?2:rand(i+17)*w*(.1+boost*.21),rand(i+27)*2+.6)
  }
  ctx.restore()
 }
 requestAnimationFrame(frame)
}
select([1,2,3].includes(+location.hash.slice(1))?+location.hash.slice(1)-1:0)
requestAnimationFrame(frame)
