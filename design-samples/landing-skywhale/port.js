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
let night=false,splash=-20
const town=document.createElement('canvas'),sea='#0c2962'
function build(){
 seed=15
 const gradient=g.createLinearGradient(0,0,0,h*.87)
 gradient.addColorStop(0,night?'#081047':'#0766ef');gradient.addColorStop(.52,night?'#362a85':'#32bdff');gradient.addColorStop(1,night?'#ff8b89':'#d0f9ff')
 box(0,0,w,h,gradient)
 const tint=night?'#8474ba':'#b4eaff',white=night?'#ffcfce':'#fff'
 for(let i=0;i<220;i++){
  const x=rand()*w,y=rand()*h*.76
  if(night)circle(x,y,rand()*1.7,'white')
  else box(x,y,rand()*45,1,'#ffffff3b')
 }
 function cloud(x,y,r){
  for(let i=0;i<48;i++){
   const off=rand()*2-1,rad=r*(.08+rand()*.41)*(1-.48*abs(off))
   const a=x+r*off,b=y-r*.38*(1-abs(off))-rand()*r*.16
   circle(a,b,rad,tint);circle(a,b-rad*.29,rad*.92,white)
  }
  for(let i=0;i<40;i++)box(x+(rand()*2-1)*r*1.35,y+(rand()-.4)*r*.4,rand()*r*.65,rand()*6,white)
 }
 cloud(.95*w,h*.19,w*.13);cloud(.035*w,h*.735,min(h*.215,w*.18))
 cloud(.86*w,h*.753,min(h*.218,w*.21));cloud(.47*w,h*.79,min(h*.159,w*.14))
 for(let i=0;i<11;i++)cloud(rand()*w,h*(.78+rand()*.06),w*.054)
 const line=h*.815
 box(0,line,w,h,'#1969c3')
 for(let j=0;j<620;j++)box(rand()*w,line+rand()*h*.19,rand()*36,rand()*3,rand()>.4?'#84eaff':'#0a4ba6')
 for(let depth=0;depth<3;depth++){
  for(let x=-32;x<w;){
   const b=30+rand()*94,base=h*(.91+.058*depth),y=base-45-rand()*h*.092*abs(x/w-.5)*2
   const c=['#4b86c2','#225693','#102c60'][depth]
   box(x,y,b,h,c);box(x,y,b*.57,h,night?'#47407d':'#80b3db')
   const roof=y-b*.18
   shape('M'+(x-8)+' '+y+'l'+b*.25+' '+(-b*.18)+' h'+b*.66+' l'+b*.25+' '+(b*.18)+'Z',sea)
   for(let j=0;j<5;j++)box(x+8+j*b*.165,roof+3,2,b*.13,'#3673ad')
   for(let j=0;j<3;j++)for(let k=0;k<4;k++)box(x+5+k*b*.23,y+7+j*21,b*.16,13,night&&rand()<.52?'#ffd18d':sea)
   if(rand()>.36){box(x+6,roof-30,2,34,sea);box(x-5,roof-23,24,2,sea)}
   x+=b+2
  }
 }
 const post=m?w*.13:w*.068,high=h*(m?.65:.54)
 box(post,high,11,h,sea);box(post+3,high,2,h,'#5589ba')
 for(let i=0;i<3;i++){
  const y=high+25+i*36
  box(post-44,y,102,6,sea)
  for(const a of [-34,34]){
   box(post+a,y-12,7,14,sea)
   shape('M-80 '+(y-42)+' L'+(post+a)+' '+(y-11)+' Q'+(w*.46)+' '+(h*(1.04+i*.04))+' '+(w+140)+' '+(h*(.49+i*.035)),null,sea,i===0?3:1.6)
  }
 }
 town.width=w;town.height=h;town.getContext('2d').drawImage(canvas,0,0)
}
function act(){night=!night;splash=t;build()}
function draw(){
 g.drawImage(town,0,0)
 const s=min(w*(m?.00104:.00066),h*.00146)
 g.save()
 g.translate(w*(m?.51:.657)+sin(t*.42)*w*.024+(px-.5)*25,h*(m?.474:.389)+sin(t*.93)*13+(py-.5)*14)
 g.scale(s,s);g.rotate(-.16+sin(t*.61)*.041)
 const navy='#0a235c',light='#9deeff',white='#efffff'
 const tail=sin(t*1.1)*34
 const body='M-422 14 C-424 -80 -265 -144 -91 -109 C39 -88 137 -24 272 -65 Q340 -89 362 '+(-130+tail)+' Q363 '+(-170+tail)+' 313 '+(-213+tail)+' Q372 '+(-208+tail)+' 394 '+(-163+tail)+' Q423 '+(-209+tail)+' 494 '+(-196+tail)+' Q419 '+(-165+tail)+' 410 '+(-112+tail)+' C358 -6 244 6 105 63 Q-123 170 -316 120 Q-428 92 -422 14Z'
 shape(body,navy,light,4)
 g.save();g.clip(new Path2D(body))
 shape('M-448 12 Q-309 105 -115 64 Q133 4 383 -41 L270 160 H-440Z',white)
 shape('M-440 -12 C-372 64 -125 57 -68 35 Q-140 90 -375 64Z','#2874b8')
 for(let i=0;i<14;i++)shape('M-423 29 Q-340 '+(89+i*8)+' '+(-212+i*25)+' '+(72+i*7),null,'#58accf',2)
 seed=188
 for(let i=0;i<540;i++){
  const x=rand()*920-425,y=rand()*333-250
  circle(x,y,rand()**3*3+.4,i%4?'#a1edff':'white')
 }
 for(let i=0;i<10;i++){
  const x=rand()*595-330,y=rand()*113-90
  shape('M'+x+' '+y+'l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3Z',white)
 }
 g.restore()
 shape('M-151 29 Q-80 20 57 178 Q-95 149 -188 57',navy,light,3)
 shape('M-158 55 Q-53 145 57 178 Q-85 154 -158 55',light)
 circle(-262,17,9,white);circle(-262,17,6,'#00112c');circle(-264,15,2,white)
 shape('M-408 19 Q-383 43 -301 48',null,navy,3)
 g.restore()
 for(let j=0;j<14;j++){
  const x=(w*(j*.183+.08)+t*18)%w,y=h*(.55+.135*sin(j*12.98)) + 6*sin(t+j)
  const dy=6+sin(t*5+j)*5
  shape('M'+x+' '+y+' q7 -2 12 '+dy+' q6 '+(-dy)+' 13 '+(-dy),null,'#fff',3)
 }
 for(let j=0;j<55;j++){
  const x=(j*.618%1)*w,y=h*(.73-(j*37+t*12)%320/620)
  const r=1.5+sin(t*2+j)*1.3
  circle(x,y,r,'#ffffffcd')
 }
 if(t-splash<1.6){
  const k=t-splash
  for(let i=0;i<64;i++)circle(w*px+k*210*cos(i),h*py+k*230*sin(i)+k*k*95,4*(1-k/1.6),'white')
 }
}
sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()