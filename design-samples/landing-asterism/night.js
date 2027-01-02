(async()=>{
const root=document.querySelector('#night'),canvas=root.querySelector('canvas'),g=canvas.getContext('2d',{alpha:false})
const [moon,land,lens,far,mid,near]=await Promise.all(['luna','isles','lens','cloud0','cloud1','cloud2'].map(async name=>{
 const img=new Image()
 img.src=name+'.png'
 await img.decode()
 return img
}))
const {sin,cos,min,max,hypot,PI,round,sqrt}=Math
const TAU=2*PI,black='#070707',white='#fff'
const rnd=i=>Math.abs(sin(i*47+7.13)*4813)%1
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let W,H,mobile,S,X,Y,R,ground,left,top,active=false,t=0,last=0,aim=-.61,angle=aim,paused=reduced.matches,phase=0,eclipse=false
let px=.5,py=.5,points=[],dust=[],meteor=-30,drag=false
const time=root.querySelector('time'),toggle=root.querySelector('.pause'),switcher=root.querySelector('.eclipse')
function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))}
function line(x,y,a,b,color){
 g.fillStyle=color
 const n=max(1,round(max(Math.abs(a-x),Math.abs(y-b))))
 for(let j=0;j<=n;j++)g.fillRect(round(x+(a-x)*j/n),round(y+(b-y)*j/n),1,1)
}
function spark(x,y,r,c){
 box(x-r,y,r*2+1,1,c);box(x,y-r,1,2*r+1,c)
 if(r>3)box(x-1,y-1,3,3,c)
}
function orbit(radius,squash,tilt,color,front){
 const a=cos(tilt),b=sin(tilt)
 for(let i=front?0:600;i<(front?600:1200);i++){
  const u=i/1200*TAU,x=radius*cos(u),y=radius*squash*sin(u)
  box(X+x*a-y*b,Y+x*b+y*a,1,1,color)
 }
}
function resize(){
 mobile=root.clientWidth/root.clientHeight<1.13
 W=canvas.width=mobile?420:min(1260,max(720,round(root.clientWidth*.68)))
 H=canvas.height=round(W*root.clientHeight/root.clientWidth)
 g.imageSmoothingEnabled=false
 S=min(H/(mobile?640:449),W/(mobile?420:896))
 X=round(W*(mobile?.51:.722))
 Y=round(H*(mobile?.51:.387))
 R=round(135*S)
 draw()
}
function cloud(img,level,speed,scale){
 const width=round(max(W*1.14,1080*S*scale)),height=round(width*225/1080)
 const offset=round((t*speed+(px-.5)*speed*3+width*.045)%width)
 const y=round(H*level-height*.47)
 for(const x of [-offset,width-offset])g.drawImage(img,x,y,width,height)
 box(0,y+height,W,max(0,H-y-height),['#232323','#121212','#060606'][[far,mid,near].indexOf(img)])
}
function dial(){
 const k=max(0,(phase-.48)/.52)
 if(!k)return
 g.save()
 g.globalAlpha=k
 g.beginPath();g.arc(X,Y,R*.955,0,TAU);g.clip()
 for(let j=0;j<310;j++){
  const a=j*2.4+t*.012,r=R*sqrt(rnd(j+552))
  box(X+r*cos(a),Y+r*sin(a),1,1,j%6?'#646464':white)
 }
 function ring(r,color){
  g.strokeStyle=color;g.lineWidth=1;g.beginPath();g.arc(X,Y,r,0,TAU);g.stroke()
 }
 for(let r of [.92,.86,.695,.68,.44])ring(R*r,r===.86?'#eee':'#999')
 for(let j=0;j<120;j++){
  const a=j/120*TAU
  const p=j%5?.897:.862
  line(X+R*p*cos(a),Y+R*p*sin(a),X+R*.92*cos(a),Y+R*.92*sin(a),j%5?'#999':white)
 }
 g.textAlign='center';g.textBaseline='middle'
 g.font='bold '+round(R*.096)+'px Georgia'
 g.fillStyle=white
 ;['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((num,j)=>{
  const a=j/12*TAU-PI*.5
  g.fillText(num,X+R*.776*cos(a),Y+R*.776*sin(a))
 })
 for(let i=0;i<5;i++){
  const a=t*(.07+i*.02)+i*1.23,r=R*(.3+.075*i)
  spark(X+r*cos(a),Y+r*sin(a),i%2?2:4,white)
 }
 const now=new Date()
 for(const [a,r,c] of [[(now.getHours()+now.getMinutes()/60)/12,.48,white],[now.getMinutes()/60,.63,white],[now.getSeconds()/60,.88,'#999']]){
  line(X,Y,X+sin(a*TAU)*R*r,Y-cos(a*TAU)*R*r,c)
 }
 g.restore()
}
function flight(){
 const age=t-meteor
 if(age<0||age>7||points.length<7)return
 for(let i=0;i<12;i++){
  const p=(age-i*.12)/5.3
  if(p<=0||p>=1)continue
  const first=points[points.length-1-i%7]
  const x=first.x*W*(1-p)+p*W*1.13
  const y=first.y*H*(1-p)+H*(.07+.18*rnd(i+711))*p-sin(p*PI)*H*.12
  const size=round((7+7*rnd(i+54))*sin(PI*p)*S)
  const beat=sin(t*8-i)*size*.67
  for(const side of [-1,1]){
   line(x,y,x+side*size*.48,y-beat*.75,white)
   line(x+side*size*.48,y-beat*.75,x+side*size,y-beat,white)
   line(x,y+1,x+side*size*.48,y-beat*.75,white)
  }
 }
}
function wallpaper(){
 const output=document.createElement('canvas'),p=output.getContext('2d')
 const zoom=Math.max(2,Math.ceil(1920/Math.max(W,H)))
 output.width=W*zoom;output.height=H*zoom;p.imageSmoothingEnabled=false
 p.drawImage(canvas,0,0,output.width,output.height)
 const link=document.createElement('a')
 link.download='CodeRains-'+Date.now()+'.png';link.href=output.toDataURL();link.click()
}
root.querySelector('.save').onclick=wallpaper

function draw(){
 if(!W)return
 box(0,0,W,H,black)
 for(let i=1;i<920;i++){
  const x=rnd(i)*W,y=rnd(i+1831)*H
  if(x<W*.45&&y>H*.25&&y<H*.6&&!mobile&&i%3)continue
  const p=sin(t*1.7+i)
  if(i%34===0)spark(x,y,p>.54?3:1,p>.3?'#fff':'#999')
  else box(x,y,1,1,i%4?'#494949':'#999')
 }
 for(let j=0;j<7;j++){
  const v=(t*.088+j*.387)%1,f=(t-meteor)*.57-j*.072
  const a=f>0&&f<1?f:v
  if(a>.26&&a===v)continue
  const x=W*(.25+rnd(765+j)-a*.74),y=H*(rnd(j+811)*.37+a*.52)
  for(let k=0;k<57;k++)box(x+k*1.33,y-k*.74,1,1,k<4?white:k<17?'#bfbfbf':'#585858')
 }
 const bob=sin(t*.59)*3*S
 left=round(X-231*S+(px-.5)*9*S)
 top=round(Y-96*S+bob+(py-.5)*6*S)
 ground=top+194*S
 orbit(R*1.63,.244,-.32,'#acacac',false)
 orbit(R*1.71,.259,-.32,'#595959',false)
 for(let j=0;j<180;j++){
  const a=j*TAU/180+t*.003
  const r=R+11*S
  line(X+r*cos(a),Y+r*sin(a),X+(r+(j%5?1:4))*cos(a),Y+(r+(j%5?1:4))*sin(a),'#838383')
 }
 g.drawImage(moon,X-R,Y-R,R*2,R*2)
 if(phase>0){
  g.save()
  g.beginPath();g.arc(X,Y,R,0,TAU);g.clip()
  g.beginPath();g.arc(X+2*R*(1-phase),Y-R*.035,R*.966,0,TAU)
  g.fillStyle=black;g.fill()
  g.restore()
  for(let i=0;i<240;i++){
   const a=TAU*i/240
   const k=R+phase*(3+11*rnd(i)+3*sin(a*22+t))
   line(X+R*cos(a),Y+R*sin(a),X+k*cos(a),Y+k*sin(a),i%3?'#555':'#eee')
  }
 }
 dial()
 orbit(R*1.63,.244,-.32,'#999',true)
 orbit(R*1.71,.259,-.32,'#565656',true)
 const a=-.42+t*.11,xx=R*1.63*cos(a),yy=R*1.63*.244*sin(a)
 spark(X+xx*.949+yy*.315,Y-xx*.315+yy*.949,5,white)
 cloud(far,mobile?.741:.744,2.4,1)
 g.drawImage(land,left,top,round(440*S),round(385*S))
 for(let i=0;i<3;i++){
  for(let j=0;j<54;j++){
   const z=(t*(36+rnd(j)*34)+j*123)%158
   box(left+(191+36*i+rnd(j)*6-3)*S,top+(198+z)*S,1,rnd(j)*6+1,j%3?'#777':'#eee')
  }
 }
 const tx=left+231*S,ty=top+108*S
 g.save();g.translate(tx,ty);g.rotate(angle);g.scale(S*.91,S*.91)
 if(eclipse||points.length){
  const light=g.createLinearGradient(94,0,340,0)
  light.addColorStop(0,'#ffffff8f');light.addColorStop(1,'#ffffff00')
  g.fillStyle=light;g.beginPath();g.moveTo(94,-13);g.lineTo(340,-62);g.lineTo(340,62);g.lineTo(94,13);g.fill()
 }
 g.drawImage(lens,-29,-22);g.restore()
 for(let i=0;i<7;i++)if(sin(t*1.2+i*19)>.38)box(left+(208+7*i)*S,top+140*S,3*S,13*S,white)
 cloud(mid,mobile?.835:.868,4.7,.98)
 cloud(near,mobile?.967:1.04,7.6,1.08)
 for(let i=0;i<83;i++){
  const k=(i*17.53+t*3.4)%63
  box(W*rnd(218+i)+sin(t+i)*4,H*(.99-k/223),1,1,k>44?'#777':'#fff')
 }
 drawStars();flight()
}
function drawStars(){
 for(let i=0;i<points.length;i++){
  const p=points[i],x=p.x*W,y=p.y*H
  if(i&&!p.start){
   const q=points[i-1]
   line(q.x*W,q.y*H,x,y,'#b3b3b3')
  }
  spark(x,y,5,black);spark(x,y,3,white)
 }
 for(const p of dust){
  const k=t-p.born
  box(p.x*W+p.vx*k,p.y*H+p.vy*k+k*k*23,2,2,k>.65?'#777':white)
 }
}
function target(x,y){
 px=x;py=y
 const dx=x*W-X,dy=y*H-Y
 aim=Math.atan2(min(-.08*R,dy),dx)
 if(paused){angle=aim;draw()}
}
function lunar(){
 eclipse=!eclipse;meteor=t
 switcher.textContent=eclipse?'复明':'月食'
 switcher.setAttribute('aria-pressed',String(eclipse))
 if(paused){phase=Number(eclipse);draw()}
}
function pin(start){
 const q=points.at(-1)
 if(drag?.drawing&&!start&&q&&hypot((px-q.x)*W,(py-q.y)*H)<26)return
 points.push({x:px,y:py,start})
 if(points.length>60)points.shift()
 for(let j=0;j<12&&!paused;j++)dust.push({x:px,y:py,born:t,vx:90*Math.random()-45,vy:-70*Math.random()})
 if(points.length%7===0)meteor=t
 root.querySelector('.clear').hidden=false
 draw()
}
function move(e){
 const b=canvas.getBoundingClientRect()
 target((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 move(e);canvas.setPointerCapture(e.pointerId)
 drag={x:px,y:py,moon:hypot(px*W-X,py*H-Y)<R}
}
canvas.onpointermove=e=>{
 if(!e.isPrimary)return
 move(e)
 if(drag){
  if(!drag.drawing&&hypot((px-drag.x)*W,(py-drag.y)*H)>6){
   drag.drawing=true;points.push({x:drag.x,y:drag.y,start:true})
  }
  if(drag.drawing)pin(false)
 }
}
canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 if(drag.drawing)root.querySelector('.clear').hidden=false
 if(!drag.drawing){if(drag.moon)lunar();else pin(false)}
 drag=false
}
canvas.onpointercancel=()=>{drag=false}
canvas.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){e.preventDefault();pin(false)}
 if(e.key.startsWith('Arrow')){
  e.preventDefault()
  target(max(0,min(1,px+(e.key==='ArrowRight'?.06:e.key==='ArrowLeft'?-.06:0))),max(0,min(1,py+(e.key==='ArrowDown'?.06:e.key==='ArrowUp'?-.06:0))))
 }
}
root.querySelector('.clear').onclick=e=>{points=[];dust=[];e.currentTarget.hidden=true;draw()}
switcher.onclick=lunar
function sync(){toggle.textContent=paused?'播放':'暂停';toggle.setAttribute('aria-pressed',String(paused))}
toggle.onclick=()=>{paused=!paused;sync();if(paused){phase=+eclipse;draw()}}
function clock(){time.textContent=new Date().toTimeString().slice(0,5)}
clock();setInterval(clock,10000)
function animate(now){
 if(active&&!paused&&!document.hidden&&!document.documentElement.classList.contains('pixel-intro')&&now-last>32){
  const dt=min(.08,(now-last)/1000);last=now;t+=dt
  angle+=(aim-angle)*dt*5
  phase+=max(-dt*.64,min(dt*.64,Number(eclipse)-phase))
  dust=dust.filter(p=>t-p.born<1)
  draw()
 }
 requestAnimationFrame(animate)
}
new IntersectionObserver(([entry])=>active=entry.isIntersecting).observe(root)
new ResizeObserver(resize).observe(root)
resize();sync();requestAnimationFrame(animate)
})()
