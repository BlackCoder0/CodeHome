function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 const y=h*(1-smooth(t))
c.drawImage(pic,0,y-h)
for(let j=0;j<Math.min(h-y,h*.33);j+=4){
 c.globalAlpha=(1-j/(h*.33))*.85
 c.drawImage(pic,0,h-4-j,w,4,Math.sin(j*73+t*6)*j*.44,y+j,w,4)
}
c.globalAlpha=1;c.fillStyle='#2147ff';c.fillRect(0,y,w,8);c.fillRect(0,y+14,w,3)
}
