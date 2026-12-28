 function tide(t){
  const scene=parent.document.querySelector('#landing canvas')
  const h=scene.clientHeight*px,top=H-h
  const shore=Math.floor(scene.height*.72),line=top+shore*h/scene.height
  const unit=W/scene.width,rad=Math.round(Math.min(scene.width,scene.height)*.074)*unit
  const mx=W*.77,impact=.34,fall=clamp(t/impact)
  const rise=ease(impact,.85,t),night=ease(.01,.36,t),end=ease(.78,1,t)
  const hit=clamp((t-impact)/.55)
  const x=W*(.51+.26*(1-(1-fall)**2))
  const y=H*.29+(line-H*.29)*fall**2
  const radius=rad*(.16+.84*ease(0,.27,t))*(1-ease(.32,.405,t))
  c.imageSmoothingEnabled=false
  c.drawImage(still.canvas,0,0)
  c.fillStyle='rgba(6,17,39,'+night*.72+')'
  c.fillRect(0,0,W,H)
  // Sink the portrait behind a rising strip of the real skyline.
  if(t>impact){
   const depth=(line-top)*rise
   const skyline=depth*.94+unit
   c.save()
   c.globalAlpha=ease(.34,.61,t)
   c.fillStyle='#080e20';c.fillRect(0,0,W,line)
   c.restore()
   const height=skyline*(1-rise)+depth*rise
   const src=shore*height/(line-top)
   c.drawImage(scene,0,0,scene.width,src,0,line-height,W,height)
  }
  // The submerged portrait is a reversed scan of the same poster.
  c.save()
  c.globalAlpha=night
  c.fillStyle='#07162c';c.fillRect(0,line,W,H-line)
  for(let i=0;i<scene.height-shore;i++){
   const k=i/(scene.height-shore),z=line+i*unit
   const wobble=(Math.sin(i*1.6+t*18)+Math.sin(i*17-t*11)*.6)*(.002+.014*k)*W
   c.globalAlpha=night*(1-ease(.42,.82,t))*.48
   c.drawImage(still.canvas,0,line*(1-k*.94),W,unit*2,wobble,z,W,Math.ceil(unit))
   c.globalAlpha=ease(.42,.8,t)
   c.drawImage(scene,0,shore+i,scene.width,1,0,z,W,Math.ceil(unit))
   const sparkle=rnd(i+3)
   if(sparkle>.28){
    const len=rad*(.16+sparkle)*(1+k)
    const center=x+wobble*1.7+(rnd(i+97)-.5)*len
    c.fillStyle=sparkle>.74?'#fff5bf':'#8ebcdd'
    c.globalAlpha=night*(1-end)*(.3+.7*(1-k))*sparkle
    c.fillRect(center-len*.5,z,len,unit)
   }
  }
  c.restore()
  if(t<.405){
   c.globalAlpha=ease(0,.1,t)
   for(let i=1;i<36;i++){
    const a=clamp(fall-i*.006)
    c.fillStyle='rgba(255,244,197,'+(.95-i*.026)+')'
    c.fillRect(W*(.51+.26*(1-(1-a)**2)),H*.29+(line-H*.29)*a*a,unit*2,unit)
   }
   disk(x,y,radius,'#fffada')
   c.globalAlpha=1
  }
  if(hit>0){
   // Ballistic droplets and broken specular crests, anchored to the waterline.
   for(let i=1;i<=180;i++){
    const life=.22+.65*rnd(i+39),p=hit/life
    if(p>=1)continue
    const dx=(rnd(i)-.5)*S*.78*p
    const dy=S*(.025+.19*rnd(i+98))*4*p*(1-p)
    c.fillStyle=i%4?'#b8ddff':'#fff4bf'
    c.globalAlpha=(1-p)*.98
    c.fillRect(mx+dx,line-dy,unit,unit*(1+Math.abs(1-2*p)*3))
   }
   for(let i=0;i<5;i++){
    const p=clamp(hit*1.4-i*.106)
    if(!p||p===1)continue
    c.globalAlpha=(1-p)*.86
    c.fillStyle=i%2?'#a1cdee':'#ffefbb'
    for(let j=0;j<240;j++){
     const a=j*.0262
     if(rnd(j+i*357)<.35)continue
     c.fillRect(mx+Math.cos(a)*W*(1-(1-p)**2)*.86,line+Math.sin(a)*S*p*.105+i*unit,unit*4,unit)
    }
   }
  }
  c.globalAlpha=end
  c.globalCompositeOperation='destination-out'
  c.fillStyle='black';c.fillRect(0,0,W,H)
 }