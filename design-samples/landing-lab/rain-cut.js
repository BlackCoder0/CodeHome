function passage(canvas){
 const cut=query.get('cut'),c=canvas.getContext('2d'),ui=document.querySelector('.race-ui')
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
 function city(t){
  const x=W*.56,y=H*.565,fall=ease(0,.29,t),wave=clamp((t-.28)/.72)
  const r=Math.hypot(x,y)*1.19*wave**1.38
  const step=Math.max(2,Math.round(H/320))
  c.imageSmoothingEnabled=false
  // Bend each scanline around the advancing wave.
  for(let j=0;j<H;j+=step){
   const d=Math.abs(j-y),k=(d-r)/S
   const shift=S*.033*Math.sin(k*69)*Math.exp(-Math.abs(k)*8)*ease(0,.08,wave)
   c.drawImage(still.canvas,0,j,W,step,shift-Math.abs(shift),j,W+2*Math.abs(shift),step)
  }
  c.fillStyle='rgba(4,24,56,'+(.72*ease(0,.46,t))+')';c.fillRect(0,0,W,H)
  if(wave>0){
   c.globalCompositeOperation='destination-out'
   c.fillStyle='#000'
   c.beginPath()
   for(let i=0;i<=520;i++){
    const a=i*Math.PI/260,R=r*(1+.018*Math.cos(a*11+wave*12)+.013*Math.sin(a*23))
    c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)
   }
   c.fill();c.globalCompositeOperation='source-over'
   c.globalAlpha=1-ease(.78,1,t)
   for(let i=0;i<7;i++){
    c.strokeStyle=['#fffde3','#a6d5ff','#508ec5','#eaf8ff'][i%4]
    c.lineWidth=(i===0?4:1)*px
    c.beginPath()
    for(let j=0;j<=520;j++){
     const a=j*Math.PI/260,R=r*(1+.018*Math.cos(a*11+wave*12)+.013*Math.sin(a*23))+S*i*.012*Math.sin(a*4+i+wave*6)
     const X=x+Math.cos(a)*R,Y=y+Math.sin(a)*R
     if(i && Math.sin(a*5+i)<.1)c.moveTo(X,Y)
     else c.lineTo(X,Y)
    }
    c.stroke()
   }
   for(let i=1;i<=330;i++){
    const a=i*2.4,R=r+S*(rnd(i)-.4)*.24
    c.fillStyle=i%3?'#def4ff':'#fffbd7'
    c.fillRect(x+Math.cos(a)*R,y+Math.sin(a)*R,px*(2+10*rnd(i+7)),2*px)
   }
  }
  const cy=-S*.06+fall*(y+S*.06),rad=S*.048*(1-ease(.28,.39,t))
  for(let i=1;i<22;i++){
   c.fillStyle='rgba(251,251,221,'+(.6-i*.026)+')'
   c.fillRect(x-rad*.1,cy-rad*i*.46,rad*.2,rad*.38)
  }
  disk(x,cy,rad,'#fffde0')
  if(fall===1&&t<.58){
   c.globalAlpha=1-ease(.32,.58,t)
   c.strokeStyle='#fffce0';c.lineWidth=px*2
   c.beginPath();c.ellipse(x,y,r*.9,r*.21,0,0,Math.PI*2);c.stroke()
  }
 }
 function letters(){
  const dx=Math.max(5*px,W/205,H/190),dy=dx*1.85
  const cols=Math.ceil(W/dx),rows=Math.ceil(H/dy)
  const sample=layer(cols,rows)
  sample.drawImage(canvas,0,0,cols,rows)
  const data=sample.getImageData(0,0,cols,rows).data,chars=' .:;i+*oxX%#@'
  const strips=[]
  for(let i=0;i<cols;i++){
   const ctx=layer(Math.ceil(dx*1.25),Math.ceil(H+dy))
   ctx.font='bold '+dx*1.54+'px Consolas,monospace';ctx.textBaseline='top'
   for(let j=0;j<rows;j++){
    const l=data[(j*cols+i)*4]/255
    ctx.fillStyle=l>.75?'#fffce4':l>.45?'#b4e0ff':l>.2?'#699fcf':'#365781'
    ctx.fillText(chars[Math.round(l*(8+4*rnd(i*rows+j)))],0,j*dy)
   }
   strips.push(ctx.canvas)
  }
  return t=>{
   const morph=ease(0,.25,t)
   c.globalAlpha=1-morph;c.drawImage(still.canvas,0,0)
   for(let i=0;i<cols;i++){
    const delay=.24+.22*rnd(i)+.14*(1+Math.sin(i/cols*7))/2
    const f=clamp((t-delay)/.4),y=H*f*f*1.14,x=i*dx
    c.globalAlpha=morph
    c.fillStyle='#061425';c.fillRect(x,y,Math.ceil(dx)+1,H)
    c.drawImage(strips[i],x,y)
    if(f>0&&f<1){
     c.fillStyle=i%5?'#bee5ff':'#fffada'
     for(let j=0;j<5;j++){
      c.globalAlpha=(1-j*.18)*ease(0,.1,f)
      c.fillRect(x,y-j*dy,dx*.55,dy*.7)
     }
    }
   }
  }
 }
 function drizzle(){
  const dx=Math.max(5*px,W/182,H/185),dy=dx*1.78
  const cols=Math.ceil(W/dx),rows=Math.ceil(H/dy)
  const sample=layer(cols,rows)
  sample.drawImage(still.canvas,0,0,cols,rows)
  const pixels=sample.getImageData(0,0,cols,rows).data
  const chars=' .:;i+*oxX%#@|/'
  const tile=Math.ceil(dy),atlas=layer(tile*chars.length,tile)
  atlas.font='bold '+dx*1.58+'px Consolas,monospace'
  atlas.textBaseline='middle'
  for(let i=0;i<chars.length;i++){
   atlas.fillStyle=i>=13?'#8fbce6':i>9?'#fff8db':i>6?'#b5daf9':i>3?'#729dc5':'#37587d'
   atlas.fillText(chars[i],tile*i,tile*.5)
  }
  const drops=[],portrait=layer()
  const shore=H-.27*(parent.document.querySelector('#landing').clientHeight*px)
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const id=j*cols+i,u=i/cols,v=j/rows
   const light=pixels[id*4]/255
   const glyph=Math.round(light*(8+4*rnd(id)))
   if(!glyph)continue
   const x=i*dx,y=j*dy,z=rnd(id+21)
   portrait.drawImage(atlas.canvas,glyph*tile,0,tile,tile,x,y,tile,tile)
   // Broad gusts cross the image. Keep the face legible until the last gust.
   const gust=.044*Math.sin(9*u+4*v)+.023*Math.sin(19*v-13*u)
   const face=Math.exp(-((u-.51)**2*(W/H)**2+(v-.44)**2)*13)
   const start=.2+.11*v+.08*u+gust+.14*face+.11*rnd(id+7)
   const speed=H*(2.8+z*3.6)
   const surface=shore+H*.17*rnd(id+37)
   drops.push({x,y,z,glyph,start,speed,hit:Math.sqrt(Math.max(0,surface-y)/speed),splash:rnd(id+8)<.021&&y<shore})
  }
  return t=>{
   const morph=ease(0,.2,t)
   c.globalAlpha=1-ease(.31,.75,t)
   c.fillStyle='#07162a';c.fillRect(0,0,W,H)
   c.globalAlpha=1-morph;c.drawImage(still.canvas,0,0)
   if(t<.1){c.globalAlpha=morph;c.drawImage(portrait.canvas,0,0);return}
   const fade=1-ease(.8,1,t)
   for(const d of drops){
    const age=Math.max(0,t-d.start)
    const fall=d.speed*age*age
    const x=d.x-fall*(.055+.065*d.z)+age*dx*3*Math.sin(6*t+d.y/H*8)
    const y=d.y+fall
    if(d.splash&&age>d.hit){
     const f=(age-d.hit)/.12
     if(f<1){
      c.globalAlpha=fade*(1-f)*.66
      c.fillStyle='#acd6f6'
      const cx=d.x-d.speed*d.hit*d.hit*(.055+.065*d.z)+d.hit*dx*3*Math.sin(6*(d.start+d.hit)+d.y/H*8)
      for(const sign of [-1,1])c.fillRect(cx+sign*f*dx*3,d.y+d.speed*d.hit*d.hit,dx,px)
     }
     continue
    }
    if(y>H||x<-tile)continue
    const streak=ease(.012,.115,age)
    c.globalAlpha=morph*fade*(1-streak*(.96-.27*d.z))*(1-ease(.17,.36,age))
    const glyph=age>.025+.057*d.z?(d.z>.76?14:13):d.glyph
    c.drawImage(atlas.canvas,glyph*tile,0,tile,tile,x,y,tile,tile*(1+streak*d.z*.8))
   }
  }
 }
 const ascii=cut==='drizzle'?drizzle():cut==='ascii'?letters():null
 const moon=cut==='moon'
 const lamp=moon||cut==='ink'
 function midnight(t){
  const box=parent.document.querySelector('#landing')?.getBoundingClientRect()
  const w=innerWidth,h=box?.height||innerHeight
  const size=Math.max(9,Math.min(15,Math.round(w/(moon?102:105)),Math.floor(h/(moon?45:49))))
  const dx=size*(moon?.61:.575),dy=size*(moon?1.03:1.04)
  const x=(Math.round(Math.ceil(w/dx)*(moon?.77:.794))+.5)*dx*px
  const y=H-(h-(Math.floor(Math.ceil(h/dy)*(moon?.178:w<=700?.395:.245))+(moon?.5:6.5))*dy)*px
  const gold=moon?'#ffdfa1':'#ffca21'
  const drop=ease(0,.32,t),on=ease(.29,.34,t),open=ease(.37,.93,t)
  const cy=y*drop-(1-drop)*S*.13+Math.sin(ease(.32,.52,t)*Math.PI)*S*.036
  const a=-.82*Math.sin(Math.PI*ease(.29,.85,t)),d=S*.055
  c.drawImage(still.canvas,0,0)
  c.fillStyle='rgba(0,0,0,'+(.96*ease(0,.32,t))+')';c.fillRect(0,0,W,H)
  c.translate(x,cy)
  c.fillStyle='#fff';c.fillRect(-px,-H,2*px,H)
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
   c.globalAlpha=on*(1-ease(.5,.87,t))
   for(let i=1;i<=90;i++){
    const b=(rnd(i)-.5)*edge*2,r=S*((rnd(i+9)+t*.3)%1)
    c.fillStyle=gold;c.fillRect(Math.sin(b)*r,Math.cos(b)*r,2*px,4*px)
   }
  }
  c.globalAlpha=1-ease(.67,.93,t)
  c.scale(1-.68*open,1-.68*open)
  c.fillStyle=on?gold:'white'
  c.font='bold '+d*.48+'px monospace';c.textAlign='center'
  ;['___','/###\\','/#####\\','========='].forEach((s,i)=>c.fillText(s,0,d*(i-3.4)*.4))
  if(moon){
   // The lamp shade contracts while its bulb grows into the harbor moon.
   const bloom=ease(.53,.82,t)
   c.globalAlpha=1-ease(.62,.86,t)
   const radius=Math.max(3,Math.floor(Math.min(w,h)*.079/dy))*dy*px
   disk(0,0,(d*.27*(1-bloom)+radius*bloom)/(1-.68*open),on?'#fff0c7':'#fff')
  }else disk(0,0,d*.27,on?gold:'#fff')
 }
 const draw=cut==='rail'?nightTrain(still,c,W,H,rnd,ease):cut==='tide'?tide:ascii||(lamp?midnight:city)
 function paintAt(t){
  ui.style.opacity=1-ease(0,.14,t)
  c.clearRect(0,0,canvas.width,canvas.height)
  if(t>=1)return
  c.save();c.scale(canvas.width/W,canvas.height/H)
  draw(t);c.restore()
 }
 function settle(from,to,complete){
  const duration=(cut==='rail'?2040:cut==='tide'?2160:lamp?1670:cut==='drizzle'?1950:1480)*Math.abs(to-from)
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
