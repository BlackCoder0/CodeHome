function routePaint(c,pic,t){
 const w=pic.width,h=pic.height
 const noise=n=>Math.abs(Math.sin(n*93.7)*13271)%1
 const smooth=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
 if(t<=0){c.drawImage(pic,0,0);return}
 if(t>=1)return
 // Interleaved fields lose synchronization, then lock onto the next channel.
const amp=Math.sin(t*Math.PI)
for(let i=0;i<92;i++){
 const y=Math.floor(i*h/92),b=Math.ceil(h/92)+1
 const a=smooth((t-noise(Math.floor(i/4))*.44)/.56)
 const shift=(i%2?1:-1)*a*w+Math.round(amp*noise(i+Math.floor(19*t))*w*.06)
 c.drawImage(pic,0,y,w,b,shift,y,w,b)
 if(i%5===0){
  c.globalAlpha=amp*.9;c.fillStyle=i%10?'#003aff':'#fff'
  c.fillRect(shift<0?w+shift:shift,y,-Math.sign(shift)*w*noise(i)*.3,b)
  c.globalAlpha=1
 }
}
c.fillStyle='#164afa';c.fillRect(0,h*t,w,amp*4)
}
