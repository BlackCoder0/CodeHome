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
let night=true,ripples=[]
function setup(){
 seed=77
 shore=round(h*(small?.78:.75))
 const blue='#2449ff',ink='#06102b',white='#f6fbff'
 const sky=night?blue:white,fg=night?white:ink
 rect(0,0,w,h,sky)
 const X=w*(small?.545:.738),Y=h*(small?.56:.355),R=min(w*.234,h*.35)*(small?1.73:1)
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
  const H=min(h*(small?.47:.745),w*(small?.85:.69)),W=H*16/9
  g.save();g.shadowColor=night?'#12239c':blue;g.shadowOffsetX=H*.02
  g.drawImage(portrait,X-W*.53,shore-H,W,H);g.restore()
 }
 const size=min(w*(small?.181:.113),h*(small?.1:.187)),left=w*(small?.115:.094),top=h*(small?.095:.16)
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
 label('晓雨  /  写代码，也收集雨声。',left,top+size*1.93,'bold '+round(min(w*.032,h*.027))+'px sans-serif',fg)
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
 still.width=w;still.height=h;still.getContext('2d').drawImage(art,0,0)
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
function activate(x,y){night=!night;setup();ripples.push([x,max(y,shore),time])}
function draw(){
 water()
 ripples=ripples.filter(r=>time-r[2]<1.3)
 for(const [x,y,t] of ripples){
  const age=time-t
  g.strokeStyle='rgba(255,255,255,'+(1-age/1.3)+')';g.lineWidth=3
  g.beginPath();g.ellipse(x,y,w*age*.4,age*h*.055,0,0,PI*2);g.stroke()
 }
 present()
}
sync();new ResizeObserver(resize).observe(host);resize();requestAnimationFrame(tick)
})()
