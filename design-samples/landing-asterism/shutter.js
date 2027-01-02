function observatory(c,pic,t){
 const w=pic.width,h=pic.height
 if(t<=0){c.drawImage(pic,0,0);return}
 const p=t*t*(3-2*t),cx=w*(w/h<1.13?.51:.722),cy=h*(w/h<1.13?.56:.438)
 const r=Math.hypot(w,h)*Math.pow(p,1.58)
 c.drawImage(pic,0,0)
 c.fillStyle='rgba(0,0,0,'+Math.min(.95,p*2)+')'
 c.fillRect(0,0,w,h)
 for(let i=0;i<295;i++){
  const a=i*2.39996+p*.31
  const d=(i*127%295)/295*Math.max(w,h)
  const x=cx+d*Math.cos(a),y=cy+d*Math.sin(a)
  c.fillStyle='rgba(255,255,255,'+Math.min(1,p*4)+')'
  c.fillRect(x,y,2,2)
 }
 for(let y=0;y<h;y+=4){
  const dy=y-cy
  if(Math.abs(dy)>r)continue
  const x=4*Math.round(Math.sqrt(r*r-dy*dy)/4)
  c.clearRect(cx-x,y,x*2,4)
  c.fillStyle='white'
  c.fillRect(cx+x,y,4,4);c.fillRect(cx-x-4,y,4,4)
 }
 c.translate(cx,cy);c.rotate(-.8+.8*p)
 for(let i=0;i<120;i++){
  c.rotate(Math.PI/60)
  c.fillStyle=i%5?'#999':'#fff'
  c.fillRect(r+10,0,i%5?5:19,2)
 }
}
