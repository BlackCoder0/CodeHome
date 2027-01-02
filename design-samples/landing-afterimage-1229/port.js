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
const portrait=new Image(),still=layer()
portrait.onload=()=>{setup();draw()}
portrait.src='../landing-lab/driver.webp'
let night=false,ripples=[]
function setup(){
 seed=77
 shore=round(h*(small?.78:.75))
 const blue='#2449ff',ink='#06102b',white='#f6fbff'
 const sky=night?blue:white,fg=night?white:ink
 rect(0,0,w,h,sky)
 const X=w*(small?.545:.68),Y=h*(small?.56:.355),R=min(w*.234,h*.35)*(small?1.73:1)
 g.save();g.transform(1,0,-.38,1,0,0)
 for(const [x,b] of [[.56,.009],[.58,.052],[.997,.12],[1.13,.008]]){
  rect(w*x+(small?h*.21:0),0,w*b,h,night?'#122fc2':blue)
 }
 g.restore()
 for(let i=0;i<340;i++){
  const x=rnd()*w,y=rnd()*shore
  if(x<w*.46&&y<h*.59)continue
  label(i%13?'.':'+',x,y,'16px monospace',night?'#91baff':'#8f9bcc')
 }
 circle(X,Y,R,night?white:blue)
 g.save()
 g.strokeStyle=fg;g.lineWidth=2
 g.beginPath();g.ellipse(X,Y,R*1.14,R*1.14,0,0,PI*2);g.stroke()
 g.restore()
 if(portrait.naturalWidth){
  const H=min(h*(small?.5:.835),w*(small?.85:.69)),W=H*16/9
  g.save();g.shadowColor=night?'#12239c':blue;g.shadowOffsetX=H*.02
  g.drawImage(portrait,X-W*.53,shore-H,W,H);g.restore()
 }
 const size=min(w*(small?.181:.102),h*(small?.1:.187)),left=w*(small?.115:.094),top=h*(small?.095:.21)
 g.save()
 g.translate(left,top);g.transform(1,0,-.175,1,0,0)
 g.lineWidth=size*.035;g.strokeStyle=fg;g.lineJoin='round'
 for(const [j,word] of ['CODE','RAINS'].entries()){
  const y=(.72+j*.817)*size
  g.font='1000 '+size+'px Arial';g.textAlign='left';g.letterSpacing=-size*.078+'px'
  g.strokeText(word,0,y);g.fillStyle=fg;g.fillText(word,0,y)
  if(j)rect(g.measureText(word).width+size*.08,y-size*.18,size*.18,size*.18,night?'#97efff':blue)
 }
 g.restore()
 label('晓雨  /  信号接收中',left,top+size*1.93,'bold '+round(min(w*.032,h*.027))+'px sans-serif',fg)
 const unit=max(9,round(w/154)),line=unit*1.45
 for(let x=0;x<w;){
  const len=3+floor(rnd()*7),rows=1+floor(rnd()*(small?3:4))
  const y=shore-rows*line
  rect(x,y,len*unit+1,shore-y,ink)
  if(rnd()<.4){rect(x+unit,y-line*1.5,2,line*1.5,ink);rect(x+unit-2,y-line*1.5,5,5,white)}
  for(let j=0;j<rows;j++){
   let s='|'
   for(let k=1;k<len;k++)s+=j===0?'=':rnd()<.29?'#':rnd()<.5?':':' '
   label(s,x,y+line*(j+.84),unit*1.6+'px monospace',j===0?white:'#91baff')
  }
  x+=len*unit
 }
 still.width=w;still.height=h;still.getContext('2d').drawImage(art,0,0);bend()
}
function water(){
 g.drawImage(still,0,0)
 rect(0,shore,w,h,'#060d28')
 for(let j=0;j<h-shore;j+=4){
  const dx=sin(j*.36+time*2)*j*.09+cos(j*4-time)*12
  g.drawImage(still,0,shore-j*2-3,w,3,dx-18,shore+j,w+36,3)
 }
 seed=19
 for(let i=0;i<360;i++){
  const x=rnd()*w,y=shore+rnd()*(h-shore)
  rect(x+sin(i+time)*16,y,rnd()*w*.054,2,i%4?'#102376':'white')
 }
}
let hitAt=-10,px,py,switched=true
const glass=layer()
function activate(x,y){
 px=x;py=y;hitAt=time
 if(paused){hitAt=-10;night=!night;setup();switched=true}
 else switched=false
}
function bend(){
 water()
 if(night){
  // Sample the same image on a monospace grid to form the second channel.
  const sample=g.getImageData(0,0,w,h).data
  const step=max(4,round(w/255)),palette=' .:+xX#%@'
  rect(0,0,w,h,'#080808')
  g.font='bold '+step*1.83+'px Consolas,monospace'
  g.textAlign='left'
  for(let y=0;y<h;y+=step*2){
   for(let x=0;x<w;x+=step){
    const i=(y*w+x)*4
    const l=(sample[i]*.32+sample[i+1]*.58+sample[i+2]*.1)
    if(l<45)continue
    const level=min(8,floor(l/30))
    g.fillStyle=level>=5?'#ffffff':'#666'
    g.fillText(palette[level],x,y+step*1.65)
   }
  }
 }
 const data=g.getImageData(0,0,w,h),pixels=new Uint32Array(data.data.buffer)
 glass.width=w;glass.height=h
 const out=glass.getContext('2d'),dst=out.createImageData(w,h),target=new Uint32Array(dst.data.buffer)
 for(let y=0;y<h;y++){
  const b=2*y/h-1
  for(let x=0;x<w;x++){
   const a=2*x/w-1
   const i=floor(w*.5*(1+a*(1+.064*b*b))),j=floor(h*.5*(1+b*(1+.09*a*a)))
   if(i<0||j<0||i>=w||j>=h)continue
   const p=pixels[j*w+i]
   if(night){
    const gray=(p&255)*.3+((p>>8)&255)*.6+((p>>16)&255)*.1
    const level=gray<75?16:gray<160?95:gray<200?174:239
    target[y*w+x]=0xff000000+level*65793
   }else target[y*w+x]=p
  }
 }
 out.putImageData(dst,0,0)
 const glow=out.createRadialGradient(w*.5,h*.42,0,w*.5,h*.46,w*.68)
 glow.addColorStop(0,'#ffffff14');glow.addColorStop(1,'#00041c60')
 out.fillStyle=glow;out.fillRect(0,0,w,h)
}
function draw(){
 const age=time-hitAt
 if(!switched&&age>.85){night=!night;switched=true;setup()}
 const tearing=(age<.19||age>.72&&age<1.1||age>2.38&&age<2.52)&&!paused
 seed=round(time*23)+7
 rect(0,0,w,h,'#050509')
 g.drawImage(glass,0,0)
 if(tearing){
  for(let i=0;i<42;i++){
   const y=rnd()*h,b=1+rnd()*h*.064
   g.drawImage(glass,0,y,w,b,(rnd()-.5)*w*.19,y,w,b)
   if(i%4===0)rect(0,y,w,3,i%8?'#ff006f':'#18fffa')
  }
 }
 const scan=(time*.15%1)*h
 rect(0,scan,w,h*.038,'#e8ffff15')
 if(age<2.6&&!paused){
  const strength=min(1,(2.6-age)*.84)
  g.globalAlpha=strength
  seed=923
  const r=min(w,h)*(.055+.044*min(age,1))
  for(let j=0;j<52;j++){
   const x=px+(rnd()-.5)*r*2
   rect(x,py-rnd()*r,1+rnd()*3,h,['#ff134f','#41ff70','#1cffff','#3633ff'][j%4])
  }
  for(let j=0;j<80;j++){
   const x=px+(rnd()-.5)*r*1.5,y=py+(rnd()-.5)*r*1.4,a=rnd()*r*.37
   circle(x-3,y,a+2,'#fa0077');circle(x+3,y,a+1,'#28ffff');circle(x,y,a,'#020107')
  }
  g.globalAlpha=1
 }
 for(let y=0;y<h;y+=4)rect(0,y,w,1,'#00041a63')
 for(let i=0;i<700;i++)rect(rnd()*w,rnd()*h,rnd()*5,1,'#ffffff61')
 label(night?'◉  MONO   02':'◉  RGB   01',w*.91,h*.098,'bold '+round(min(w*.027,h*.027))+'px monospace',night?'white':'#1425bb','right')
 present()
}
sync();new ResizeObserver(resize).observe(host);resize();requestAnimationFrame(tick)
})()
