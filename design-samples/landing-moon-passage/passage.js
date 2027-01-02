function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 // A pixel moon opens from the lighthouse. The shoreline breaks into reflected tiles.
const cx=w*(w/h<1.12?.69:.762),cy=h*(w/h<1.12?.5:.4)
const unit=Math.max(7,Math.round(w/120)),r=smooth(t)*Math.hypot(cx,h-cy)*1.22
c.drawImage(pic,0,0)
c.fillStyle='#090909';c.globalAlpha=Math.min(1,t*5);c.fillRect(0,0,w,h)
c.globalAlpha=1
for(let y=0;y<h;y+=unit){
 const dy=y-cy
 const radius=r+(y>h*.72?Math.sin(y*71+t*23)*unit*3:0)
 if(Math.abs(dy)>=radius)continue
 const a=Math.round(Math.sqrt(radius*radius-dy*dy)/unit)*unit
 c.clearRect(cx-a,y,2*a,unit)
 c.fillStyle='#fff'
 for(const side of [-1,1]){
  const x=cx+side*a
  c.fillRect(x,y,unit,unit)
  if(noise(y)>.4)c.fillRect(x+side*unit*2,y,unit,unit)
 }
}
c.fillStyle='#fff'
for(let n=0;n<130;n++){
 const x=noise(n)*w,y=noise(n+500)*h
 if(Math.hypot(x-cx,y-cy)>r+unit*3)c.fillRect(x,y,unit*.26,unit*.26)
}
}
