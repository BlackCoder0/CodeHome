function passage(canvas){
 const c=canvas.getContext('2d'),ui=document.querySelector('.race-ui')
 const W=canvas.width,H=canvas.height,S=Math.min(W,H),px=W/innerWidth
 const clamp=x=>Math.max(0,Math.min(1,x))
 function ease(a,b,t){const f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
 function rnd(i){const v=Math.sin(i*71.1+9)*47382;return v-Math.floor(v)}
 function layer(w=W,h=H){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  return el.getContext('2d')
 }
 const still=layer()
 still.drawImage(canvas,0,0)
 function disk(x,y,r,fill){
  c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
 }
 function midnight(t){
  const stage=parent.document.getElementById('landing')
  const moon=stage.moon
  const x=(moon?.cx??innerWidth*.784)*px
  const y=(parent.document.querySelector('.masthead').offsetHeight+(moon?.cy??innerHeight*.32))*px
  const radius=(moon?.r??S*.23)*px
  const gold='#ffca21'
  const drop=ease(0,.32,t),on=ease(.29,.34,t),open=ease(.37,.93,t)
  const cy=y*drop-(1-drop)*S*.13+Math.sin(ease(.32,.52,t)*Math.PI)*S*.036
  const a=-.82*Math.sin(Math.PI*ease(.29,.85,t)),d=S*.055
  c.drawImage(still.canvas,0,0)
  c.fillStyle='rgba(0,0,0,'+(.96*ease(0,.32,t))+')';c.fillRect(0,0,W,H)
  c.translate(x,cy)
  c.rotate(-a)
  if(on){
   const edge=.06+.34*on+open*2.8
   const fan=(angle,color)=>{
    c.fillStyle=color;c.beginPath();c.moveTo(0,0)
    c.arc(0,0,Math.hypot(W,H)*1.1,Math.PI/2-angle,Math.PI/2+angle);c.fill()
   }
   fan(edge+.016,gold)
   c.globalCompositeOperation='destination-out'
   fan(edge,'black')
   c.globalCompositeOperation='source-over'
   // Only mask the moon inside the opened fan, never the departing poster.
   c.save()
   c.clip()
   c.rotate(a)
   c.globalAlpha=1-ease(.72,.91,t)
   if(moon?.backdrop){
    c.beginPath()
    c.arc(0,y-cy,radius+px,0,2*Math.PI)
    c.clip()
    c.drawImage(moon.backdrop,-x,y-cy-moon.cy*px,W,stage.clientHeight*px)
   }
   c.restore()
   c.globalAlpha=on*(1-ease(.5,.87,t))
   for(let i=1;i<=90;i++){
    const b=(rnd(i)-.5)*edge*2,r=S*((rnd(i+9)+t*.3)%1)
    c.fillStyle=gold;c.fillRect(Math.sin(b)*r,Math.cos(b)*r,2*px,4*px)
   }
  }
  // Hold the moon behind the shade as the original fan sweeps past.
  const bloom=ease(.46,.91,t)
  const shade=d*.93
  const r=shade+(radius-shade)*bloom
  c.globalAlpha=1
  c.save()
  c.rotate(a)
  c.globalAlpha=1-ease(.76,.93,t)
  c.fillStyle='white'
  c.fillRect(-px,-H,2*px,H)
  c.restore()
  c.beginPath()
  for(let j=0;j<=128;j++){
   const theta=j*Math.PI/64,s=Math.sin(theta),k=Math.cos(theta)
   const v=Math.max(-.55,Math.min(.5,s*1.6))
   const u=k*(.72+v*.54)/Math.max(.5,Math.abs(k))
   c.lineTo(r*(u*(1-bloom)+k*bloom),r*(v*(1-bloom)+s*bloom))
  }
  c.closePath()
  c.fillStyle=on?'#fff6dc':'white';c.fill()
  c.save()
  c.clip()
  c.globalCompositeOperation='destination-out'
  c.globalAlpha=ease(.5,.87,t)
  c.fillRect(-radius*2,-radius*2,4*radius,4*radius)
  c.restore()
  c.globalAlpha=1-ease(.46,.72,t)
  disk(0,d*.51,d*.17,on?gold:'#fff')
 }
 function paintAt(t){
  ui.style.opacity=1-ease(0,.14,t)
  c.clearRect(0,0,canvas.width,canvas.height)
  if(t>=1)return
  c.save();c.scale(canvas.width/W,canvas.height/H)
  midnight(t);c.restore()
 }
 function settle(from,to,complete){
  const duration=1670*Math.abs(to-from)
  let start
  function step(now){
   start??=now
   const p=duration?clamp((now-start)/duration):1
   paintAt(from+(to-from)*p)
   if(p<1)requestAnimationFrame(step)
   else{ui.style.removeProperty('opacity');complete()}
  }
  requestAnimationFrame(step)
 }
 return {paintAt,settle}
}




