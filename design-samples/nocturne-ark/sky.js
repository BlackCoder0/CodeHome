(()=>{
const el=document.querySelector('#portico'),screen=el.querySelector('canvas'),btn=el.querySelector('button'),c=screen.getContext('2d',{alpha:false})
const K='#07080b',W='#fcfcfb',B='#244aff',tau=2*Math.PI,sin=Math.sin,cos=Math.cos,rand=n=>Math.abs(sin(n*43.143+2)*93814)%1
const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n))
let w,h,m,d,t=0,p=.7,q=.53,u=.7,v=.53,dt=0,live=true,still=false,hover=false,down=false
let paper=c
function fill(x,y,a,b,col=K){paper.fillStyle=col;paper.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
function dot(x,y,r,col=W,ry=r){paper.fillStyle=col;paper.beginPath();paper.ellipse(x,y,r,ry,0,0,tau);paper.fill()}
function path(pts,col=K,thick=0){paper.beginPath();for(let i=0;i<pts.length;i+=2)paper.lineTo(pts[i],pts[i+1]);if(thick){paper.strokeStyle=col;paper.lineWidth=thick;paper.stroke()}else{paper.fillStyle=col;paper.fill()}}
function str(txt,x,y,size,color=W){paper.font='bold '+size+'px Consolas,monospace';paper.fillStyle=color;paper.fillText(txt,x,y)}
function plus(x,y,r,col){fill(x-r,y,r*2+1,1,col);fill(x,y-r,1,2*r+1,col)}
function tex(fn){
 let a=document.createElement('canvas');a.width=w;a.height=h;paper=a.getContext('2d');fn();paper=c;return a
}
function moon(x,y,r){
 dot(x,y,r,W)
 for(let i=0;i<2400;i++){
 const a=rand(i)*tau,b=r*Math.sqrt(rand(i+6))*.99,X=x+b*cos(a),Y=y+b*sin(a)
 if(sin(X*.09)+sin(Y*.14+X*.05)+cos(X*.17-Y*.03)>.8)fill(X,Y,rand(i+8)*2,1,'#85858a')
 }
}
function stars(n){
 for(let i=0;i<n;i++){
 let x=rand(i)*w,y=rand(i+4)*h
 if(i%34)fill(x,y,1,1,i%4?'#99999d':W);else plus(x,y,1+Math.floor(rand(i+31)*2),W)
 }
}
function city(y,scale,col,night,seed=0){
 for(let j=seed,x=-4;x<w;j++){
 const a=Math.floor((10+rand(j)*23)*scale),b=(10+rand(j+6)**2*42)*scale
 fill(x,y-b,a,b+7,col)
 if(j%3){path([x-2,y-b,x+a*.5,y-b-a*.41,x+a+2,y-b],col);fill(x+a*.17,y-b-a*.36,a*.12,a*.39,col)}
 else{fill(x+2,y-b-4,a*.54,5,col);fill(x+5,y-b-16,1,16,col);fill(x+3,y-b-13,6,1,col)}
 if(night)for(let k=x+2;k<x+a-2;k+=4)for(let z=y-b+3;z<y-1;z+=6){
 if(rand(z*18+k)>.54)fill(k,z,2,3,rand(z+k)>.77?B:W)}
 x+=a-1
 }
}
function water(y,col,deep){
 const Y=Math.floor(y)
 fill(0,Y,w,h-Y,deep)
 for(let k=0;k<h-Y;k+=2){
 const dx=(sin(k*.23+t*1.6)+sin(k*1.73-t*1.3)+sin(4*k+t))*k*.16
 c.drawImage(screen,0,Y-k-2,w,2,dx,Y+k,w,2)
 }
 for(let i=0;i<w*1.5;i++){
 const z=rand(i+18)*(h-Y)
 fill(rand(i)*w+sin(i+t)*7,Y+z,2+rand(i+6)*21,1,i%9?deep:col)
 }
}
function quant(){
 const im=c.getImageData(0,0,w,h),a=im.data
 const b=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]
 for(let i=0,k=0;i<a.length;i+=4,k++){
 if(a[i+2]-a[i]>50){a[i]=33;a[i+1]=75;a[i+2]=255;continue}
 const L=a[i]>25+13.5*b[(k%w&3)+4*((k/w|0)&3)]?251:8
 a[i]=a[i+1]=a[i+2]=L
 }
 c.putImageData(im,0,0)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function size(){
 const box=el.getBoundingClientRect()
 m=box.width/box.height<1.04
 d=Math.max(m?1.32:1.75,box.width/910,box.height/625)
 screen.width=w=Math.round(box.width/d);screen.height=h=Math.round(box.height/d)
 if(!w||!h)return
 setup();draw();quant()
}
function move(e){
 const area=screen.getBoundingClientRect()
 u=clamp((e.clientX-area.left)/area.width);v=clamp((e.clientY-area.top)/area.height);hover=true
 if(reduce.matches){p=u;q=v;draw();quant()}
}
screen.onpointermove=move
screen.onpointerdown=e=>{move(e);down=true;screen.setPointerCapture(e.pointerId)}
screen.onlostpointercapture=()=>down=false
screen.onpointerleave=()=>hover=false
let last=0
function frame(ms){
 if(live&&!document.hidden&&w&&h&&ms-last>39&&!reduce.matches){
 dt=Math.min(.08,(ms-last)/1000);last=ms;t+=dt;p+=(u-p)*.14;q+=(v-q)*.14
 draw();quant()
 }
 requestAnimationFrame(frame)
}
function start(action){
 btn.onclick=screen.onclick=e=>{action(e);draw();quant()}
 new ResizeObserver(size).observe(el)
 new IntersectionObserver(([e])=>live=e.isIntersecting).observe(el)
 size();requestAnimationFrame(frame)
}
let sky,cityBlocks=[],turn=.68,offset=0,open=false,expansion=0
function setup(){
 sky=tex(()=>{
 fill(0,0,w,h,K);stars(w*1.35)
 for(let layer=0;layer<3;layer++){
 const y=h*(.82+layer*.064)
 for(let j=0;j<90;j++){
 const x=w*rand(j+64*layer),a=(.35+rand(j+16))*h*.087
 const Y=y+h*.11*rand(j+62)-Math.abs(x/w-.53)*h*.19
 dot(x,Y,a*1.73,layer===0?'#aaa':layer===1?W:K,a)
 fill(x-a*1.4,Y,a*2.8,h-Y,layer===0?'#aaa':layer===1?W:K)
 }
 }
 for(let i=0;i<180;i++)fill(rand(i)*w,h*(.78+rand(i+51)*.2),rand(i+99)*43,1,i%3?K:W)
 })
 cityBlocks=[]
 for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
 const seed=(x+5)*11+y+66,r=Math.hypot(x,y)
 cityBlocks.push({x,y,seed,top:(r<1?6.25:r<2?3.3:1.04+rand(seed)**3*2.1),bottom:-1-rand(seed+27)*2-(7-r)*.48})
 }
}
function draw(){
 c.drawImage(sky,0,0)
 const R=Math.min(w*(m?.046:.029),h*.052),cx=w*(m?.51:.696),cy=h*(m?.565:.438)+sin(t)*R*.15
 if(!down)turn+=dt*.088
 const A=turn+offset,ca=cos(A),sa=sin(A),angle=.37+(q-.5)*.24
 expansion+=((open?1:0)-expansion)*(reduce.matches?1:.096)
 const project=(x,y,z)=>[cx+(x*ca-y*sa)*R,cy+((x*sa+y*ca)*angle-z*.83)*R]
 const zSort=b=>b.x*sa+b.y*ca
 function orbit(front){
  for(let n=0;n<2;n++){
   const pts=[]
   for(let j=0;j<=110;j++){
    const a=j/110*Math.PI+(front?0:Math.PI),x=cx+R*(9.6+n*.49)*cos(a),y=cy+R*(sin(a)*2.46-cos(a)*2.94+n*.24)
    pts.push(x,y)
    if((j+Math.floor(t*14))%22===0)plus(x,y,2,W)
   }
   path(pts,B,n?1:2.6)
  }
 }
 orbit(false)
 for(let j=0;j<130;j++){
  const L=rand(j)*7-3.5,X=cx+L*R,Y=cy+((t*(1+rand(j+42)*4)+rand(j+65)*8)%8+2)*R
  fill(X,Y,1,rand(j+11)*R*.9,j%3?W:B)
 }
 cityBlocks.sort((a,b)=>zSort(a)-zSort(b))
 for(const b of cityBlocks){
  const reach=1+expansion*.31
  const x=b.x*reach,y=b.y*reach,z=b.top+expansion*(rand(b.seed+22)*4-2)
  const l=.498,top=[],end=b.bottom+z-b.top
  const corners=[[-l,-l],[l,-l],[l,l],[-l,l]]
  for(let i=0;i<4;i++){
   let [ax,ay]=corners[i],[bx,by]=corners[(i+1)%4]
   const a=project(x+ax,y+ay,z),d=project(x+bx,y+by,z)
   top.push(...a)
   if(d[0]>=a[0])continue
   const shade=d[1]>a[1]?'#262626':K
   const bottom=project(x+ax,y+ay,end)
   path([...a,...d,...project(x+bx,y+by,end),...bottom],shade)
   path([...a,...bottom],'#bcbcbc',.74)
   const f=Math.max(4,R*.32)
   if(a[0]-d[0]>f)for(let u=0;u<2;u++){
    const k=.25+u*.44
    for(let i=0;i<Math.floor((z-end)*1.95);i++){
     const num=rand(b.seed*40+i+u*61)
     const X=a[0]+k*(d[0]-a[0]),Y=a[1]+k*(d[1]-a[1])+f+i*R*.406
     if(num>.32)str('#+0/=:'[Math.floor(num*6)],X-f*.24,Y,f,num>.82?B:W)
    }
   }
  }
  path(top,b.seed%7?W:B);path([...top,top[0],top[1]],K,.8)
  const [X,Y]=project(x,y,z)
  if(b.seed%6===0||!x&&!y){
   const H=R*(x||y?1.16:2.4)
   fill(X,Y-H,1,H,W);plus(X,Y-H,2,B);fill(X-2,Y-H*.61,5,1,W)
   if(!x&&!y)path([X,Y-H,X+R*1.75,Y-H+R*.23,X,Y-H+R*.51],B)
  }
 }
 orbit(true)
}
let dragX=0,wasDrag=false
screen.addEventListener('pointerdown',e=>{dragX=e.clientX;wasDrag=false})
screen.addEventListener('pointermove',e=>{if(down){offset+=(e.clientX-dragX)*.013;wasDrag=true;dragX=e.clientX}})
start(e=>{if(wasDrag&&e.target===screen)return;open=!open;btn.textContent=open?'−　收拢方舟':'＋　展开方舟'})})()