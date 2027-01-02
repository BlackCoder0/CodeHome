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
let train,roof,wake=false,blink=0,trip=.03,light=0
function setup(){
 roof=tex(()=>{
 fill(0,0,w,h,W)
 const X=w*(m?.57:.695),Y=h*(m?.52:.463)
 dot(X,Y,Math.min(w*.434,h*.395),B)
 for(let i=0;i<460;i++){
 const x=w*rand(i),y=h*rand(i+16)
 if(y>h*.59||x<w*.41&&y<h*.52)continue
 if(i%16)fill(x,y,1,1,'#999');else plus(x,y,2,K)
 }
 city(h*.82,m?.86:1.55,'#8a8a8a',false,32)
 })
}
function head(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 const blinkAt=clamp((sin(t*1.7)-.975)*45)
 const E=(wake?.014:1)*(1-blinkAt*.96)
 const eyeX=clamp((p*w-x)/k/115,-1,1),eyeY=clamp((q*h-y)/k/90,-1,1)
 dot(0,0,125,K,92)
 for(let a of [-1,1]){
 c.save();c.scale(a,1)
 path([20,-73,105,-139,115,-24],K);path([57,-72,99,-126,104,-55],'#555')
 for(let j=0;j<90;j++){
  const l=rand(j)*40
  path([50+l,-69-l,100,-129+rand(j+45)*77,107,-30],K,.65)
 }
 for(let j=0;j<85;j++){
  const r=rand(j)*1.6-.82,X=cos(r)*120,Y=sin(r)*90
  path([X,Y,X+6+rand(j+34)*8,Y-6],K,2.1)
 }
 for(let j=0;j<30;j++)path([30+j*2,-45-j%4,45+j*2,-59-rand(j+35)*7],'#444',.7)
 c.translate(51,-19);c.rotate(-.16)
 dot(0,0,32,W,26*E+1)
 c.save();c.beginPath();c.ellipse(0,0,32,26*E+1,0,0,tau);c.clip()
 dot(eyeX*14*a,eyeY*9,19,B,25)
 dot(eyeX*14*a,eyeY*9,9,K,23);dot(eyeX*14*a-4,eyeY*9-9,4,W)
 c.restore();c.restore()
 for(let j=0;j<3;j++){
  const pts=[a*62,21+j*5,a*121,16+j*10,a*162,9+j*14]
  path(pts,K,3);path(pts,W,1.3)
 }
 }
 path([-8,12,8,12,0,19],W);path([-17,23,-9,27,0,20,9,27,17,23],W,1.6)
 for(let j=0;j<5;j++)path([-24+j*12,-90,-22+j*11,-66+rand(j)*15,-15+j*11,-89],'#535353')
 c.restore()
}
function draw(){
 c.drawImage(roof,0,0)
 const k=Math.min(w*(m?.00318:.00183),h*.00254),X=w*(m?.53:.687),Y=h*(m?.56:.465)
 const y=Y+(wake?11:0)*k+sin(t*1.9)*k*1.6
 dot(X,y+k*98,97*k,K,59*k)
 fill(X-75*k,y,150*k,Math.max(1,h*.759-y),K)
 for(const a of [-1,1])path([X+a*83*k,y+k*25,X+a*111*k,h*.75,X+a*39*k,h*.75],K)
 head(X,y,k)
 const road=h*.745
 city(road+.06*h,m?.5:.84,K,true,53)
 for(let i=0;i<2;i++)fill(0,road+4*i,w,2,B)
 for(let i=0;i<8;i++){
 const x=i*w/7
 fill(x,road-46,2,47,K)
 let a=[]
 for(let j=0;j<=16;j++)a.push(x+w/7*j/16,road-46+sin(Math.PI*j/16)*7)
 path(a,K,1.2)
 }
 trip=(trip+dt*(wake?.028:.069))%1
 const a=(w+220)*trip-220;train=a
 for(let j=0;j<3;j++){
 const x=a+65*j
 fill(x,road-23,63,22,W);fill(x,road-22,63,4,B)
 fill(x+3,road-25,56,2,K)
 for(let u=0;u<7;u++){fill(x+3+u*8,road-16,6,9,K);if(u%3===0)fill(x+4+u*8,road-13,2,5,W)}
 fill(x,road-5,63,3,B)
 path([x+20,road-25,x+13,road-34,x+25,road-40,x+37,road-34,x+30,road-25],K,1.5)
 }
 for(const sign of [-1,1]){
  const x=X+sign*84*k,yy=road+5+Math.sin(t*1.7+sign)*3
  dot(x,yy,31*k,K,24*k)
  for(let i=-1;i<2;i++){dot(x+i*15*k,yy+7*k,11*k,W,15*k);dot(x+i*15*k,yy+5*k,10*k,K,15*k)}
 }
 fill(0,road+h*.063,w,h,K)
 for(let i=0;i<94;i++){
  const x=rand(i)*w,y=road+h*(.07+.13*rand(i+9))
  str('= : .  =',x,y,7,i%5?'#999':B)
 }
 if(hover){
 const a=[]
 for(let j=0;j<24;j++)a.push(p*w+sin(j*.25+t)*4,q*h-j*4)
 path(a,B,1.7);dot(p*w,q*h,9,B)
 for(let j=-1;j<2;j++)path([p*w-6,q*h+j*4+2,p*w+6,q*h+j*4-2],W,1)
 }
}
btn.textContent='☾　哄它睡觉'
start(e=>{if(e.target===screen&&u*w>=train&&u*w<=train+195&&v*h<h*.745&&v*h>h*.745-29){el.querySelector('.links a').click();return}wake=!wake;btn.textContent=wake?'✳　叫醒它':'☾　哄它睡觉'})})()