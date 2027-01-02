function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 const p=smooth(t),y=h*(.5-.352*p),a=w*(.5-.28*p),b=h*(.5-.448*p)
c.translate(w/2,y)
c.beginPath();c.moveTo(-a,-b);c.lineTo(a,-b);c.lineTo(a*(1-.14*p),b);c.lineTo(-a*(1-.14*p),b);c.closePath()
c.strokeStyle='#2147ff';c.lineWidth=28*p;c.stroke();c.strokeStyle='white';c.lineWidth=6;c.stroke()
c.clip();c.drawImage(pic,-a,-b*(1+p),2*a,b*(2+3*p))
}
