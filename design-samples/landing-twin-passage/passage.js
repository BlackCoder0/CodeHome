function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 // Two oblique rails pull apart along the racing stripe.
const p=smooth(t),cut=(w+h*.38)*p
c.save()
c.beginPath()
c.moveTo(cut,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(cut-h*.38,h);c.closePath();c.clip()
c.drawImage(pic,p*w*.18,-p*h*.04,w,h*1.08**p)
c.restore()
c.transform(1,0,-.38,1,cut,0)
const k=Math.sin(Math.PI*t)*w
for(const [x,b,col] of [[-.25,.16,'#2046ff'],[-.08,.052,'white'],[-.018,.021,'#2046ff']]){
 c.fillStyle=col;c.fillRect(x*k,0,b*k,h)
}
for(let i=0;i<100;i++){
 c.fillStyle=i%3?'#fff':'#144eff'
 c.fillRect(-k*noise(i)*.38,noise(i+204)*h,k*.13*noise(i+13),1+i%4)
}
}
