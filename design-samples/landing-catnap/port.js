(()=>{
const el=document.querySelector('#landing'), canvas=el.querySelector('canvas'),g=canvas.getContext('2d')
const {PI,sin,cos,abs,min,max,floor,round,sqrt}=Math
let w,h,m,t=0,seed=8,px=.5,py=.5,active=false,then=0
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(a),round(b))}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,PI*2);g.fill()}
function shape(d,c,stroke,width=1){const p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}}
function txt(s,x,y,size,c,font="Consolas,monospace",align='left'){g.textAlign=align;g.fillStyle=c;g.font='bold '+size+'px '+font;g.fillText(s,x,y)}
function size(){
 const ratio=el.clientWidth/el.clientHeight
 m=ratio<1.12;w=canvas.width=m?600:min(1750,round(ratio*800));h=canvas.height=round(w/ratio)
 build();draw()
}
const pause=el.querySelector('button')
function sync(){pause.textContent=paused?'播放':'暂停';pause.setAttribute('aria-pressed',String(paused))}
pause.onclick=()=>{paused=!paused;sync();draw()}
function track(e){px=e.offsetX/canvas.clientWidth;py=e.offsetY/canvas.clientHeight;if(paused)draw()}
canvas.onpointermove=track
canvas.onclick=e=>{track(e);act();draw()}
canvas.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();act();draw()}}
function tick(now){
 if(active&&!document.hidden&&!paused&&!document.documentElement.classList.contains('pixel-intro')&&now-then>32){
  t+=min(.07,(now-then)/1000);then=now;draw()
 }
 requestAnimationFrame(tick)
}
const ink='#111',paper='#fff'
let snooze=false,hit=-10,bg=document.createElement('canvas')
function build(){
 seed=15
 box(0,0,w,h,paper)
 const r=max(6,w/175)
 for(let y=0;y<h;y+=r)for(let x=0;x<w;x+=r){
  const level=sin(x*.01+y*.014)+sin(y*.02-x*.006)
  box(x,y,level*.5+1.6,level*.5+1.6,'#888')
 }
 for(let i=0;i<42;i++){
  const x=rand()*w,y=rand()*h,s=rand()*12+4
  if(x>w*.2&&x<w*.8&&y>h*.25)continue
  box(x-s,y,s*2,3,ink);box(x,y-s,3,s*2,ink)
 }
 const u=m?8:11
 for(let x=0;x<w;x+=u){
  const y=h*.86+sin(x*.012)*42+33*sin(x*.02)
  box(x,y,u+1,h,ink)
  for(let j=0;j<7;j++)if(rand()>.62)box(x,y+j*u*2,u,u,paper)
 }
 bg.width=w;bg.height=h;bg.getContext('2d').drawImage(canvas,0,0)
}
function act(){snooze=!snooze;hit=t}
function draw(){
 g.drawImage(bg,0,0)
 const s=min(w/(m?112:172),h/103),a=w*.5,b=h*(m?.49:.47),e=Math.max(0,1-(t-hit)*2)
 const block=(x,y,n,k,c=ink)=>box(a+round(x)*s,b+round(y)*s,n*s,k*s,c)
 function oval(x,y,rx,ry,c=ink){
  for(let j=-ry;j<=ry;j++){const v=round(rx*sqrt(1-j*j/(ry*ry)));block(x-v,y+j,2*v+1,1,c)}
 }
 const bounce=round(sin(t*2)*.7)-round(e*3)
 for(let j=0;j<44;j++){
  const f=j/43
  oval(27+f*(m?21:40)+4*sin(f*PI),-3-15*f+sin(7*f+t*2)*f*8,3,3)
 }
 oval(15,-7,26,12)
 const y=-13+bounce
 for(const sign of [-1,1]){
  for(let i=0;i<16;i++){
   block(sign*(16-i*.25)-i/2,y-21+i,i+2,1)
   if(i>4&&i<12)block(sign*(16-i*.25)-i/4,y-21+i,floor(i/2),1,paper)
  }
 }
 oval(0,y,22,14)
 for(const sign of [-1,1]){
  for(let k=0;k<3;k++)for(let j=0;j<13;j++)block(sign*(19+j),y+3+k*3+(k-1)*j*.24,1,1)
  if(snooze||t%6>5.84){
   for(let j=-5;j<=5;j++)block(sign*10+j,y+1-j*j*.1,1,1,paper)
  }else{
   oval(sign*10,y,6,6,paper)
   const x=sign*10+(px-.5)*5,z=y+(py-.5)*4
   oval(x,z,3,4);block(x-2,z-3,2,2,paper)
  }
 }
 block(-1,y+4,3,1,paper);block(0,y+5,1,2,paper)
 block(-2,y+7,2,1,paper);block(1,y+7,2,1,paper)
 if(snooze)for(let i=0;i<3;i++)txt('z',a+(25+i*6)*s,b-(22+i*5+sin(t+i))*s,s*(4+i),ink)
 const ww=m?94:104
 block(-ww/2+2,2,ww,38)
 block(-ww/2,0,ww,38)
 block(-ww/2+1,1,ww-2,36,paper)
 for(let i=0;i<3;i++)block(-ww/2+3+i*4,3,2,2)
 for(let i=0;i<3;i++)block(-ww/2+16,2+i*1.6,ww-20,.55)
 block(-ww/2,7,ww,1)
 for(const x of [-18,18]){
  oval(x,1,5,5)
  for(let j=-1;j<2;j++)block(x+j*2,3,1,2,paper)
 }
 if(e>0)for(let i=0;i<9;i++){
  const v=(1-e)*s
  txt(i%2?'!':'♥',a+cos(i*3)*v*26,b-s*21-v*(9+i*2),3*s,ink)
 }
 el.style.setProperty('--u',s*el.clientWidth/w+'px')
}
sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()