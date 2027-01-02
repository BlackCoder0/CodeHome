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
let day,night,level=.56
function build(){
 box(0,0,w,h,white)
 beams(w*(m?.695:.578),h*.31,w*.29,-.39)
 face(w*(m?.74:.734),h*(m?.365:.255),min(h*.89,w*.78),8)
 const z=min(w*(m?.16:.116),h*.175)
 word('CODE',w*.095,h*.082+z*.74,z,black)
 word('RAINS',w*.073,h*.082+z*1.56,z,blue)
 day=save()
 sky()
 const rad=min(w*.115,h*.122)
 circle(w*.245,h*.202,rad,white)
 box(w*.245,0,2,h*.2,'#777')
 for(const [i,s] of ['[#]','/###\\','/##@##\\','=========','(@)'].entries())txt(s,w*.245,h*.2+(i-2)*14,15,black,'monospace','center')
 gridLogo(w*(m?.39:.43),h*.167,w*.527,white)
 harbor(h*.456,m?9:10)
 night=save()
}
function draw(){
 const target=(flip?.362:.538)+(py-.5)*.136
 level=paused?target:level+(target-level)*.12
 const y=round(h*level)
 g.drawImage(day,0,0)
 g.save();g.beginPath();g.rect(0,y,w,h-y);g.clip()
 box(0,y,w,h,black)
 g.translate(0,y+h*.456);g.scale(1,-1);g.drawImage(night,0,0)
 g.restore()
 if(y+h*.456<h*.92){
  const k=y+h*.456
  seed=995
  for(let i=0;i<130;i++)txt(i%6?'.':'+',rand()*w,k+rand()*(h-k),14,'#7385bd')
 }
 for(let j=0;j<h*.044;j+=3){
  const k=sin(j*3+t*2)*j*.41+10*cos(j+t*3)
  g.globalAlpha=(1-j/(h*.044))*.84
  g.drawImage(day,0,y-j,w,3,k,y+j,w,3)
 }
 g.globalAlpha=1
 box(0,y,w,4,blue);box(0,y+9,w,2,white)
 seed=255
 for(let i=0;i<165;i++){
  const x=rand()*w+sin(t+i)*12
  box(x,y+rand()*h*.049,rand()*w*.055,2,i%3?blue:white)
 }
}
driver.onload=()=>{build();draw()}
driver.src='../landing-lab/driver.webp'
sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()