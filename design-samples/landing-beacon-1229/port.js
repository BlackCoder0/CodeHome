(()=>{
const host=document.querySelector('#landing'), screen=host.querySelector('canvas'), ctx=screen.getContext('2d')
const layer=()=>document.createElement('canvas')
const art=layer(), g=art.getContext('2d')
let w,h,small,shore,seed,time=0,last=0,visible=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const {sin,cos,floor,round,min,max,PI}=Math
function rect(x,y,a,b,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(a),round(b))}
function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
function label(str,x,y,font,color,align='left'){
 g.textAlign=align;g.fillStyle=color;g.font=font;g.fillText(str,x,y)
}
function present(){ctx.drawImage(art,0,0)}
function resize(){
 const scale=min(1.5,1920/host.clientWidth)
 w=screen.width=art.width=round(host.clientWidth*scale)
 h=screen.height=art.height=round(host.clientHeight*scale)
 small=w/h<1.12
 setup();draw()
}
function tick(t){
 if(visible&&!paused&&t-last>=33){time+=min(.16,(t-last)/1000);last=t;draw()}
 requestAnimationFrame(tick)
}
const motion=host.querySelector('#motion')
function sync(){motion.textContent=paused?'播放':'暂停'}
motion.onclick=()=>{paused=!paused;sync()}
function hit(x=.5,y=.5){activate(x*w,y*h);draw()}
screen.onclick=e=>hit(e.offsetX/screen.clientWidth,e.offsetY/screen.clientHeight)
host.querySelector('#action').onclick=()=>hit()
screen.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();hit()}}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(host)
const black='#070707',white='#fafafa',sky=layer()
let u,v,X,Y,burst=null,light=true
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
function setup(){
 seed=707
 u=art.width=small?216:480;v=art.height=round(u*h/w)
 shore=floor(v*.715);X=floor(u*(small?.69:.762));Y=floor(v*(small?.46:.35))
 rect(0,0,u,v,black)
 for(let i=0;i<u*v*.006;i++){
  const x=rnd()*u,y=rnd()*shore
  rect(x,y,1,1,i%4?'#696969':white)
  if(i%29===0){rect(x-1,y,3,1,white);rect(x,y-1,1,3,white)}
 }
 const R=round(min(u*(small?.225:.14),v*.215))
 for(let j=-R;j<=R;j++){
  const a=floor(Math.sqrt(R*R-j*j))
  rect(X-a,Y+j,a*2+1,1,white)
  for(let k=0;k<4;k++)rect(X+(rnd()*2-1)*a,Y+j,1,1,'#c9c9c9')
 }
 for(let k=0;k<16;k++){
  const x=X+(rnd()-.5)*R*3,y=Y+(rnd()-.5)*R*1.7
  for(let j=0;j<4;j++)rect(x+rnd()*25,y+j,round(rnd()*45),1,j%2?'#999':'#555')
 }
 for(let j=0;j<u;j++){
  const n=(sin(j*.043)+cos(j*.081)+2)*v*.023+rnd()*3
  rect(j,shore-n,1,n+1,'#555')
 }
 for(let x=0;x<u;){
  const b=floor(4+rnd()*12),a=floor(3+rnd()*v*.085),y=shore-a
  rect(x,y,b,a,black);rect(x,y,b-1,1,'#aaa')
  if(rnd()<.35){rect(x+2,y-6,1,6,white);rect(x,y-4,5,1,white)}
  for(let j=2;j<a;j+=3)for(let k=1;k<b-1;k+=3)if(rnd()<.5)rect(x+k,y+j,1,1,white)
  x+=b
 }
 for(let x=X-R*1.4;x<u;x++){
  const a=round((shore-Y)*.35*max(0,1-Math.abs(x-X)/R/1.4)+rnd()*3)
  rect(x,shore-a,1,a,black)
 }
 for(let j=0;j<shore-Y;j++){
  const a=5+floor(j/14)
  rect(X-a,Y+j,2*a+1,1,black)
  if(j>10&&j%17<10)rect(X-a+1,Y+j,3,1,white)
 }
 rect(X-10,Y+5,21,3,black);rect(X-7,Y-5,15,10,black)
 for(let i=0;i<7;i++)rect(X-i,Y-12+i,i*2+1,1,black)
 rect(X,Y-18,1,10,black)
 for(let j=-1;j<=1;j++)rect(X+j*4-1,Y-3,3,6,white)
 for(let i=0;i<5;i++){
  const x=X-R-9+rnd()*24,y=Y+rnd()*20
  rect(x,y,1,1,white);rect(x+1,y+1,2,1,white);rect(x+3,y,1,1,white)
 }
 const size=small?3:min(4,max(2,floor(v/44))),left=round(u*.085),top=round(v*(small?.125:.235))
 Array.from('CODERAINS').forEach((ch,i)=>glyphs[ch].forEach((row,y)=>{
  for(let j=0;j<5;j++)if(row&(16>>j))rect(left+(i*6+j)*size,top+y*size,size,size,white)
 }))
 label('你好，我是晓雨。',left,top+size*7+(small?16:18),'bold '+(small?9:11)+'px sans-serif',white)
 sky.width=u;sky.height=v;sky.getContext('2d').drawImage(art,0,0)
 ctx.imageSmoothingEnabled=false
}
function activate(x,y){burst=[x*u/w,min(y*v/h,shore-12),time-(paused?.35:0)];light=!light}
function draw(){
 g.drawImage(sky,0,0)
 if(light){
  for(let j=8;j<X;j++){
   const y=Y+j*(.12+.095*sin(time*.72))
   for(let k=0;k<j*.07;k+=2)if((j+k)%3===0)rect(X-j,y+k,1,1,'#aaa')
  }
 }
 rect(0,shore,u,v,black)
 seed=23
 for(let j=1;j<v-shore;j++){
  const off=round((sin(j*5+time*2)+sin(j*13-time))*j*.19)
  if(j%3)g.drawImage(sky,0,shore-j*2,u,1,off,shore+j,u,1)
  for(let n=0;n<u/20;n++)rect(rnd()*u+sin(n+j+time)*5,shore+j,rnd()*12,1,n%5?black:'#888')
  if(j%2)rect(X+off-rnd()*j*.45,shore+j,rnd()*j*.75,1,white)
 }
 const x=u*(.3+.12*sin(time*.19)),y=shore+v*.108+round(sin(time*2))
 for(let j=0;j<5;j++)rect(x+j,y+j,27-j*2,1,white)
 rect(x+10,y-6,10,6,white);rect(x+12,y-5,6,3,black);rect(x+13,y-14,1,9,white)
 rect(x+2,y-2,5,2,white);rect(x-10,y+6,36,1,'#777')
 for(let i=0;i<70;i++)rect((rnd()*u-time*8+u*100)%u,(rnd()*v+time*40)%v,1,2,'#888')
 if(burst){
  const [a,b,t]=burst,s=time-t
  if(s<1.55)for(let i=0;i<92;i++){
   const r=(5+26*(1-Math.exp(-s*3)))*rnd()
   rect(a+r*cos(i*4),b+r*sin(i*4)+s*s*8,1,1,s<1?white:'#999')
  }
 }
 ctx.drawImage(art,0,0,w,h)
}
sync();new ResizeObserver(resize).observe(host);resize();requestAnimationFrame(tick)
})()
