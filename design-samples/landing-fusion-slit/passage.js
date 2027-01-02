function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 const p=smooth(t),x=w*.7,a=p*(w+h*.4)
c.drawImage(pic,0,0)
c.transform(1,0,-.34,1,x+h*.11,0)
c.clearRect(-a,0,2*a,h)
for(const s of [-1,1]){
 c.fillStyle='#2147ff';c.fillRect(s*a,0,s*w*.045,h);c.fillRect(s*(a+w*.056),0,s*w*.009,h)
 for(let j=0;j<68;j++){c.fillStyle=j%3?'white':'#2147ff';c.fillRect(s*a,h*noise(j),s*w*.21*noise(j+99),2+j%5)}
}
}
