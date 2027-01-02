(()=>{
const $=s=>document.querySelector('#landing '+s)
const cv=$('canvas'),out=cv.getContext('2d',{alpha:false})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
let letters=''
Array.from('CODERAINS').forEach((ch,i)=>glyphs[ch].forEach((row,j)=>{
 for(let k=0;k<5;k++)if(row&(16>>k))letters+='M'+(i*36+k*6)+' '+(j*6)+'h6v6h-6Z'
}))
$('svg').innerHTML='<path d="'+letters+'"/>'
const layer=()=>document.createElement('canvas').getContext('2d',{willReadFrequently:true})
const sky=layer(),sea=layer(),earth=layer(),luna=layer(),ink=layer()
const {PI,sin,cos,abs,max,min,round,floor,sqrt}=Math
const black='#000',white='#fff',grey='#999',dim='#444'
let ctx,w,h,X,Y,R,land,L,T,small,t=0,last=0,visible=true,active=false,phase=0,angle=-.13,target=-.13
let boats=[],comets=[],spray=[]
let seed=7
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function rect(x,y,a=1,b=1,color=white){ctx.fillStyle=color;ctx.fillRect(round(x),round(y),round(a),round(b))}
function path(str,color=white,k=0){
 const p=new Path2D(str)
 if(k){ctx.strokeStyle=color;ctx.lineWidth=k;ctx.stroke(p)}
 else{ctx.fillStyle=color;ctx.fill(p)}
}
function line(x,y,a,b,color=white,n=1){path('M'+x+' '+y+'L'+a+' '+b,color,n)}
function disk(x,y,r,f=white){ctx.beginPath();ctx.arc(x,y,r,0,PI*2);ctx.fillStyle=f;ctx.fill()}
function move(x,y,scale,func){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);func();ctx.restore()
}
function glint(x,y,r){
 rect(x-r,y,r*2+1);rect(x,y-r,1,2*r+1)
 if(r>=4)rect(x-1,y-1,3,3)
}
function build(){
 small=matchMedia('(max-aspect-ratio:11/10)').matches
 const step=max(1.42,cv.clientWidth/645,cv.clientHeight/475)
 w=cv.width=round(cv.clientWidth/step);h=cv.height=round(cv.clientHeight/step)
 if(!w||!h)return
 X=w*(small?.60:.733);Y=h*(small?.505:.378);R=min(w*(small?.342:.218),h*(small?.193:.318))
 land=round(h*(small?.731:.695));L=round(w*(small?.15:.277));T=round(land-min(R*.65,h*.175))
 for(const layer of [sky,earth,luna,ink,sea]){layer.canvas.width=w;layer.canvas.height=h}
 seed=36
 ctx=sky;rect(0,0,w,h,black)
 for(let i=0;i<w*h/170;i++){
  const x=rnd()*w,y=rnd()*land
  if(x<w*(small?.9:.5)&&y<h*(small?.32:.46))continue
  if(i%39===0)glint(x,y,1+rnd()*2)
  else rect(x,y,1,1,i%3?grey:white)
 }
 // Thin, wind-stretched clouds.
 for(let i=0;i<80;i++){
  const x=rnd()*w,y=land-(.04+.48*rnd()**2)*h
  if(x<w*.49&&y<T-11)continue
  for(let j=0;j<12;j++){
   const k=rnd()
   rect(x+R*(rnd()-.55)*.32,y-k*R*.063,R*rnd()*.74*(1-k)+1,1,j%5?dim:grey)
  }
 }
 ctx=luna
 ctx.save();disk(X,Y,R);ctx.clip()
 for(let i=0;i<92;i++){
  const a=rnd()*2*PI,p=R*sqrt(rnd()),x=X+cos(a)*p,y=Y+sin(a)*p,r=R*(.018+rnd()**3*.17)
  for(let j=0;j<21;j++){
   const d=rnd()*r,b=rnd()*PI*2
   disk(x+cos(b)*d,y+sin(b)*d,r*(.14+.42*rnd()),j%6?'#ebebeb':'#ccc')
  }
 }
 for(let i=0;i<180;i++){
  const a=rnd()*2*PI,p=R*sqrt(rnd()),x=X+cos(a)*p,y=Y+sin(a)*p,r=rnd()**2*R*.046+.25
  disk(x,y,r,'#c7c7c7');disk(x+.5,y+.7,r*.93,'#eee')
 }
 ctx.restore()
 ctx=earth
 for(let side of [1,-1]){
  const width=side===1?L*1.52:w*.17
  let step=0
  for(let i=0;i<width;i++){
   step=step*.91+(rnd()-.5)*3
   const high=max(1,(1-i/width)*(R*(side===1?.43:.55)+step+sin(i*.093)*7)+rnd()*3)
   const x=side>0?i:w-1-i
   rect(x,land-high,1,high+1,'#222')
   rect(x,land-high,1,1,grey)
  }
 }
 // The waterfront, rooftops, wires and the beacon are cut from the same pixels.
 for(let x=0;x<w;){
  const high=round(rnd()**2*R*.126+1+abs(x/w-.58)**3*R),width=round(rnd()*8+3)
  rect(x,land-high,width,high,black)
  rect(x,land-high,width,1,grey)
  for(let y=land-high+2;y<land-1;y+=3)for(let a=x+1;a<x+width-1;a+=3)if(rnd()>.55)rect(a,y,1,1)
  if(rnd()<.1)rect(x,land-high-9,1,9,grey)
  x+=width
 }
 move(L,T,(land-T)/77,()=>{
  path('M-80 77L-60 66L-35 65L-24 59L-13 59L-8 22H8L13 57L29 62L34 71L60 77Z',black)
  path('M-11 60L-7 11H7L12 60Z')
  path('M-8 59L-5 12H-1V60Z',black)
  path('M-8 25L8 20L10 28L-9 33ZM-10 42L10 37L10 46L-11 51Z',black)
  rect(-11,9,22,3);rect(-9,12,18,3,black)
  rect(-6,-4,12,12,black);rect(-4,-3,8,11)
  rect(-1,-16,1,9);path('M-9 -5L0 -12L9 -5Z')
  for(let i=-11;i<12;i+=4)rect(i,5,1,5)
  rect(-11,5,22)
  rect(-40,50,24,14,black);path('M-44 51L-37 44H-23L-13 51Z')
  for(let i=-36;i<-17;i+=7)rect(i,54,3,4)
  for(let j=0;j<45;j++)rect(-46+rnd()*84,61+rnd()*13,1+rnd()*5,1,grey)
 })
 for(let i=0;i<4;i++){
  const x=L-(i+1)*L*.235,y=land-R*(.2+.07*i)
  rect(x,y,1,land-y)
  rect(x-3,y+1,7)
  const nx=x+L*.235,ny=i?y+.07*R:land-.27*R
  path('M'+x+' '+y+' q'+L*.12+' 10 '+L*.235+' '+(ny-y),white,.7)
 }
 render()
}

function whale(){
 // Humpback with a long scalloped pectoral fin and ventral pleats.
 const shape='M-121 -4Q-118 -19 -77 -26Q-28 -36 2 -16L17 -16Q17 -12 13 -10C46 6 55 27 81 30Q87 13 119 11Q110 23 98 30L86 35Q102 40 104 63Q84 58 79 38C36 32 22 17 -16 21Q-91 35 -121 -4Z'
 path(shape,white,3);path(shape,black)
 path('M-117 0Q-94 15 -52 5Q-71 12 -23 20Q-86 31 -117 0Z')
 for(let i=0;i<5;i++)path('M-113 3Q-90 '+(16+i*3)+' -51 '+(7+i*3),black,.88)
 path('M-51 9Q-25 16 -10 42L-12 44Q0 57 16 60Q6 67 -8 63Q-32 58 -57 16Z',white,2.1)
 path('M-51 9Q-25 16 -10 42L-12 44Q0 57 16 60Q6 67 -8 63Q-32 58 -57 16Z',black)
 path('M-52 15Q-22 61 10 61Q-27 56 -52 15Z')
 path('M-108 -12Q-77 -28 -42 -25Q-89 -28 -108 -12Z')
 disk(-72,0,2.1);disk(-71.6,0,1.1,black)
 for(let i=0;i<16;i++)disk(-111+i*2,-9-i*.65+sin(i*4)*2,.65)
}
function render(){
 ctx=ink;ctx.drawImage(sky.canvas,0,0)
 ctx.drawImage(luna.canvas,0,0)
 if(phase>.001){
  ctx.save();ctx.beginPath();ctx.arc(X,Y,R-1,0,2*PI);ctx.clip()
  disk(X+R*(2-.75*phase*2),Y-.095*R,R,black)
  ctx.restore()
 }
 for(let i=0;i<23;i++){
  const x=(t*(2+i%4)+w*(i*.737%1))% (w+R)-R,y=Y+R*(.55+.074*(i%4))
  rect(x,y,R*(.25+i%5*.08),1,i%3?black:grey)
 }
 for(const b of comets){
  const u=t-b.start,x=b.x+(u-.6)*h*.42,y=b.y+(u-.6)*h*.28
  line(x,y,x-13,y-8);glint(x,y,max(1,4-abs(u-.55)*7))
 }
 // Searchlight follows the cursor through the fog.
 angle+=(target-angle)*.105
 if(!active)target=-.14+sin(t*.54)*.122
 move(L,T,1,()=>{
  ctx.rotate(angle)
  const light=ctx.createLinearGradient(0,0,w*.51,0)
  light.addColorStop(0,'#fffa');light.addColorStop(1,'#fff0')
  path('M0 0L'+w*.52+' '+(-.073*w)+'V'+w*.073+'Z',light)
 })
 move(X-R*.12+sin(t*.3)*R*.09,Y+R*(.084+sin(t*.6)*.055),R*.0096,()=>{
  ctx.rotate(.27+cos(t*.42)*.053);whale()
 })
 move(X-R*.62,Y+R*(.58+sin(t*.93)*.055),R*.0028,()=>{ctx.rotate(.2);whale()})
 ctx.drawImage(earth.canvas,0,0)
 glint(L,T,4+sin(t*3)*1.5)
 // Reflect the sky scanline by scanline, shearing and displacing it with the tide.
 ctx=sea;ctx.drawImage(ink.canvas,0,0)
 rect(0,land,w,h-land,black)
 for(let i=0;i<h-land;i++){
  const p=i/(h-land),y=i+land,d=sin(i*3+t*2)+sin(i*1.71-t*2.7)+sin(i*.28+t*1.7)
  const j=round(land-1-i*1.71+d*3)
  if(j>0&&sin(i*17)<.67)ctx.drawImage(ink.canvas,0,j,w,1,round(d*(1+11*p)),y,w,1)
  for(let n=0;n<11;n++){
   const x=(sin(i*475+n*65)*w+2*w+t*4*(n%2?1:-1)+d*3)%w
   rect(x,y,1+(n%5)*(1+p*7),1,n<8?black:grey)
  }
  rect(L+d*4,y,2+sin(i*7)*4,1,i%4?grey:white)
 }
 for(const boat of boats){
  const a=(t-boat.start),x=boat.x+a*5,y=boat.y+sin(a*4)
  move(x,y,max(.48,R*.0075),()=>{
   ctx.rotate(sin(a*2)*.08)
   path('M-22 -13L-7 -9L0 -22L7 -9L22 -13L12 0H-12Z',black,4)
   path('M-22 -13L-7 -9L0 -22L7 -9L22 -13L12 0H-12Z')
   path('M-16 -10L0 -4L16 -10L1 -1Z',black)
   line(0,-19,0,-6,black)
  })
  for(let j=0;j<4;j++)rect(x-a*5-j*7,y+2+j,6+j*2)
 }
 for(const b of spray){
  const u=(t-b.start)*1.3
  ctx.beginPath();ctx.ellipse(b.x,b.y,1+u*44,1+u*9,0,0,2*PI);ctx.lineWidth=1;ctx.strokeStyle=white;ctx.stroke()
 }
 // Ordered dithering converts all layers to two unambiguous ink colours.
 const pixels=ctx.getImageData(0,0,w,h),v=pixels.data
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k+=4){
  v[k]=v[k+1]=v[k+2]=v[k]>(bayer[(y&3)*4+(x&3)]*16+8)?255:0
 }
 out.putImageData(pixels,0,0)
}
const locationOf=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*w,(e.clientY-b.top)/b.height*h]}
function launch(x,y){
 boats.push({x,y,start:t});spray.push({x,y,start:t})
 if(boats.length>10)boats.shift()
 render()
}
function eclipse(){
 const button=$('#moon'),on=button.getAttribute('aria-pressed')!=='true'
 button.setAttribute('aria-pressed',String(on))
 button.textContent=on?'恢复满月':'切换月相'
 if(reduced.matches){phase=Number(on);render()}
}
cv.addEventListener('pointermove',e=>{
 const [x,y]=locationOf(e);active=true;target=max(-.52,min(.24,Math.atan2(y-T,max(x-L,36))))
 if(reduced.matches){angle=target;render()}
})
cv.onpointerleave=()=>active=false
cv.onclick=e=>{
 const [x,y]=locationOf(e)
 if(y>=land)launch(x,y)
 else if(Math.hypot(x-X,y-Y)<=R)eclipse()
 else if(reduced.matches)launch(x,land+h*.1)
 else comets.push({x,y,start:t})
}
$('#moon').onclick=eclipse
$('#ship').onclick=()=>launch(w*(.17+.47*Math.random()),land+h*(.07+.12*Math.random()))
function frame(now){
 if(visible&&!document.hidden&&!reduced.matches&&now-last>45){
  t+=min(.085,(now-last)/1000);last=now
  spray=spray.filter(b=>t-b.start<.8)
  comets=comets.filter(b=>t-b.start<1.6)
  boats=boats.filter(b=>b.x+(t-b.start)*5<w+24)
  phase+=((+($('#moon').getAttribute('aria-pressed')==='true'))-phase)*.153
  render()
 }
 requestAnimationFrame(frame)
}
function time(){$('time').textContent=new Date().toTimeString().slice(0,8)}
time();setInterval(time,1000)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(cv)
new ResizeObserver(build).observe(cv)
build();requestAnimationFrame(frame)
})()
