function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 for(let i=0;i<5;i++){
 const a=smooth((t-i*.075)/.69),d=(i%2?1:-1)*a*w*1.15
 c.save();c.translate(d,0);c.beginPath()
 const y=(i-.4)*h/5
 c.moveTo(0,y+h*.16);c.lineTo(w,y);c.lineTo(w,y+h*.2);c.lineTo(0,y+h*.36);c.clip()
 c.drawImage(pic,0,0);c.fillStyle='#10101b'
 c.transform(1,-.16*h/w,0,1,0,y+h*.16)
 c.fillRect(0,0,w,18*Math.sin(t*Math.PI))
 c.fillStyle=i%2?'#163cff':'#fbff3e';c.fillRect(0,0,w,7*Math.sin(t*Math.PI))
 c.restore()
}
}
