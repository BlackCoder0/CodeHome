function nightTrain(still,ctx,W,H,rnd,ease){
 const city=parent.document.querySelector('#landing canvas')
 const scale=H/320,w=W/scale
 const car=document.createElement('canvas')
 car.width=620;car.height=320
 const g=car.getContext('2d')
 const box=(x,y,a,b,color)=>{g.fillStyle=color;g.fillRect(x,y,a,b)}
 const black='#030917',steel='#3c5372',ice='#9ab9d5',blue='#215ada',lamp='#ffe6a3'
 const label=(s,x,y,size,color)=>{
  g.fillStyle=color;g.font='bold '+size+'px Consolas, monospace';g.fillText(s,x,y)
 }
 // Build one carriage in pixel coordinates. Transparent panes look out onto the real skyline.
 box(0,0,620,320,black)
 for(let x=0;x<18;x+=5)box(x,14,2,293,'#233047')
 box(18,0,602,320,'#101f37')
 box(18,3,601,6,steel)
 box(18,14,600,1,ice)
 box(18,17,600,10,'#192e50')
 box(18,49,600,2,steel)
 box(18,55,600,142,'#203753')
 box(18,197,600,3,black)
 box(18,200,600,23,blue)
 box(18,202,600,2,'#578cff')
 box(18,226,600,3,'#4175fc')
 box(18,261,600,1,steel)
 box(18,274,600,46,black)
 box(18,276,600,4,'#293a53')
 for(let x=24;x<616;x+=10)box(x,283,6,1,steel)
 for(let x=38;x<610;x+=180){
  box(x,291,132,22,'#14223a')
  for(let i=0;i<7;i++)box(x+9,294+i*2,74,1,black)
 }
 for(const x of [18,616])box(x,0,3,274,steel)
 function pane(x,width,door=false){
  const y=door?59:51,h=door?126:142
  box(x-3,y+3,width+6,h-6,black);box(x,y,width,h,black)
  box(x+3,y+h,width-6,1,steel)
  g.save()
  g.beginPath();g.roundRect(x+4,y+5,width-8,h-10,6);g.clip()
  g.clearRect(x,y,width,h)
  box(x,y,width,14,'#071323')
  box(x+9,y+8,width-18,3,lamp)
  box(x+12,y+11,width-24,2,'#ffe9a033')
  g.transform(1,0,-.42,1,y*.42,0)
  box(x+width*.48,y,14,h,'#bedfff18')
  box(x+width*.48+17,y,3,h,'#bedfff1e')
  g.restore()
  if(door)return
  box(x+4,y+18,width-8,3,black)
  for(let n=0;n<3;n++){
   const a=x+25+n*49
   box(a,y+19,3,14,black)
   g.strokeStyle=black;g.lineWidth=2
   g.beginPath();g.moveTo(a+1,y+32);g.lineTo(a-5,y+42);g.lineTo(a+8,y+42);g.closePath();g.stroke()
  }
  for(let a=x+6;a<x+width-12;a+=39){
   box(a,y+h-16,34,12,black);box(a+3,y+h-19,28,4,black)
  }
 }
 pane(39,160);pane(438,160)
 for(const x of [226,320]){
  box(x-2,21,96,253,black);box(x,23,91,249,'#243a57')
  box(x,24,1,246,ice);box(x,201,91,22,blue);box(x,226,91,3,'#4175fc')
  pane(x+8,75,true)
  box(x+7,255,76,2,steel)
  for(let j=0;j<3;j++)box(x+7,259+j*2,76,1,black)
 }
 box(43,22,136,24,black)
 label('07  CODERAINS',51,39,15,lamp)
 for(let i=0;i<10;i++)box(46,24+i*2,130,1,'#00000040')
 label('CR',42,253,21,ice);label('07 - 021',79,252,10,ice)
 box(440,26,152,1,ice)
 for(let i=0;i<9;i++)box(440+i*18,24,5,5,i===7?lamp:ice)
 for(let i=0;i<450;i++)box(20+rnd(i)*598|0,rnd(i+522)*270|0,1,1+i%4,'#cedaff26')
 const count=w<260?2:Math.ceil(w/620)+1
 const trim=w<260?204:0,length=count*620-trim
 return t=>{
  const k=ease(.02,.98,t)
  const travel=.72*k+.28*t+.079*Math.sin(2*Math.PI*k)
  const left=w-(length+w)*travel,right=left+length
  ctx.scale(scale,scale);ctx.imageSmoothingEnabled=false
  ctx.save()
  ctx.beginPath();ctx.rect(0,0,right,320);ctx.clip()
  ctx.drawImage(still.canvas,0,0,w,320)
  ctx.fillStyle='rgba(6,19,44,'+(.51*ease(0,.27,t))+')';ctx.fillRect(0,0,w,320)
  ctx.restore()
  ctx.save()
  ctx.beginPath();ctx.rect(left,0,length,320);ctx.clip()
  const zoom=1.1-.1*ease(.24,.91,t)
  const ch=city.clientHeight*320/innerHeight
  ctx.fillStyle=black;ctx.fillRect(0,0,w,320)
  ctx.drawImage(city,w*(1-zoom)*.77,320-ch*zoom-54*(1-ease(.5,.91,t)),w*zoom,ch*zoom)
  ctx.globalAlpha=.5*(1-ease(.22,.54,t))
  ctx.drawImage(still.canvas,-w*.22*travel,0,w,320)
  ctx.globalAlpha=1
  for(let i=0;i<count;i++){
   const x=left-trim+i*620
   if(x<w&&x+620>0)ctx.drawImage(car,Math.floor(x),0,621,320)
  }
  ctx.fillStyle='#ff5345'
  ctx.fillRect(right-9,173,6,10);ctx.fillRect(right-9,185,6,2)
  ctx.restore()
  // Lamps and rain cross the lens faster than the carriage.
  ctx.globalAlpha=ease(.01,.19,t)*(1-ease(.76,1,t))
  for(let i=0;i<135;i++){
   const x=(rnd(i)*w*2-travel*w*2+2*w)%(2*w)
   ctx.fillStyle=i%6?'#bddfff52':'#fff0cdaa'
   ctx.fillRect(x,(rnd(i+541)*320+120*t)%320,2+i%13,1)
  }
  ctx.fillStyle='#ffe8b5'
  if(left>0)ctx.fillRect(left-52,166,63,3)
  ctx.fillStyle='#ff5948'
  if(right<w)ctx.fillRect(right-5,175,38,2)
 }
}