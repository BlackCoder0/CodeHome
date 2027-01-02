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
let sky,swarm=[],joy=0
function setup(){
 sky=tex(()=>{
 fill(0,0,w,h);stars(w*1.1)
 moon(w*(m?.71:.698),h*(m?.477:.389),Math.min(w*.25,h*.317))
 for(let i=0;i<36;i++){
 const y=rand(i)*h*.72
 fill(rand(i+5)*w,y,rand(i+9)*w*.15,1,i%4?'#666':W)
 }
 city(h*.84,m?.68:1.04,'#555',false,120)
 city(h*.865,m?.52:.7,K,true)
 })
}
function fin(x,y,dx,dy,fat,phase,n){
 const ray=(j,k)=>{
 const a=j-.5,e=sin(Math.PI*k),curl=sin(k*5+t*1.67+phase)*k
 return [x+dx*k-fat*e*.44+curl*7,y+dy*k+fat*(a*(k+e*.72)+curl*.25)+e*dy*.38]
 }
 for(let i=0;i<n;i++){
 let pts=[],u=i/n
 for(let b=0;b<=22;b++)pts.push(...ray(u,b/22*(.93+.07*sin(u*12))))
 for(let b=22;b>=0;b--)pts.push(...ray((i+1)/n,b/22*(.93+.07*sin((u+1/n)*12))))
 path(pts,i%7===0?B:i%3===0?K:i%2?'#bcbcbc':W)
 }
}
function village(){
 for(let i=0;i<15;i++){
 const x=48+9*i,y=-22+Math.abs(i-6)*1.5,H=9+rand(i+9)*20
 fill(x,y-H,11,H+14,K)
 path([x-3,y-H,x+5,y-H-6,x+14,y-H],K)
 path([x-3,y-H,x+5,y-H-6,x+14,y-H],W,1)
 for(let j=0;j<4;j++)if(rand(i*6+j)>.24)fill(x+2+j%2*4,y-H+3+Math.floor(j/2)*6,2,3,W)
 }
 for(let i=0;i<4;i++){
 let x=118,Y=-40-i*13,R=23-i*3
 fill(x-R*.58,Y-12,R*1.16,14,K)
 for(let u=-2;u<=2;u++)fill(x+u*4-1,Y-8,2,5,u%2?W:B)
 const a=[x-R,Y-15,x-R*.58,Y-13,x,Y-21,x+R*.58,Y-13,x+R,Y-15]
 path([...a,x+R*.75,Y-9,x-R*.75,Y-9],K);path(a,W,1.3)
 }
 fill(117,-117,2,22,K);path([119,-117,150,-113,119,-110],B)
 for(let i=0;i<5;i++)dot(61+i*24,-46-i*2,1.5,B)
}
function fish(){
 const X=w*(m?.039:.401)+(p-.5)*w*.052,Y=h*(m?.573:.463)+sin(t*.88)*h*.022+(q-.5)*h*.074
 const k=Math.min(w*(m?.00253:.00161),h*.003)
 c.save();c.translate(X,Y);c.scale(k,k);c.rotate(-.05+sin(t*.64)*.035)
 fin(160,-1,181,-73,73,1,39);fin(160,1,179,65,75,4,41)
 fin(174,1,122,-1,39,2,21)
 fin(90,20,110,57,38,3,20)
 village()
 const upper=[],lower=[]
 for(let x=0;x<=206;x++){
 const a=x/206,r=41*Math.pow(sin(Math.PI*a),.53)*(1.43-a),y=sin(a*5)*7
 upper.push(x,y-r);lower.push(x,y+r);fill(x,y-r,2,r*2+1,W)
 if(x>48)for(let j=-r+2;j<r-1;j++){
  const g=(sin(x*.105)+cos(j*.173+x*.046)+sin(x*.22+j*.13))
  if(g>.68||j>r*.66)fill(x,y+j,1,1,g>1.92?B:g>.9?K:'#909090')
 }
 }
 path(upper,K,1.3);path(lower,K,1.3)
 for(let x=56;x<196;x+=6){
 const a=x/206,r=39*Math.pow(sin(Math.PI*a),.53)*(1.43-a)
 for(let j=-r+3;j<r-4;j+=7)path([x,j+8,x+3,j+11,x,j+14],rand(x+j)>.44?'#888':W,.83)
 }
 fin(61,23,96,59,46,6,23)
 dot(20,1,6,K);dot(19,0,2,W);dot(21,-2,.76,W)
 path([34,-19,44,-7,44,12,35,26],K,1.5)
 path([1,7,9,10,16,10],K,1.2)
 for(let j=0;j<2;j++){
 let a=[]
 for(let i=0;i<64;i++)a.push(3-i*.52+sin(i/14)*7,8+i*.88+sin(t*2+i*.08)*3+j*5)
 path(a,j?B:W,1.4)
 }
 c.restore()
}
function draw(){
 c.drawImage(sky,0,0)
 for(let j=0;j<2;j++){
 let a=[]
 for(let i=0;i<=100;i++)a.push(w*i/100,h*(.699+.037*sin(i*.112+t*.55)+j*.014)-h*.31*Math.pow(i/100,4))
 path(a,B,j?1.5:3)
 }
 fish()
 for(let j=0;j<13;j++){
 let x=(w*2-(t*11+j*57)%w)%w,y=h*(.66+.084*rand(j))+sin(t+j)*3
 path([x,y,x+5,y-2,x+10,y,x+13,y-2,x+13,y+2,x+10,y,x+5,y+2],j%4?W:B)
 }
 for(const a of swarm){
 const x=a.x+sin(t*2+a.z)*a.r,y=a.y-(t-a.birth)*a.speed
 if(y>0){dot(x,y,2,B);plus(x,y,3,W)}
 }
 water(h*.862,W,K)
}
start(e=>{
 const x=e.target===btn?.51*w:u*w,y=e.target===btn?.81*h:v*h
 for(let i=0;i<50;i++)swarm.push({x:x+(rand(i)*2-1)*38,y:y+rand(i+12)*25,z:i,r:5+rand(i+32)*21,birth:t,speed:14+rand(i+54)*64})
 swarm=swarm.slice(-150)
})})()