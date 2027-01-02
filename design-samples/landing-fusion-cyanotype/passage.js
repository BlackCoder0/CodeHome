function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 const u=Math.max(9,Math.ceil(w/100))
c.drawImage(pic,0,0);c.font='bold '+u*1.72+'px monospace'
for(let x=0;x<w;x+=u)for(let y=0;y<h;y+=u*2){
 const k=t*1.65-(1-y/h)*.62-(x/w)*.26-noise(x+14*y)*.28
 if(k<0)continue
 c.clearRect(x,y,u,u*2)
 if(k>.48)continue
 c.fillStyle=k>.23?'white':'#2147ff';c.fillRect(x,y,u,u*2)
 c.fillStyle=k>.23?'#2147ff':'white'
 c.fillText('+#/@%~'[Math.floor(noise(x*y+Math.floor(t*13))*6)],x,y+u*1.65)
}
}
