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
let base,mirror,H
function build(){
 H=h*.62
 sky()
 const r=min(h*.155,w*.255)
 circle(w*.5,H-r*.44,r,white)
 for(let j=0;j<21;j++)box(w*.5-r,H-j*6,r*2,4-j*.19,black)
 harbor(H,m?6:8)
 box(0,H,w,h,black)
 seed=7
 for(let j=H+15;j<h;j+=12)for(let i=0;i<w;i+=10){
  const n=rand()
  if(n<.37)txt(n>.2?'~':'=',i,j,15,n>.16?'#7586af':blue)
 }
 base=save()
 const W=min(w*.76,h*.84),y=h*.148
 box(0,0,w,h,blue)
 face(w*.5,y,W*1.14)
 mirror=save()
}
function draw(){
 g.drawImage(base,0,0)
 const shift=(px-.5)*w*.47,depth=h*.93-H
 const point=(p,x)=>[w*.5+shift*p*p+w*p*x,H+depth*p]
 function quad(p,q,a,b,color){
  g.fillStyle=color;g.beginPath()
  for(const [z,x] of [[p,a],[p,b],[q,b],[q,a]])g.lineTo(...point(z,x))
  g.closePath();g.fill()
 }
 const n=m?.73:.51
 for(let j=0;j<32;j++){
  const p=j/32,q=(j+1)/32
  quad(p,q,-n,n,'#131629')
  for(const sign of [-1,1]){
   quad(p,q,n*sign,n*.953*sign,blue)
   quad(p,q,n*.925*sign,n*.91*sign,white)
   quad(p,q,n*.054*sign,n*.016*sign,blue)
  }
 }
 for(let j=0;j<19;j++){
  const p=((j+t*(flip?5:1.75))%19/19)**3
  for(const side of [-1,1]){
   const [x,y]=point(p,side*n)
   box(x,y-h*.51*p,4*p+1,h*.51*p,white)
   box(x-(side>0?w*.069*p:0),y-h*.51*p,w*.069*p,7*p+1,blue)
   quad(p,p*1.068,n*side*.57,n*side*.59,white)
  }
 }
 rain(H,'#8997b6')
 const W=min(w*.76,h*.84),Y=h*.148,B=W*.114
 g.save();g.translate(w*.5,Y)
 const path=new Path2D('M'+(-W*.49)+' '+(-B)+' h'+W*.98+' l'+(-W*.06)+' '+B*2+' h'+(-W*.86)+'Z')
 g.strokeStyle=blue;g.lineWidth=16;g.stroke(path);g.strokeStyle=white;g.lineWidth=5;g.stroke(path)
 g.clip(path);g.drawImage(mirror,-w*.5+(px-.5)*W*.13,-Y);g.restore()
 for(let j=0;j<90;j++){
  const p=(j*31.7+t*16)%90/90,x=point(p,(j%2?1:-1)*n*(.23+.6*abs(sin(j*77))))
  box(x[0],x[1],1,p*9,'#62739b')
 }
 gridLogo(w*(m?.1:.31),h*(m?.295:.278),w*(m?.8:.38),white)
}
driver.onload=()=>{build();draw()}
driver.src='../landing-lab/driver.webp'
sync()
new ResizeObserver(size).observe(el)
new IntersectionObserver(([e])=>active=e.isIntersecting).observe(el)
size();requestAnimationFrame(tick)
})()