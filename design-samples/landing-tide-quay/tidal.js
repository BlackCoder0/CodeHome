// A single reversible timeline for pointer scrubbing, playback and return.
function tidalLight(pic) {
 const W=pic.width,H=pic.height,blue='#204aff',paper='#f7fbff',ink='#070707'
 const {min,max,round,floor,sin,cos,PI}=Math
 const ease=(a,b,t)=>{const k=min(1,max(0,(t-a)/(b-a)));return k*k*(3-2*k)}
 const rand=n=>Math.abs(sin(n*571.31+21.74)*47983)%1
 const layer=(w=W,h=H)=>{
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  return el.getContext('2d')
 }
 const sky=layer(),city=layer(),letters=layer()
 const stage=parent.document.querySelector('#landing')
 const panel=stage.getBoundingClientRect(),top=parent.document.querySelector('.masthead').offsetHeight*H/innerHeight
 const scale=W/panel.width
 const {cx:mx,cy:my,R,dx:col,dy:row,shore,roofline}=stage.harborLayout
 const cx=mx*scale,cy=top+my*scale,radius=R*scale,horizon=top+shore*row*scale
 const dx=max(4,round(min(W/148,H/99))),dy=2*dx
 const cols=Math.ceil(W/dx),rows=Math.ceil(H/dy)
 const font='bold '+(dx*1.7)+'px Consolas,monospace'
 const sample=layer(cols,rows)
 sample.drawImage(pic,0,0,cols,rows)
 const pixels=sample.getImageData(0,0,cols,rows).data
 sky.fillStyle=ink;sky.fillRect(0,0,W,H)
 sky.font=letters.font=city.font=font
 for(let j=0;j<rows;j++){
  for(let i=0;i<cols;i++){
   const n=j*cols+i,v=pixels[n*4],x=i*dx,y=j*dy
   if(rand(n)<.035){
    sky.fillStyle=rand(n+5)>.8?paper:'#636675'
    sky.fillText(rand(n+13)<.11?'+':'.',x,y)
   }
   const intensity=255-v
   if(intensity<24)continue
   letters.fillStyle=intensity>165?paper:intensity>90?'#91baff':'#345bea'
   letters.fillText(' .:-+xo=8#%@'[floor(intensity*11/255)],x,y+dy*.85)
  }
 }
 // Use the actual skyline and reflection, including current lighting.
 const live=stage.querySelector('canvas')
 city.save()
 city.beginPath()
 roofline.forEach((v,i)=>{
  const x=i*col*scale,y=top+v*row*scale
  city.rect(floor(x),floor(y),Math.ceil(col*scale)+1,H-y+1)
 })
 city.clip()
 city.drawImage(live,0,top,W,panel.height*scale)
 city.restore()
 function twin(c,t,center,tilt,gap,width,color){
  c.save();c.transform(1,0,tilt,1,center-tilt*cy,0)
  c.fillStyle=color
  c.fillRect(-gap-width,0,width,H)
  c.fillRect(gap,0,width*.46,H)
  c.restore()
 }
 function lamp(c,t,spine,tilt){
  const fall=ease(.14,.55,t),light=ease(.48,.745,t),release=ease(.65,.8,t)
  const y=cy*(fall*fall)+sin((t-.55)*35)*max(0,1-ease(.55,.72,t))*fall*H*.026
  const x=spine+tilt*(y-cy)
  const u=max(3,radius/29)
  const r=radius*(.04+.96*light)
  c.save()
  c.globalAlpha*=(1-release)*ease(.27,.37,t)
  c.fillStyle=paper
  c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
  if(light>.02){
   c.save();c.clip()
   for(let j=0;j<430;j++){
    const a=rand(j)*2*PI,d=Math.sqrt(rand(j+90))*r
    c.fillStyle=j%4?'#c6c8d2':'#909bbf'
    c.fillRect(round(x+d*cos(a)),round(y+d*sin(a)),1+j%3,2)
   }
   c.restore()
  }
  c.fillStyle=light>.36?ink:blue
  c.save();c.transform(1,0,tilt,1,-tilt*y,0)
  c.fillRect(x-u*.48,0,max(2,u*.48),y)
  c.fillRect(x+u*.45,0,max(1,u*.23),y);c.restore()
  const q=1-ease(.64,.76,t)
  c.translate(x,y);c.scale(q,q)
  c.font='bold '+u*2.5+'px Consolas,monospace';c.textAlign='center'
  ;['[=]','/###\\','/##@##\\','/##@@@##\\','===========','(@)'].forEach((s,i)=>{
   c.fillStyle=i===5?blue:light>.34?ink:paper
   c.fillText(s,0,(i-4)*u*2.2)
  })
  c.restore()
 }
 return function paint(c,t){
  if(t<=0){c.drawImage(pic,0,0);return}
  const cut=ease(0,.34,t),join=ease(.19,.53,t)
  const spine=W*(.22+.38*cut)*(1-join)+cx*join
  const tilt=-.37*(1-join),gap=(.014+.14*sin(PI*cut))*W*(1-join)
  const beat=floor(t*9),power=sin(PI*min(1,t/.36))
  const reveal=ease(.63,.94,t)
  c.save()
  c.globalAlpha*=1-reveal
  c.drawImage(sky.canvas,0,0)
  if(t<.61){
   c.save()
   c.globalAlpha*=1-ease(.39,.59,t)
   c.drawImage(letters.canvas,0,0)
   c.restore()
  }
  if(cut<1){
   // Each exposure moves a different set of pixel rows across the diagonal.
   const step=max(4,round(H/63))
   for(let y=0;y<H;y+=step){
    const k=rand(y+beat*71),start=round((W+H*.37)*cut-H*.37+(.37*(H-y))+power*W*.13*(k-.5))
    const shift=round((k-.46)*power*W*(k>.72?.14:.038))
    const x=max(0,start)
    if(x>=W)continue
    c.drawImage(pic,x,y,W-x,step,x+shift,y,W-x,step)
    if(k>.78&&power>.1){
     c.fillStyle=blue
     c.fillRect(x,y,W*power*k*.135,step)
    }
   }
  }
  if(t<.53){
   c.save()
   c.globalAlpha*=ease(0,.055,t)*(1-ease(.39,.53,t))
   twin(c,t,spine,tilt,gap,W*(.019+.034*power),blue)
   twin(c,t,spine,tilt,gap+W*.007,W*.004,paper)
   c.restore()
  }
  // Reveal the actual moon inside the bulb while the rest of the sky fades.
  if(t>.57){
   const r=radius*ease(.57,.795,t)
   c.save()
   c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.clip()
   c.clearRect(cx-r-1,cy-r-1,r*2+2,r*2+2)
   c.restore()
  }
  if(t>.27)lamp(c,t,spine,tilt)
  c.restore()
  const rise=ease(.17,.46,t),settle=ease(.66,.96,t)
  if(rise>0){
   const y=round(H*.58*(1-rise))
   c.save()
   c.globalAlpha*=1-settle
   c.drawImage(city.canvas,0,y)
   const k=ease(.24,.58,t)*(1-ease(.63,.95,t))
   for(let j=0;j<32;j++){
    const x=cx+sin(j*17+t*7)*dx*j*.47
    c.fillStyle=j%3?blue:ink
    c.fillRect(x-dx*j*k*.24,horizon+y+j*dy*.52,dx*(2+j*.52)*k,max(1,dy*.16))
   }
   c.restore()
  }
 }
}
