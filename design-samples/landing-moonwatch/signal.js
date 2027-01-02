// Three short signal exposures. One continuous silhouette from lampshade to moon.
function signal(pic){
 const w=pic.width,h=pic.height
 const host=parent.document.querySelector('#landing')
 const {cx,cy,r}=host.moon||{cx:innerWidth*.78,cy:innerHeight*.34,r:innerWidth*.14}
 const mast=parent.document.querySelector('.masthead').offsetHeight
 const X=cx*w/innerWidth,Y=(mast+cy)*h/innerHeight,R=r*w/innerWidth
 const ease=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
 const bands=[[.055,.084,.052],[.31,.064,-.037],[.56,.095,.075],[.85,.039,-.04]]
 return (c,t)=>{
  if(t===0){c.drawImage(pic,0,0);return}
  if(t>.06&&t<.94){
   c.fillStyle='#080808'
   c.beginPath();c.arc(X,Y,R+2,0,Math.PI*2);c.fill()
  }
  const out=ease(.08,.38,t),grow=ease(.23,.94,t)
  const beat=Math.min(2,Math.floor(t*8))
  c.save()
  c.globalAlpha=1-out
  c.drawImage(pic,0,0)
  for(const [a,b,d] of bands){
   const y=a*h,dy=b*h,x=d*w*[.54,-1,.29][beat]
   c.drawImage(pic,0,y,w,dy,x,y,w,dy)
  }
  c.restore()
  if(t<.44){
   c.save()
   c.globalAlpha=ease(0,.1,t)*(1-ease(.19,.44,t))
   const slope=-.39*(1-ease(.09,.4,t))
   c.transform(1,0,slope,1,X-(1-out)*w*.29-Y*slope,0)
   const size=w*(.001+.083*(1-out))
   c.fillStyle='#214aff'
   c.fillRect(-size,0,size*.74,h)
   c.fillRect(0,0,size*.1,h)
   c.restore()
  }
  // The actual moon is visible through the expanding aperture, even on reverse playback.
  c.save()
  c.globalAlpha*=ease(.08,.27,t)*.86*(1-ease(.29,.83,t))
  c.fillStyle='#08090c';c.fillRect(0,0,w,h)
  c.restore()
  c.save()
  c.globalAlpha*=ease(.13,.25,t)*(1-ease(.71,.97,t))
  if(t>.13){
   c.save()
   c.translate(X,Y)
   const u=R*(.3+.7*grow)
   c.beginPath()
   for(let j=0;j<=96;j++){
    const a=2*Math.PI*j/96,s=Math.sin(a),k=Math.cos(a)
    const v=Math.max(-.55,Math.min(.5,s*1.6))
    const x=(k*(.72+v*.54)/Math.max(.5,Math.abs(k)))*(1-grow)+k*grow
    const y=v*(1-grow)+s*grow
    c.lineTo(x*u,y*u)
   }
   c.closePath()
   c.fillStyle='white';c.fill()
   c.clip()
   if(grow>.3){
    c.globalCompositeOperation='destination-out'
    c.globalAlpha=ease(.12,.98,grow)
    c.fillRect(-R,-R,2*R,2*R)
   }
   c.restore()
   c.globalAlpha=1-ease(.5,.85,t)
   c.fillStyle='#fff'
   c.fillRect(X-1,0,2,Math.max(0,Y-u*(.5+.5*grow)))
   c.beginPath();c.arc(X,Y+u*.48,R*.071*(1-grow),0,Math.PI*2);c.fill()
  }
  c.restore()
 }
}
