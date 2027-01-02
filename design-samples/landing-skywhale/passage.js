function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 const a=smooth(t),y=h*(1.3*a-.16)
c.drawImage(pic,0,h*a*.19)
c.globalCompositeOperation='destination-out'
for(let x=0;x<w;x+=4){
 const crest=y+h*.07*Math.sin(x/w*7+t*6)+h*.017*Math.sin(x/w*23-t*8)
 c.fillRect(x,0,4,Math.max(0,crest))
}
c.globalCompositeOperation='source-over'
for(let x=0;x<w;x+=4){
 const crest=y+h*.07*Math.sin(x/w*7+t*6)+h*.017*Math.sin(x/w*23-t*8)
 c.fillStyle='#147eff';c.fillRect(x,crest,4,h*.09)
 c.fillStyle='#a5edff';c.fillRect(x,crest,4,h*(.04+noise(x)*.013))
 c.fillStyle='white';c.fillRect(x,crest,4,h*.012)
}
const x=w*(1.15-t*1.35)
c.translate(x,y);c.rotate(-.27);c.scale(w/1450,w/1450)
c.fillStyle='#0a235c'
c.fill(new Path2D('M0 55 Q-39 -92 -195 -135 Q-37 -165 0 -81 Q94 -168 204 -131 Q36 -88 24 61Z'))
}
