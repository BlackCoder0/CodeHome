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
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const rows=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  '))
const blue='#2147ff',black='#08090e',white='#fafbff'
const driver=new Image()
function paper(){const p=document.createElement('canvas');p.width=w;p.height=h;return p}
function save(){const p=paper();p.getContext('2d').drawImage(canvas,0,0);return p}
function face(x,y,height,outline=0){
 if(!driver.naturalWidth)return
 g.save()
 if(outline){g.shadowColor=blue;g.shadowOffsetX=outline}
 g.drawImage(driver,x-height*16/9*.578,y-height*.355,height*16/9,height)
 g.restore()
}
function gridLogo(x,y,width,c){
 const u=width/107
 g.fillStyle=c;g.textAlign='left';g.font='bold '+u*1.67+'px Consolas,monospace'
 for(let i=0;i<7;i++)g.fillText(rows[i],x,y+u*(1.6+i*2.15),width)
}
function word(s,x,y,size,c){
 g.save();g.translate(x,y);g.transform(1,0,-.17,1,0,0)
 g.letterSpacing=-size*.077+'px'
 g.font='1000 '+size+'px Arial';g.lineJoin='round';g.lineWidth=size*.031
 g.fillStyle=g.strokeStyle=c;g.textAlign='left'
 g.strokeText(s,0,0);g.fillText(s,0,0);g.restore()
}
function sky(c=black){
 seed=195;box(0,0,w,h,c)
 for(let i=0;i<680;i++){
  const x=rand()*w,y=rand()*h
  txt(i%19?'.':'+',x,y,i%9?11:17,i%3?'#646979':white)
 }
}
function harbor(y,u,fg=white,bg=black){
 seed=741
 const unit=max(5,round(u)),dy=unit*1.58
 g.textAlign='left';g.font=unit*1.66+'px Consolas,monospace'
 for(let z=0;z<3;z++){
  for(let x=-unit;x<w;){
   const b=4+floor(rand()*9),v=2+floor(rand()*5)+2*(2-z),peak=rand()>.42
   for(let k=0;k<b;k++){
    const a=round(x+k*unit),top=round(y-dy*v-(peak?floor(min(k,b-k)*.63)*dy:0))
    box(a,top,unit+1,y-top,bg)
    if(!k&&!z&&rand()<.52){
     g.fillStyle=fg;g.fillText('+',a,top-dy);g.fillText('|',a,top)
    }
    for(let j=top;j<y-2;j+=dy){
     g.fillStyle=z===0?'#697693':z===1?'#98a6bb':fg
     let ch=j===top?(peak?(k<b/2?'/':'\\'):'='):!k?'|':rand()>.72?'#':rand()>.78?':':'.'
     g.fillText(ch,a,j+dy*.83)
    }
   }
   x+=b*unit
  }
 }
 box(0,y-3,w,3,fg)
}
function rain(high,color){
 seed=45;g.fillStyle=color;g.textAlign='left';g.font='14px monospace'
 for(let j=0;j<110;j++){
  const y=(rand()*high+t*(120+rand()*235))%high
  g.fillText(px>.6?'\\':px<.4?'/':"'",(rand()*w+y*(px-.5)+w)%w,y)
 }
}
function beams(x,y,width,tilt,c=blue){
 g.save();g.transform(1,0,tilt,1,x-tilt*y,0)
 box(0,0,width,h,c);box(-width*.14,0,width*.065,h,c);g.restore()
}
let flip=false,change=-9
function act(){flip=!flip;change=t;build()}
let still,photo
function build(){
 const bg=flip?black:white,fg=flip?white:black
 box(0,0,w,h,bg)
 const x=w*(m?.58:.705),y=h*(m?.524:.34),s=min(w*(m?1.06:.71),h*1.09)
 const r=min(h*.34,w*.373)
 circle(x,y,r,blue)
 beams(x-r*.68,y,r*.084,-.37,blue)
 face(x,y,s,10)
 photo=save()
 if(driver.naturalWidth){
  const mask=paper(),q=mask.getContext('2d')
  q.drawImage(driver,x-s*16/9*.578,y-s*.355,s*16/9,s)
  const data=q.getImageData(0,0,w,h).data
  g.save();g.globalCompositeOperation='source-over'
  const unit=m?4:5
  g.font='bold '+unit*1.81+'px Consolas,monospace';g.textAlign='left'
  for(let j=0;j<h;j+=unit*2)for(let i=0;i<w;i+=unit){
   const k=(j*w+i)*4
   if(data[k+3]<90)continue
   const v=(data[k]+2*data[k+1]+data[k+2])/4
   box(i,j,unit,unit*2,v<90?black:flip?black:white)
   g.fillStyle=v<90?blue:v<175?fg:flip?white:blue
   g.fillText('@##%8XOxx+;:.'[floor(v/20)],i,j+unit*1.62)
  }
  g.restore()
 }
 const z=min(w*(m?.17:.119),h*(m?.104:.19))
 word('CODE',w*.074,h*.071+z*.74,z,fg);word('RAINS',w*.061,h*.071+z*1.56,z,fg)
 txt('晓雨   /   CODE  &  RAIN',w*.07,h*.071+z*1.56+(m?38:56),m?18:22,blue)
 harbor(h*.922,m?6:8,fg,bg)
 still=save()
}
function draw(){
 g.drawImage(still,0,0)
 const y=h*(m?.524:.34),x=w*(m?.58:.705)
 const v=y+h*(py-.5)*.48+sin(t*.72)*h*.024
 g.save();g.translate(x,v);g.rotate(-.16)
 const width=m?w*.79:w*.51,b=h*.058
 g.beginPath();g.rect(-width*.5,-b,width,b*2);g.clip()
 g.rotate(.16);g.translate(-x,-v);g.drawImage(photo,0,0);g.restore()
 g.save();g.translate(x,v);g.rotate(-.16)
 box(-width*.5,b,width,5,blue);box(-width*.5,b+11,width*.64,2,blue)
 g.restore()
}
driver.onload=()=>{build();draw()}
driver.src='../landing-lab/driver.webp'
sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()