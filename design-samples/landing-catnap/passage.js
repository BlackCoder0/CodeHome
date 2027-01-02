function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 c.drawImage(pic,0,0)
const p=smooth(t*2.35)
c.fillStyle='#111'
c.fillRect(0,0,w,h*p*.51);c.fillRect(0,h*(1-p*.51),w,h*p*.51)
if(t>.31){
 const r=smooth((t-.31)/.69)
 for(const x of [.33,.67]){
  const R=w*(.04+r*.61)
  for(let y=-h/2;y<h/2;y+=8){
   const b=y/(h*(.05+r*.87))
   if(Math.abs(b)>=1)continue
   const a=8*Math.round(R*Math.sqrt(1-b*b)/8)
   c.clearRect(x*w-a,h/2+y,2*a,8)
   if(r<.4){c.fillStyle='white';c.fillRect(x*w-a,h/2+y,2*a,8);c.fillStyle='#111';c.fillRect(x*w-a*.3,h/2+y,.6*a,8)}
  }
 }
}
}
