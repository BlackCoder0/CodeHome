(()=>{
 const host=document.querySelector('#landing')
 host.className='quay'
 host.innerHTML=`
 <canvas aria-label="月下港口，点击放出一艘快艇"></canvas>
 <div class="log">07 / TIDAL DRIVE</div><time class="time"></time>
 <div class="sign"><h2 aria-label="CodeRains">CODE<br><span>RAINS</span><i>.</i></h2>
 <p>你好，我是晓雨。</p><a href="https://github.com/BlackCoder0">GitHub ↗</a></div>
 <label class="mode">月光<input type="range" min="0" max="100" value="31" aria-label="月光与字符之间切换">字符</label>
 <div class="dock"><button type="button">▷　放船</button><span class="tip">轻点海面放船　 / 　拖动滑杆改变月光</span><a href="#projects">电脑桌面 <span>↓</span></a></div>`
 const find=s=>host.querySelector(s)
 const frame=document.querySelector('#redesign-frame')
 function room(){
  const doc=frame.contentDocument
  if(!doc?.querySelector('.room-backwall')||doc.documentElement.dataset.route)return
  doc.documentElement.dataset.route='blue'
  const link=doc.createElement('link')
  link.rel='stylesheet';link.href='../landing-lab/studio-room.css';doc.head.append(link)
 }
 frame.addEventListener('load',room);room()
 const portrait=new Image(),surface=find('canvas'),g=surface.getContext('2d')
 const layer=()=>document.createElement('canvas').getContext('2d')
 const sky=layer(),figure=layer(),dots=layer(),port=layer(),mirror=layer()
 const night='#06091a',blue='#244bff',white='#eaf3ff',gold='#ffd958'
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let w,h,H,d,m,x,y,r,t=0,mode=.31,visible=true,last=0,seed,boats=[],hover=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(c,x,y,W,L,F){c.fillStyle=F;c.fillRect(x,y,W,L)}
 function line(c,x,y,X,Y,F,a=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=F;c.lineWidth=a;c.stroke()}
 function disk(c,x,y,R,F){c.fillStyle=F;c.beginPath();c.arc(x,y,R,0,Math.PI*2);c.fill()}
 function text(c,x,y,s,F){c.fillStyle=F;c.fillText(s,x,y)}
 function build(){
  w=host.clientWidth;h=host.clientHeight
  if(!w||!h)return
  d=Math.min(devicePixelRatio,1.65,2160/Math.max(w,h))
  m=innerWidth<=innerHeight;H=Math.round(h*.731);seed=421
  for(const c of [g,sky,figure,dots,port,mirror]){
   c.canvas.width=Math.round(w*d);c.canvas.height=Math.round(h*d)
   c.setTransform(d,0,0,d,0,0)
  }
  x=w*(m?.71:.727);y=h*(m?.43:.34);r=Math.min(w*(m?.38:.203),h*.305)
  const dusk=sky.createLinearGradient(0,0,0,H)
  dusk.addColorStop(0,night);dusk.addColorStop(.59,'#091445');dusk.addColorStop(1,'#2a51ff')
  rect(sky,0,0,w,h,dusk)
  sky.font='10px Consolas, monospace'
  for(let i=0;i<w*h/1100;i++)text(sky,rand()*w,rand()*H,rand()<.8?'.':'+',rand()<.94?'#759aff68':'#fff')
  for(let i=0;i<78;i++){
   const X=rand()*w,Y=rand()*H
   line(sky,X,Y,X+w*.12*rand(),Y-h*.056*rand(),'#496aff42')
  }
  for(const [off,b] of [[.5,.018],[.55,.17]]){
   const X=w*off
   line(sky,X,H,X+w*.199,-10,blue,w*b)
  }
  disk(sky,x,y,r,white)
  for(let i=0;i<180;i++){
   const X=(rand()-.5)*r*1.95,Y=(rand()-.5)*r*1.95
   if(Math.hypot(X,Y)<r)text(sky,x+X,y+Y,'+', '#97b5ff99')
  }
  sky.save();sky.translate(x,y);sky.rotate(-.27)
  sky.beginPath();sky.ellipse(0,0,r*1.55,r*.57,0,0,Math.PI*2);sky.strokeStyle='#a5bdff';sky.lineWidth=1.3;sky.stroke()
  sky.restore()
  if(portrait.naturalWidth)makePortrait()
  skyline()
  draw()
 }
 function makePortrait(){
  const fh=Math.min(h*(m?.48:.73),w*(m?.9:.55)),fw=fh*portrait.width/portrait.height
  const X=x-fw*.516,Y=H-fh
  figure.drawImage(portrait,X,Y,fw,fh)
  const sample=figure.getImageData(0,0,figure.canvas.width,figure.canvas.height),data=sample.data
  const colors=[[4,7,23],[9,17,60],[15,43,177],[39,83,255],[125,165,255],[221,235,255],[255,255,255]]
  for(let i=0;i<data.length;i+=4){
   if(!data[i+3])continue
   const lum=(data[i]*.3+data[i+1]*.6+data[i+2]*.1)
   const rgb=colors[lum<31?0:lum<72?1:lum<122?2:lum<163?3:lum<198?4:lum<225?5:6]
   data[i]=rgb[0];data[i+1]=rgb[1];data[i+2]=rgb[2]
  }
  figure.putImageData(sample,0,0)
  const step=Math.max(6,Math.round(fh/63)),col=step*.61
  dots.font='bold '+step+'px Consolas, monospace'
  for(let v=Math.max(0,Y);v<H;v+=step)for(let u=Math.max(0,X);u<w;u+=col){
   const k=(Math.floor(v*d)*sample.width+Math.floor(u*d))*4
   if(data[k+3]<64)continue
   rect(dots,u,v,col+.4,step+.4,night)
   const n=Math.floor(data[k+1]/256*8)
   text(dots,u,v+step*.84,'-.=x+*#@'[n],n<3?'#1a49ad':n<6?'#548aff':white)
  }
 }
 function skyline(){
  const u=Math.max(4,Math.min(w/165,h/91)),N=Math.ceil(w/u)
  port.font='bold '+Math.ceil(u*1.75)+'px Consolas, monospace'
  for(let n=0;n<3;n++)for(let i=0;i<N;){
   const bw=2+Math.floor(rand()*6),height=Math.floor((m?4:5)+rand()*(n===0?12:6)*(1+.4*Math.cos(i/N*Math.PI*2)))
   const X=i*u,Y=H-height*u
   rect(port,X,Y,bw*u,height*u,[ '#142b88','#091753',night][n])
   if(rand()>.77){line(port,X+u,Y,X+u,Y-3*u,night,1.5);rect(port,X+u,Y-3*u,2,2,gold)}
   for(let j=0;j<bw;j++)for(let z=0;z<height;z+=2)if(rand()>.57)text(port,X+j*u,H-z*u,'+::|=-'[Math.floor(rand()*6)],rand()>.86?gold:rand()>.61?white:'#416aff')
   i+=bw
  }
  const bx=w*(m?.28:.32),span=w*(m?.37:.25),base=H-h*.043
  for(const p of [bx-span*.5,bx+span*.5]){
   rect(port,p-u,base-h*.108,u*1.15,h*.151,night)
   rect(port,p-u*.79,base-h*.114,3,3,gold)
  }
  for(let i=-1;i<=1;i++){
   let start=bx+(i-.5)*span
   for(let j=0;j<20;j++){
    const f=j/20,X=start+span*f,Y=base-h*(.108-.078*Math.sin(f*Math.PI))
    if(j%2===0)line(port,X,Y,X,base,night,1.5)
    line(port,X,Y,X+span/20,base-h*(.108-.078*Math.sin((f+.05)*Math.PI)),white,1.2)
   }
  }
  rect(port,0,base,w,5,night)
  for(let j=0;j<w;j+=u*2)rect(port,j,base,2,1.5,gold)
  rect(port,0,H-4,w,4,night)
 }

 function lay(c,dx=0){g.drawImage(c.canvas,dx,0,w,h)}
 function draw(){
  if(!w||!h)return
  lay(sky)
  const offset=reduced.matches?0:Math.sin(t)*3+hover*11
  const edge=H-mode*Math.min(h*(m?.48:.73),w*(m?.9:.55))
  g.save();g.beginPath();g.rect(0,0,w,edge);g.clip();lay(figure,offset);g.restore()
  g.save();g.beginPath();g.rect(0,edge,w,h);g.clip();lay(dots,offset);g.restore()
  if(mode>.015&&mode<.98){
   for(let j=0;j<7;j++){
    const u=x+Math.sin(j*3+t)*r*.9,v=edge+j*2-6
    rect(g,u,v,(j+1)*w*.024,1.5,j%2?white:blue)
   }
  }
  lay(port)
  mirror.drawImage(surface,0,0,w,h)
  rect(g,0,H,w,h-H,night)
  for(let i=0;i<h-H;i+=3){
   const q=i/(h-H)
   g.globalAlpha=.95-q*.87
   const D=Math.sin(i*81+t*3)*w*(.003+q*.029)+3*Math.cos(i*.13+t)
   g.drawImage(mirror.canvas,0,(H-4-i*1.17)*d,w*d,3*d,D,H+i,w,3)
  }
  g.globalAlpha=1
  seed=3264
  for(let j=0;j<300;j++){
   const Y=rand()**2*(h-H)*.85
   const X=x+(rand()-.5)*r*.98+Math.sin(t+j)*8
   rect(g,X,H+Y,rand()*w*.019,1,j%8===0?'#ffe556':'#7aafffc0')
  }
  function wake(B){
   const k=Math.min(1,(t-B.birth)/3)
   const Y=H+(h-H)*B.depth,X=(w*1.4*k-w*.18)
   g.save();if(B.rev){g.translate(w,0);g.scale(-1,1)}
   for(let j=0;j<2;j++){
    g.beginPath();g.moveTo(X,Y)
    g.quadraticCurveTo(X-w*.26,Y+h*.03,X-w*.7,Y+h*(.07+j*.044))
    g.strokeStyle=j?'#3067ff':'#d7f0ff';g.lineWidth=j?4:2;g.stroke()
   }
   for(let j=0;j<65;j++)rect(g,X-rand()*59,Y+rand()*6,rand()*5,1.5,white)
   g.fillStyle=white;g.beginPath();g.moveTo(X-38,Y);g.lineTo(X-43,Y-6);g.lineTo(X+6,Y-7);g.lineTo(X-3,Y);g.fill()
   rect(g,X-27,Y-13,13,6,blue);rect(g,X-21,Y-16,3,3,gold)
   g.restore()
  }
  boats=boats.filter(B=>t-B.birth<3)
  boats.forEach(wake)
  if(!boats.length&&!reduced.matches&&t%10<3)wake({birth:t-t%10,depth:.3})
 }
 function send(e){
  const u=e?.offsetX??w*.68,v=e?.offsetY??H
  boats.push({birth:t,depth:Math.max(.15,Math.min(.6,(v-H)/(h-H))),rev:u<w/2})
  if(boats.length>5)boats.shift()
 }
 surface.onclick=send
 surface.onpointermove=e=>hover=e.offsetX/w-.5
 find('button').onclick=()=>send()
 find('input').oninput=e=>{mode=e.target.value/100;draw()}
 function animate(now){
  if(visible&&!document.hidden&&now-last>35){
   t+=Math.min(.07,(now-last)/1000);last=now
   if(!reduced.matches||boats.length)draw()
   find('time').textContent=new Date().toTimeString().slice(0,8)+'  LOCAL'
  }
  requestAnimationFrame(animate)
 }
 addEventListener('message',e=>{
  if(e.origin===location.origin&&e.data?.type==='coderains-opening'&&e.data.action==='entered'){
   host.classList.add('entered')
   if(!reduced.matches)send()
  }
 })
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(host)
 new ResizeObserver(build).observe(host)
 portrait.onload=build;portrait.src='../landing-lab/driver.webp'
 requestAnimationFrame(animate)
})()