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
let sky,real,locked=false,lx=.69,ly=.33
btn.textContent='锁定光束';tip.textContent='移动探照灯，照亮阵雨'
function lock(){locked=!locked;btn.textContent=locked?'释放光束':'锁定光束';btn.setAttribute('aria-pressed',locked)}
btn.onclick=lock;surface.onclick=e=>{move(e);lx=ox;ly=oy;lock()}
function build(){
 sky=layer();real=layer()
 const c=sky
 box(c,0,0,w,h,'#04050b');stars(c,750)
 const H=Math.min(h*(m?.61:.894),w*1.03),W=H*16/9,X=w*(m?.53:.697)-W*.538,Y=h*(m?.245:-.018)
 disc(c,w*(m?.55:.727),Y+H*.47,H*.434,blue)
 for(let i=0;i<2;i++)line(c,w*.91+i*23,0,w*.51+i*23,h,white,i?2:9)
 const src=layer();src.drawImage(img,X,Y,W,H)
 const data=src.getImageData(0,0,w,h).data
 const step=w>1450?7:w>820?5:3
 c.font='900 '+step*1.52+'px Consolas, monospace'
 for(let y=0;y<h*.8;y+=step*1.39){
  for(let x=0;x<w;x+=step){
   const j=4*(Math.floor(y)*w+x)
   if(data[j+3]<120)continue
   const lum=data[j+1]/256
   c.fillStyle=lum>.82?white:lum>.6?'#90bfff':lum>.34?'#3468ff':'#080a15'
   c.fillText(' .:!=+x%#@'[Math.floor(lum*10)],x,y)
  }
 }
 real.drawImage(c.canvas,0,0);real.drawImage(src.canvas,0,0)
 for(const a of [c,real]){
  town(a,h*.804,s*.094,'#010307','#94a7dc')
  bridge(a,h*.796,'#eaf6ff')
  const F=Math.min(w*(m?.137:.091),h*.147),dx=w*.055,dy=h*(m?.11:.32)
  a.save();a.translate(dx,dy);a.letterSpacing=-F*.065+'px'
  type(a,'CODE',0,0,F,white,'1000','Arial Black,Arial')
  type(a,'RAINS',0,F*.88,F,white,'1000','Arial Black,Arial');a.restore()
  type(a,'你好，我是晓雨。',dx,dy+F*.88+36,Math.max(14,s*.025),white)
 }
}
function draw(){
 if(!locked){
  lx=active?px:(m?.51:.664)+Math.sin(t*.64)*.034
  ly=active?py:(m?.394:.324)+Math.sin(t*.81)*.026
 }
 const x=lx*w,y=ly*h,R=s*(m?.241:.189)
 ctx.drawImage(sky.canvas,0,0)
 ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,tau);ctx.clip();ctx.drawImage(real.canvas,0,0);ctx.restore()
 const X=w*.138,Y=h*.73
 for(const sign of [-1,1]){
  const a=Math.atan2(y-Y,x-X)+sign*Math.PI/2
  line(ctx,X,Y,x+R*Math.cos(a),y+R*Math.sin(a),blue,sign===1?4:2)
 }
 ctx.beginPath();ctx.arc(x,y,R,0,tau);ctx.strokeStyle=white;ctx.lineWidth=1.6;ctx.stroke()
 for(let j=0;j<4;j++){let a=t*.22+Math.PI*.5*j
 line(ctx,x+Math.cos(a)*(R-6),y+Math.sin(a)*(R-6),x+Math.cos(a)*(R+8),y+Math.sin(a)*(R+8),white,3)}
 box(ctx,X-6,Y,12,h*.074,white);disc(ctx,X,Y,9,blue);disc(ctx,X,Y,4,white)
 mirror(ctx,sky,h*.805,15)
 for(let i=0;i<72;i++){const u=r(i)*w,v=(r(i+31)*h+t*(26+r(i)*64))%h;line(ctx,u,v,u-2,v+6,'#a4bbff78')}
}
start()})()