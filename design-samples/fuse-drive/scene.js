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
let sky,horizon,speed=1,fast=false,run=0
btn.textContent='加速驶入';tip.textContent='左右移动转向 · 点击加速'
btn.onclick=surface.onclick=()=>{fast=!fast;btn.textContent=fast?'恢复巡航':'加速驶入';btn.setAttribute('aria-pressed',fast)}
function build(){
 sky=layer();horizon=Math.round(h*.522)
 const c=sky
 const grad=c.createLinearGradient(0,0,0,horizon)
 grad.addColorStop(0,'#030310');grad.addColorStop(.64,'#09278f');grad.addColorStop(1,'#426cff')
 box(c,0,0,w,h,grad);stars(c,520)
 const x=w*(m?.68:.629),y=h*(m?.366:.295),R=s*(m?.263:.201)
 disc(c,x,y,R,white)
 for(let i=0;i<900;i++){
  const a=r(i)*tau,radius=R*Math.sqrt(r(i+46))*.97
  type(c,i%2?'+':':',x+Math.sin(a)*radius,y+Math.cos(a)*radius,9,'#2854ff32')
 }
 town(c,horizon,s*.083,ink,'#6589ff')
 const f=Math.min(w*(m?.13:.09),h*.114)
 c.save();c.translate(w*.053,h*(m?.098:.152));c.transform(1,-.04,-.2,1,0,0)
 c.letterSpacing=-f*.076+'px'
 type(c,'CODERAINS',0,0,f,white,'1000','Arial Black,Arial')
 c.restore()
 type(c,'晓雨　 /　湾岸夜行　　07',w*.052,h*(m?.146:.214),Math.max(12,s*.019),white)
}
function draw(){
 speed+=((fast?3.9:1)-speed)*.09
 run+=dt*.23*speed
 ctx.drawImage(sky.canvas,0,0)
 box(ctx,0,horizon,w,h-horizon,ink)
 mirror(ctx,sky,horizon,16)
 box(ctx,0,horizon,w,h-horizon,'#0207208f')
 const dir=(px-.5)*.49
 const center=z=>w*(.5+dir*(1-z)+(.105*Math.sin(run*1.1+z*4.4))*(1-z))
 const width=z=>w*(.013+z*(m?1.31:.865))
 const Y=z=>horizon+(h-horizon)*z
 for(let y=horizon;y<h;y+=2){
  const z=(y-horizon)/(h-horizon),x=center(z),b=width(z)
  box(ctx,x-b,y,2*b,2.1,ink)
  for(const a of [-1,1]){
   box(ctx,x+a*b-b*.036,y,b*.072,2.2,Math.floor(4/(z+.035)-run*20)%2?blue:white)
   box(ctx,x+a*b*.074-b*.032,y,b*.063,2.2,'#204cff')
   box(ctx,x+a*b*.071-b*.006,y,b*.012,2.2,'#9ccfff')
   if(Math.floor(2/(z+.021)-run*11)%2)box(ctx,x+a*b*.56,y,b*.024,2.1,white)
  }
 }
 for(let j=25;j>=0;j--){
  const z=.81/(j+1-run%1),x=center(z),b=width(z),y=Y(z)
  for(const a of [-1,1]){
   const X=x+a*b,L=z*h*.96
   line(ctx,X,y,X,y-L,'#0a0c1a',2+8*z)
   line(ctx,X,y-L,X-a*b*.23,y-L*1.075,ink,2+8*z)
   line(ctx,X-a*b*.24,y-L*1.071,X-a*b*.14,y-L*1.04,white,1+8*z)
   box(ctx,X-2,y-L*.16,3+6*z,6*z,'#ffb83d')
  }
 }
 for(let i=0;i<78;i++){
  const z=(r(i)+run*1.76)%1,a=r(i+92)*tau,X=Math.cos(a)*z*w*.7,B=Math.sin(a)*z*h*.68
  line(ctx,center(0)+X,horizon+B,center(0)+X*(1+.025*speed),horizon+B*(1+.025*speed),i%4?'#fff8':'#123cff',1.25)
 }
 const W=Math.min(w*(m?.415:.242),h*.462),H=W*.34,X=w-W-w*.044,Y0=m?h*.165:h*.055
 ctx.save();ctx.translate(X,Y0);ctx.rotate(.052)
 ctx.beginPath();ctx.roundRect(0,0,W,H,H*.27);ctx.fillStyle=ink;ctx.fill();ctx.strokeStyle=white;ctx.lineWidth=2;ctx.stroke()
 ctx.beginPath();ctx.roundRect(5,5,W-10,H-10,H*.22);ctx.clip()
 box(ctx,0,0,W,H,blue)
 ctx.drawImage(img,-W*(.49+dir*.24),-W*.237,W*1.87,W*1.052)
 for(let i=0;i<H;i+=4)box(ctx,0,i,W,1,'#0420a753')
 ctx.restore()
}
start()})()