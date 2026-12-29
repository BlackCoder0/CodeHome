const $=s=>document.querySelector(s),cv=$('canvas'),ctx=cv.getContext('2d'),base=document.createElement('canvas'),girl=new Image()
const dark='#12102a',paper='#fffde9',palettes=[
 ['#edff39','#ff347d','#224aff','#04d9ac'],
 ['#ff6d29','#e4fb42','#4012ce','#ff97cc'],
 ['#8df5ef','#fd3b40','#3b24dd','#fcff48'],
 ['#ff99d7','#fcfe57','#3829fa','#0bd19c']]
let w,h,s,m,d,c=ctx,t=0,season=0,bg,pink,blue,mint,drag,burst=0
const rnd=i=>Math.abs(Math.sin(i*73.47)*8637)%1,tau=Math.PI*2
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const items=['作品集','随笔','阵雨','联系我'].map((label,i)=>({label,i}))
let flowers=[],historyStack=[]
function at(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function paint(fill,stroke,width){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}}
function circle(x,y,r,f,k,l){c.beginPath();c.arc(x,y,r,0,tau);paint(f,k,l)}
function rect(x,y,W,H,r,f,k,l){c.beginPath();c.roundRect(x,y,W,H,r);paint(f,k,l)}
function text(str,x,y,size,color,font='Arial',weight=1000){
 c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y)
}
function star(x,y,r,n,depth,f,k,l){
 c.beginPath()
 for(let i=0;i<2*n;i++){const a=i*Math.PI/n,R=i%2?r*depth:r;c.lineTo(x+R*Math.cos(a),y+R*Math.sin(a))}
 c.closePath();paint(f,k,l)
}
function flower(x,y,r,angle,f,n=7,face=false){
 at(x,y,angle,()=>{
  for(let i=0;i<n;i++){c.rotate(tau/n);c.beginPath();c.ellipse(0,r*.58,r*1.95/n,r*.49,0,0,tau);paint(f,dark,r*.027)}
  circle(0,0,r*.39,face?bg:dark,dark,r*.03)
  if(face){
   for(let a of [-1,1]){rect(r*(.13*a-.035),-r*.18,.07*r,.19*r,.04*r,dark)}
   c.beginPath();c.arc(0,0,r*.23,.27,2.87);paint(null,dark,r*.04)
  }else circle(-r*.08,-r*.08,r*.08,paper)
 })
}
function layout(){
 w=cv.clientWidth;h=cv.clientHeight;if(!h)return
 d=Math.min(2,2600/Math.max(w,h));s=Math.min(w,h);m=w<h*.98
 base.width=cv.width=w*d;base.height=cv.height=h*d
 const coords=m?[[.21,.46,-.24],[.8,.53,.17],[.21,.76,.21],[.766,.795,-.19]]:[[.19,.61,-.24],[.81,.55,.17],[.325,.835,.16],[.78,.83,-.17]]
 items.forEach((it,i)=>{if(!it.moved)[it.x,it.y,it.a]=coords[i];it.r=Math.min(s*(m?.18:.16),w*.107)*(m?1.52:1)})
 build();render()
}
function build(){
 ;[bg,pink,blue,mint]=palettes[season]
 c=base.getContext('2d');c.setTransform(d,0,0,d,0,0)
 rect(0,0,w,h,0,bg)
 const cx=w*.5,cy=h*.55
 at(cx,cy,0,()=>{
  for(let i=0;i<68;i++){
   c.rotate(tau/68)
   const len=s*(.36+rnd(i)*.65)
   c.beginPath();c.moveTo(0,0);c.lineTo(len,0);c.lineTo(len*.66,len*(i%4?.009:.057));paint([pink,blue,paper,mint][i%4])
  }
 })
 circle(cx,cy,s*.44,pink)
 for(let i=0;i<2;i++){
  const a=m?.27+i*.46:.25+i*.5
  at(w*a,h*(m?.205:.396),i?.085:-.105,()=>{
   const size=Math.min(w*.472,h*.636)
   c.scale(1,m?1:1.08)
   text('花期'[i],6,8,size,paper,'Microsoft YaHei')
   text('花期'[i],0,0,size,dark,'Microsoft YaHei')
  })
 }
 at(w*.51,h*.52,-.29,()=>{
  c.beginPath();c.ellipse(0,0,w*.51,s*.21,0,0,tau);paint(null,paper,4)
 })
 const W=Math.min(w*(m?1.08:.58),h*(m?.91:.95)),H=W*girl.height/(girl.width||1)
 const left=w*.5-W*.4,top=h*(m?.232:.025)
 if(girl.naturalWidth){
  c.save();c.shadowColor=blue;c.shadowOffsetX=-s*d*.018;c.shadowOffsetY=s*d*.012
  c.drawImage(girl,left,top,W,H);c.restore()
 }
 for(let i=0;i<50;i++){
  const x=rnd(i+81)*w,y=rnd(i+272)*h
  if(x>w*.29&&x<w*.68&&y<h*.68)continue
  at(x,y,rnd(i)*3,()=>star(0,0,s*(.006+.031*rnd(i+66)),4,.2,[blue,paper,pink,dark][i%4]))
 }
 for(let i=0;i<25;i++){
  const x=w*i/24,y=h+s*(.04-.17*rnd(i+51))
  flower(x,y,s*(.04+.102*rnd(i+7)),i,[blue,pink,paper,mint][i%4],5+i%6,i%4===1)
 }
 at(w*.5,h*.91,-.075,()=>{
  const u=s*(m?.105:.085)
  rect(-u*1.55,-u*.52,u*3.1,u*1.04,0,dark)
  text('不 定 !',0,0,u*.83,paper,'Microsoft YaHei')
 })
 at(w*(m?.19:.144),h*(m?.05:.086),-.08,()=>{
  const u=s*(m?.034:.031)
  rect(-4*u,-.8*u,8*u,1.6*u,0,blue)
  text('RAIN IN BLOOM',0,0,u*.89,paper,'Arial','italic 900')
 })
 // Print grain is baked once per colourway.
 const buf=c.getImageData(0,0,base.width,base.height)
 for(let i=0;i<buf.data.length;i+=4){
  const v=Math.random()*28-14
  for(let j=0;j<3;j++)buf.data[i+j]+=v
 }
 c.putImageData(buf,0,0);c=ctx
}
function sticker(it){
 const {x,y,r,i,label,a}=it
 at(x*w,y*h,a+Math.sin(t*1.4+i)*.035,()=>{
  c.scale(r,r);c.lineJoin='round'
  const color=[blue,bg,mint,pink][i],ink=i===0?paper:dark
  function shape(y,f,k,l){
   if(i===1)star(0,y,.94,15,.79,f,k,l)
   else if(i===2)rect(-.81,y-.47,1.62,.94,.5,f,k,l)
   else rect(-1,y-.405,2,.81,i?.06:.15,f,k,l)
  }
  shape(.066,dark,dark,.11);shape(0,color,paper,.12);shape(0,color,dark,.029)
  text(label,i===1?0:-.13,i===1?.055:0,.385,ink,'Microsoft YaHei')
  if(i!==1)text('↗',i===2?.49:.73,0,.35,ink)
  else {text('✎',0,-.35,.32,dark);text('DIARY',0,.395,.15,dark)}
 })
}
function render(){
 c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0);c.scale(d,d)
 flower(w*(m?.86:.89),h*.135,s*.105,t*.22,pink,9,true)
 flower(w*.075,h*.84,s*.105,-t*.17,paper,8,true)
 for(let i=0;i<32;i++){
  const x=(rnd(i+12)*w+s*.045*Math.sin(t+i)),y=((rnd(i+4)*h+t*s*.035)%h)
  if(x>w*.37&&x<w*.61&&y<h*.57)continue
  at(x,y,t+i,()=>rect(0,0,s*.012,s*.033,0,[blue,mint,pink,paper][i%4]))
 }
 for(const b of flowers)flower(b.x*w,b.y*h,b.r*s*(1+.06*Math.sin(t*2+b.y*38)),b.a,b.f,b.n,b.face)
 if(burst>0)for(let i=0;i<54;i++){
  const a=i*2.4,r=(1-burst)*s*(.3+rnd(i))
  flower(w*.5+Math.cos(a)*r,h*.53+Math.sin(a)*r,s*.055*burst,a,[pink,paper,blue,mint][i%4],6)
 }
 items.forEach(sticker)
}

function point(e){const b=cv.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
function hit(x,y){
 return items.findLast(it=>{
  const u=(x-it.x*w)/it.r,v=(y-it.y*h)/it.r
  return it.i===1?Math.hypot(u,v)<.92:Math.abs(u*Math.cos(it.a)+v*Math.sin(it.a))<1.02&&Math.abs(v*Math.cos(it.a)-u*Math.sin(it.a))<.52
 })
}
function plant(x,y){
 if(flowers.length>=460)return
 const n=flowers.length
 flowers.push({x:x/w,y:y/h,r:.028+Math.random()*.065,a:Math.random()*6,f:[pink,paper,blue,mint][n%4],n:5+n%6,face:n%4===0})
 drag.last=[x,y]
}
cv.onpointerdown=e=>{
 if(drag)return
 const [x,y]=point(e),it=hit(x,y)
 cv.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x,y,it,ox:it?.x,oy:it?.y}
 if(!it){historyStack.push({len:flowers.length});plant(x,y)}
}
cv.onpointermove=e=>{
 const [x,y]=point(e)
 if(!drag){cv.style.cursor=hit(x,y)?'grab':'crosshair';return}
 if(drag.id!==e.pointerId)return
 const {it,ox,oy}=drag
 if(!it){if(Math.hypot(x-drag.last[0],y-drag.last[1])>s*.053)plant(x,y);return}
 const dx=x-drag.x,dy=y-drag.y
 if(!drag.moving&&Math.hypot(dx,dy)<6)return
 if(!drag.moving)historyStack.push({it,ox,oy})
 it.moved=drag.moving=true
 it.x=Math.max(it.r/w,Math.min(1-it.r/w,ox+dx/w))
 it.y=Math.max(it.r*.7/h,Math.min(1-it.r*.7/h,oy+dy/h))
}
cv.onpointerup=cv.onpointercancel=e=>{
 if(drag?.id!==e.pointerId)return
 if(e.type==='pointerup'&&drag.it&&!drag.moving)openPage(drag.it.i)
 drag=null
}
$('#undo').onclick=()=>{
 const op=historyStack.pop()
 if(op?.it){op.it.x=op.ox;op.it.y=op.oy}
 else if(op)flowers.length=op.len
}
$('#shake').onclick=()=>{season=(season+1)%4;burst=reduced.matches?0:1;build();render()}
$('#save').onclick=()=>{
 burst=0;render()
 const a=document.createElement('a');a.download='CodeRains-花期不定.png';a.href=cv.toDataURL();a.click()
}
const dialog=$('dialog'),body=$('article')
function openPage(i,detail){
 const list=i===0?projects:essays
 $('#back').style.display=detail==null?'none':'block'
 $('#back').onclick=()=>openPage(i)
 $('dialog b').textContent=items[i].label
 if(i<2&&detail==null){
  body.innerHTML=list.map((item,k)=>'<button><small>'+(item.date||'0'+(k+1))+'</small>'+(item.name||item.title)+' ↗</button>').join('')
  body.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>openPage(i,k))
 }else if(i===0){
  const p=list[detail]
  body.innerHTML='<img src="'+p.image+'" alt=""><h1>'+p.name+'</h1><p>'+p.description+'</p>'+p.links.map(([n,u])=>'<a target="_blank" rel="noopener" href="'+u+'">'+n+' ↗</a>').join('')
 }else if(i===1)body.innerHTML=list[detail].body
 else if(i===2){
  body.innerHTML='<img alt="阵雨立绘"><button>换一套 ↻</button><p>阵雨 / 晓雨的原创角色　·　立绘 <a href="https://space.bilibili.com/24271342">墨间黑沢 ↗</a></p>'
  let j=0
  const next=()=>{$('article img').src='../landing-lab/outfits/oc'+(j++%8+1)+'.webp'}
  $('article button').onclick=next;next()
 }else body.innerHTML='<h1>你好，我是晓雨。</h1><p>今天你种出了什么颜色的花？</p><a href="mailto:2943984952@qq.com">2943984952@qq.com ↗</a><a href="https://github.com/BlackCoder0">GitHub ↗</a>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
document.querySelectorAll('main header button').forEach((b,i)=>b.onclick=()=>openPage(i))
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
let last=0
function frame(now){
 if(now-last>=32&&!dialog.open&&w&&h){
  const dt=Math.min(.05,(now-last)*.001);last=now
  if(!reduced.matches)t+=dt
  burst=Math.max(0,burst-dt*1.22);render()
 }
 requestAnimationFrame(frame)
}
girl.onload=layout;girl.src='fan.webp'
new ResizeObserver(layout).observe(cv)
requestAnimationFrame(frame)
