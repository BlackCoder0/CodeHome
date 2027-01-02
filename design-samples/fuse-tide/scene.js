(()=>{
const el=document.querySelector('#landing'), $=q=>el.querySelector(q)
el.innerHTML='<canvas aria-hidden="true"></canvas><div class="strip"><button></button><span></span><a href="#projects">电脑桌面 ↓</a></div>'
const surface=$('canvas'),ctx=surface.getContext('2d',{alpha:false}),btn=$('button'),tip=$('span')
const img=new Image(),tau=2*Math.PI,blue='#153dff',white='#fafbff',ink='#080b16'
const r=i=>Math.abs(Math.sin(i*91.23+21)*34124)%1
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(v,h))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,s,m,t=0,ox=.5,oy=.5,px=.5,py=.5,active=false,last=0,visible=true
function layer(W=w,H=h){const a=document.createElement('canvas');a.width=W;a.height=H;return a.getContext('2d')}
function box(c,x,y,W,H,color){c.fillStyle=color;c.fillRect(x,y,W,H)}
function disc(c,x,y,R,color){c.fillStyle=color;c.beginPath();c.arc(x,y,R,0,tau);c.fill()}
function line(c,x,y,u,v,color,b=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=b;c.stroke()}
function type(c,str,x,y,f,color,face='bold',font='Consolas,monospace'){
 c.font=face+' '+f+'px '+font;c.fillStyle=color;c.fillText(str,x,y)
}
function stars(c,N){for(let i=0;i<N;i++){const X=r(i)*w,Y=r(i+40)*h*.64;type(c,i%9?'.':'+',X,Y,9+r(i+32)*9,i%4?'#ffffffaf':'#497afa')}}
function town(c,ground,scale,color,light,offset=0){
 const u=Math.max(4,Math.round(scale/14)),v=Math.round(u*1.52)
 c.font='bold '+v+'px Consolas, monospace'
 let i=0
 for(let x=-offset;x<w+u;){
  const n=3+Math.floor(r(i)*7),N=Math.floor(2+r(i+239)**2*11),W=n*u,Y=ground-N*v
  box(c,x,Y,W,ground-Y,color)
  for(let j=0;j<N;j++){
   let str=''
   for(let k=0;k<n;k++)str+=k===0||k===n-1?'|':'#:.=+~'[Math.floor(r(i*622+j*42+k)*6)]
   c.fillStyle=j===0?light:light+'88';c.fillText(str,x,Y+(j+.85)*v,W)
   if(r(i*10+j)>.56)box(c,x+(1+Math.floor(r(i*N+j)*(n-2)))*u,Y+j*v+3,u*.72,v*.45,i%4?'#fff':'#ffe273')
  }
  if(i%3===0){line(c,x+u,Y,x+u,Y-3*v,light);box(c,x+u-1,Y-3*v,3,3,blue)}
  if(i%3===1)for(let k=0;k<n;k++)type(c,k<n/2?'/':'\\',x+k*u,Y-Math.min(k,n-1-k)*v*.65,v,light)
  x+=W;i++
 }
}
function bridge(c,Y,color){
 const L=w*.07,R=w*.91
 for(let i=0;i<4;i++){
  const a=L+i*(R-L)/3,top=Y-s*(.11+.073*(i%2))
  box(c,a,top,3,Y-top,color);box(c,a-1,top-5,5,3,'#ffb13b')
  for(let j=0;j<20;j++){
   const k=j/20,X=a+k*(R-L)/3,H=top*(1-k)+(Y-s*(.11+.073*((i+1)%2)))*k+Math.sin(k*Math.PI)*s*.083
   if(i<3){
    const q=(j+1)/20,ny=top*(1-q)+(Y-s*(.11+.073*((i+1)%2)))*q+Math.sin(q*Math.PI)*s*.083
    line(c,X,H,X,Y,color+'70');line(c,X,H,X+(R-L)/60,ny,color,1.6)
   }
  }
 }
 box(c,0,Y,w,3,color)
}
function mirror(c,scene,y,amplitude){
 const dy=Math.floor(y)
 for(let j=0;j<h-dy;j+=3){
  const off=(Math.sin(j*.24+t*2)+Math.sin(j*.93-t*2)*.7+Math.sin(t*4+j*.09))*amplitude*(.09+j/(h-y))
  c.drawImage(scene.canvas,0,Math.max(0,dy-3-j),w,3,off,dy+j,w,3)
 }
 for(let j=0;j<185;j++){
  const x=(r(j)*w+Math.cos(j+t)*9),z=dy+r(j+10)*(h-dy)
  box(c,x,z,2+r(j+9)*44,1+r(j+2)*2,j%2?'#ffffff8f':'#061248ba')
 }
}
function fit(){
 w=el.clientWidth;h=el.clientHeight;s=Math.min(w,h);m=w/h<1.04
 if(!w||!h||!img.naturalWidth)return
 const d=Math.min(1.6,devicePixelRatio,2400/w)
 surface.width=w*d;surface.height=h*d;ctx.setTransform(d,0,0,d,0,0);build();ready=true;draw()
}
function move(e){
 const b=el.getBoundingClientRect();ox=clamp((e.clientX-b.left)/w);oy=clamp((e.clientY-b.top)/h);active=true
}
surface.onpointermove=move;surface.onpointerdown=move;surface.onpointerleave=()=>active=false
let ready=false,dirty=true,dt=0
el.addEventListener('pointermove',()=>dirty=true)
el.addEventListener('click',()=>dirty=true)
function tick(ms){
 if(ready&&visible&&!document.hidden&&w&&img.naturalWidth&&ms-last>32&&(!reduced.matches||dirty)){
  dt=reduced.matches?0:Math.min(.07,(ms-last)/1000);t+=dt
  last=ms;px+=(ox-px)*(reduced.matches?1:.13);py+=(oy-py)*(reduced.matches?1:.13)
  draw();dirty=false
 }
 requestAnimationFrame(tick)
}
function start(){
 img.onload=fit;img.src='../landing-lab/driver.webp'
 new ResizeObserver(fit).observe(el)
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(el)
 requestAnimationFrame(tick)
}
let day,night,level=.675,target=.675
btn.textContent='↑ 涨潮';tip.textContent='拖动蓝色水线，改变昼夜'
const handle=document.createElement('button')
handle.className='buoy';handle.textContent='↕';handle.setAttribute('aria-label','拖动水位或点击切换昼夜');el.append(handle)
let drag=false
function flip(){target=target>.46?.19:.675;btn.textContent=target>.46?'↑ 涨潮':'↓ 退潮'}
btn.onclick=flip;handle.onclick=e=>{if(!drag||!e.detail)flip()}
handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);drag=false}
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId)){move(e);drag=true;target=clamp(oy,.12,.82);btn.textContent=target>.46?'↑ 涨潮':'↓ 退潮'}}
surface.onclick=e=>{move(e);flip()}
function build(){
 day=layer();night=layer()
 for(const c of [day,night]){
  const n=c===night
  box(c,0,0,w,h,n?ink:'#f6f7f4')
  if(n)stars(c,440)
  const X=w*(m?.71:.731),Y=h*(m?.456:.315),R=s*(m?.412:.345)
  disc(c,X,Y,R,n?white:blue)
  for(let i=0;i<2;i++)line(c,w*(m?.8:.59)+i*s*.05,0,w*(m?.19:.41)+i*s*.05,h*.8,n?blue:ink,i?3:s*.024)
  const H=Math.min(h*(m?.47:.79),w*.94),W=H*16/9
  c.save();c.filter=n?'grayscale(1) contrast(1.45) brightness(.75)':'grayscale(1) contrast(1.35)'
  if(!n)c.drawImage(img,X-W*.545,h*(m?.255:-.013),W,H);c.restore()
  if(n){
   const b=layer();b.drawImage(img,X-W*.545,h*(m?.255:-.013),W,H)
   const buf=b.getImageData(0,0,w,h).data,step=m?4:6
   for(let j=0;j<h*.68;j+=step*1.35)for(let i=0;i<w;i+=step){
    const ix=4*(Math.floor(j)*w+i)
    if(buf[ix+3]<140)continue
    const L=buf[ix+1]/256,inMoon=Math.hypot(i-X,j-Y)<R
    type(c,'#%x*+=.: '[Math.floor(L*8)],i,j,step*1.55,inMoon?ink:white)
   }
   for(let j=0;j<90;j++)type(c,'—·· -',r(j)*w,r(j+39)*h*.59,11,'#ffffff50')
  }
  const x=w*.062,f=Math.min(w*(m?.16:.122),h*(m?.092:.183))
  const y=m?h*.127:h*.294
  c.save();c.translate(x,y);c.transform(1,0,-.17,1,0,0)
  for(let j=0;j<2;j++){
   const str=['CODE','RAINS'][j]
   c.letterSpacing=-f*.076+'px'
   type(c,str,0,j*f*.815,f,j?blue:n?white:ink,'1000','Arial Black,Arial')
  }
  c.restore()
  type(c,'晓雨　/　CODE RAINS',x,y+f*1.22,Math.max(12,s*.022),n?white:ink)
  town(c,h*.674,s*(m?.119:.102),ink,n?'#6082ff':'#e9edf7')
  bridge(c,h*.651,n?white:blue)
  if(n){
   for(let j=0;j<h;j+=5)box(c,0,j,w,1,'#0a1c5050')
  }
 }
}
function draw(){
 level+=(target-level)*(reduced.matches?1:drag?.65:.12)
 const y=Math.round(level*h)
 ctx.drawImage(day.canvas,0,0)
 for(let j=0;j<6;j++){
  const a=(r(j)*w+t*(13+j))%(w+50)-30,b=h*(.055+.059*r(j+9)),z=4+3*r(j)
  const lift=2+Math.sin(t*3+j)*2
  line(ctx,a-z,b-lift,a,b,ink,1.3);line(ctx,a,b,a+z,b-lift,ink,1.3)
 }
 ctx.save();ctx.beginPath();ctx.rect(0,y,w,h-y);ctx.clip()
 ctx.drawImage(night.canvas,0,0)
 box(ctx,0,h*.674,w,h*.326,ink);mirror(ctx,night,h*.674,14)
 box(ctx,0,h*.674,w,h*.326,'#102aa447')
 for(let j=0;j<50;j++)type(ctx,'~=––',r(j)*w,h*(.68+r(j+38)*.33),12,'#fff9')
 ctx.restore()
 for(let j=0;j<2;j++)box(ctx,0,y+j*6,w,j?2:4,blue)
 for(let j=0;j<20;j++)box(ctx,(j*119+t*91)%w,y,36,2,white)
 handle.style.top=y+'px'
}
start()})()