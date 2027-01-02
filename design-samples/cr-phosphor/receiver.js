(()=>{
 const $=s=>document.querySelector(s),tube=$('#tube'),glass=$('#glass'),read=$('#guide')
 const harbor=makeHarbor(tube),driver=new Image()
 const sheet=()=>document.createElement('canvas').getContext('2d')
 const race=sheet(),port=sheet(),buffer=sheet(),out=glass.getContext('2d',{alpha:false})
 const cold=matchMedia('(prefers-reduced-motion: reduce)').matches
 let w,h,r,m,t=0,last=0,visible=true,paused=cold,wind=0
 let channel=0,hit=null
 const rand=i=>Math.abs(Math.sin(i*17.139+1)*8777)%1
 const ink='#050616',blue='#163cff',paper='#f7faff'
 const drawText=(a,str,x,y,size,color,weight='bold',font='Consolas,monospace')=>{
  a.fillStyle=color;a.font=weight+' '+size+'px '+font;a.fillText(str,x,y)
 }
 function tuner(a,n){
  let fs=Math.max(11,Math.min(w*.015,h*.026)),x=w*.06,y=h*.091
  a.save();a.shadowColor='#020318';a.shadowBlur=4
  drawText(a,'●  CH 0'+(n?8:7)+'   /   '+(n?'MIDNIGHT':'OVERTAKE'),x,y,fs,paper)
  a.save();a.textAlign='right'
  drawText(a,n?'[  MONO  ]':'[  STEREO  ]',w*.94,y,fs,paper)
  a.restore();a.restore()
 }
 function paintBlue(){
  const a=race
  a.fillStyle=blue;a.fillRect(0,0,w,h)
  a.save();a.transform(1,0,-.35,1,0,0)
  const d=m?h*.55:h*1.1
  const x=m?w*.35:w*.56
  a.fillStyle='#1530cc';a.fillRect(x,0,w*.35,h)
  a.fillStyle=paper;a.fillRect(x+w*.097,0,w*.009,h);a.fillRect(x+w*.116,0,w*.032,h)
  drawText(a,'07',w*(m?.27:.54),h*.91,d,'#ffffff2b','900','Arial')
  a.restore()
  const imh=m?Math.min(w*1.16,h*.64):h*1.085,imw=imh*16/9
  if(driver.naturalWidth){
    const dx=Math.round(w*(m?.45:.715)-imw*.515)
    a.drawImage(driver,dx,h-imh,imw,imh)
  }
  const size=m?Math.min(w*.27,h*.17):Math.min(w*.152,h*.275)
  a.save()
  a.translate(w*(m?.088:.078),h*(m?.162:.235));a.transform(.93,0,-.15,1,0,0)
  a.letterSpacing=(-size*.071)+'px';a.lineWidth=size*.046
  ;['CODE','RAINS'].forEach((line,i)=>{
   a.font='900 '+size+'px Arial';const y=size*(.72+.79*i)
   a.strokeStyle=blue;a.lineWidth=size*.09;a.strokeText(line,0,y)
   a.strokeStyle=paper;a.lineWidth=size*.027;a.strokeText(line,0,y)
   a.fillStyle=paper;a.fillText(line,0,y)
  })
  a.restore()
  let fs=Math.max(12,Math.min(h*.034,w*.021))
  const y=m?h*.895:h*.795
  const px=w*(m?.078:.058)
  a.fillStyle=ink;a.fillRect(px,y,fs*9.3,fs*1.84)
  drawText(a,'你好，我是晓雨。',px+.6*fs,y+fs*1.29,fs,paper,'700','"Microsoft YaHei"')
  tuner(a,0)
 }
 function paintPort(){
  const a=port
  a.drawImage(harbor.paint(t,wind),0,0,w,h)
  const fs=Math.min(w*(m?.0129:.0085),h*.023)
  harbor.title.split('\n').forEach((line,i)=>drawText(a,line,w*.065,h*(m?.188:.219)+fs*i*1.06,fs,paper))
  drawText(a,'你好，我是晓雨。',w*.065,h*(m?.188:.219)+fs*7.4+16,Math.max(14,fs*1.6),paper,'600','"Microsoft YaHei"')
  tuner(a,1)
 }
 function resize(){
  w=tube.clientWidth;h=tube.clientHeight
  if(!w||!h)return
  r=Math.min(1.75,devicePixelRatio,1850/w,1600/h)
  m=w<h*.95
  for(const a of [race,port,buffer,out]){
   a.canvas.width=w*r;a.canvas.height=h*r;a.setTransform(r,0,0,r,0,0)
  }
  harbor.size(r);paintBlue();paintPort();render(performance.now())
 }
 function show(n){
  channel=n
  document.documentElement.dataset.study=n?'ink':'blue'
  $('#channel strong').textContent=n?'CH 08':'CH 07'
  const room=$('#redesign-frame').contentDocument
  if(room?.documentElement)room.documentElement.dataset.route=n?'ink':'blue'
 }
 function tune(){
  const room=$('#redesign-frame').contentDocument
  if(!room?.head||room.querySelector('#local-rail'))return
  const l=room.createElement('link')
  l.id='local-rail';l.rel='stylesheet';l.href=new URL('../landing-lab/studio-room.css',location.href)
  room.head.append(l);show(channel)
 }
 $('#redesign-frame').addEventListener('load',tune)
 tune()
 const idle='点一下屏幕 · 触发串台'
 function broken(x,y,instant=false){
  if(hit)return
  hit={x,y,start:performance.now()/1000-(instant?.85:0),from:channel}
  $('#channel').classList.add('fault');read.textContent='信号中断 · 重新搜台'
  if(cold){show(1-channel);finish();render(performance.now())}
 }
 function finish(){
  hit=null;$('#channel').classList.remove('fault');read.textContent=idle
 }
 function leak(a,x,y,k){
  const R=Math.min(w,h)*(.05+.079*k)
  a.save();a.translate(x,y)
  const colors=['#fd1961','#08ffff','#bc4cff','#39fc77','#0e0e12']
  for(let j=0;j<42;j++){
   const offset=(rand(j+61)-.5)*R*2
   a.fillStyle=colors[j%5]
   a.globalAlpha=.98-rand(j)*.42
   a.fillRect(Math.round(offset),0,j%7?1:4,Math.sign(rand(j+17)-.5)*h*(rand(j+26)+.3)*k)
   if(j%3===0)a.fillRect(-x,offset*.73,w*rand(j+8),1+rand(j)*4)
  }
  a.globalAlpha=1
  a.beginPath()
  for(let j=0;j<90;j++){
   const rad=R*(.08+.36*rand(j)),d=R*rand(j+9)*.92,X=Math.cos(j*6.11)*d,Y=Math.sin(j*6.11)*d*.81
   a.moveTo(X+rad,Y);a.arc(X,Y,rad,0,Math.PI*2)
  }
  a.lineWidth=3;a.strokeStyle='#54ffd1';a.stroke()
  a.fillStyle='#01010a';a.fill()
  for(let j=0;j<75;j++){
    const z=(rand(j+13)-.5)*R*2,p=(rand(j+77)-.5)*R*1.85
    a.fillStyle=j%9?'#020108':colors[j%4]
    a.fillRect(z,p,rand(j+33)*R*.31,1+rand(j+2)*R*.21)
  }
  for(let j=0;j<27;j++){
   a.fillStyle=colors[j%5];a.fillRect((rand(j+44)-.5)*R*2.5,(rand(j+35)-.5)*R*2.3,rand(j+90)*R*.45,1+j%3)
  }
  a.restore()
 }
 function blit(a,src,x,y,W,H,X=x,Y=y){
  a.drawImage(src.canvas,x*r,y*r,W*r,H*r,X,Y,W,H)
 }
 function render(ms){
  if(!w||!h)return
  const age=hit?ms/1000-hit.start:0
  if(hit&&age>1.07&&channel===hit.from)show(1-channel)
  if(hit&&age>1.86)finish()
  if(channel||hit)paintPort()
  const a=buffer,src=channel?port:race,other=channel?race:port
  blit(a,src,0,0,w,h)
  if(!paused){
   const z=((t*.33)%1)*h
   a.fillStyle='#eff8ff10';a.fillRect(0,z,w,h*.056)
   blit(a,src,0,z,w,3,4)
   for(let i=0;i<10;i++){
    const step=Math.floor(t*4.6)+i*50
    if(rand(step)<.35)continue
    const x=rand(step+11)*w,y=rand(step+5)*h
    blit(a,src,x,y,w*.16,2+rand(i)*4,x+rand(i+4)*26)
   }
  }
  if(hit){
   const {x,y}=hit
   const k=Math.min(1,age*2+.28)
   const pulse=Math.max(0,1-Math.abs(age-1.07)/.69)
   const seed=Math.floor(12*age)
   for(let j=0;j<60*pulse;j++){
    const u=rand(j+seed*71),v=rand(j+seed*29+7)
    const X=j%6?u*w:0,Y=v*h,W=j%6?w*(.05+rand(j+8)*.49):w,H=j%5?h*(.007+rand(j+1)*.087):2
    const shift=w*.28*(rand(j+7)-.5)*pulse
    blit(a,j%3?other:src,X,Y,W,H,X+shift)
    if(j%4===0){
     a.fillStyle=['#143fff','#02040a','#ff2161','#6affef'][j/4%4];a.fillRect(X,Y,W*.82,j%12===0?H:2)
    }
   }
   if(age<1.18)leak(a,x,y,k)
  }
  // Narrow horizontal strips bow the sides of the phosphor tube.
  out.fillStyle='#03040b';out.fillRect(0,0,w,h)
  const strength=channel?.047:.024
  const rows=Math.min(180,Math.ceil(h*.7))
  for(let i=0;i<rows;i++){
   const f=i/rows,y=h*f,z=f*2-1,q=w*strength*z*z
   const sy=y+h*strength*z*(1-z*z)*.43
   const step=h/rows
   out.drawImage(a.canvas,0,sy*r,w*r,(step*(1+strength*(1-3*z*z)*.86)+.8)*r,q,y,w-q*2,step+.75)
  }
 }
 function frame(ms){
  if(visible&&!document.hidden&&ms-last>(hit?33:channel?64:51)){
   if(!paused)t+=Math.min(.08,(ms-last)/1000)
   if(hit||(!paused))render(ms)
   last=ms
  }
  requestAnimationFrame(frame)
 }
 driver.onload=resize;driver.src='../landing-lab/driver.webp'
 $('#channel').onclick=()=>broken(w*.5,h*.55,true)
 function label(){
  $('#hold').setAttribute('aria-pressed',String(paused))
  $('#hold').textContent=paused?'▶':'Ⅱ'
  $('#hold').setAttribute('aria-label',paused?'继续动态':'暂停动态')
 }
 $('#hold').onclick=()=>{paused=!paused;label()}
 glass.onpointermove=e=>{wind=e.offsetX/w-.5}
 glass.onclick=e=>broken(e.offsetX,e.offsetY)
 new ResizeObserver(resize).observe(tube)
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(tube)
 read.textContent=idle
 label();resize();requestAnimationFrame(frame)
})()
